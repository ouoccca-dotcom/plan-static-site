const { spawn } = require('node:child_process');
const { readFile } = require('node:fs/promises');
const { createConnection } = require('node:net');
const { resolve } = require('node:path');

// Own the Python child directly: Windows taskkill cannot query process trees
// in some isolated environments. Never reuse or stop an unrelated server.
module.exports = async function setupServer() {
  const occupied = await new Promise((done) => {
    const socket = createConnection({ host: '127.0.0.1', port: 4173 });
    socket.once('connect', () => { socket.destroy(); done(true); });
    socket.once('error', () => { socket.destroy(); done(false); });
  });
  if (occupied) throw new Error('Port 4173 is occupied. Stop your preview before running tests.');

  const root = resolve(__dirname, '..');
  const expected = await readFile(resolve(root, 'deploy/index.html'), 'utf8');
  const python = process.env.PYTHON_EXECUTABLE || 'python';
  const server = spawn(python, ['-m', 'http.server', '4173', '--bind', '127.0.0.1', '--directory', 'deploy'], {
    cwd: root,
    windowsHide: true,
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  let launchError;
  let diagnostics = '';
  server.on('error', (error) => { launchError = error; });
  server.stderr.on('data', (chunk) => { diagnostics = (diagnostics + chunk).slice(-2000); });
  const closed = new Promise((done) => server.once('close', done));

  async function stop() {
    if (server.exitCode === null && server.signalCode === null && server.pid) server.kill();
    let timer;
    try {
      await Promise.race([
        closed,
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Python test server did not close.')), 5000); }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  try {
    const deadline = Date.now() + 12000;
    while (Date.now() < deadline) {
      if (launchError) throw launchError;
      if (server.exitCode !== null) throw new Error(`Python test server exited: ${diagnostics}`);
      try {
        const response = await fetch('http://127.0.0.1:4173/', { signal: AbortSignal.timeout(800) });
        if (response.ok && await response.text() === expected) return stop;
      } catch {
        // Connection refused is expected while the owned server is starting.
      }
      await new Promise((done) => setTimeout(done, 100));
    }
    throw new Error(`Python test server was not ready: ${diagnostics}`);
  } catch (error) {
    await stop();
    throw error;
  }
};
