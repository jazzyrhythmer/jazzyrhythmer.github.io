(() => {
  'use strict';

  function activeShop(){
    const key=location.hash.replace(/^#jr\.drums\..*/, '#drum-minis').replace(/^#jrc\.pack\..*/, '#chord-minis');
    for(const a of document.querySelectorAll('.jr-shop a')){
      if(a.hash===key) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  activeShop();
  window.addEventListener('hashchange',activeShop);
  // 1. Format filter
  const filter = document.querySelector('.ds-filter');
  if (filter) {
    const cards = [...document.querySelectorAll('.ds-item')];
    const buttons = [...filter.querySelectorAll('button')];
    const countEl = document.getElementById('ds-count');
    let category='';
    function show(mode) {
      for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.filter === mode));
      for (const c of cards) c.hidden = (mode !== 'all' && c.dataset.edition !== mode) ||
        (category && category !== (['acid','smpl','chord'].includes(c.dataset.jr)?'instruments':'effects'));
      if (countEl) countEl.textContent = cards.filter(c => !c.hidden).length + ' titles · v1.0.4';
    }
    for (const b of buttons) b.addEventListener('click', () => show(b.dataset.filter));
    function categoryChange(){
      const key=location.hash.slice(1);
      category=['instruments','effects'].includes(key)?key:'';
      show('all');
      const title=document.querySelector('#individual h2');
      if(title) title.textContent=category?(category==='instruments'?'Instrument plug-ins':'Effect plug-ins'):'Pick a single tool.';
      if(category) document.getElementById('individual')?.scrollIntoView();
    }
    filter.hidden=false;
    categoryChange();
    window.addEventListener('hashchange',categoryChange);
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
