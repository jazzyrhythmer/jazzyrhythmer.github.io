(function () {
  const GAMES_REGISTRY = {
    tapsurd: {
      slug: 'tapsurd',
      appId: '6841756311',
      released: false,
      storeUrlEn: 'https://apps.apple.com/app/id6841756311',
      storeUrlKo: 'https://apps.apple.com/kr/app/id6841756311',
      tags: ['rhythm', 'offline'],
      keywords: 'tapsurd clock out express rhythm music beat city pop scooter riff one-tap 탭서드 리듬 음악 힐링 시티팝 퇴근 스쿠터 원터치 오프라인',
      en: {
        title: 'TAPSURD: Clock Out Express',
        subtitle: 'Feel-Good One-Tap Rhythm Game',
        summary: 'Put on your headphones after a long day, hop onto Riff’s little orange scooter, and tap along to 40 multi-genre original tracks to bring warm light and rest to a sleepless city.',
        specs: ['iPhone & iPad · Landscape', '10 Districts · 40 Original Songs', '4 Moods (Easy → Absurd)', 'First 4 Rides Free · Zero Ads'],
        freeNote: 'Enjoy your first 4 deliveries free across every difficulty. Unlock the complete 10-district story & 36 more songs with a single one-time purchase—no ads, no timers.'
      },
      ko: {
        title: 'TAPSURD: Clock Out Express',
        subtitle: '탭서드 · 퇴근길 힐링 원터치 리듬 게임',
        summary: '긴 하루의 끝, 이어폰을 꽂고 배달원 리프의 주황색 스쿠터에 올라타 보세요. 40곡의 다채로운 오리지널 음악에 맞춰 탭하며 잠 못 드는 도시에 따뜻한 불빛과 퇴근을 선물합니다.',
        specs: ['iPhone & iPad · 가로 화면', '10개 밤거리 · 40곡 오리지널 음악', '4가지 템포 (Easy → Absurd)', '첫 4개 코스 무료 · 광고 ZERO'],
        freeNote: '첫 4개의 밤 배달 스테이지는 모든 난이도에서 무료로 플레이할 수 있으며, 단 한 번의 풀버전 소장으로 전체 10개 구역과 애프터아워 모드를 광고·타이머 없이 평생 즐길 수 있습니다.'
      }
    },
    mellopop: {
      slug: 'mellopop',
      appId: '6846132248',
      released: false,
      storeUrlEn: 'https://apps.apple.com/app/id6846132248',
      storeUrlKo: 'https://apps.apple.com/kr/app/id6846132248',
      tags: ['cozy-growth', 'one-hand'],
      keywords: 'mellopop mochi bread pastry cookie candy dessert cozy grow giant 멜로팝 모찌 빵 과자 디저트 힐링 성장 키우기 거인 모찌 세로 한손',
      en: {
        title: 'MelloPop: Eat & Grow Mochi',
        subtitle: 'Cozy Pastry Feast · Grow Giant',
        summary: 'A sweet end-of-day escape for every bread and candy lover! Feast freely without counting calories and raise tiny sugar-crumb Mello into a huggable screen-filling Giant Mochi.',
        specs: ['iPhone & iPad · One-Hand Portrait', '7 Bakery Worlds · 49 Story Stages', '200+ Cozy Knits & Animal Hats', 'Free to Play · 100% Cosmetic'],
        freeNote: 'Free to play across both the endless pastel Mochi Meadow and all 49 bakery fairy-tale stages. Every outfit in the 200+ item Locker is 100% cosmetic.'
      },
      ko: {
        title: '멜로팝(MelloPop):맘껏먹고 무한대로 커지는 모찌',
        subtitle: '빵·과자 마음껏 먹는 퇴근 후 힐링 대전',
        summary: '빵과 과자를 사랑하는 당신의 퇴근 후 최애 힐링 타임! 설탕 한 톨만 하던 작고 여린 보랏빛 멜로에게 갓 구운 빵과 캔디를 마음껏 먹여 화면 가득 포근한 거인 모찌로 키워 보세요.',
        specs: ['iPhone & iPad · 한 손 세로 플레이', '7개 베이커리 마을 · 49편 성장 동화', '200종+ 니트 & 동물 모자 코디', '무료 플레이 · 과금 스펙 0%'],
        freeNote: '무한 디저트 들판과 7개 챕터 49스테이지 베이커리 동화 모드를 무료로 즐길 수 있으며, 200종 이상의 모든 의상과 소품은 100% 순수 외형 전용입니다.'
      }
    }
  };

  const gameKey='jr.games.preference';
  let gameChoice=new URL(location.href).searchParams.get('lang');
  if(!gameChoice)try{gameChoice=localStorage.getItem(gameKey)}catch{}
  const gameLanguage=v=>/^ko(?:[-_]|$)/i.test(v==='auto'||!v?navigator.languages?.[0]||navigator.language:v)?'ko':'en';
  let currentLang=gameLanguage(gameChoice);
  function chooseGame(value){
    const u=new URL(location.href);
    if(value==='auto')u.searchParams.delete('lang');else u.searchParams.set('lang',value);
    history.replaceState(null,'',u);
    try{if(value==='auto')localStorage.removeItem(gameKey);else localStorage.setItem(gameKey,value)}catch{}
    gameChoice=value;
  }
  function storeUrlFor(game) {
    if (game.liveUrl) return game.liveUrl;
    return currentLang === 'ko' ? game.storeUrlKo : game.storeUrlEn;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-btn=auto]').forEach(b=>b.textContent=lang==='ko'?'자동':'Auto');

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.langBtn === (!gameChoice||gameChoice==='auto'?'auto':lang) ? 'true' : 'false');
    });

    document.querySelectorAll('[data-en]').forEach(el => {
      const val = lang === 'ko' ? el.getAttribute('data-ko') : el.getAttribute('data-en');
      if (val !== null) {
        if (el.tagName === 'INPUT') {
          el.placeholder = val;
        } else {
          el.innerHTML = val;
        }
      }
    });

    document.querySelectorAll('[data-img-en]').forEach(img => {
      const src = lang === 'ko' ? img.getAttribute('data-img-ko') : img.getAttribute('data-img-en');
      if (src) img.src = src;
    });

    refreshStoreButtons();
  }

  function refreshStoreButtons() {
    Object.values(GAMES_REGISTRY).forEach(game => {
      const isLive = Boolean(game.released);
      const url = storeUrlFor(game);

      document.querySelectorAll(`[data-store-game="${game.slug}"]`).forEach(el => {
        el.dataset.live = isLive ? 'true' : 'false';
        if (isLive) {
          el.href = url;
          el.target = '_blank';
          el.rel = 'noopener';
          el.textContent = currentLang === 'ko' ? 'App Store에서 다운로드 ↗' : 'Download on the App Store ↗';
        } else {
          el.href = '#install-' + game.slug;
          el.removeAttribute('target');
          el.textContent = currentLang === 'ko' ? 'App Store 출시 예정 · 설치 안내' : 'App Store · Coming Soon';
        }
      });

      document.querySelectorAll(`[data-status-game="${game.slug}"]`).forEach(el => {
        el.dataset.live = isLive ? 'true' : 'false';
        el.textContent = isLive
          ? (currentLang === 'ko' ? 'APP STORE 출시 완료 · iOS' : 'AVAILABLE ON APP STORE · iOS')
          : (currentLang === 'ko' ? 'APP STORE 출시 준비 중 · iOS' : 'COMING SOON · APP STORE');
      });
    });
  }

  // Modal controller (Quick Peek & Pre-Release Install Guide)
  function openModal(html) {
    let modal = document.getElementById('jr-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'jr-modal';
      modal.className = 'modal-backdrop';
      modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
      });
      document.body.appendChild(modal);
    }
    modal.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true">${html}</div>`;
    modal.hidden = false;
    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = document.getElementById('jr-modal');
    if (modal) modal.hidden = true;
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  function showInstallSheet(slug) {
    const g = GAMES_REGISTRY[slug];
    if (!g) return;
    const copy = g[currentLang];
    const url = storeUrlFor(g);
    const title = currentLang === 'ko' ? 'App Store 출시 및 설치 페이지 안내' : 'App Store Release & Install Page';
    const desc = currentLang === 'ko'
      ? '현재 App Store 최종 출시 준비 단계(Pre-Release)입니다. 정식 출시 즉시 아래 공식 App Store 링크와 이 페이지의 모든 설치 버튼이 즉시 다운로드 페이지로 자동 전환됩니다.'
      : 'This title is currently in final App Store pre-release preparation. The moment it goes live on the App Store, every install button on JR Games automatically activates for instant download.';
    const notifyLbl = currentLang === 'ko' ? '출시 알림 받기 (Studio Notes) ↗' : 'Get Launch Notification (Studio Notes) ↗';
    const storeLbl = currentLang === 'ko' ? '공식 App Store 주소 미리보기 ↗' : 'Official App Store Link ↗';

    openModal(`
      <div class="modal-top">
        <span class="section-kicker">${title}</span>
        <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
      </div>
      <h3 style="margin:0 0 8px;font-size:26px;font-weight:900">${copy.title}</h3>
      <p style="margin:0 0 14px;color:#ffd466;font-weight:700">${copy.subtitle}</p>
      <p style="margin:0 0 16px;color:#b4bfd4">${desc}</p>
      <div style="padding:14px 16px;border-radius:14px;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.12);margin-bottom:18px;font:600 13px/1.5 ui-monospace,monospace;word-break:break-all;color:#e7fa72">
        ${url}
      </div>
      <p style="margin:0 0 22px;font-size:14.5px;color:#d6deee">${copy.freeNote}</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-primary" href="https://jazzyrhythmer.github.io/#notes" target="_blank" rel="noopener">${notifyLbl}</a>
        <a class="btn btn-ghost" href="${url}" target="_blank" rel="noopener">${storeLbl}</a>
      </div>
    `);
    const closeBtn = document.querySelector('#jr-modal [data-close-modal]');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  }

  function showQuickPeek(slug, basePrefix) {
    const g = GAMES_REGISTRY[slug];
    if (!g) return;
    const copy = g[currentLang];
    const pageHref = `${basePrefix}${slug}/`;
    const shots = slug === 'tapsurd'
      ? [`${basePrefix}assets/img/tap-burst.jpg`, `${basePrefix}assets/img/tap-mart.jpg`]
      : [
          `${basePrefix}assets/img/${currentLang === 'ko' ? 'mp-arena-ko.jpg' : 'mp-arena-en.jpg'}`,
          `${basePrefix}assets/img/mp-box.jpg`
        ];

    openModal(`
      <div class="modal-top">
        <span class="section-kicker">${currentLang === 'ko' ? '게임 한눈에 탐색 · QUICK PEEK' : 'GAME INSPECTOR · QUICK PEEK'}</span>
        <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
      </div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
        <img src="${basePrefix}assets/img/${slug}-icon.png" alt="" style="width:60px;height:60px;border-radius:14px">
        <div>
          <h3 style="margin:0;font-size:24px;font-weight:900">${copy.title}</h3>
          <div style="color:#ffd466;font-weight:700;font-size:14px">${copy.subtitle}</div>
        </div>
      </div>
      <p style="margin:0 0 16px;color:#c9d3e8">${copy.summary}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">
        ${copy.specs.map(sp => `<div style="padding:10px 14px;border-radius:12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);font-weight:700;font-size:13.5px">${sp}</div>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
        ${shots.map(src => `<img src="${src}" alt="" style="width:100%;height:190px;object-fit:cover;border-radius:14px;border:1px solid rgba(255,255,255,0.15)">`).join('')}
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-primary" href="${pageHref}">${currentLang === 'ko' ? '상세 세계관·스크린샷 보러가기 →' : 'Open Full Game Page →'}</a>
        <a class="btn btn-ghost" href="${g.released ? storeUrlFor(g) : '#install'}" data-modal-install="${slug}">${
          g.released
            ? (currentLang === 'ko' ? 'App Store에서 다운로드 ↗' : 'Download on the App Store ↗')
            : (currentLang === 'ko' ? 'App Store 설치 안내' : 'App Store Install Info')
        }</a>
      </div>
    `);
    const closeBtn = document.querySelector('#jr-modal [data-close-modal]');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    const instBtn = document.querySelector('#jr-modal [data-modal-install]');
    if (instBtn && !g.released) {
      instBtn.addEventListener('click', e => {
        e.preventDefault();
        showInstallSheet(slug);
      });
    }
  }

  // Wire up interactive controls once DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    const basePrefix = document.body.dataset.base || './';

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => {chooseGame(btn.dataset.langBtn);applyLanguage(gameLanguage(gameChoice))});
    });

    document.querySelectorAll('[data-store-game]').forEach(btn => {
      btn.addEventListener('click', e => {
        const slug = btn.dataset.storeGame;
        const g = GAMES_REGISTRY[slug];
        if (g && !g.released) {
          e.preventDefault();
          showInstallSheet(slug);
        }
      });
    });

    document.querySelectorAll('[data-quick-peek]').forEach(btn => {
      btn.addEventListener('click', () => showQuickPeek(btn.dataset.quickPeek, basePrefix));
    });

    // Game Explorer filter & live search
    const filterBtns = document.querySelectorAll('[data-filter]');
    const searchInput = document.getElementById('game-search');
    const cards = document.querySelectorAll('[data-game-card]');
    const emptyEl = document.getElementById('catalog-empty');
    let activeFilter = 'all';

    function filterCatalog() {
      if (!cards.length) return;
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let shown = 0;
      cards.forEach(card => {
        const slug = card.dataset.gameCard;
        const g = GAMES_REGISTRY[slug];
        const matchTag = activeFilter === 'all' || (g && g.tags.includes(activeFilter));
        const matchQuery = !q || (g && g.keywords.toLowerCase().includes(q)) || card.textContent.toLowerCase().includes(q);
        const visible = matchTag && matchQuery;
        card.hidden = !visible;
        if (visible) shown++;
      });
      if (emptyEl) emptyEl.hidden = shown > 0;
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        filterBtns.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        filterCatalog();
      });
    });
    if (searchInput) searchInput.addEventListener('input', filterCatalog);

    // Interactive World / District Tabs on detail pages
    document.querySelectorAll('[data-tabs]').forEach(group => {
      const btns = group.querySelectorAll('[data-tab-target]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.tabTarget;
          btns.forEach(b => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
          panels.forEach(p => { p.hidden = p.dataset.tabPanel !== target; });
        });
      });
    });

    applyLanguage(currentLang);

    // Live Apple App Store Lookup auto-activation
    const idMap = { '6841756311': 'tapsurd', '6846132248': 'mellopop' };
    const cb = '__jrGamesLiveLookup_' + Math.floor(Math.random() * 1e6);
    window[cb] = function (payload) {
      try {
        if (payload && Array.isArray(payload.results)) {
          payload.results.forEach(item => {
            const slug = idMap[String(item.trackId || '')];
            if (slug && GAMES_REGISTRY[slug]) {
              GAMES_REGISTRY[slug].released = true;
              if (item.trackViewUrl) GAMES_REGISTRY[slug].liveUrl = item.trackViewUrl;
            }
          });
          refreshStoreButtons();
        }
      } finally {
        delete window[cb];
      }
    };
    const sc = document.createElement('script');
    sc.src = `https://itunes.apple.com/lookup?id=6841756311,6846132248&callback=${cb}`;
    sc.async = true;
    sc.onerror = function () { delete window[cb]; };
    document.head.appendChild(sc);
  });
})();
