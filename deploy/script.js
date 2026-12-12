(() => {
  'use strict';

  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-order-card]'));
  const count = document.getElementById('result-count');
  const validStatuses = new Set(['all', 'pending', 'making', 'completed', 'delivered']);

  function applyFilter(status) {
    if (!validStatuses.has(status)) return;

    let visible = 0;
    cards.forEach((card) => {
      const matches = status === 'all' || card.dataset.status === status;
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === status));
    });
    count.textContent = `目前顯示 ${visible} 筆示範訂單`;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter));
    button.disabled = false;
  });

  applyFilter('all');
})();
