(function () {
  /**
   * Scalable Multi-Title Registry for JR Games.
   * Adding new games to JR Games only requires adding entries to CATALOG_ITEMS:
   * the navigation quick-jump drawer, featured stage dock, multi-game catalog grid,
   * architectural index view, filter counters, and microsite "More From JR Games"
   * shelves all update automatically.
   */
  const CATALOG_ITEMS = [
    {
      slug: 'tapsurd',
      code: 'JR-G01',
      kind: 'game',
      featured: true,
      appId: '6841756311',
      released: false,
      pagePath: 'tapsurd/',
      iconPath: 'assets/img/tapsurd-icon.png',
      coverEn: 'assets/img/tap-friend-terrace.jpg',
      coverKo: 'assets/img/tap-friend-terrace.jpg',
      shotsEn: ['assets/img/tap-burst.jpg', 'assets/img/tap-mart.jpg'],
      shotsKo: ['assets/img/tap-burst.jpg', 'assets/img/tap-mart.jpg'],
      storeUrlEn: 'https://apps.apple.com/app/id6841756311',
      storeUrlKo: 'https://apps.apple.com/kr/app/id6841756311',
      tags: ['rhythm', 'one-touch', 'offline'],
      keywords: 'tapsurd clock out express rhythm music beat city pop jazz funk garage scooter riff one-tap offline 탭서드 리듬 음악 힐링 시티팝 퇴근 스쿠터 원터치 오프라인',
      en: {
        genre: 'Rhythm & Music Journey',
        title: 'TAPSURD: Clock Out Express',
        shortTitle: 'TAPSURD',
        subtitle: 'Feel-Good One-Tap Rhythm Ride',
        summary: 'Put on your headphones after a long day, hop onto courier Riff’s orange scooter, and tap along to 40 original City Pop, Jazz-Funk & UK Garage tracks to bring warm light to a sleepless city.',
        cardDesc: 'Glide across 10 hand-illustrated night districts with auto-steering one-tap flow, bond with tired neighbors, and unlock 881 whimsical outfits.',
        specPairs: [
          ['CONTROLS', '1-Tap & Hold · Landscape'],
          ['CONTENT', '10 Districts · 40 Songs'],
          ['WARDROBE', '881 Cosmetic Pieces'],
          ['ACCESS', 'First 4 Free · Buy Once']
        ],
        specs: [
          'iPhone & iPad · Landscape',
          '10 Districts · 40 Original Songs',
          '4 Rhythm Moods (Easy → Absurd)',
          'First 4 Rides Free · Zero Ads'
        ],
        freeNote: 'Play your first 4 deliveries free across all 4 rhythm moods. Unlock all 10 districts, 36 more original tracks, and After Hours encore modes forever with one fair purchase—zero ads, zero timers.',
        ctaExplore: 'Explore Official Page →'
      },
      ko: {
        genre: '원터치 리듬 · 음악 여정',
        title: 'TAPSURD: Clock Out Express',
        shortTitle: 'TAPSURD (탭서드)',
        subtitle: '퇴근길 힐링 원터치 리듬 게임',
        summary: '긴 하루의 끝, 이어폰을 꽂고 배달원 리프의 주황색 스쿠터에 올라타 보세요. 40곡의 시티팝·재즈펑크·개러지 오리지널 음악에 맞춰 탭하며 잠 못 드는 도시에 따뜻한 불빛과 퇴근을 선물합니다.',
        cardDesc: '자동 조향 원터치 리듬 주행으로 10곳의 동화 같은 밤거리를 달리고, 정겨운 이웃들과 교감하며 881종의 사랑스러운 코디를 수집하세요.',
        specPairs: [
          ['조작 · 화면', '원터치 탭 & 홀드 · 가로'],
          ['수록 규모', '10개 밤거리 · 40곡 음악'],
          ['꾸미기 옷장', '881종 순수 외형 코디'],
          ['이용 모델', '첫 4코스 무료 · 평생 소장']
        ],
        specs: [
          'iPhone & iPad · 가로 화면',
          '10개 밤거리 · 40곡 오리지널 음악',
          '4가지 템포 (Easy → Absurd)',
          '첫 4개 코스 무료 · 광고 ZERO'
        ],
        freeNote: '첫 4개의 배달 코스는 모든 난이도에서 무료로 플레이할 수 있으며, 단 한 번의 풀버전 소장으로 전체 10개 구역과 애프터아워 모드를 광고·타이머 없이 평생 즐길 수 있습니다.',
        ctaExplore: '공식 상세 페이지 →'
      }
    },
    {
      slug: 'mellopop',
      code: 'JR-G02',
      kind: 'game',
      featured: true,
      appId: '6846132248',
      released: false,
      pagePath: 'mellopop/',
      iconPath: 'assets/img/mellopop-icon.png',
      coverEn: 'assets/img/mp-arena-en.jpg',
      coverKo: 'assets/img/mp-arena-ko.jpg',
      shotsEn: ['assets/img/mp-arena-en.jpg', 'assets/img/mp-box.jpg'],
      shotsKo: ['assets/img/mp-arena-ko.jpg', 'assets/img/mp-box.jpg'],
      storeUrlEn: 'https://apps.apple.com/app/id6846132248',
      storeUrlKo: 'https://apps.apple.com/kr/app/id6846132248',
      tags: ['cozy-action', 'one-touch'],
      keywords: 'mellopop mochi bread pastry cookie candy dessert cozy action grow giant portrait one-hand 멜로팝 모찌 빵 과자 디저트 힐링 성장 키우기 거인 모찌 세로 한손',
      en: {
        genre: 'Cozy Pastry Action & Story',
        title: 'MelloPop: Eat & Grow Mochi',
        shortTitle: 'MelloPop',
        subtitle: 'Feast on Pastries · Grow Giant',
        summary: 'A sweet after-hours escape for every bread, cookie, and candy lover! Snack freely without counting calories and raise tiny sugar-crumb Mello into a huggable screen-filling Giant Mochi.',
        cardDesc: 'Glide one-handed across pastel dessert meadows, shower in 1,000-piece Candy Rain, and journey through a 7-world, 49-stage bakery fairy tale.',
        specPairs: [
          ['CONTROLS', '1-Hand Glide · Portrait'],
          ['CONTENT', 'Endless Meadow + 49 Tales'],
          ['LOCKER', '200+ Knits & Animal Hats'],
          ['ACCESS', 'Free to Play · Cloud Save']
        ],
        specs: [
          'iPhone & iPad · One-Hand Portrait',
          '7 Bakery Worlds · 49 Story Stages',
          '200+ Cozy Knits & Animal Hats',
          'Free to Play · 100% Cosmetic'
        ],
        freeNote: 'Free to play across both the endless pastel Mochi Meadow and all 49 bakery fairy-tale stages, with Game Center Cloud Save and a 100% cosmetic Locker.',
        ctaExplore: 'Explore Official Page →'
      },
      ko: {
        genre: '힐링 디저트 먹방 · 거인 성장',
        title: '멜로팝(MelloPop):맘껏먹고 무한대로 커지는 모찌',
        shortTitle: '멜로팝 (MelloPop)',
        subtitle: '빵·과자 마음껏 먹는 퇴근 후 힐링 대전',
        summary: '빵과 과자를 사랑하는 당신의 퇴근 후 최애 힐링 타임! 설탕 한 톨만 하던 작고 여린 보랏빛 멜로에게 갓 구운 빵과 캔디를 마음껏 먹여 화면 가득 포근한 거인 모찌로 키워 보세요.',
        cardDesc: '한 손 세로 조작으로 파스텔 디저트 들판과 1,000개의 사탕 비를 누비고, 7개 베이커리 마을 49편의 따뜻한 성장 동화를 만나 보세요.',
        specPairs: [
          ['조작 · 화면', '한 손 드래그 · 세로 화면'],
          ['수록 규모', '무한 들판 + 49편 동화'],
          ['애착 옷장', '200종+ 니트 & 동물 모자'],
          ['이용 모델', '무료 플레이 · 클라우드 저장']
        ],
        specs: [
          'iPhone & iPad · 한 손 세로 플레이',
          '7개 베이커리 마을 · 49편 성장 동화',
          '200종+ 니트 & 동물 모자 코디',
          '무료 플레이 · 과금 스펙 0%'
        ],
        freeNote: '무한 디저트 들판과 7개 챕터 49스테이지 베이커리 동화 모드를 무료로 즐길 수 있으며, 200종 이상의 모든 의상과 소품은 100% 순수 외형 전용입니다.',
        ctaExplore: '공식 상세 페이지 →'
      }
    },
    {
      slug: 'tapsurd-series',
      code: 'JR-G03+',
      kind: 'pipeline',
      featured: true,
      released: false,
      pagePath: 'https://jazzyrhythmer.github.io/#notes',
      external: true,
      tags: ['rhythm', 'cozy-action', 'one-touch', 'upcoming'],
      keywords: 'upcoming pipeline next titles tapsurd anthology series arcade cozy rhythm lab 신작 차기작 시리즈 개발중 스튜디오 노트',
      en: {
        genre: 'In Development · Studio Pipeline',
        title: 'Next JR Worlds & TAPSURD Series',
        shortTitle: 'Upcoming Worlds',
        subtitle: 'Expanding Catalog in R&D',
        summary: 'JR Games is built as a growing home for tactile, character-driven originals—including future standalone episodes in the TAPSURD rhythm anthology and new pick-up-and-play cozy arcade worlds.',
        cardDesc: 'New TAPSURD subtitle episodes with fresh musical genres plus brand-new tactile mobile worlds currently prototyping in our studio.',
        specPairs: [
          ['ANTHOLOGY', 'New TAPSURD Episodes'],
          ['NEW IP', 'Tactile Arcade & Cozy Worlds'],
          ['PLATFORMS', 'iPhone · iPad & Beyond'],
          ['UPDATES', 'Studio Notes Dispatches']
        ],
        specs: [
          'TAPSURD Rhythm Anthology Series',
          'New Original Tactile Worlds in R&D',
          'Original Soundtracks by Jazzy Rhythmer',
          'Early Previews via Studio Notes'
        ],
        freeNote: 'Subscribe to Jazzy Rhythmer Studio Notes to receive early playable test invites, development sketches, and launch-day alerts as our catalog grows.',
        ctaExplore: 'Follow Studio Notes ↗'
      },
      ko: {
        genre: '개발 파이프라인 · 차기 라인업',
        title: '차기 오리지널 월드 & 탭서드 시리즈',
        shortTitle: '차기 라인업 (R&D)',
        subtitle: '계속 확장되는 JR Games 카탈로그',
        summary: 'JR Games는 새로운 부제와 음악 장르로 이어지는 ‘TAPSURD’ 리듬 시리즈 후속 에피소드를 비롯해, 손끝의 직관적인 쾌감과 매력적인 캐릭터를 담은 다채로운 신작 월드를 지속적으로 선보입니다.',
        cardDesc: '새로운 부제로 확장될 탭서드 리듬 시리즈 차기 에피소드와 스튜디오에서 프로토타이핑 중인 신규 오리지널 게임 라인업입니다.',
        specPairs: [
          ['시리즈 확장', 'TAPSURD 신규 부제 에피소드'],
          ['신규 오리지널', '감각적 아케이드 · 힐링 월드'],
          ['대상 플랫폼', 'iPhone · iPad 및 확장'],
          ['소식 구독', 'Studio Notes 개발 노트']
        ],
        specs: [
          'TAPSURD 리듬 시리즈 차기작 기획',
          '신규 오리지널 게임 프로토타이핑',
          'Jazzy Rhythmer 오리지널 사운드',
          'Studio Notes 출시 알림 제공'
        ],
        freeNote: 'Studio Notes 뉴스레터를 구독하시면 JR Games의 신규 타이틀 개발 스케치와 출시 알림을 가장 먼저 받아보실 수 있습니다.',
        ctaExplore: '출시·신작 알림 받기 ↗'
      }
    }
  ];

  const GAMES_REGISTRY = {};
  CATALOG_ITEMS.forEach(item => { GAMES_REGISTRY[item.slug] = item; });

  // STRICT ENGLISH DEFAULT:
  // Always serve English ('en') by default for all visitors regardless of browser locale.
  // Only switch to Korean if ?lang=ko is in the URL or the user explicitly clicked the toggle.
  const LANG_STORAGE_KEY = 'jr_games_lang_explicit';
  let currentLang = 'en';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'ko' || urlLang === 'en') {
      currentLang = urlLang;
    } else {
      const explicitSaved = localStorage.getItem(LANG_STORAGE_KEY);
      if (explicitSaved === 'ko' || explicitSaved === 'en') {
        currentLang = explicitSaved;
      }
    }
  } catch (_) {}

  function storeUrlFor(game) {
    if (game.liveUrl) return game.liveUrl;
    return currentLang === 'ko' ? game.storeUrlKo : game.storeUrlEn;
  }

  function statusLabelFor(item) {
    if (item.kind === 'pipeline') {
      return currentLang === 'ko' ? 'IN R&D · 차기 라인업' : 'IN R&D · STUDIO PIPELINE';
    }
    if (item.released) {
      return currentLang === 'ko' ? 'APP STORE 출시 완료' : 'AVAILABLE ON APP STORE';
    }
    return currentLang === 'ko' ? 'COMING SOON · APP STORE' : 'COMING SOON · APP STORE';
  }

  function renderNavDrawer(basePrefix) {
    const host = document.getElementById('nav-games-drawer-list');
    if (!host) return;
    host.innerHTML = CATALOG_ITEMS.map(item => {
      const copy = item[currentLang];
      const href = item.external ? item.pagePath : `${basePrefix}${item.pagePath}`;
      const targetAttr = item.external ? ' target="_blank" rel="noopener"' : '';
      const iconHtml = item.iconPath
        ? `<img src="${basePrefix}${item.iconPath}" alt="">`
        : `<div class="dock-tab-badge">JR+</div>`;
      return `
        <a class="nav-game-item" href="${href}"${targetAttr}>
          ${iconHtml}
          <div>
            <div class="nav-game-code">${item.code} · ${copy.genre}</div>
            <div class="nav-game-title">${copy.shortTitle}</div>
            <div class="nav-game-sub">${copy.subtitle}</div>
          </div>
        </a>
      `;
    }).join('');

    const countBadges = document.querySelectorAll('[data-playable-count]');
    const playableCount = CATALOG_ITEMS.filter(i => i.kind === 'game').length;
    countBadges.forEach(el => { el.textContent = String(playableCount); });
  }

  function renderRoster(basePrefix, activeFilter, query) {
    const gridHost = document.getElementById('games-roster-grid');
    const indexHost = document.getElementById('games-index-list');
    const emptyEl = document.getElementById('catalog-empty');
    if (!gridHost && !indexHost) return;

    const q = (query || '').trim().toLowerCase();
    const matched = CATALOG_ITEMS.filter(item => {
      const matchTag = !activeFilter || activeFilter === 'all' || item.tags.includes(activeFilter);
      const copy = item[currentLang];
      const hay = `${item.keywords} ${copy.title} ${copy.subtitle} ${copy.summary} ${copy.genre}`.toLowerCase();
      const matchQuery = !q || hay.includes(q);
      return matchTag && matchQuery;
    });

    if (gridHost) {
      gridHost.innerHTML = matched.map(item => {
        const copy = item[currentLang];
        const href = item.external ? item.pagePath : `${basePrefix}${item.pagePath}`;
        const targetAttr = item.external ? ' target="_blank" rel="noopener"' : '';
        const coverSrc = currentLang === 'ko' ? item.coverKo : item.coverEn;
        const isLive = Boolean(item.released);
        const mediaInner = coverSrc
          ? `<img src="${basePrefix}${coverSrc}" alt="${copy.title}" loading="lazy">`
          : `<div class="roster-lab-art"><strong>JR GAMES R&amp;D LAB</strong><span>${copy.subtitle}</span></div>`;
        const iconInner = item.iconPath
          ? `<img src="${basePrefix}${item.iconPath}" alt="">`
          : `<div class="roster-head-badge">LAB</div>`;

        const secondaryBtns = item.kind === 'game'
          ? `
            <button type="button" class="btn btn-ghost" data-quick-peek="${item.slug}">${currentLang === 'ko' ? '미리보기' : 'Quick Peek'}</button>
            <a class="btn btn-ghost btn-store" data-live="${isLive}" href="${isLive ? storeUrlFor(item) : '#install-' + item.slug}" data-store-game="${item.slug}"${isLive ? ' target="_blank" rel="noopener"' : ''}>${
              isLive
                ? (currentLang === 'ko' ? '다운로드 ↗' : 'App Store ↗')
                : (currentLang === 'ko' ? 'App Store 안내' : 'App Store')
            }</a>
          `
          : `<button type="button" class="btn btn-ghost" data-quick-peek="${item.slug}">${currentLang === 'ko' ? '로드맵 보기' : 'Pipeline Info'}</button>`;

        return `
          <article class="roster-card" data-game-card="${item.slug}">
            <a class="roster-media" href="${href}"${targetAttr}>
              ${mediaInner}
              <div class="roster-media-overlay">
                <span class="roster-code">${item.code}</span>
                <span class="status-chip ${item.kind === 'pipeline' ? 'chip-lab' : ''}" data-live="${isLive}" data-status-game="${item.slug}">${statusLabelFor(item)}</span>
              </div>
            </a>
            <div class="roster-body">
              <div class="roster-head">
                ${iconInner}
                <div>
                  <div class="roster-genre">${copy.genre}</div>
                  <h3><a href="${href}"${targetAttr}>${copy.title}</a></h3>
                </div>
              </div>
              <p class="roster-desc">${copy.cardDesc}</p>
              <div class="roster-specs">
                ${copy.specPairs.map(([k, v]) => `<div class="roster-spec"><small>${k}</small><strong>${v}</strong></div>`).join('')}
              </div>
              <div class="roster-actions">
                <a class="btn btn-primary" href="${href}"${targetAttr}>${copy.ctaExplore}</a>
                ${secondaryBtns}
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    if (indexHost) {
      const headerHtml = `
        <div class="index-row index-header">
          <div>${currentLang === 'ko' ? '코드' : 'INDEX'}</div>
          <div>${currentLang === 'ko' ? '타이틀' : 'TITLE'}</div>
          <div>${currentLang === 'ko' ? '장르 · 조작' : 'GENRE &amp; INPUT'}</div>
          <div class="hide-tablet">${currentLang === 'ko' ? '월드 규모' : 'WORLDS &amp; CONTENT'}</div>
          <div class="hide-tablet">${currentLang === 'ko' ? '이용 방식' : 'ACCESS MODEL'}</div>
          <div>${currentLang === 'ko' ? '탐색' : 'ACTION'}</div>
        </div>
      `;
      const rowsHtml = matched.map(item => {
        const copy = item[currentLang];
        const href = item.external ? item.pagePath : `${basePrefix}${item.pagePath}`;
        const targetAttr = item.external ? ' target="_blank" rel="noopener"' : '';
        const iconInner = item.iconPath
          ? `<img src="${basePrefix}${item.iconPath}" alt="">`
          : `<div class="dock-tab-badge">LAB</div>`;
        return `
          <div class="index-row">
            <div class="index-code">${item.code}</div>
            <div class="index-title-cell">
              ${iconInner}
              <div>
                <strong><a href="${href}"${targetAttr}>${copy.title}</a></strong>
                <span>${copy.subtitle}</span>
              </div>
            </div>
            <div class="index-cell">${copy.specPairs[0][1]}</div>
            <div class="index-cell hide-tablet">${copy.specPairs[1][1]}</div>
            <div class="index-cell hide-tablet">${copy.specPairs[3][1]}</div>
            <div><a class="btn btn-ghost btn-sm" href="${href}"${targetAttr}>${copy.ctaExplore}</a></div>
          </div>
        `;
      }).join('');
      indexHost.innerHTML = headerHtml + rowsHtml;
    }

    if (emptyEl) emptyEl.hidden = matched.length > 0;
  }

  function renderMoreGamesShelf(basePrefix) {
    const shelf = document.getElementById('more-from-jrgames');
    if (!shelf) return;
    const currentSlug = shelf.dataset.currentGame || '';
    const others = CATALOG_ITEMS.filter(item => item.slug !== currentSlug);
    shelf.innerHTML = others.map(item => {
      const copy = item[currentLang];
      const href = item.external ? item.pagePath : `${basePrefix}${item.pagePath}`;
      const targetAttr = item.external ? ' target="_blank" rel="noopener"' : '';
      const iconInner = item.iconPath
        ? `<img src="${basePrefix}${item.iconPath}" alt="">`
        : `<div class="dock-tab-badge">LAB</div>`;
      return `
        <a class="nav-game-item" href="${href}"${targetAttr} style="padding:16px 18px">
          ${iconInner}
          <div style="flex:1">
            <div class="nav-game-code">${item.code} · ${copy.genre}</div>
            <div class="nav-game-title" style="font-size:16px;margin-top:2px">${copy.title}</div>
            <div class="nav-game-sub" style="margin-top:3px">${copy.subtitle}</div>
          </div>
          <span style="font:800 13px/1 var(--font-mono);color:var(--accent-gold)">→</span>
        </a>
      `;
    }).join('');
  }

  let activeFilterState = 'all';
  let activeSearchQuery = '';

  function applyLanguage(lang, persistExplicit) {
    currentLang = lang === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = currentLang;
    if (persistExplicit) {
      try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch (_) {}
    }

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.langBtn === currentLang ? 'true' : 'false');
    });

    document.querySelectorAll('[data-en]').forEach(el => {
      const val = currentLang === 'ko' ? el.getAttribute('data-ko') : el.getAttribute('data-en');
      if (val !== null) {
        if (el.tagName === 'INPUT') {
          el.placeholder = val;
        } else {
          el.innerHTML = val;
        }
      }
    });

    document.querySelectorAll('[data-img-en]').forEach(img => {
      const src = currentLang === 'ko' ? img.getAttribute('data-img-ko') : img.getAttribute('data-img-en');
      if (src) img.src = src;
    });

    const basePrefix = (document.body && document.body.dataset.base) || './';
    renderNavDrawer(basePrefix);
    renderRoster(basePrefix, activeFilterState, activeSearchQuery);
    renderMoreGamesShelf(basePrefix);
    refreshStoreButtons();
  }

  function refreshStoreButtons() {
    CATALOG_ITEMS.forEach(game => {
      if (game.kind !== 'game') return;
      const isLive = Boolean(game.released);
      const url = storeUrlFor(game);

      document.querySelectorAll(`[data-store-game="${game.slug}"]`).forEach(el => {
        el.dataset.live = isLive ? 'true' : 'false';
        if (isLive) {
          el.href = url;
          el.target = '_blank';
          el.rel = 'noopener';
          el.textContent = currentLang === 'ko' ? 'App Store 다운로드 ↗' : 'Download on App Store ↗';
        } else {
          el.href = '#install-' + game.slug;
          el.removeAttribute('target');
          el.textContent = currentLang === 'ko' ? 'App Store · 출시 예정' : 'App Store · Coming Soon';
        }
      });

      document.querySelectorAll(`[data-status-game="${game.slug}"]`).forEach(el => {
        el.dataset.live = isLive ? 'true' : 'false';
        el.textContent = statusLabelFor(game);
      });
    });
  }

  // Modal controller (Quick Peek & Pre-Release Install Sheet)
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
    if (e.key === 'Escape') {
      closeModal();
      const drawer = document.getElementById('nav-games-drawer');
      const btn = document.getElementById('nav-games-btn');
      if (drawer && !drawer.hidden) {
        drawer.hidden = true;
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  function showInstallSheet(slug) {
    const g = GAMES_REGISTRY[slug];
    if (!g || g.kind !== 'game') return;
    const copy = g[currentLang];
    const url = storeUrlFor(g);
    const title = currentLang === 'ko' ? 'App Store 출시 및 설치 페이지 안내' : 'App Store Release & Install Page';
    const desc = currentLang === 'ko'
      ? '현재 App Store 최종 출시 준비 단계(Pre-Release)입니다. 정식 출시 즉시 아래 공식 App Store 링크와 JR Games의 모든 설치 버튼이 즉시 다운로드 페이지로 자동 전환됩니다.'
      : 'This title is in final App Store pre-release preparation. As soon as it goes live on the App Store, every install button on JR Games automatically switches to the live download link.';
    const notifyLbl = currentLang === 'ko' ? '출시 알림 받기 (Studio Notes) ↗' : 'Get Launch Alert (Studio Notes) ↗';
    const storeLbl = currentLang === 'ko' ? '공식 App Store 링크 ↗' : 'Official App Store Link ↗';

    openModal(`
      <div class="modal-top">
        <span class="section-kicker">${title}</span>
        <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
      </div>
      <h3 style="margin:0 0 6px;font-size:25px;font-weight:900;color:var(--chalk)">${copy.title}</h3>
      <p style="margin:0 0 14px;color:var(--accent-gold);font-weight:700">${copy.subtitle}</p>
      <p style="margin:0 0 16px;color:var(--muted)">${desc}</p>
      <div style="padding:13px 16px;border-radius:12px;background:rgba(0,0,0,0.38);border:1px solid var(--line);margin-bottom:18px;font:600 13px/1.5 var(--font-mono);word-break:break-all;color:var(--accent-lime)">
        ${url}
      </div>
      <p style="margin:0 0 22px;font-size:14.5px;color:var(--ink)">${copy.freeNote}</p>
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
    const pageHref = g.external ? g.pagePath : `${basePrefix}${g.pagePath}`;
    const targetAttr = g.external ? ' target="_blank" rel="noopener"' : '';
    const shots = currentLang === 'ko' ? (g.shotsKo || []) : (g.shotsEn || []);
    const iconHtml = g.iconPath
      ? `<img src="${basePrefix}${g.iconPath}" alt="" style="width:60px;height:60px;border-radius:15px;border:1.5px solid rgba(255,255,255,0.4)">`
      : `<div class="roster-head-badge" style="width:60px;height:60px">LAB</div>`;

    openModal(`
      <div class="modal-top">
        <span class="section-kicker">${g.code} · ${currentLang === 'ko' ? 'QUICK PEEK 미리보기' : 'GAME INSPECTOR · QUICK PEEK'}</span>
        <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
      </div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
        ${iconHtml}
        <div>
          <h3 style="margin:0;font-size:23px;font-weight:900;color:var(--chalk)">${copy.title}</h3>
          <div style="color:var(--accent-gold);font-weight:700;font-size:14px">${copy.subtitle}</div>
        </div>
      </div>
      <p style="margin:0 0 16px;color:var(--muted)">${copy.summary}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:16px">
        ${copy.specs.map(sp => `<div style="padding:10px 14px;border-radius:12px;background:rgba(244,236,218,0.04);border:1px solid var(--line);font-weight:700;font-size:13px;color:var(--chalk)">${sp}</div>`).join('')}
      </div>
      ${shots.length ? `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
          ${shots.map(src => `<img src="${basePrefix}${src}" alt="" style="width:100%;height:190px;object-fit:cover;border-radius:14px;border:1px solid var(--line-strong)">`).join('')}
        </div>
      ` : `<p style="margin:0 0 20px;font-size:14px;color:var(--ink)">${copy.freeNote}</p>`}
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-primary" href="${pageHref}"${targetAttr}>${copy.ctaExplore}</a>
        ${g.kind === 'game' ? `
          <a class="btn btn-ghost" href="${g.released ? storeUrlFor(g) : '#install'}" data-modal-install="${slug}"${g.released ? ' target="_blank" rel="noopener"' : ''}>${
            g.released
              ? (currentLang === 'ko' ? 'App Store 다운로드 ↗' : 'Download on App Store ↗')
              : (currentLang === 'ko' ? 'App Store 설치 안내' : 'App Store Install Info')
          }</a>
        ` : ''}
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

  document.addEventListener('DOMContentLoaded', () => {
    const basePrefix = document.body.dataset.base || './';

    // Explicit language buttons
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn, true));
    });

    // Event delegation for dynamically rendered store & quick-peek buttons
    document.body.addEventListener('click', e => {
      const storeBtn = e.target.closest('[data-store-game]');
      if (storeBtn) {
        const slug = storeBtn.dataset.storeGame;
        const g = GAMES_REGISTRY[slug];
        if (g && g.kind === 'game' && !g.released) {
          e.preventDefault();
          showInstallSheet(slug);
        }
        return;
      }
      const peekBtn = e.target.closest('[data-quick-peek]');
      if (peekBtn) {
        e.preventDefault();
        showQuickPeek(peekBtn.dataset.quickPeek, basePrefix);
      }
    });

    // Navigation Games Quick-Jump Drawer
    const navBtn = document.getElementById('nav-games-btn');
    const navDrawer = document.getElementById('nav-games-drawer');
    if (navBtn && navDrawer) {
      navBtn.addEventListener('click', e => {
        e.stopPropagation();
        const willOpen = navDrawer.hidden;
        navDrawer.hidden = !willOpen;
        navBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
      document.addEventListener('click', e => {
        if (!navDrawer.hidden && !navDrawer.contains(e.target) && e.target !== navBtn) {
          navDrawer.hidden = true;
          navBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Featured Hero Stage Carousel / Switcher
    const heroShell = document.querySelector('[data-hero-stage]');
    if (heroShell) {
      const slides = Array.from(heroShell.querySelectorAll('[data-hero-slide]'));
      const dockTabs = Array.from(heroShell.querySelectorAll('[data-hero-tab]'));
      const prevBtn = heroShell.querySelector('[data-hero-prev]');
      const nextBtn = heroShell.querySelector('[data-hero-next]');
      let activeIdx = 0;
      let timerId = null;

      function activateSlide(idx) {
        if (!slides.length) return;
        activeIdx = (idx + slides.length) % slides.length;
        slides.forEach((sl, i) => { sl.hidden = i !== activeIdx; });
        dockTabs.forEach((tb, i) => { tb.setAttribute('aria-selected', i === activeIdx ? 'true' : 'false'); });
      }

      function startAutoCycle() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        stopAutoCycle();
        timerId = window.setInterval(() => activateSlide(activeIdx + 1), 7500);
      }

      function stopAutoCycle() {
        if (timerId) {
          window.clearInterval(timerId);
          timerId = null;
        }
      }

      dockTabs.forEach((tb, i) => {
        tb.addEventListener('click', () => {
          activateSlide(i);
          startAutoCycle();
        });
      });
      if (prevBtn) prevBtn.addEventListener('click', () => { activateSlide(activeIdx - 1); startAutoCycle(); });
      if (nextBtn) nextBtn.addEventListener('click', () => { activateSlide(activeIdx + 1); startAutoCycle(); });
      heroShell.addEventListener('mouseenter', stopAutoCycle);
      heroShell.addEventListener('mouseleave', startAutoCycle);
      heroShell.addEventListener('focusin', stopAutoCycle);
      heroShell.addEventListener('focusout', startAutoCycle);
      startAutoCycle();
    }

    // Catalog Filter Pills, Live Search & Grid/Index View Toggle
    const filterBtns = document.querySelectorAll('[data-filter]');
    const searchInput = document.getElementById('game-search');
    const viewBtns = document.querySelectorAll('[data-view-mode]');
    const gridHost = document.getElementById('games-roster-grid');
    const indexHost = document.getElementById('games-index-list');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilterState = btn.dataset.filter;
        filterBtns.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        renderRoster(basePrefix, activeFilterState, activeSearchQuery);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        activeSearchQuery = searchInput.value;
        renderRoster(basePrefix, activeFilterState, activeSearchQuery);
      });
    }

    viewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.viewMode;
        viewBtns.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        if (gridHost && indexHost) {
          gridHost.hidden = mode !== 'grid';
          indexHost.hidden = mode !== 'index';
        }
      });
    });

    // Interactive World / District Tabs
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

    // Apply initial language (strictly English unless ?lang=ko or explicit prior click)
    applyLanguage(currentLang, false);

    // Live Apple App Store Lookup auto-activation for all registered App Store IDs
    const appGames = CATALOG_ITEMS.filter(i => i.kind === 'game' && i.appId);
    if (appGames.length) {
      const idMap = {};
      appGames.forEach(g => { idMap[String(g.appId)] = g.slug; });
      const cb = '__jrGamesLiveLookup_' + Math.floor(Math.random() * 1e6);
      window[cb] = function (payload) {
        try {
          if (payload && Array.isArray(payload.results)) {
            let changed = false;
            payload.results.forEach(item => {
              const slug = idMap[String(item.trackId || '')];
              if (slug && GAMES_REGISTRY[slug]) {
                GAMES_REGISTRY[slug].released = true;
                if (item.trackViewUrl) GAMES_REGISTRY[slug].liveUrl = item.trackViewUrl;
                changed = true;
              }
            });
            if (changed) {
              renderRoster(basePrefix, activeFilterState, activeSearchQuery);
              refreshStoreButtons();
            }
          }
        } finally {
          delete window[cb];
        }
      };
      const sc = document.createElement('script');
      sc.src = `https://itunes.apple.com/lookup?id=${appGames.map(g => g.appId).join(',')}&callback=${cb}`;
      sc.async = true;
      sc.onerror = function () { delete window[cb]; };
      document.head.appendChild(sc);
    }
  });
})();
