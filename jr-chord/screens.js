(() => {
  const key = 'jr-chord-screen';
  const images = Array.from(document.querySelectorAll('.screen-link img'), img => ({
    img, width: Number(img.getAttribute("width")), height: Number(img.getAttribute("height")), ipad: img.getAttribute('src'), description: img.alt
  }));
  const buttons = [];
  function select(device, trigger) {
    const y = trigger?.getBoundingClientRect().top;
    const phone = device === 'iPhone';
    document.documentElement.dataset.screen = device;
    for (const {img, width, height, ipad, description} of images) {
      const src = phone ? img.dataset.phone : ipad;
      img.style.aspectRatio = phone ? "1320 / 2868" : width + " / " + height;
      img.alt = description + ' on ' + device + ' (full size)';
      if (img.getAttribute('src') === src) continue;
      img.width = phone ? 1320 : width;
      img.height = phone ? 2868 : height;
      img.parentElement.href = src;
      img.src = src;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.textContent === device));
    }
    if (trigger) {
      window.scrollBy(0, trigger.getBoundingClientRect().top - y);
      try { sessionStorage.setItem(key, device); } catch {}
    }
  }
  for (const view of document.querySelectorAll('.gallery, .screen-view')) {
    const group = document.createElement('div');
    group.className = 'screen-picker';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Screenshot device');
    for (const name of ['iPad', 'iPhone']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.addEventListener('click', () => select(name, button));
      buttons.push(button);
      group.append(button);
    }
    if (view.classList.contains('gallery')) view.before(group);
    else view.prepend(group);
  }
  function restore() {
    let device = 'iPad';
    try { if (sessionStorage.getItem(key) === 'iPhone') device = 'iPhone'; } catch {}
    select(device);
  }
  restore();
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
})();
