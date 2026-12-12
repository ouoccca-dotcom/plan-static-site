const localConfig = require('./playwright.config');

if (!process.env.PUBLIC_SITE_URL) {
  throw new Error('Set PUBLIC_SITE_URL to the published HTTPS site before running public tests.');
}
const site = new URL(process.env.PUBLIC_SITE_URL);
if (site.protocol !== 'https:' || site.username || site.password || site.hostname === 'localhost' || site.hostname === '127.0.0.1') {
  throw new Error('PUBLIC_SITE_URL must be a public HTTPS URL without credentials.');
}

module.exports = {
  ...localConfig,
  globalSetup: undefined,
  testMatch: 'public.spec.js',
  outputDir: 'test-results/public',
  use: { ...localConfig.use, baseURL: site.origin },
};
