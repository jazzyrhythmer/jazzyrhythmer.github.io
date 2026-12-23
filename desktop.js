(() => {
  'use strict';
  // Only verified public product pages. Leave a store out until checkout and delivery are ready.
  const published = {
    acid: {}, fx: {}, stem: {}, master: {},
    emul: {}, delay: {}, echo: {}, reverb: {}
  };
  const stores = [
    ['gumroad', 'Gumroad', /^https:\/\/jazzyrhythmer\.gumroad\.com\/l\/[\w-]+\/?$/],
    ['kofi', 'Ko-fi', /^https:\/\/ko-fi\.com\/s\/[a-z0-9]+\/?$/i],
    ['patreon', 'Patreon', /^https:\/\/www\.patreon\.com\/(?:posts|shop|c\/jazzyrhythmer\/shop)\/(?:[\w-]+-)?\d+\/?$/i]
  ];
  const canonical = url => String(url).replace(/\/$/, '').toLowerCase();
  const urls = Object.values(published).flatMap(Object.values).map(canonical);
  const byProduct = Object.fromEntries(Object.entries(published).map(([key, row]) => [
    key, stores.flatMap(([store, name, pattern]) => {
      const url = row[store];
      return typeof url === 'string' && pattern.test(url) &&
        urls.filter(u => u === canonical(url)).length === 1 ? [{ name, url }] : [];
    })
  ]));

  for (const section of document.querySelectorAll('[data-jr]')) {
    const key = section.dataset.jr;
    const links = byProduct[key];
    const area = section.querySelector('.ds-buy');
    if (!area || !links?.length) continue;
    const price = document.createElement('strong');
    price.textContent = 'US$' + area.dataset.usd + ' · Buy once';
    area.replaceChildren(price);
    for (const { name, url } of links) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = name + ' ↗';
      link.setAttribute('aria-label', 'Buy JR ' + key.toUpperCase() + ' for Mac and Windows on ' + name);
      area.append(link);
    }
  }
  for (const link of document.querySelectorAll('[data-route]')) {
    const key = link.dataset.route;
    if (!byProduct[key]?.length) continue;
    link.textContent = 'Buy for Mac + Windows ' + (link.hash && !link.pathname.endsWith('software.html') && location.pathname === link.pathname ? '↓' : '→');
    link.setAttribute('aria-label', 'Buy JR ' + key.toUpperCase() + ' for Mac and Windows');
  }
  for (const key of ['master', 'stem']) {
    if (!byProduct[key].length) continue;
    const badge = document.querySelector('#jr-' + key + ' .development-badge') ||
      document.querySelector('.jr-tile[href="jr-' + key + (key === 'stem' ? '.html' : '/') + '"] .tile-release');
    if (badge && !badge.textContent.includes('APP STORE')) badge.textContent = 'MAC + WINDOWS';
  }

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
