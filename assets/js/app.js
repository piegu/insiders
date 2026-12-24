    // ÉTAT DE L'INTERFACE & YOUTUBE MAPPING
    // =========================================================================
    const EPISODE_YOUTUBE = {
      1: { id: '9Lj1GbOhiM4', url: 'https://www.youtube.com/watch?v=9Lj1GbOhiM4&list=PLWOBH7lXDKns&index=6' },
      2: { id: 'GrUeaIL_D4c', url: 'https://www.youtube.com/watch?v=GrUeaIL_D4c&list=PLWOBH7lXDKns&index=5' },
      3: { id: 'qcy23O6D5_w', url: 'https://www.youtube.com/watch?v=qcy23O6D5_w&list=PLWOBH7lXDKns&index=4' },
      4: { id: 'g-Q29MjfSzI', url: 'https://www.youtube.com/watch?v=g-Q29MjfSzI&list=PLWOBH7lXDKns&index=3' },
      5: { id: 'hX4KUNTl9gY', url: 'https://www.youtube.com/watch?v=hX4KUNTl9gY&list=PLWOBH7lXDKns&index=2' },
      6: { id: 'jRnnzd_s3d0', url: 'https://www.youtube.com/watch?v=jRnnzd_s3d0&list=PLWOBH7lXDKns&index=1' }
    };

    const MAIN_TABS = ['overview', 'explorer', 'brazil', 'france', 'factcheck', 'directory', 'glossary'];

    const state = {
      activeTab: 'overview',
      selectedEpisode: 1,
      chartMode: 'revenue',
      fcEpisode: 'all',
      fcTopic: 'all',
      dirType: 'all',
      dirLetter: null,
      glossaryCat: 'all',
      lastFormattedContactMsg: ''
    };

    let macroChartInstance = null;
    let brazilUsageChartInstance = null;

    function getYoutubeInfo(ep) {
      if (EPISODE_YOUTUBE[ep.id]) return EPISODE_YOUTUBE[ep.id];
      const m = String(ep.ytRef || '').match(/[?&]v=([A-Za-z0-9_-]{11})/);
      const id = m ? m[1] : '';
      return { id, url: id ? 'https://www.youtube.com/watch?v=' + id + '&list=PLWOBH7lXDKns' : 'https://www.youtube.com/@siliconcarnepod' };
    }

    function scrollToElement(id) {
      const el = document.getElementById(id);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    // =========================================================================
    // NAVIGATION PRINCIPALE PAR ONGLETS (WAI-ARIA TABS)
    // =========================================================================
    function switchMainTab(tabId, opts) {
      const options = Object.assign({ resetFactCheck: false, scrollToTabs: true }, opts || {});
      if (!MAIN_TABS.includes(tabId)) return;

      state.activeTab = tabId;

      if (tabId === 'factcheck' && options.resetFactCheck) {
        state.fcEpisode = 'all';
        state.fcTopic = 'all';
        renderFactCheckFilters();
        renderFactChecks();
      }

      MAIN_TABS.forEach(t => {
        const btn = document.getElementById('tab-' + t);
        const panel = document.getElementById('panel-' + t);
        const isActive = t === tabId;
        if (btn) {
          btn.setAttribute('aria-selected', String(isActive));
          btn.setAttribute('tabindex', isActive ? '0' : '-1');
        }
        if (panel) {
          if (isActive) {
            panel.removeAttribute('hidden');
          } else {
            panel.setAttribute('hidden', '');
          }
        }
      });

      document.querySelectorAll('[data-drawer-tab]').forEach(el => {
        el.classList.toggle('is-active', el.getAttribute('data-drawer-tab') === tabId);
      });

      if (tabId === 'explorer') {
        requestAnimationFrame(() => {
          renderChart();
        });
      }

      if (options.scrollToTabs) {
        scrollToElement('main-tabs-nav');
      }
    }

    // Clavier WAI-ARIA sur la barre d'onglets (Flèches, Home, End)
    function setupTablistKeyboard() {
      const tablist = document.querySelector('.main-tablist');
      if (!tablist) return;
      tablist.addEventListener('keydown', function (e) {
        const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
        const idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;

        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;

        if (nextIdx !== null) {
          e.preventDefault();
          const targetTab = tabs[nextIdx];
          const tabId = targetTab.getAttribute('data-tab');
          switchMainTab(tabId, { resetFactCheck: tabId === 'factcheck', scrollToTabs: false });
          targetTab.focus();
        }
      });
    }

    // =========================================================================
    // MENU HAMBURGER 3 LIGNES & TIROIR
    // =========================================================================
    function openDrawer() {
      const drawer = document.getElementById('nav-drawer');
      const backdrop = document.getElementById('drawer-backdrop');
      const toggle = document.getElementById('menu-toggle');
      const closeBtn = document.getElementById('drawer-close-btn');
      if (!drawer || !backdrop || !toggle) return;

      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Fermer le menu de navigation');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      const drawer = document.getElementById('nav-drawer');
      const backdrop = document.getElementById('drawer-backdrop');
      const toggle = document.getElementById('menu-toggle');
      if (!drawer || !backdrop || !toggle) return;

      const wasOpen = drawer.classList.contains('is-open');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu de navigation');
      document.body.style.overflow = '';
      if (wasOpen) toggle.focus();
    }

    function toggleDrawer() {
      const drawer = document.getElementById('nav-drawer');
      if (drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    }

    function navigateFromDrawer(tabId) {
      closeDrawer();
      switchMainTab(tabId, {
        resetFactCheck: tabId === 'factcheck',
        scrollToTabs: true
      });
    }

    function openEpisodeFromDrawer(epId) {
      closeDrawer();
      selectEpisode(epId, true);
    }

    // =========================================================================
    // RENDU DU CARROUSEL VISUEL (ÉPISODES 1–6 · SÉRIE INTÉGRALE)
    // =========================================================================
    function getEpisodeSvg(epId) {
      const icons = {
        1: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="26" stroke="var(--terracotta)" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="32" cy="32" r="10" fill="var(--terracotta-container)" stroke="var(--terracotta)" stroke-width="2.5"/><path d="M12 46L24 34L34 40L52 20" stroke="var(--petrol)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        2: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="24" cy="32" r="14" stroke="var(--terracotta)" stroke-width="2.5"/><circle cx="40" cy="32" r="14" stroke="var(--amber)" stroke-width="2.5"/><path d="M24 18C32 12 42 16 46 24" stroke="var(--sage)" stroke-width="2.5" stroke-linecap="round"/></svg>',
        3: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="14" y="28" width="36" height="22" rx="4" stroke="var(--slate)" stroke-width="2.5"/><path d="M20 28L32 14L44 28" stroke="var(--terracotta)" stroke-width="2.5" stroke-linejoin="round"/><line x1="24" y1="36" x2="24" y2="44" stroke="var(--slate)" stroke-width="2.5"/><line x1="32" y1="36" x2="32" y2="44" stroke="var(--slate)" stroke-width="2.5"/><line x1="40" y1="36" x2="40" y2="44" stroke="var(--slate)" stroke-width="2.5"/></svg>',
        4: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="16" y="16" width="32" height="32" rx="8" stroke="var(--amber)" stroke-width="2.5"/><circle cx="32" cy="32" r="8" fill="var(--amber-container)" stroke="var(--terracotta)" stroke-width="2.5"/><path d="M32 8V16M32 48V56M8 32H16M48 32H56" stroke="var(--petrol)" stroke-width="2.5" stroke-linecap="round"/></svg>',
        5: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 10L50 18V32C50 44 42 52 32 56C22 52 14 44 14 32V18L32 10Z" fill="var(--sage-container)" stroke="var(--sage)" stroke-width="2.5"/><path d="M24 32L30 38L41 26" stroke="var(--sage)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        6: '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="22" stroke="var(--petrol)" stroke-width="2.5"/><polygon points="32,16 38,32 32,48 26,32" fill="var(--terracotta-container)" stroke="var(--terracotta)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="32" cy="32" r="3.5" fill="var(--terracotta)"/></svg>'
      };
      return icons[epId] || '';
    }

    function renderCarousel() {
      const track = document.getElementById('carousel-track');
      if (!track) return;

      const cardsHtml = EPISODES.map(ep => {
        const isSelected = ep.id === state.selectedEpisode;
        const yt = getYoutubeInfo(ep);
        return `
          <article class="ep-slide ep-slide-card ${isSelected ? 'is-selected' : ''}" data-ep="${ep.id}" tabindex="0" aria-label="Sélectionner l'épisode ${ep.id} : ${ep.shortTitle}" aria-current="${isSelected ? 'true' : 'false'}">
            <div class="ep-visual">
              <span class="ep-num-big">${ep.code}</span>
              ${getEpisodeSvg(ep.id)}
            </div>
            <div class="ep-meta-row">
              <span class="badge badge-terracotta">${ep.duration}</span>
              <span>${ep.views}</span>
            </div>
            <h3 class="ep-slide-title">${ep.shortTitle}</h3>
            <p class="ep-slide-hook">${ep.hook}</p>
            <div class="ep-slide-actions">
              <button type="button" class="ep-open-btn" onclick="selectEpisode(${ep.id}, true)">
                <span>${isSelected ? 'Ouvrir Ép. ' + ep.id : 'Explorer l\'épisode'}</span>
                <span aria-hidden="true">→</span>
              </button>
              <a class="ep-yt-mini-link" href="${yt.url}" target="_blank" rel="noopener noreferrer" aria-label="Regarder l'épisode ${ep.id} sur YouTube (nouvel onglet)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="4" fill="#d70100"/><path d="M10 9.2L15.6 12L10 14.8V9.2Z" fill="#FFFFFF"/></svg>
                <span>YouTube</span>
              </a>
            </div>
          </article>
        `;
      }).join('');

      track.innerHTML = cardsHtml;
    }

    // Toute la carte d'épisode (« Parcours des épisodes ») est cliquable à la souris et au clavier.
    function setupCarouselCardSelection() {
      const track = document.getElementById('carousel-track');
      if (!track || track.dataset.cardSelection === '1') return;
      track.dataset.cardSelection = '1';
      track.addEventListener('click', function (e) {
        if (e.target.closest('a, button')) return; // le bouton et le lien YouTube gardent leur propre action
        const card = e.target.closest('.ep-slide[data-ep]');
        if (!card || !track.contains(card)) return;
        if (window.getSelection && String(window.getSelection()).length > 0) return; // sélection de texte
        selectCarouselEpisode(Number(card.getAttribute('data-ep')));
      });
      track.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.ep-slide[data-ep]');
        if (!card || e.target !== card) return;
        e.preventDefault();
        selectCarouselEpisode(Number(card.getAttribute('data-ep')));
      });
    }

    function scrollCarousel(direction) {
      const track = document.getElementById('carousel-track');
      if (!track) return;
      if (typeof track.scrollBy === 'function') {
        track.scrollBy({ left: direction * 360, behavior: 'smooth' });
      } else {
        track.scrollLeft = (track.scrollLeft || 0) + direction * 360;
      }
    }

    // =========================================================================
    // EXPLORATEUR D'ÉPISODES (1 À 6) + EMBED YOUTUBE + LIEN FACT-CHECKING CIBLÉ
    // =========================================================================
    function renderEpisodeTabs() {
      const container = document.getElementById('episode-tabs');
      if (!container) return;
      container.innerHTML = EPISODES.map(ep => `
        <button
          type="button"
          role="tab"
          aria-selected="${ep.id === state.selectedEpisode}"
          class="pill-tab ${ep.id === state.selectedEpisode ? 'is-active' : ''}"
          onclick="selectEpisode(${ep.id}, false)"
        >
          Ép. ${ep.id} · ${ep.shortTitle}
        </button>
      `).join('');

      document.querySelectorAll('[data-drawer-ep]').forEach(btn => {
        btn.classList.toggle('is-active', Number(btn.getAttribute('data-drawer-ep')) === state.selectedEpisode);
      });
    }

    function renderEpisodeExplorer() {
      const container = document.getElementById('episode-explorer-body');
      if (!container) return;
      const ep = EPISODES.find(e => e.id === state.selectedEpisode) || EPISODES[0];
      const yt = getYoutubeInfo(ep);
      const epFcCount = FACT_CHECKS.filter(fc => fc.episode === ep.id).length;

      const thesesHtml = ep.theses.map((t, idx) => `
        <li class="thesis-item">
          <span class="thesis-num">${idx + 1}</span>
          <div class="thesis-text">
            <strong>${t.title}</strong>
            <span>${t.desc}</span>
          </div>
        </li>
      `).join('');

      const businessHtml = ep.business.map(b => `
        <li><strong>${b.title} :</strong> ${b.desc}</li>
      `).join('');

      const governanceHtml = ep.governance.map(g => `
        <li><strong>${g.title} :</strong> ${g.desc}</li>
      `).join('');

      const verbatimsHtml = ep.verbatims.map(v => `
        <article class="verbatim-card">
          <p class="verbatim-quote">« ${v.quote} »</p>
          <div class="verbatim-author">
            <span class="verbatim-name">${v.author}</span>
            <span class="verbatim-context">${v.context}</span>
          </div>
        </article>
      `).join('');

      const brEp = (typeof BRAZIL_MIRROR !== 'undefined' && BRAZIL_MIRROR.episodes)
        ? BRAZIL_MIRROR.episodes.find(b => b.id === ep.id)
        : null;
      const viewMode = state.episodeViewMode || 'both';
      const showSv = viewMode === 'both' || viewMode === 'sv';
      const showBr = viewMode === 'both' || viewMode === 'brazil';

      const brThesesHtml = brEp ? brEp.theses.map(t => {
        const badgeClass = t.statusKey === 'exists'
          ? 'br-status-exists'
          : (t.statusKey === 'absent' ? 'br-status-absent' : 'br-status-different');
        return `
          <li class="ep-brazil-item">
            <div class="ep-brazil-item-head">
              <span class="ep-brazil-item-title">${t.num}. ${t.title}</span>
              <span class="br-status-badge ${badgeClass}">${t.statusLabel}</span>
            </div>
            <p class="ep-brazil-sv"><strong>Silicon Valley (Ép. ${ep.id}) :</strong> ${t.svHtml}</p>
            <p class="ep-brazil-br"><strong>Au Brésil (Pierre, Brasília) :</strong> ${t.brHtml}</p>
          </li>
        `;
      }).join('') : '';

      const brBizHtml = (brEp && brEp.business && brEp.business.length)
        ? `<div class="br-note-box"><strong>Opportunités IA au Brésil (Ép. ${ep.id}) :</strong><ul class="br-edu-list">${brEp.business.map(x => '<li>' + x + '</li>').join('')}</ul></div>`
        : '';

      const brBonusHtml = (brEp && brEp.bonusItems && brEp.bonusItems.length)
        ? `<aside class="ep-brazil-bonus"><div class="ep-brazil-bonus-title">${brEp.bonusTitle}</div>${brEp.bonusItems.map(x => '<p style="margin:0.25rem 0 0;">' + x + '</p>').join('')}</aside>`
        : '';

      const brCardHtml = (showBr && brEp) ? `
        <article class="card ep-brazil-card" aria-label="Miroir Brésil de l'épisode ${ep.id}">
          <div class="explorer-header-row">
            <div>
              <span class="badge badge-sage">Miroir Brésil · Le regard de Pierre (Brasília)</span>
              <h4 style="margin: 0.4rem 0 0; font-family: var(--font-headline); font-size: 1.25rem;">En miroir de l'Épisode ${ep.id} : ce qui se passe au Brésil</h4>
            </div>
            <button type="button" class="ep-fc-cta-btn" onclick="switchMainTab('brazil', { scrollToTabs: true })">
              <span>Dossier complet Miroir Brésil</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <ul class="ep-brazil-list">${brThesesHtml}</ul>
          ${brBizHtml}
          ${brBonusHtml}
        </article>
      ` : '';

      container.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div class="ep-view-switcher" role="group" aria-label="Mode d'affichage de l'épisode">
            <span class="ep-view-switcher-label">Point de vue affiché pour l'Épisode ${ep.id} :</span>
            <div class="ep-view-pills">
              <button type="button" class="ep-view-pill ${viewMode === 'both' ? 'is-active' : ''}" data-ep-view="both" aria-pressed="${viewMode === 'both'}" onclick="setEpisodeViewMode('both')">Vue complète (SV + Brésil)</button>
              <button type="button" class="ep-view-pill ${viewMode === 'sv' ? 'is-active' : ''}" data-ep-view="sv" aria-pressed="${viewMode === 'sv'}" onclick="setEpisodeViewMode('sv')">Silicon Valley (Ép. ${ep.id})</button>
              <button type="button" class="ep-view-pill ${viewMode === 'brazil' ? 'is-active' : ''}" data-ep-view="brazil" aria-pressed="${viewMode === 'brazil'}" onclick="setEpisodeViewMode('brazil')">Miroir Brésil (Pierre)</button>
            </div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-lg); ${!showSv ? 'grid-column: 1 / -1;' : ''}">
          <article class="card card-terracotta-accent">
            <div class="explorer-header-row">
              <span class="badge badge-terracotta">Dans le documentaire · ${ep.code} (${ep.duration})</span>
              <a class="yt-external-btn" href="${yt.url}" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="4" fill="#d70100"/><path d="M10 9.2L15.6 12L10 14.8V9.2Z" fill="#FFFFFF"/></svg>
                <span>Regarder sur YouTube</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
            <h3 class="explorer-title">${ep.title}</h3>
            <p style="margin: 0; color: var(--on-surface-variant);">${ep.pitch}</p>
            <div style="font-size: 0.85rem; color: var(--on-surface-variant);">
              <strong>Réalisation &amp; animation :</strong> ${ep.hosts} · <strong>Audience :</strong> ${ep.views}
            </div>
          </article>

          ${showSv ? `
          <!-- Lecteur YouTube intégré 16:9 -->
          <article class="yt-player-card" aria-label="Lecteur vidéo de l'épisode ${ep.id}">
            <div class="explorer-header-row">
              <h4 style="margin: 0; font-family: var(--font-headline); font-size: 1.12rem;">Visionner l'épisode ${ep.id} directement sur cette page</h4>
              <span class="badge badge-slate">YouTube · 16:9</span>
            </div>
            <div class="yt-embed-wrap">
              <iframe
                src="https://www.youtube-nocookie.com/embed/${yt.id}?list=PLWOBH7lXDKns&amp;rel=0"
                title="${ep.title}"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                referrerpolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
            <div class="yt-actions-bar">
              <a class="yt-external-btn" href="${yt.url}" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="4" fill="#d70100"/><path d="M10 9.2L15.6 12L10 14.8V9.2Z" fill="#FFFFFF"/></svg>
                <span>Ouvrir la vidéo sur YouTube (nouvel onglet)</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
              <button type="button" class="copy-btn" onclick="copyText('${yt.url}', this)">
                <span>Copier le lien YouTube</span>
              </button>
            </div>
          </article>

          <aside class="ep-fc-cta-box" aria-label="Fact-checking dédié à l'épisode ${ep.id}">
            <div class="ep-fc-cta-copy">
              <h4 class="ep-fc-cta-title">Fact-Checking de l'Épisode ${ep.id}</h4>
              <p class="ep-fc-cta-desc">Confrontez directement les affirmations de cet épisode aux études scientifiques (${epFcCount} fiches vérifiées).</p>
            </div>
            <button type="button" id="ep-goto-fc-btn" class="ep-fc-cta-btn" onclick="openFactCheckForEpisode(${ep.id})">
              <span>Voir le Fact-Checking · Ép. ${ep.id}</span>
              <span aria-hidden="true">→</span>
            </button>
          </aside>

          <article class="card">
            <div class="explorer-header-row">
              <h4 style="margin: 0; font-family: var(--font-headline); font-size: 1.2rem;">Les 5 thèses majeures de l'épisode</h4>
              <span class="badge badge-terracotta">Synthèse vidéo</span>
            </div>
            <ol class="thesis-list">${thesesHtml}</ol>
          </article>
          ` : ''}

          ${brCardHtml}

          ${showSv ? `
          <article class="card">
            <div class="explorer-header-row">
              <h4 style="margin: 0; font-family: var(--font-headline); font-size: 1.2rem;">Verbatims &amp; citations marquantes</h4>
              <span class="badge badge-terracotta">Parole directe</span>
            </div>
            <div class="verbatims-grid">${verbatimsHtml}</div>
          </article>
          ` : ''}
        </div>

        ${showSv ? `
        <div style="display: flex; flex-direction: column; gap: var(--space-lg);">
          <article class="card card-compact card-amber-accent">
            <div class="explorer-header-row">
              <h4 style="margin: 0; font-family: var(--font-headline); font-size: 1.15rem;">Opportunités business &amp; startups</h4>
              <span class="badge badge-amber">Ambre · Business</span>
            </div>
            <ul class="bullet-stack">${businessHtml}</ul>
          </article>

          <article class="card card-compact card-slate-accent">
            <div class="explorer-header-row">
              <h4 style="margin: 0; font-family: var(--font-headline); font-size: 1.15rem;">Lois, géopolitique &amp; éthique</h4>
              <span class="badge badge-slate">Ardoise · Cadre</span>
            </div>
            <ul class="bullet-stack">${governanceHtml}</ul>
          </article>
        </div>
        ` : ''}
      `;
    }

    function setEpisodeViewMode(mode) {
      state.episodeViewMode = mode;
      renderEpisodeExplorer();
      refreshIcons();
    }

    // « Parcours des épisodes » : cliquer sur le volet (hors lien ou bouton) le sélectionne
    // (liseré rouge) et reste sur la page ; seuls les liens et boutons du volet naviguent.
    function selectCarouselEpisode(epId) {
      state.selectedEpisode = epId;
      renderCarousel();
      renderEpisodeTabs();
      renderEpisodeExplorer();
      refreshIcons();
      const card = document.querySelector('#carousel-track .ep-slide[data-ep="' + epId + '"]');
      if (card && document.activeElement && document.activeElement !== document.body && card.parentElement.contains(document.activeElement)) {
        card.focus({ preventScroll: true });
      }
    }

    function selectEpisode(epId, shouldSwitchAndScroll) {
      state.selectedEpisode = epId;
      renderCarousel();
      renderEpisodeTabs();
      renderEpisodeExplorer();
      refreshIcons();
      if (shouldSwitchAndScroll || state.activeTab !== 'explorer') {
        switchMainTab('explorer', { scrollToTabs: Boolean(shouldSwitchAndScroll) });
      }
    }

    // Point 9 : Ouvrir le Fact-Checking déjà positionné sur l'épisode choisi
    function openFactCheckForEpisode(epId) {
      state.fcEpisode = String(epId);
      state.fcTopic = 'all';
      renderFactCheckFilters();
      renderFactChecks();
      switchMainTab('factcheck', { resetFactCheck: false, scrollToTabs: true });
    }

    // =========================================================================
    // GRAPHIQUE INTERACTIF CHART.JS (CHIFFRES DES ÉPISODES 2 & 4)
    // =========================================================================
    function renderChart() {
      const canvas = document.getElementById('macro-chart');
      if (!canvas || typeof Chart === 'undefined') return;

      const styles = getComputedStyle(document.documentElement);
      const colTerracotta = styles.getPropertyValue('--data-1').trim();
      const colSage = styles.getPropertyValue('--data-2').trim();
      const colAmber = styles.getPropertyValue('--data-3').trim();
      const colPetrol = styles.getPropertyValue('--data-4').trim();
      const colText = styles.getPropertyValue('--on-surface-variant').trim();
      const colGrid = styles.getPropertyValue('--outline-variant').trim();

      if (macroChartInstance) {
        macroChartInstance.destroy();
      }

      const titleEl = document.getElementById('chart-title');
      const capEl = document.getElementById('chart-caption');

      let config;
      if (state.chartMode === 'revenue') {
        if (titleEl) titleEl.textContent = "L'équation économique de l'IA : Revenus réels vs Attentes (Md$)";
        if (capEl) capEl.textContent = "Données citées dans l'Épisode 2 (Frédéric Rombaut & Carlos Diaz) : l'écart entre le chiffre d'affaires actuel des labos IA, le marché médical GLP-1 et les 2 500 Md$ d'ARR requis d'ici 5 ans.";
        config = {
          type: 'bar',
          data: {
            labels: [
              'Labos IA (est. année)',
              'Médicaments GLP-1 (actuel)',
              'Marché IA global (actuel)',
              'VC déployés (6 mois)',
              'ARR requis dans 5 ans'
            ],
            datasets: [{
              label: 'Milliards de dollars ($)',
              data: [65, 110, 150, 600, 2500],
              backgroundColor: [colTerracotta, colSage, colAmber, colPetrol, colTerracotta],
              borderRadius: 8,
              barPercentage: 0.58
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: { callbacks: { label: ctx => ctx.parsed.y + ' Md$' } }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: { color: colGrid },
                ticks: { color: colText, callback: v => v + ' Md$' }
              },
              x: {
                grid: { display: false },
                ticks: { color: colText }
              }
            }
          }
        };
      } else {
        if (titleEl) titleEl.textContent = "Temps nécessaire pour atteindre > 1 000 Md$ de valorisation (années)";
        if (capEl) capEl.textContent = "Contraste souligné par Chloé Roumengas dans l'Épisode 4 : Anthropic atteint 1 500 Md$ en 5 ans d'existence, contre 42 ans pour qu'Apple franchisse le seuil des 1 000 Md$.";
        config = {
          type: 'bar',
          data: {
            labels: ['Apple (pour 1 000 Md$)', 'Anthropic (pour 1 500 Md$)'],
            datasets: [{
              label: 'Années depuis la fondation',
              data: [42, 5],
              backgroundColor: [colPetrol, colTerracotta],
              borderRadius: 10,
              barPercentage: 0.45
            }]
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: { callbacks: { label: ctx => ctx.parsed.x + ' ans' } }
            },
            scales: {
              x: {
                beginAtZero: true,
                grid: { color: colGrid },
                ticks: { color: colText, callback: v => v + ' ans' }
              },
              y: {
                grid: { display: false },
                ticks: { color: colText }
              }
            }
          }
        };
      }

      macroChartInstance = new Chart(canvas, config);
    }

    function switchChartMode(mode) {
      state.chartMode = mode;
      const revBtn = document.getElementById('chart-btn-rev');
      const valBtn = document.getElementById('chart-btn-val');
      if (revBtn) revBtn.classList.toggle('is-active', mode === 'revenue');
      if (valBtn) valBtn.classList.toggle('is-active', mode === 'valuation');
      renderChart();
    }

    // =========================================================================
    // FACT-CHECKING & ESPRIT CRITIQUE
    // =========================================================================
    function renderFactCheckFilters() {
      const epContainer = document.getElementById('fc-ep-filters');
      const topicContainer = document.getElementById('fc-topic-filters');
      const banner = document.getElementById('fc-context-banner');

      if (banner) {
        if (state.fcEpisode !== 'all') {
          const epObj = EPISODES.find(e => String(e.id) === String(state.fcEpisode));
          banner.innerHTML = `
            <span><strong>Filtre actif :</strong> Épisode ${state.fcEpisode}${epObj ? ' — ' + epObj.shortTitle : ''}</span>
            <button type="button" class="pill-tab is-sage is-active" onclick="resetFactCheckFilters()">Afficher tous les épisodes</button>
          `;
          banner.removeAttribute('hidden');
        } else {
          banner.setAttribute('hidden', '');
          banner.innerHTML = '';
        }
      }

      if (epContainer) {
        const epOptions = [
          { val: 'all', label: 'Tous (1–6)' },
          { val: '1', label: 'Ép. 1' },
          { val: '2', label: 'Ép. 2' },
          { val: '3', label: 'Ép. 3' },
          { val: '4', label: 'Ép. 4' },
          { val: '5', label: 'Ép. 5' },
          { val: '6', label: 'Ép. 6' }
        ];
        epContainer.innerHTML = '<span class="filter-label">Épisode :</span>' + epOptions.map(o => `
          <button type="button" data-fc-ep="${o.val}" aria-pressed="${String(state.fcEpisode) === o.val}" class="pill-tab is-sage ${String(state.fcEpisode) === o.val ? 'is-active' : ''}" onclick="setFcEpisode('${o.val}')">${o.label}</button>
        `).join('');
      }

      if (topicContainer) {
        const topics = [
          { val: 'all', label: 'Tous les thèmes' },
          { val: 'Économie & Bulle', label: 'Économie & Bulle' },
          { val: 'Emploi & LLM', label: 'Emploi & LLM' },
          { val: 'Régulation & Défense', label: 'Régulation & Défense' },
          { val: 'Robotique & Sécurité', label: 'Robotique & Sécurité' }
        ];
        topicContainer.innerHTML = '<span class="filter-label">Thème :</span>' + topics.map(t => `
          <button type="button" aria-pressed="${state.fcTopic === t.val}" class="pill-tab is-petrol ${state.fcTopic === t.val ? 'is-active' : ''}" onclick="setFcTopic('${t.val}')">${t.label}</button>
        `).join('');
      }
    }

    function setFcEpisode(val) {
      state.fcEpisode = val;
      renderFactCheckFilters();
      renderFactChecks();
    }

    function setFcTopic(val) {
      state.fcTopic = val;
      renderFactCheckFilters();
      renderFactChecks();
    }

    function renderFactChecks() {
      const listEl = document.getElementById('factcheck-list');
      if (!listEl) return;

      const filtered = FACT_CHECKS.filter(fc => {
        const matchEp = state.fcEpisode === 'all' || String(fc.episode) === String(state.fcEpisode);
        const matchTopic = state.fcTopic === 'all' || fc.topicCategory === state.fcTopic;
        return matchEp && matchTopic;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = `
          <div class="empty-state">
            <strong>Aucune fiche de fact-checking ne correspond à cette combinaison.</strong>
            <span>Réinitialisez les filtres pour afficher l'ensemble des vérifications.</span>
            <button type="button" class="pill-tab is-sage is-active" onclick="resetFactCheckFilters()">Afficher tout</button>
          </div>
        `;
        return;
      }

      listEl.innerHTML = filtered.map(fc => `
        <article id="${fc.id}" class="fc-card">
          <div class="fc-top">
            <div>
              <span class="badge badge-slate">Épisode ${fc.episode} · ${fc.topicCategory}</span>
              <h3 class="fc-topic" style="margin-top: var(--space-xs);">${fc.title}</h3>
            </div>
            <span class="badge badge-petrol">${fc.verdict}</span>
          </div>
          <div class="fc-compare">
            <div class="fc-col-video">
              <span class="badge badge-terracotta" style="align-self: flex-start;">
                <span>Dans la vidéo</span>
              </span>
              <p class="fc-col-text">${fc.videoClaim}</p>
            </div>
            <div class="fc-col-science">
              <span class="badge badge-sage" style="align-self: flex-start;">
                <span>Fait scientifique &amp; critique</span>
              </span>
              <p class="fc-col-text">${fc.scienceFact}</p>
              <div class="fc-source-line">Sources de référence : ${fc.sources}</div>
            </div>
          </div>
        </article>
      `).join('');
      refreshIcons();
    }

    function resetFactCheckFilters() {
      state.fcEpisode = 'all';
      state.fcTopic = 'all';
      renderFactCheckFilters();
      renderFactChecks();
    }

    // =========================================================================
    // ANNUAIRE DES ENTITÉS (PERSONNES = LINKEDIN/X EXCLUSIF, 0% WIKIPÉDIA)
    // =========================================================================
    const COUNTRY_META = {
      'US': { flag: '🇺🇸', label: 'États-Unis' },
      'BR': { flag: '🇧🇷', label: 'Brésil' },
      'FR': { flag: '🇫🇷', label: 'France' },
      'GB': { flag: '🇬🇧', label: 'Royaume-Uni' },
      'CA': { flag: '🇨🇦', label: 'Canada' },
      'DE': { flag: '🇩🇪', label: 'Allemagne' },
      'NL': { flag: '🇳🇱', label: 'Pays-Bas' },
      'TW': { flag: '🇹🇼', label: 'Taïwan' },
      'IT': { flag: '🇮🇹', label: 'Italie' },
      'SE': { flag: '🇸🇪', label: 'Suède' },
      'CH': { flag: '🇨🇭', label: 'Suisse' },
      'EU': { flag: '🇪🇺', label: 'Union européenne' },
      'FR-US': { flag: '🇫🇷🇺🇸', label: 'France / États-Unis' },
      'BR-US': { flag: '🇧🇷🇺🇸', label: 'Brésil / États-Unis' },
      'BR-DE': { flag: '🇧🇷🇩🇪', label: 'Brésil / Allemagne' },
      'GB-US': { flag: '🇬🇧🇺🇸', label: 'Royaume-Uni / États-Unis' },
      'GB-CA': { flag: '🇬🇧🇨🇦', label: 'Royaume-Uni / Canada' },
      'CA-US': { flag: '🇨🇦🇺🇸', label: 'Canada / États-Unis' },
      'DE-US': { flag: '🇩🇪🇺🇸', label: 'Allemagne / États-Unis' },
      'SE-US': { flag: '🇸🇪🇺🇸', label: 'Suède / États-Unis' }
    };

    function getCountryMeta(code) {
      return COUNTRY_META[code] || { flag: '🌐', label: 'International' };
    }

    // Filtre par pays : une entrée multi-pays (ex. FR-US) compte pour chacun de ses pays.
    const DIR_COUNTRY_ORDER = ['US', 'BR', 'FR', 'DE', 'GB', 'CA', 'NL', 'IT', 'SE', 'TW', 'CH', 'EU'];

    function dirCountriesOf(item) {
      return String(item.country || '').split('-').filter(Boolean);
    }

    function dirCountryFilter() {
      const el = document.getElementById('dir-country-select');
      return el ? el.value : 'all';
    }

    function dirMatchesCountry(item, code) {
      return code === 'all' || dirCountriesOf(item).includes(code);
    }

    function renderDirCountrySelect() {
      const el = document.getElementById('dir-country-select');
      if (!el) return;
      const present = new Set();
      ENTITIES.forEach(e => dirCountriesOf(e).forEach(c => present.add(c)));
      const codes = DIR_COUNTRY_ORDER.filter(c => present.has(c)).concat([...present].filter(c => !DIR_COUNTRY_ORDER.includes(c)).sort());
      const current = el.value || 'all';
      el.innerHTML = '<option value="all">Tous les pays (' + ENTITIES.length + ')</option>' + codes.map(c => {
        const m = getCountryMeta(c);
        const n = ENTITIES.filter(e => dirCountriesOf(e).includes(c)).length;
        return '<option value="' + c + '">' + m.flag + ' ' + m.label + ' (' + n + ')</option>';
      }).join('');
      el.value = codes.includes(current) ? current : 'all';
    }

    function formatEntityContextBadge(item) {
      const parts = [];
      if (item.episodes && item.episodes.length > 0) {
        parts.push('Ép. ' + item.episodes.join(', '));
      }
      if (item.section) {
        parts.push(item.section);
      }
      return parts.join(' · ') || 'Dossier INSIDERS';
    }

    function renderDirectoryTabs() {
      const tabsEl = document.getElementById('dir-type-tabs');
      if (!tabsEl) return;
      // Compteurs dynamiques : tiennent compte du pays et de l'épisode / Miroir sélectionnés.
      const cc = dirCountryFilter();
      const epEl0 = document.getElementById('dir-ep-select');
      const ep0 = epEl0 ? epEl0.value : 'all';
      const base = ENTITIES.filter(item => dirMatchesCountry(item, cc) && dirMatchesEpisode(item, ep0));
      const types = [
        { val: 'all', label: 'Tout voir (' + base.length + ')' },
        { val: 'person', label: 'Personnes (' + base.filter(e => e.type === 'person').length + ')' },
        { val: 'company', label: 'Entreprises & Startups (' + base.filter(e => e.type === 'company').length + ')' },
        { val: 'org', label: 'Universités & Institutions (' + base.filter(e => e.type === 'org').length + ')' }
      ];
      tabsEl.innerHTML = types.map(t => `
        <button type="button" class="pill-tab is-petrol ${state.dirType === t.val ? 'is-active' : ''}" onclick="setDirType('${t.val}')">${t.label}</button>
      `).join('');
    }

    function setDirType(val) {
      state.dirType = val;
      renderDirectoryTabs();
      renderDirectory();
    }

    // Tri alphabétique de l'annuaire (fr, insensible aux accents) :
    // personnes = nom de famille (sortKey explicite dans data.js), organisations = nom.
    const DIR_COLLATOR = new Intl.Collator('fr', { sensitivity: 'base', ignorePunctuation: true });
    const DIR_TITLES = /^(?:(?:prof|pr|dr|m|mme|mlle|sir|me)\.?\s+)+/i;
    const DIR_PARTICLES = new Set(['de', 'du', 'da', 'das', 'dos', 'von', 'van', 'di', 'del', 'della']);

    function dirStripAccents(str) {
      return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function dirSortKey(item) {
      if (item.sortKey) return String(item.sortKey).trim();
      const name = String(item.name || '').trim();
      if (item.type !== 'person') return name;
      const clean = name.replace(DIR_TITLES, '').trim();
      const parts = clean.split(/\s+/);
      if (parts.length < 2) return clean;
      let idx = parts.length - 1;
      while (idx > 1 && DIR_PARTICLES.has(dirStripAccents(parts[idx - 1]).toLowerCase())) idx--;
      return parts.slice(idx).join(' ');
    }

    function dirFirstName(item) {
      if (item.type !== 'person') return '';
      const name = String(item.name || '').trim().replace(DIR_TITLES, '');
      const key = dirSortKey(item);
      const pos = name.lastIndexOf(key);
      return (pos > 0 ? name.slice(0, pos) : name).trim();
    }

    function dirLetterOf(item) {
      const k = dirStripAccents(dirSortKey(item)).replace(/^[^A-Za-z0-9]+/, '');
      const c = k.charAt(0).toUpperCase();
      if (c >= 'A' && c <= 'Z') return c;
      return '#';
    }

    function compareDirEntities(a, b) {
      const ka = dirSortKey(a), kb = dirSortKey(b);
      let c = DIR_COLLATOR.compare(dirStripAccents(ka), dirStripAccents(kb));
      if (c === 0) c = DIR_COLLATOR.compare(ka, kb);
      if (c === 0) c = DIR_COLLATOR.compare(dirStripAccents(dirFirstName(a)), dirStripAccents(dirFirstName(b)));
      if (c === 0) c = DIR_COLLATOR.compare(dirStripAccents(a.name), dirStripAccents(b.name));
      return c;
    }

    function dirSortedEntities() {
      return ENTITIES.slice().sort(compareDirEntities);
    }

    function renderDirAlphaBar(lettersPresent, hasDigit) {
      const bar = document.getElementById('dir-az');
      if (!bar) return;
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      if (hasDigit || lettersPresent.has('#')) letters.push('#');
      if (state.dirLetter && !lettersPresent.has(state.dirLetter)) state.dirLetter = null;
      bar.innerHTML = '<span class="dir-az-label" aria-hidden="true">Index A–Z</span>' + letters.map(l => {
        const enabled = lettersPresent.has(l);
        const active = enabled && state.dirLetter === l;
        const label = l === '#' ? 'Noms commençant par un chiffre' : 'Aller à la lettre ' + l;
        return '<button type="button" class="dir-az-btn' + (active ? ' is-active' : '') + '" data-letter="' + l + '"' +
          (enabled ? '' : ' disabled') + ' aria-label="' + label + '"' + (active ? ' aria-current="true"' : '') +
          (enabled ? ' onclick="jumpToDirLetter(\'' + l + '\')"' : '') + '>' + l + '</button>';
      }).join('');
    }

    function jumpToDirLetter(letter) {
      const grid = document.getElementById('directory-grid');
      if (!grid) return;
      const target = grid.querySelector('.entity-card[data-letter="' + letter + '"]');
      if (!target) return;
      state.dirLetter = letter;
      document.querySelectorAll('#dir-az .dir-az-btn').forEach(b => {
        const on = b.getAttribute('data-letter') === letter;
        b.classList.toggle('is-active', on);
        if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      const topbar = document.querySelector('.site-topbar');
      const offset = (topbar ? Math.ceil(topbar.getBoundingClientRect().height) : 64) + 16;
      target.style.scrollMarginTop = offset + 'px';
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      grid.querySelectorAll('.entity-card.is-letter-target').forEach(c => c.classList.remove('is-letter-target'));
      void target.offsetWidth;
      target.classList.add('is-letter-target');
      clearTimeout(jumpToDirLetter._t);
      jumpToDirLetter._t = setTimeout(() => target.classList.remove('is-letter-target'), 1600);
    }

    function dirMatchesEpisode(item, epFilter) {
      return epFilter === 'all'
        ? true
        : epFilter === 'br'
          ? item.section === 'Miroir Brésil' || item.country === 'BR' || (item.country || '').startsWith('BR-')
          : epFilter === 'fr'
            ? item.section === 'Miroir France' || item.country === 'FR' || (item.country || '').startsWith('FR-')
            : (item.episodes || []).includes(Number(epFilter));
    }

    function renderDirectory() {
      const grid = document.getElementById('directory-grid');
      if (!grid) return;

      const queryEl = document.getElementById('dir-search');
      const epEl = document.getElementById('dir-ep-select');
      const query = (queryEl ? queryEl.value : '').trim().toLowerCase();
      const epFilter = epEl ? epEl.value : 'all';

      const filtered = dirSortedEntities().filter(item => {
        const matchType = state.dirType === 'all' || item.type === state.dirType;
        const matchEp = dirMatchesEpisode(item, epFilter);
        const matchCountry = dirMatchesCountry(item, dirCountryFilter());
        const cMeta = getCountryMeta(item.country);
        const matchText = !query
          || item.name.toLowerCase().includes(query)
          || item.role.toLowerCase().includes(query)
          || (item.url || '').toLowerCase().includes(query)
          || cMeta.label.toLowerCase().includes(query)
          || (item.section || '').toLowerCase().includes(query);
        return matchType && matchEp && matchCountry && matchText;
      });

      const lettersPresent = new Set(filtered.map(dirLetterOf));
      const hasDigit = ENTITIES.some(e => dirLetterOf(e) === '#');
      renderDirAlphaBar(lettersPresent, hasDigit);

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <strong>Aucune entité trouvée pour « ${query} ».</strong>
            <span>Essayez un autre mot-clé ou réinitialisez les filtres de catégorie.</span>
            <button type="button" class="pill-tab is-petrol is-active" onclick="resetDirectory()">Réinitialiser l'annuaire</button>
          </div>
        `;
        return;
      }

      const seenLetters = new Set();
      grid.innerHTML = filtered.map(item => {
        const letter = dirLetterOf(item);
        const isFirstOfLetter = !seenLetters.has(letter);
        seenLetters.add(letter);
        const typeBadge = item.type === 'person'
          ? '<span class="badge badge-terracotta">' + item.platform + '</span>'
          : item.type === 'company'
            ? '<span class="badge badge-amber">' + item.platform + '</span>'
            : '<span class="badge badge-slate">' + item.platform + '</span>';
        const epBadge = formatEntityContextBadge(item);
        const cMeta = getCountryMeta(item.country);
        const href = /^https?:\/\//.test(item.url) ? item.url : 'https://' + item.url;
        const letterAttr = isFirstOfLetter ? ' data-letter="' + letter + '"' : '';
        const letterBadge = isFirstOfLetter ? '<span class="entity-letter" aria-hidden="true">' + letter + '</span>' : '';
        const flagHtml = '<span class="entity-flag" title="' + cMeta.label + '" aria-label="' + cMeta.label + '">' + cMeta.flag + '</span>';

        return `
          <article class="entity-card${isFirstOfLetter ? ' is-letter-start' : ''}"${letterAttr} data-sort-letter="${letter}">
            ${letterBadge}
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); margin-bottom: var(--space-sm); flex-wrap: wrap;">
                ${typeBadge}
                <span style="font-family: var(--font-label); font-size: 0.72rem; color: var(--on-surface-variant);">${epBadge}</span>
              </div>
              <h3 class="entity-name">${flagHtml}<span>${item.name}</span></h3>
              <p class="entity-role">${item.role}</p>
            </div>
            ${item.url ? `<div class="entity-link-bar">
              <a class="entity-url-text" href="${href}" target="_blank" rel="noopener noreferrer" title="${item.url}" style="color: var(--petrol); text-decoration: underline;">${item.url}</a>
              <button type="button" class="copy-btn" onclick="copyText('${href}', this)" aria-label="Copier l'adresse de ${item.name}">
                <span>Copier</span>
              </button>
            </div>` : ''}
          </article>
        `;
      }).join('');

      refreshIcons();
    }

    function resetDirectory() {
      state.dirType = 'all';
      const q = document.getElementById('dir-search');
      const ep = document.getElementById('dir-ep-select');
      if (q) q.value = '';
      if (ep) ep.value = 'all';
      const cs = document.getElementById('dir-country-select');
      if (cs) cs.value = 'all';
      renderDirectoryTabs();
      renderDirectory();
    }

    // =========================================================================
    // GLOSSAIRE DES CONCEPTS IA
    // =========================================================================
    function renderGlossaryTabs() {
      const container = document.getElementById('glossary-cat-tabs');
      if (!container) return;
      const cats = [
        { val: 'all', label: 'Tous (' + GLOSSARY.length + ')' },
        { val: 'Technique & Modèles', label: 'Technique & Modèles' },
        { val: 'Sécurité & Éthique', label: 'Sécurité & Éthique' },
        { val: 'Économie & Stratégie', label: 'Économie & Stratégie' }
      ];
      container.innerHTML = cats.map(c => `
        <button type="button" class="pill-tab is-petrol ${state.glossaryCat === c.val ? 'is-active' : ''}" onclick="setGlossaryCat('${c.val}')">${c.label}</button>
      `).join('');
    }

    function setGlossaryCat(cat) {
      state.glossaryCat = cat;
      renderGlossaryTabs();
      renderGlossary();
    }

    function renderGlossary() {
      const grid = document.getElementById('glossary-grid');
      if (!grid) return;

      const items = GLOSSARY.filter(g => state.glossaryCat === 'all' || g.category === state.glossaryCat);

      grid.innerHTML = items.map((g, idx) => {
        const badgeClass = g.category === 'Sécurité & Éthique'
          ? 'badge-sage'
          : g.category === 'Économie & Stratégie'
            ? 'badge-amber'
            : 'badge-slate';
        return `
          <article class="glossary-card">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm);">
              <span class="badge ${badgeClass}">${g.category}</span>
            </div>
            <h3 class="glossary-term">${g.term}</h3>
            <div class="glossary-aka">${g.aka}</div>
            <p class="glossary-def">${g.definition}</p>
            <button type="button" class="glossary-toggle" onclick="toggleGlossaryExample('gl-ex-${idx}', this)" aria-expanded="false" aria-controls="gl-ex-${idx}">
              <span>Voir l'exemple du documentaire</span>
            </button>
            <div id="gl-ex-${idx}" class="glossary-example">${g.example}</div>
          </article>
        `;
      }).join('');
      refreshIcons();
    }

    function toggleGlossaryExample(targetId, btn) {
      const box = document.getElementById(targetId);
      if (!box) return;
      const isOpen = box.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const labelSpan = btn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = isOpen ? "Masquer l'exemple" : "Voir l'exemple du documentaire";
      }
    }

    // =========================================================================
    // RECHERCHE SPOTLIGHT INSTANTANÉE (CONNECTÉE AUX ONGLETS)
    // =========================================================================
    function handleSpotlightInput(rawQuery) {
      const q = rawQuery.trim().toLowerCase();
      const resultsEl = document.getElementById('spotlight-results');
      const clearBtn = document.getElementById('spotlight-clear-btn');
      if (!resultsEl) return;

      if (clearBtn) clearBtn.classList.toggle('is-visible', q.length > 0);

      if (q.length < 2) {
        resultsEl.classList.remove('is-open');
        resultsEl.innerHTML = '';
        return;
      }

      const matches = [];

      EPISODES.forEach(ep => {
        const hay = (ep.title + ' ' + ep.pitch + ' ' + ep.theses.map(t => t.title + ' ' + t.desc).join(' ') + ' ' + ep.verbatims.map(v => v.author + ' ' + v.quote).join(' ')).toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            tag: 'Épisode ' + ep.id,
            badgeClass: 'badge-terracotta',
            title: ep.title,
            sub: ep.hook,
            action: 'jumpToEpisode(' + ep.id + ')'
          });
        }
      });

      FACT_CHECKS.forEach(fc => {
        const hay = (fc.title + ' ' + fc.videoClaim + ' ' + fc.scienceFact + ' ' + fc.sources).toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            tag: 'Fact-Check · Ép. ' + fc.episode,
            badgeClass: 'badge-sage',
            title: fc.title,
            sub: fc.verdict + ' — ' + fc.sources,
            action: "jumpToFactCheck('" + fc.id + "')"
          });
        }
      });

      ENTITIES.forEach(ent => {
        const hay = (ent.name + ' ' + ent.role + ' ' + ent.url).toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            tag: ent.type === 'person' ? 'Personne · ' + ent.platform : 'Entité · ' + ent.platform,
            badgeClass: ent.type === 'person' ? 'badge-terracotta' : 'badge-amber',
            title: ent.name,
            sub: ent.role + (ent.url ? ' (' + ent.url + ')' : ''),
            action: "jumpToEntity('" + ent.name.replace(/'/g, "\\'") + "')"
          });
        }
      });

      GLOSSARY.forEach(gl => {
        const hay = (gl.term + ' ' + gl.aka + ' ' + gl.definition + ' ' + gl.example).toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            tag: 'Concept IA',
            badgeClass: 'badge-slate',
            title: gl.term,
            sub: gl.definition,
            action: 'jumpToGlossary()'
          });
        }
      });

      if (matches.length === 0) {
        resultsEl.innerHTML = '<div style="padding: var(--space-sm); color: var(--on-surface-variant); font-size: 0.9rem;">Aucun résultat pour « ' + rawQuery.replace(/</g, '&lt;') + ' ». Essayez un nom (Acemoglu, Prenky, Musk) ou un concept (pDO, Moravec, CoreWeave).</div>';
      } else {
        resultsEl.innerHTML = matches.slice(0, 10).map(m => `
          <button type="button" class="spotlight-item" onclick="${m.action}">
            <div>
              <div class="spotlight-item-title">${m.title}</div>
              <div class="spotlight-item-sub">${m.sub}</div>
            </div>
            <span class="badge ${m.badgeClass}">${m.tag}</span>
          </button>
        `).join('');
      }

      resultsEl.classList.add('is-open');
    }

    function clearSpotlight() {
      const input = document.getElementById('spotlight-search');
      const resultsEl = document.getElementById('spotlight-results');
      const clearBtn = document.getElementById('spotlight-clear-btn');
      if (input) input.value = '';
      if (resultsEl) {
        resultsEl.classList.remove('is-open');
        resultsEl.innerHTML = '';
      }
      if (clearBtn) clearBtn.classList.remove('is-visible');
    }

    function jumpToEpisode(epId) {
      clearSpotlight();
      selectEpisode(epId, true);
    }

    function jumpToFactCheck(fcId) {
      clearSpotlight();
      state.fcEpisode = 'all';
      state.fcTopic = 'all';
      renderFactCheckFilters();
      renderFactChecks();
      switchMainTab('factcheck', { resetFactCheck: false, scrollToTabs: false });
      requestAnimationFrame(() => scrollToElement(fcId || 'sec-factcheck'));
    }

    function jumpToEntity(name) {
      clearSpotlight();
      state.dirType = 'all';
      renderDirectoryTabs();
      const dirInput = document.getElementById('dir-search');
      const dirEp = document.getElementById('dir-ep-select');
      if (dirEp) dirEp.value = 'all';
      const dirCountry = document.getElementById('dir-country-select');
      if (dirCountry) dirCountry.value = 'all';
      if (dirInput) dirInput.value = name;
      renderDirectory();
      switchMainTab('directory', { scrollToTabs: true });
    }

    function jumpToGlossary() {
      clearSpotlight();
      state.glossaryCat = 'all';
      renderGlossaryTabs();
      renderGlossary();
      switchMainTab('glossary', { scrollToTabs: true });
    }

    // =========================================================================
    // FORMULAIRE DE CONTACT (Point 11 — SANS E-MAIL PRIVÉ EN DUR)
    // =========================================================================
    async function handleContactSubmit(e) {
      e.preventDefault();
      const form = document.getElementById('contact-form');
      const feedback = document.getElementById('contact-feedback');
      const nameEl = document.getElementById('contact-name');
      const emailEl = document.getElementById('contact-email');
      const topicEl = document.getElementById('contact-topic');
      const msgEl = document.getElementById('contact-message');
      if (!form || !feedback) return;

      const name = (nameEl.value || '').trim();
      const email = (emailEl.value || '').trim();
      const topic = topicEl ? topicEl.value : 'Général';
      const message = (msgEl.value || '').trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name || !email || !emailRegex.test(email) || !message) {
        feedback.className = 'contact-feedback is-error';
        feedback.textContent = "Merci de renseigner votre nom, une adresse e-mail valide et votre message avant d'envoyer.";
        if (!name) nameEl.focus();
        else if (!email || !emailRegex.test(email)) emailEl.focus();
        else msgEl.focus();
        return;
      }

      const endpoint = (form.getAttribute('data-contact-endpoint') || '').trim();
      const submitBtn = form.querySelector('button[type="submit"]');
      const submitLabel = submitBtn ? submitBtn.querySelector('span') : null;
      const originalLabel = submitLabel ? submitLabel.textContent : '';
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Envoi en cours...';
      feedback.className = 'contact-feedback';
      feedback.textContent = 'Envoi de votre message en cours…';

      try {
        if (!endpoint) throw new Error('no_endpoint');
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({ name, email, topic, message })
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.ok) {
          throw new Error((data && data.error) || 'Erreur serveur');
        }
        const safeName = name.replace(/</g, '&lt;');
        feedback.className = 'contact-feedback is-success';
        feedback.innerHTML = '<strong>Merci ' + safeName + ' !</strong> Votre message a bien été transmis à Pierre. Il vous répondra à l\'adresse e-mail indiquée.';
        form.reset();
      } catch (_) {
        feedback.className = 'contact-feedback is-error';
        feedback.innerHTML = 'Désolé, votre message n\'a pas pu être envoyé pour le moment. Merci de réessayer dans quelques instants, ou d\'écrire à Pierre via <a href="https://www.linkedin.com/in/pierreguillou/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = originalLabel;
      }
    }

    // =========================================================================
    // UTILITAIRES (COPIE PRESSE-PAPIER & ICÔNES LUCIDE)
    // =========================================================================
    function copyText(text, btn) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      if (!btn) return;
      const label = btn.querySelector('span');
      const orig = label ? label.textContent : 'Copier';
      btn.classList.add('is-copied');
      if (label) label.textContent = 'Copié !';
      setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label) label.textContent = orig;
      }, 1500);
    }

    function refreshIcons() {
      if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    // Raccourcis clavier : "/" pour Spotlight, "Escape" pour tiroir / Spotlight
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        const drawer = document.getElementById('nav-drawer');
        if (drawer && drawer.classList.contains('is-open')) {
          closeDrawer();
          return;
        }
        clearSpotlight();
        return;
      }
      const searchInput = document.getElementById('spotlight-search');
      if (!searchInput) return;
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        searchInput.focus();
      }
    });


    // =========================================================================
    // V2 : ONGLET MIROIR BRÉSIL (RENDU COMPLET + GRAPHIQUE USAGES + FILTRES)
    // =========================================================================
    function renderHtmlTable(tbl) {
      if (!tbl || !tbl.headers || !tbl.rows) return '';
      const ths = tbl.headers.map(h => `<th>${h}</th>`).join('');
      const trs = tbl.rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
      return `<div class="br-table-wrap"><table class="br-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    }

    function renderBrazilStartupsBlock() {
      const target = document.getElementById('br-startups-tables');
      if (!target || typeof BRAZIL_MIRROR === 'undefined') return;
      const f = state.brazilStartupFilter || 'all';
      const parts = [];
      if (f === 'all' || f === 'unicorns') {
        parts.push(`<div><h4 style="margin:0 0 0.6rem;font-family:var(--font-headline);font-size:1.1rem;">A. Licornes IA &amp; grandes scale-ups brésiliennes</h4>${renderHtmlTable(BRAZIL_MIRROR.tables.startupsUnicorns)}</div>`);
      }
      if (f === 'all' || f === 'rankings') {
        parts.push(`<div><h4 style="margin:0 0 0.6rem;font-family:var(--font-headline);font-size:1.1rem;">B. Lauréats des classements officiels 2026 &amp; plus grosses levées IA</h4>${renderHtmlTable(BRAZIL_MIRROR.tables.startupsRankings)}</div>`);
      }
      if (f === 'all' || f === 'llms') {
        parts.push(`<div><h4 style="margin:0 0 0.6rem;font-family:var(--font-headline);font-size:1.1rem;">C. LLMs souverains (PT-BR) &amp; agents personnels IA <em>Made in Brazil</em></h4>${renderHtmlTable(BRAZIL_MIRROR.tables.startupsLlms)}</div>`);
      }
      if (f === 'all' || f === 'impact') {
        parts.push(`<div><h4 style="margin:0 0 0.6rem;font-family:var(--font-headline);font-size:1.1rem;">D. Impact concret sur l'écosystème IA au Brésil</h4>${renderHtmlTable(BRAZIL_MIRROR.tables.startupsImpact)}</div>`);
      }
      target.innerHTML = parts.join('');
    }

    function setBrazilStartupFilter(cat) {
      state.brazilStartupFilter = cat;
      document.querySelectorAll('[data-br-startup-filter]').forEach(btn => {
        const active = btn.getAttribute('data-br-startup-filter') === cat;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderBrazilStartupsBlock();
      setupBrazilScrollSpy();
    }

    function renderBrazilUsageChart() {
      const canvas = document.getElementById('br-usage-chart');
      if (!canvas || typeof Chart === 'undefined' || typeof BRAZIL_MIRROR === 'undefined') return;
      const mode = state.brazilChartMode || 'consumer';
      const ds = BRAZIL_MIRROR.usageChart[mode] || BRAZIL_MIRROR.usageChart.consumer;
      const cap = document.getElementById('br-usage-chart-caption');
      if (cap) cap.textContent = ds.source;

      if (brazilUsageChartInstance) {
        brazilUsageChartInstance.destroy();
        brazilUsageChartInstance = null;
      }

      const colors = mode === 'consumer'
        ? ['#d70100', '#1d3557', '#2d6a4f', '#64748b']
        : (mode === 'enterpriseSpend'
          ? ['#2d6a4f', '#d70100', '#94a3b8']
          : ['#1d3557', '#d70100', '#d97706', '#94a3b8']);

      brazilUsageChartInstance = new Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: ds.labels,
          datasets: [{
            label: '%',
            data: ds.values,
            backgroundColor: colors,
            borderRadius: 6,
            barThickness: 28,
          }],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => ` ${ctx.parsed.x} %`,
              },
            },
          },
          scales: {
            x: {
              beginAtZero: true,
              max: 100,
              ticks: { callback: (v) => v + ' %' },
              grid: { color: '#ecebe4' },
            },
            y: {
              grid: { display: false },
              ticks: { font: { weight: '600' }, color: '#1d1d1f' },
            },
          },
        },
      });
    }

    function switchBrazilChartMode(mode) {
      state.brazilChartMode = mode;
      document.querySelectorAll('[data-br-chart-mode]').forEach(btn => {
        const active = btn.getAttribute('data-br-chart-mode') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderBrazilUsageChart();
    }

    function setActiveBrazilSubnav(sectionId) {
      document.querySelectorAll('#br-subnav .br-subnav-pill').forEach(link => {
        const active = link.getAttribute('data-br-target') === sectionId;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }

    function jumpToBrazilSection(sectionId) {
      if (state.activeTab !== 'brazil') {
        switchMainTab('brazil', { scrollToTabs: false });
      }
      setActiveBrazilSubnav(sectionId);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (!el) return;
        const topbar = document.querySelector('.site-topbar');
        const subnav = document.getElementById('br-subnav');
        const topbarH = topbar ? Math.ceil(topbar.getBoundingClientRect().height) : 60;
        const subnavSticky = subnav && window.getComputedStyle(subnav).position === 'sticky';
        const subnavH = subnavSticky ? Math.ceil(subnav.getBoundingClientRect().height) : 0;
        const offset = topbarH + subnavH + 16;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
      }, 50);
    }

    function setupBrazilScrollSpy() {
      if (window._brScrollSpyObserver) {
        window._brScrollSpyObserver.disconnect();
      }
      if (typeof IntersectionObserver === 'undefined') return;
      const sections = document.querySelectorAll('#brazil-mirror-root .br-section[id]');
      if (!sections.length) return;
      const observer = new IntersectionObserver(entries => {
        if (state.activeTab !== 'brazil') return;
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveBrazilSubnav(visible[0].target.id);
        }
      }, { rootMargin: '-22% 0px -65% 0px', threshold: 0 });
      sections.forEach(sec => observer.observe(sec));
      window._brScrollSpyObserver = observer;
    }


    // =========================================================================
    // BONUS : MIROIR FRANCE (onglet principal dédié, juste après Miroir Brésil)
    // =========================================================================
    function renderFranceMirror() {
      const root = document.getElementById('france-mirror-root');
      if (!root || typeof FRANCE_MIRROR === 'undefined') return;
      const fm = FRANCE_MIRROR;
      const navItems = [
        { id: 'fr-sec-summary', num: '01', label: 'Synthèse Silicon Valley ↔ France' },
        { id: 'fr-sec-usage', num: '02', label: 'Usages & adoption (2025–2026)' },
        { id: 'fr-sec-invest', num: '03', label: 'Investissements, compute & souveraineté' },
        { id: 'fr-sec-startups', num: '04', label: 'Startups & laboratoires IA' },
        { id: 'fr-sec-geo', num: '05', label: 'Géographie académique & IA-Clusters' },
        { id: 'fr-sec-law', num: '06', label: 'Cadre réglementaire : EU AI Act & CNIL' }
      ];
      const navPillsHtml = navItems.map((it, idx) => `
        <a class="br-subnav-pill${idx === 0 ? ' is-active' : ''}" href="#${it.id}" data-fr-target="${it.id}"${idx === 0 ? ' aria-current="true"' : ''} onclick="event.preventDefault(); jumpToFranceSection('${it.id}');">
          <span class="br-subnav-num" aria-hidden="true">${it.num}</span>
          <span>${it.label}</span>
        </a>
      `).join('');

      root.innerHTML = `
        <nav id="fr-subnav" class="br-subnav" aria-label="Sommaire et navigation interne Miroir France">
          <div class="br-subnav-head">
            <span class="br-subnav-label">Sommaire · Miroir France</span>
            <span class="br-subnav-count">${navItems.length} sections · accès direct</span>
          </div>
          <div class="br-subnav-list">${navPillsHtml}</div>
        </nav>

        <article class="br-hero-card fr-hero-card">
          <div class="section-kicker is-petrol">${fm.kicker}</div>
          <h2 class="section-title" style="margin:0;">${fm.title}</h2>
          <p class="br-hero-lead">${fm.lead}</p>
          <div class="br-kpi-grid">
            ${fm.kpis.map(k => `
              <div class="br-kpi-card">
                <div class="br-kpi-value">${k.value}</div>
                <div class="br-kpi-label">${k.label}</div>
                <div class="br-kpi-sub">${k.sub}</div>
              </div>
            `).join('')}
          </div>
        </article>

        <!-- 1. SYNTHÈSE -->
        <section id="fr-sec-summary" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-terracotta">Forces structurelles &amp; défis</div>
              <h3 class="br-section-title">Silicon Valley ↔ France : synthèse et pont France–Brésil</h3>
            </div>
          </div>
          ${renderHtmlTable(fm.summary)}
          <div class="br-note-box">${fm.bridgeNote}</div>
        </section>

        <!-- 2. USAGES -->
        <section id="fr-sec-usage" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-sage">Entreprises, tailles &amp; secteurs · INSEE 2026</div>
              <h3 class="br-section-title">Usages &amp; adoption de l'IA en France (2025–2026)</h3>
            </div>
          </div>
          ${renderHtmlTable(fm.usage)}
          <div class="br-note-box">${fm.usage.note}</div>
        </section>

        <!-- 3. INVESTISSEMENTS -->
        <section id="fr-sec-invest" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-petrol">Sommet de Paris, supercalculateurs, Bpifrance &amp; data centers</div>
              <h3 class="br-section-title">Investissements, compute &amp; souveraineté</h3>
            </div>
          </div>
          ${renderHtmlTable(fm.investments)}
        </section>

        <!-- 4. STARTUPS -->
        <section id="fr-sec-startups" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-terracotta">Données et levées vérifiées 2025–2026</div>
              <h3 class="br-section-title">Startups &amp; laboratoires IA français vérifiés</h3>
            </div>
          </div>
          ${renderHtmlTable(fm.startupsTable)}
        </section>

        <!-- 5. GÉOGRAPHIE -->
        <section id="fr-sec-geo" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-amber">Recherche, formation &amp; campus startups</div>
              <h3 class="br-section-title">Géographie académique &amp; clusters IA France 2030</h3>
            </div>
          </div>
          <div class="br-cards-grid">
            ${fm.institutions.map(u => `
              <article class="br-edu-card">
                <span class="br-edu-region">${u.region}</span>
                <h4 class="br-edu-title">${u.name}</h4>
                <div><span class="badge badge-petrol">${u.badge}</span></div>
                <ul class="br-edu-list">${u.points.map(p => `<li>${p}</li>`).join('')}</ul>
              </article>
            `).join('')}
          </div>
          ${renderHtmlTable(fm.geography)}
          <div class="br-note-box">${fm.geography.note}</div>
        </section>

        <!-- 6. RÉGLEMENTATION -->
        <section id="fr-sec-law" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-slate">Fin décembre 2026</div>
              <h3 class="br-section-title">Cadre réglementaire : EU AI Act &amp; CNIL, face aux États-Unis et au Brésil</h3>
            </div>
          </div>
          ${renderHtmlTable(fm.regulation)}
        </section>
      `;

      setupFranceScrollSpy();
    }

    function setActiveFranceSubnav(sectionId) {
      document.querySelectorAll('#fr-subnav .br-subnav-pill').forEach(link => {
        const active = link.getAttribute('data-fr-target') === sectionId;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }

    function jumpToFranceSection(sectionId) {
      if (state.activeTab !== 'france') {
        switchMainTab('france', { scrollToTabs: false });
      }
      setActiveFranceSubnav(sectionId);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (!el) return;
        const topbar = document.querySelector('.site-topbar');
        const subnav = document.getElementById('fr-subnav');
        const topbarH = topbar ? Math.ceil(topbar.getBoundingClientRect().height) : 60;
        const subnavSticky = subnav && window.getComputedStyle(subnav).position === 'sticky';
        const subnavH = subnavSticky ? Math.ceil(subnav.getBoundingClientRect().height) : 0;
        const offset = topbarH + subnavH + 16;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
      }, 50);
    }

    function setupFranceScrollSpy() {
      if (window._frScrollSpyObserver) {
        window._frScrollSpyObserver.disconnect();
      }
      if (typeof IntersectionObserver === 'undefined') return;
      const sections = document.querySelectorAll('#france-mirror-root .br-section[id]');
      if (!sections.length) return;
      const observer = new IntersectionObserver(entries => {
        if (state.activeTab !== 'france') return;
        const visible = entries.filter(en => en.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveFranceSubnav(visible[0].target.id);
        }
      }, { rootMargin: '-22% 0px -65% 0px', threshold: 0 });
      sections.forEach(sec => observer.observe(sec));
      window._frScrollSpyObserver = observer;
    }

    function renderBrazilMirror() {
      const root = document.getElementById('brazil-mirror-root');
      if (!root || typeof BRAZIL_MIRROR === 'undefined') return;
      const bm = BRAZIL_MIRROR;

      const kpisHtml = bm.positioning.kpis.map(k => `
        <div class="br-kpi-card">
          <div class="br-kpi-value">${k.value}</div>
          <div class="br-kpi-label">${k.label}</div>
          <div class="br-kpi-sub">${k.sub}</div>
        </div>
      `).join('');

      const unisHtml = bm.universities.map(u => `
        <article class="br-edu-card">
          <span class="br-edu-region">${u.region}</span>
          <h4 class="br-edu-title">${u.name}</h4>
          <div><span class="badge badge-petrol">${u.badge}</span></div>
          <ul class="br-edu-list">${u.points.map(p => `<li>${p}</li>`).join('')}</ul>
        </article>
      `).join('');

      const ecoHtml = bm.ecosystem.map(e => `
        <article class="br-edu-card">
          <span class="br-edu-region">${e.comparison}</span>
          <h4 class="br-edu-title">${e.category}</h4>
          <ul class="br-edu-list">${e.items.map(it => `<li>${it}</li>`).join('')}</ul>
          <div class="br-verdict-line"><strong>Verdict honnête :</strong> ${e.verdict}</div>
        </article>
      `).join('');

      const navItems = [
        { id: 'br-sec-summary', num: '01', label: 'Synthèse 6 épisodes' },
        { id: 'br-sec-usage', num: '02', label: 'Usages IA (2025–2026)' },
        { id: 'br-sec-invest', num: '03', label: 'Investissements IA' },
        { id: 'br-sec-geo', num: '04', label: 'Géographie multipolaire' },
        { id: 'br-sec-startups', num: '05', label: 'Startups IA vérifiées' },
        { id: 'br-sec-unis', num: '06', label: 'Universités & CEIA-UFG' },
        { id: 'br-sec-eco', num: '07', label: 'Coworkings, VC & YC' },
        { id: 'br-sec-law', num: '08', label: 'Législation IA' }
      ];
      const navPillsHtml = navItems.map((it, idx) => `
        <a class="br-subnav-pill${idx === 0 ? ' is-active' : ''}" href="#${it.id}" data-br-target="${it.id}"${idx === 0 ? ' aria-current="true"' : ''} onclick="event.preventDefault(); jumpToBrazilSection('${it.id}');">
          <span class="br-subnav-num" aria-hidden="true">${it.num}</span>
          <span>${it.label}</span>
        </a>
      `).join('');


      root.innerHTML = `
        <nav id="br-subnav" class="br-subnav" aria-label="Sommaire et navigation interne Miroir Brésil">
          <div class="br-subnav-head">
            <span class="br-subnav-label">Sommaire · Miroir Brésil</span>
            <span class="br-subnav-count">${navItems.length} sections · accès direct</span>
          </div>
          <div class="br-subnav-list">${navPillsHtml}</div>
        </nav>

        <article class="br-hero-card">
          <div class="section-kicker is-sage">${bm.positioning.kicker}</div>
          <h2 class="section-title" style="margin:0;">${bm.positioning.title}</h2>
          <p class="br-hero-lead">${bm.positioning.lead}</p>
          <div class="br-kpi-grid">${kpisHtml}</div>
        </article>

        <!-- 0. SYNTHÈSE 6 ÉPISODES -->
        <section id="br-sec-summary" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-terracotta">Vue panoramique · Épisodes 1 à 6</div>
              <h3 class="br-section-title">Silicon Valley ↔ Brésil : la synthèse épisode par épisode</h3>
            </div>
            <button type="button" class="ep-fc-cta-btn" onclick="setEpisodeViewMode('brazil'); switchMainTab('explorer', { scrollToTabs: true });">
              <span>Lire le Miroir par épisode</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
          ${renderHtmlTable(bm.tables.summary)}
        </section>

        <!-- 1. USAGES IA AU BRÉSIL -->
        <section id="br-sec-usage" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-sage">Adoption grand public, B2B &amp; WhatsApp · Fin 2026</div>
              <h3 class="br-section-title">Usages des assistants et agents IA au Brésil (ChatGPT, Claude, Grok, Meta Muse…)</h3>
            </div>
          </div>

          <div class="br-chart-card">
            <div class="explorer-header-row">
              <strong style="font-family:var(--font-headline);font-size:1.05rem;">Baromètre visuel des usages IA au Brésil (2026)</strong>
              <div class="br-chart-modes" role="group" aria-label="Sélectionner le jeu de données IA Brésil">
                <button type="button" class="ep-view-pill is-active" data-br-chart-mode="consumer" aria-pressed="true" onclick="switchBrazilChartMode('consumer')">Grand public (smartphone)</button>
                <button type="button" class="ep-view-pill" data-br-chart-mode="enterpriseSpend" aria-pressed="false" onclick="switchBrazilChartMode('enterpriseSpend')">Dépenses B2B</button>
                <button type="button" class="ep-view-pill" data-br-chart-mode="aiShopping" aria-pressed="false" onclick="switchBrazilChartMode('aiShopping')">Achats par agent IA</button>
              </div>
            </div>
            <div class="br-chart-box"><canvas id="br-usage-chart" aria-label="Graphique des usages IA au Brésil"></canvas></div>
            <div id="br-usage-chart-caption" style="font-size:0.82rem;color:var(--on-surface-variant);"></div>
          </div>

          <div class="br-note-box"><strong>Grok Bot :</strong> ${bm.usageChart.grokBotNote}</div>
          ${renderHtmlTable(bm.tables.usage)}
        </section>

        <!-- 2. INVESTISSEMENTS IA -->
        <section id="br-sec-invest" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-petrol">Capital-risque, plans publics &amp; data centers</div>
              <h3 class="br-section-title">Investissements IA 2025–2026 : Brésil vs Europe/France vs États-Unis</h3>
            </div>
          </div>
          ${renderHtmlTable(bm.tables.investments)}
        </section>

        <!-- 3. GÉOGRAPHIE MULTIPOLAIRE -->
        <section id="br-sec-geo" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-amber">Carte des pôles technologiques</div>
              <h3 class="br-section-title">Où est la « Silicon Valley du Brésil » ? Un pays multipolaire</h3>
            </div>
          </div>
          ${renderHtmlTable(bm.tables.geography)}
        </section>

        <!-- 4. STARTUPS IA BRÉSILIENNES VÉRIFIÉES -->
        <section id="br-sec-startups" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-terracotta">Recoupé sur 4 classements officiels 2026</div>
              <h3 class="br-section-title">Les startups, licornes &amp; projets IA brésiliens qui comptent</h3>
            </div>
            <div class="ep-view-pills" role="group" aria-label="Filtrer les startups IA brésiliennes">
              <button type="button" class="ep-view-pill is-active" data-br-startup-filter="all" aria-pressed="true" onclick="setBrazilStartupFilter('all')">Tout voir</button>
              <button type="button" class="ep-view-pill" data-br-startup-filter="unicorns" aria-pressed="false" onclick="setBrazilStartupFilter('unicorns')">Licornes &amp; Scale-ups</button>
              <button type="button" class="ep-view-pill" data-br-startup-filter="rankings" aria-pressed="false" onclick="setBrazilStartupFilter('rankings')">Classements 2026 &amp; Levées</button>
              <button type="button" class="ep-view-pill" data-br-startup-filter="llms" aria-pressed="false" onclick="setBrazilStartupFilter('llms')">LLMs &amp; Agents locaux</button>
              <button type="button" class="ep-view-pill" data-br-startup-filter="impact" aria-pressed="false" onclick="setBrazilStartupFilter('impact')">Impact concret</button>
            </div>
          </div>
          <div class="br-note-box">${bm.scopeNote}</div>
          <div id="br-startups-tables" style="display:flex;flex-direction:column;gap:var(--space-lg);"></div>
        </section>

        <!-- 5. UNIVERSITÉS DE POINTE -->
        <section id="br-sec-unis" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-sage">Formation, recherche &amp; pépinières de startups IA</div>
              <h3 class="br-section-title">Universités de pointe — dont le double rôle du CEIA-UFG (Prof. Anderson Soares)</h3>
            </div>
          </div>
          <div class="br-cards-grid">${unisHtml}</div>
        </section>

        <!-- 6. COWORKINGS, VC & ÉQUIVALENTS YC -->
        <section id="br-sec-eco" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-amber">Financement &amp; accompagnement des fondateurs</div>
              <h3 class="br-section-title">Coworkings, investisseurs VC &amp; équivalents de Y Combinator au Brésil</h3>
            </div>
          </div>
          <div class="br-cards-grid">${ecoHtml}</div>
        </section>

        <!-- 7. LÉGISLATION IA -->
        <section id="br-sec-law" class="br-section">
          <div class="br-section-head">
            <div>
              <div class="section-kicker is-slate">Regard depuis Brasília · Fin décembre 2026</div>
              <h3 class="br-section-title">Comparatif législation IA : Brésil (PL 2338) vs EU AI Act vs États-Unis</h3>
            </div>
          </div>
          ${renderHtmlTable(bm.tables.legislation)}
        </section>

      `;

      renderBrazilStartupsBlock();
    }

    // Initialisation au chargement
    document.addEventListener('DOMContentLoaded', function () {
      setupTablistKeyboard();
      renderCarousel();
      setupCarouselCardSelection();
      renderEpisodeTabs();
      renderEpisodeExplorer();
      renderFactCheckFilters();
      renderFactChecks();
      renderDirCountrySelect();
      renderDirectoryTabs();
      renderDirectory();
      renderGlossaryTabs();
      renderGlossary();
      renderBrazilMirror();
      renderFranceMirror();
      switchMainTab('overview', { scrollToTabs: false });
      refreshIcons();
    });
