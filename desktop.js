(() => {
  'use strict';
  const filter = document.querySelector('.ds-filter');
  if (!filter) return;
  const cards = [...document.querySelectorAll('.ds-item')];
  const buttons = [...filter.querySelectorAll('button')];
  function show(mode) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === mode));
    for (const card of cards) card.hidden = mode !== 'all' && card.dataset.edition !== mode;
    document.getElementById('ds-count').textContent = cards.filter(c => !c.hidden).length + ' titles';
  }
  for (const button of buttons) button.addEventListener('click', () => show(button.dataset.filter));
  show('all');
  filter.hidden = false;
})();
