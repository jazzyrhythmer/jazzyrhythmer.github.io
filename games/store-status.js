(function () {
  const APPS = {
    '6841756311': {
      name: 'TAPSURD: Clock Out Express',
      storeUrl: 'https://apps.apple.com/app/id6841756311',
      released: false
    },
    '6846132248': {
      name: 'MelloPop: Eat & Grow Mochi',
      storeUrl: 'https://apps.apple.com/app/id6846132248',
      released: false
    }
  };

  function markLive(appId, liveUrl) {
    const url = liveUrl || APPS[appId]?.storeUrl;
    document.querySelectorAll(`[data-app-id="${appId}"]`).forEach(el => {
      if (el.tagName === 'A') {
        el.href = url;
        el.target = '_blank';
        el.rel = 'noopener';
      }
      if (el.dataset.role === 'store-cta') {
        el.textContent = 'Download on the App Store ↗';
        el.dataset.live = 'true';
      }
      if (el.dataset.role === 'status-pill') {
        el.textContent = 'AVAILABLE ON THE APP STORE · iOS';
        el.dataset.live = 'true';
      }
    });
  }

  Object.entries(APPS).forEach(([id, cfg]) => {
    if (cfg.released) markLive(id, cfg.storeUrl);
  });

  // Automatically detect live App Store availability via Apple's public Lookup API
  const ids = Object.keys(APPS).join(',');
  const cbName = '__jrGamesStoreCheck_' + Math.floor(Math.random() * 1e6);
  window[cbName] = function (data) {
    try {
      if (data && Array.isArray(data.results)) {
        data.results.forEach(item => {
          const id = String(item.trackId || '');
          if (APPS[id]) markLive(id, item.trackViewUrl || APPS[id].storeUrl);
        });
      }
    } finally {
      delete window[cbName];
    }
  };
  const s = document.createElement('script');
  s.src = `https://itunes.apple.com/lookup?id=${ids}&callback=${cbName}`;
  s.async = true;
  s.onerror = function () { delete window[cbName]; };
  document.head.appendChild(s);
})();
