(() => {
  'use strict';

  // 1. Format filter
  const filter = document.querySelector('.ds-filter');
  if (filter) {
    const cards = [...document.querySelectorAll('.ds-item')];
    const buttons = [...filter.querySelectorAll('button')];
    const countEl = document.getElementById('ds-count');
    function show(mode) {
      for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.filter === mode));
      for (const c of cards) c.hidden = mode !== 'all' && c.dataset.edition !== mode;
      if (countEl) countEl.textContent = cards.filter(c => !c.hidden).length + ' titles · v1.0.4';
    }
    for (const b of buttons) b.addEventListener('click', () => show(b.dataset.filter));
    show('all');
    filter.hidden = false;
  }

  // 2. Mobile-to-Desktop Smart Bridge Banner
  const bridge = document.getElementById('ds-mobile-bridge');
  if (bridge && /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)) {
    bridge.hidden = false;
  }

  // 3. One-click inline audio preview across desktop cards & sound packs
  let activeAudio = null;
  let activeBtn = null;

  function stopAudio() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
    if (activeBtn) {
      activeBtn.setAttribute('aria-pressed', 'false');
      activeBtn.textContent = activeBtn.dataset.idleLabel || '▶ Listen';
      activeBtn = null;
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-audio-src]');
    if (!btn) return;
    e.preventDefault();
    const src = btn.dataset.audioSrc;
    if (activeBtn === btn) {
      stopAudio();
      return;
    }
    stopAudio();
    const audio = new Audio(src);
    activeAudio = audio;
    activeBtn = btn;
    btn.setAttribute('aria-pressed', 'true');
    btn.textContent = '■ Stop';
    audio.addEventListener('ended', stopAudio);
    audio.addEventListener('error', stopAudio);
    audio.play().catch(stopAudio);
  });
})();
