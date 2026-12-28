// =========================================================================
// INSIDERS — Progressive Enhancement Multi-Pages (SEO Statique)
// Tout le contenu éditorial est déjà présent en HTML brut.
// Ce script ajoute : tiroir, Spotlight multi-pages, filtres interactifs,
// graphiques Chart.js, sélecteur SV/Brésil, scroll-spy et formulaire.
// =========================================================================

const ROOT = typeof window.__INSIDERS_ROOT__ === 'string' ? window.__INSIDERS_ROOT__ : './';
const IS_PT = /^pt/i.test((document.documentElement && document.documentElement.lang) || window.__INSIDERS_LANG__ || '');
const ROUTES = IS_PT ? {
  episodes: 'episodios/',
  brazil: 'espelho-brasil/',
  france: 'espelho-franca/',
  factcheck: 'fact-checking/',
  directory: 'diretorio/',
  glossary: 'glossario-ia/',
  demarche: 'metodologia-fontes/'
} : {
  episodes: 'episodes/',
  brazil: 'miroir-bresil/',
  france: 'miroir-france/',
  factcheck: 'fact-checking/',
  directory: 'annuaire/',
  glossary: 'glossaire-ia/',
  demarche: 'demarche-sources/'
};

const EPISODE_SLUGS = IS_PT ? {
  1: '1-coracao-do-vale-do-silicio',
  2: '2-bolha-da-ia',
  3: '3-tech-poder-trump-musk-thiel',
  4: '4-fabrica-gigantes-do-amanha',
  5: '5-ia-perigo-para-humanidade',
  6: '6-vale-do-silicio-quer-nosso-bem'
} : {
  1: '1-au-coeur-silicon-valley',
  2: '2-bulle-ia',
  3: '3-tech-pouvoir-trump-musk-thiel',
  4: '4-fabrique-geants-demain',
  5: '5-ia-danger-humanite',
  6: '6-silicon-valley-bien'
};

const state = {
  chartMode: document.body ? (document.body.getAttribute('data-default-chart-mode') || 'revenue') : 'revenue',
  brazilChartMode: 'consumer',
  brazilStartupFilter: 'all',
  fcEpisode: 'all',
  fcTopic: 'all',
  dirType: 'all',
  glossaryCat: 'all'
};

let spotlightActiveIndex = -1;
let macroChartInstance = null;
let brazilUsageChartInstance = null;

function relUrl(subpath) {
  return ROOT + subpath.replace(/^\/+/, '');
}

function anchorSlug(name) {
  return String(name || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function episodeUrl(epId) {
  const slug = EPISODE_SLUGS[epId];
  return slug ? relUrl(ROUTES.episodes + slug + '/') : relUrl(ROUTES.episodes);
}

function scrollToElement(id) {
  const el = document.getElementById(id);
  if (el && typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// =========================================================================
// TIROIR DE NAVIGATION
// =========================================================================
function openDrawer() {
  const drawer = document.getElementById('nav-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const toggleBtn = document.getElementById('menu-toggle');
  if (!drawer || !backdrop) return;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  const closeBtn = document.getElementById('drawer-close-btn');
  if (closeBtn) closeBtn.focus();
}

function closeDrawer() {
  const drawer = document.getElementById('nav-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const toggleBtn = document.getElementById('menu-toggle');
  if (!drawer || !backdrop) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  backdrop.classList.remove('is-open');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.focus();
  }
  document.body.style.overflow = '';
}

function toggleDrawer() {
  const drawer = document.getElementById('nav-drawer');
  if (drawer && drawer.classList.contains('is-open')) {
    closeDrawer();
  } else {
    openDrawer();
  }
}

// =========================================================================
// CARROUSEL ACCUEIL
// =========================================================================
function scrollCarousel(direction) {
  const track = document.getElementById('carousel-track');
  if (!track) return;
  if (typeof track.scrollBy === 'function') {
    track.scrollBy({ left: direction * 340, behavior: 'smooth' });
  } else {
    track.scrollLeft += direction * 340;
  }
}


// =========================================================================
// GRAPHIQUE INTERACTIF CHART.JS (INSIDERS #2 & #4)
// =========================================================================
function renderChart() {
  const canvas = document.getElementById('macro-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  const styles = getComputedStyle(document.documentElement);
  const colTerracotta = styles.getPropertyValue('--data-1').trim() || '#c43d1f';
  const colSage = styles.getPropertyValue('--data-2').trim() || '#2d6a4f';
  const colAmber = styles.getPropertyValue('--data-3').trim() || '#d97706';
  const colPetrol = styles.getPropertyValue('--data-4').trim() || '#1d3557';
  const colText = styles.getPropertyValue('--on-surface-variant').trim() || '#555';
  const colGrid = styles.getPropertyValue('--outline-variant').trim() || '#e5e5e0';

  if (macroChartInstance) {
    macroChartInstance.destroy();
  }

  const titleEl = document.getElementById('chart-title');
  const capEl = document.getElementById('chart-caption');

  let config;
  if (state.chartMode === 'revenue') {
    if (titleEl) titleEl.textContent = IS_PT ? "A equação econômica da IA: Receitas reais vs. Expectativas (US$ bi)" : "L'équation économique de l'IA : Revenus réels vs Attentes (Md$)";
    if (capEl) capEl.textContent = IS_PT ? "Dados citados no INSIDERS #2 (Frédéric Rombaut & Carlos Diaz): a distância entre a receita atual dos laboratórios de IA, o mercado médico GLP-1 e os US$ 2,5 trilhões de ARR necessários em 5 anos." : "Données citées dans INSIDERS #2 (Frédéric Rombaut & Carlos Diaz) : l'écart entre le chiffre d'affaires actuel des labos IA, le marché médical GLP-1 et les 2 500 Md$ d'ARR requis d'ici 5 ans.";
    config = {
      type: 'bar',
      data: {
        labels: IS_PT ? [
          'Labs de IA (est. ano)',
          'Medicamentos GLP-1 (atual)',
          'Mercado global de IA (atual)',
          'VC investidos (6 meses)',
          'ARR necessário em 5 anos'
        ] : [
          'Labos IA (est. année)',
          'Médicaments GLP-1 (actuel)',
          'Marché IA global (actuel)',
          'VC déployés (6 mois)',
          'ARR requis dans 5 ans'
        ],
        datasets: [{
          label: IS_PT ? 'Bilhões de dólares (US$)' : 'Milliards de dollars ($)',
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
          tooltip: { callbacks: { label: ctx => ctx.parsed.y + (IS_PT ? ' US$ bi' : ' Md$') } }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: colGrid },
            ticks: { color: colText, callback: v => v + (IS_PT ? ' US$ bi' : ' Md$') }
          },
          x: {
            grid: { display: false },
            ticks: { color: colText }
          }
        }
      }
    };
  } else {
    if (titleEl) titleEl.textContent = IS_PT ? "Tempo necessário para atingir > US$ 1 trilhão de valuation (anos)" : "Temps nécessaire pour atteindre > 1 000 Md$ de valorisation (années)";
    if (capEl) capEl.textContent = IS_PT ? "Contraste destacado por Chloé Roumengas no INSIDERS #4: a Anthropic atingiu US$ 1,5 trilhão em 5 anos de existência, contra 42 anos para a Apple ultrapassar a marca de US$ 1 trilhão." : "Contraste souligné par Chloé Roumengas dans INSIDERS #4 : Anthropic atteint 1 500 Md$ en 5 ans d'existence, contre 42 ans pour qu'Apple franchisse le seuil des 1 000 Md$.";
    config = {
      type: 'bar',
      data: {
        labels: IS_PT ? ['Apple (para US$ 1 tri)', 'Anthropic (para US$ 1,5 tri)'] : ['Apple (pour 1 000 Md$)', 'Anthropic (pour 1 500 Md$)'],
        datasets: [{
          label: IS_PT ? 'Anos desde a fundação' : 'Années depuis la fondation',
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
          tooltip: { callbacks: { label: ctx => ctx.parsed.x + (IS_PT ? ' anos' : ' ans') } }
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: colGrid },
            ticks: { color: colText, callback: v => v + (IS_PT ? ' anos' : ' ans') }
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
// FACT-CHECKING (FILTRES PROGRESSIFS SUR HTML PRÉ-RENDU)
// =========================================================================
function updateFactCheckUI() {
  const listEl = document.getElementById('factcheck-list');
  if (!listEl) return;

  document.querySelectorAll('[data-fc-ep]').forEach(btn => {
    const active = btn.getAttribute('data-fc-ep') === String(state.fcEpisode);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-fc-topic]').forEach(btn => {
    const active = btn.getAttribute('data-fc-topic') === String(state.fcTopic);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const banner = document.getElementById('fc-context-banner');
  if (banner) {
    if (state.fcEpisode !== 'all') {
      banner.style.display = 'flex';
      banner.innerHTML = IS_PT ? ('<span>Filtro ativo: <strong>INSIDERS #' + state.fcEpisode + '</strong></span><button type="button" class="pill-tab is-sage is-active" onclick="resetFactCheckFilters()">Mostrar todos os episódios</button>') : ('<span>Filtre actif : <strong>INSIDERS #' + state.fcEpisode + '</strong></span><button type="button" class="pill-tab is-sage is-active" onclick="resetFactCheckFilters()">Afficher tous les épisodes</button>');
    } else {
      banner.style.display = 'none';
      banner.innerHTML = '';
    }
  }

  let visible = 0;
  listEl.querySelectorAll('.fc-card').forEach(card => {
    const ep = card.getAttribute('data-fc-episode');
    const topic = card.getAttribute('data-fc-topic-cat');
    const matchEp = state.fcEpisode === 'all' || String(ep) === String(state.fcEpisode);
    const matchTopic = state.fcTopic === 'all' || topic === state.fcTopic;
    const show = matchEp && matchTopic;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  let emptyEl = document.getElementById('fc-empty-state');
  if (visible === 0) {
    if (!emptyEl) {
      emptyEl = document.createElement('div');
      emptyEl.id = 'fc-empty-state';
      emptyEl.className = 'empty-state';
      emptyEl.innerHTML = IS_PT ? '<strong>Nenhuma ficha de fact-checking corresponde a esta combinação.</strong><span>Redefina os filtros para exibir todas as verificações.</span><button type="button" class="pill-tab is-sage is-active" onclick="resetFactCheckFilters()">Mostrar tudo</button>' : '<strong>Aucune fiche de fact-checking ne correspond à cette combinaison.</strong><span>Réinitialisez les filtres pour afficher l\'ensemble des vérifications.</span><button type="button" class="pill-tab is-sage is-active" onclick="resetFactCheckFilters()">Afficher tout</button>';
      listEl.appendChild(emptyEl);
    }
    emptyEl.style.display = '';
  } else if (emptyEl) {
    emptyEl.style.display = 'none';
  }
}

function setFcEpisode(val) {
  state.fcEpisode = val;
  updateFactCheckUI();
}

function setFcTopic(val) {
  state.fcTopic = val;
  updateFactCheckUI();
}

function resetFactCheckFilters() {
  state.fcEpisode = 'all';
  state.fcTopic = 'all';
  updateFactCheckUI();
}

// =========================================================================
// ANNUAIRE (FILTRES & INDEX A-Z SUR HTML PRÉ-RENDU)
// =========================================================================
function updateDirectoryUI() {
  if (typeof syncCountryFlagPicker === 'function') syncCountryFlagPicker();
  const grid = document.getElementById('directory-grid');
  if (!grid) return;

  const queryEl = document.getElementById('dir-search');
  const epEl = document.getElementById('dir-ep-select');
  const countryEl = document.getElementById('dir-country-select');

  const query = (queryEl ? queryEl.value : '').trim().toLowerCase();
  const epFilter = epEl ? epEl.value : 'all';
  const countryFilter = countryEl ? countryEl.value : 'all';

  document.querySelectorAll('[data-dir-type]').forEach(btn => {
    const active = btn.getAttribute('data-dir-type') === state.dirType;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const presentLetters = new Set();
  let visible = 0;

  grid.querySelectorAll('.entity-card').forEach(card => {
    const type = card.getAttribute('data-entity-type') || '';
    const countries = (card.getAttribute('data-entity-countries') || '').split(',');
    const eps = (card.getAttribute('data-entity-eps') || '').split(',');
    const searchBlob = (card.getAttribute('data-entity-search') || '').toLowerCase();
    const letter = card.getAttribute('data-sort-letter') || '';

    const matchType = state.dirType === 'all' || type === state.dirType || (state.dirType === 'institution' && type === 'org');
    const matchCountry = countryFilter === 'all' || countries.includes(countryFilter);
    const matchEp = epFilter === 'all' || eps.includes(epFilter);
    const matchText = !query || searchBlob.includes(query);

    const show = matchType && matchCountry && matchEp && matchText;
    card.style.display = show ? '' : 'none';
    if (show) {
      visible++;
      presentLetters.add(letter);
    }
  });

  document.querySelectorAll('#dir-az .dir-az-btn').forEach(btn => {
    const l = btn.getAttribute('data-az-letter');
    const enabled = presentLetters.has(l);
    btn.disabled = !enabled;
    btn.classList.toggle('is-disabled', !enabled);
  });

  let emptyEl = document.getElementById('dir-empty-state');
  if (visible === 0) {
    if (!emptyEl) {
      emptyEl = document.createElement('div');
      emptyEl.id = 'dir-empty-state';
      emptyEl.className = 'empty-state';
      emptyEl.style.gridColumn = '1 / -1';
      emptyEl.innerHTML = IS_PT ? '<strong>Nenhuma entidade encontrada para este filtro.</strong><span>Tente outra palavra-chave ou redefina os filtros.</span><button type="button" class="pill-tab is-petrol is-active" onclick="resetDirectory()">Redefinir diretório</button>' : '<strong>Aucune entité trouvée pour ce filtre.</strong><span>Essayez un autre mot-clé ou réinitialisez les filtres.</span><button type="button" class="pill-tab is-petrol is-active" onclick="resetDirectory()">Réinitialiser l\'annuaire</button>';
      grid.appendChild(emptyEl);
    }
    emptyEl.style.display = '';
  } else if (emptyEl) {
    emptyEl.style.display = 'none';
  }
}

function setDirType(val) {
  state.dirType = val;
  updateDirectoryUI();
}

function renderDirectory() {
  updateDirectoryUI();
}

function jumpToDirLetter(letter) {
  const cards = document.querySelectorAll('#directory-grid .entity-card');
  for (const card of cards) {
    if (card.style.display !== 'none' && card.getAttribute('data-sort-letter') === letter) {
      if (card.id && typeof scrollToAnchorCleanly === 'function') scrollToAnchorCleanly('#' + card.id, 'smooth');
      else card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      break;
    }
  }
}

function resetDirectory() {
  state.dirType = 'all';
  const q = document.getElementById('dir-search');
  const ep = document.getElementById('dir-ep-select');
  const cs = document.getElementById('dir-country-select');
  if (q) q.value = '';
  if (ep) ep.value = 'all';
  if (cs) cs.value = 'all';
  updateDirectoryUI();
}

// =========================================================================
// GLOSSAIRE IA (FILTRES & EXEMPLES SUR HTML PRÉ-RENDU)
// =========================================================================
function setGlossaryCat(cat) {
  state.glossaryCat = cat;
  document.querySelectorAll('[data-glossary-cat]').forEach(btn => {
    const active = btn.getAttribute('data-glossary-cat') === cat;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('#glossary-grid .glossary-card').forEach(card => {
    const c = card.getAttribute('data-glossary-card-cat');
    card.style.display = (cat === 'all' || c === cat) ? '' : 'none';
  });
}

function toggleGlossaryExample(targetId, btn) {
  const box = document.getElementById(targetId);
  if (!box) return;
  const isOpen = box.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', String(isOpen));
  const labelSpan = btn.querySelector('span');
  if (labelSpan) {
    labelSpan.textContent = IS_PT ? (isOpen ? "Ocultar exemplo" : "Ver exemplo do documentário") : (isOpen ? "Masquer l'exemple" : "Voir l'exemple du documentaire");
  }
}

// =========================================================================
// MIROIR BRÉSIL & MIROIR FRANCE (CHART.JS, FILTRE STARTUPS, SCROLL-SPY)
// =========================================================================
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
        barThickness: 28
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (ctx) => ' ' + ctx.parsed.x + ' %' } }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          ticks: { callback: (v) => v + ' %' },
          grid: { color: '#ecebe4' }
        },
        y: {
          grid: { display: false },
          ticks: { font: { weight: '600' }, color: '#1d1d1f' }
        }
      }
    }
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

function setBrazilStartupFilter(cat) {
  state.brazilStartupFilter = cat;
  document.querySelectorAll('[data-br-startup-filter]').forEach(btn => {
    const active = btn.getAttribute('data-br-startup-filter') === cat;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  document.querySelectorAll('[data-br-startup-group]').forEach(el => {
    const grp = el.getAttribute('data-br-startup-group');
    el.style.display = (cat === 'all' || grp === cat) ? '' : 'none';
  });
}

function setActiveSubnav(navId, attrName, sectionId) {
  document.querySelectorAll('#' + navId + ' .br-subnav-pill').forEach(link => {
    const active = link.getAttribute(attrName) === sectionId;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

function jumpToBrazilSection(sectionId) {
  setActiveSubnav('br-subnav', 'data-br-target', sectionId);
  scrollToElement(sectionId);
}

function jumpToFranceSection(sectionId) {
  setActiveSubnav('fr-subnav', 'data-fr-target', sectionId);
  scrollToElement(sectionId);
}

function setupScrollSpy(navId, attrName, sectionIds) {
  if (!document.getElementById(navId) || typeof IntersectionObserver === 'undefined') return;
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;
  const obs = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        setActiveSubnav(navId, attrName, entry.target.id);
        break;
      }
    }
  }, { rootMargin: '-20% 0px -65% 0px' });
  sections.forEach(s => obs.observe(s));
}

// =========================================================================
// RECHERCHE SPOTLIGHT MULTI-PAGES (VRAIS LIENS <a href>)
// =========================================================================
function handleSpotlightInput(rawQuery) {
  const resultsEl = document.getElementById('spotlight-results');
  const clearBtn = document.getElementById('spotlight-clear-btn');
  if (!resultsEl) return;
  const q = (rawQuery || '').trim().toLowerCase();

  if (clearBtn) clearBtn.classList.toggle('is-visible', q.length > 0);
  if (q.length < 2) {
    resultsEl.classList.remove('is-open');
    resultsEl.innerHTML = '';
    return;
  }

  const matches = [];

  if (typeof EPISODES !== 'undefined') {
    EPISODES.forEach(ep => {
      const hay = (ep.title + ' ' + ep.shortTitle + ' ' + ep.pitch + ' ' + ep.theses.map(t => t.title + ' ' + t.desc).join(' ')).toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          type: IS_PT ? 'Episódio' : 'Épisode',
          badgeClass: 'badge-terracotta',
          title: ep.code + ' — ' + ep.shortTitle,
          sub: ep.hook,
          href: episodeUrl(ep.id) + '#ep-video',
          hubHref: relUrl(ROUTES.episodes + '#ep-hub-' + ep.id)
        });
      }
    });
  }

  if (typeof FACT_CHECKS !== 'undefined') {
    FACT_CHECKS.forEach(fc => {
      const hay = (fc.title + ' ' + fc.videoClaim + ' ' + fc.scienceFact + ' ' + fc.sources + ' ' + fc.verdict).toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          type: 'Fact-Check',
          badgeClass: 'badge-sage',
          title: fc.title,
          sub: 'INSIDERS #' + fc.episode + ' · ' + fc.verdict,
          href: relUrl(ROUTES.factcheck + '#' + fc.id)
        });
      }
    });
  }

  if (typeof ENTITIES !== 'undefined') {
    ENTITIES.forEach(ent => {
      const hay = (ent.name + ' ' + ent.role + ' ' + (ent.platform || '') + ' ' + (ent.section || '')).toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          type: IS_PT ? 'Diretório' : 'Annuaire',
          badgeClass: 'badge-amber',
          title: ent.name,
          sub: ent.role,
          href: relUrl(ROUTES.directory + '#ent-' + anchorSlug(ent.name))
        });
      }
    });
  }

  if (typeof GLOSSARY !== 'undefined') {
    GLOSSARY.forEach(g => {
      const hay = (g.term + ' ' + g.aka + ' ' + g.definition + ' ' + g.example).toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          type: IS_PT ? 'Glossário' : 'Glossaire',
          badgeClass: 'badge-petrol',
          title: g.term,
          sub: g.definition.slice(0, 110) + '…',
          href: relUrl(ROUTES.glossary + '#gl-' + anchorSlug(g.term))
        });
      }
    });
  }

  if ('brésil bresil brasil brasilia brasília pbia pl 2338 ceia ufg maritaca pix whatsapp'.includes(q)) {
    matches.push({
      type: IS_PT ? 'Espelho Brasil' : 'Miroir Brésil',
      badgeClass: 'badge-sage',
      title: IS_PT ? 'Dossiê Espelho Brasil (8 seções, 9 tabelas)' : 'Dossier Miroir Brésil (8 sections, 9 tableaux)',
      sub: IS_PT ? 'Usos, PBIA, PL 2338, startups de IA, universidades e VC no Brasil' : 'Usages, PBIA, PL 2338, startups IA, universités et VC au Brésil',
      href: relUrl(ROUTES.brazil + '#br-sec-summary')
    });
  }
  if ('france frança franca mistral ai act cnil bpifrance paris saclay'.includes(q)) {
    matches.push({
      type: IS_PT ? 'Espelho França' : 'Miroir France',
      badgeClass: 'badge-petrol',
      title: IS_PT ? 'Dossiê Espelho França (7 seções, 7 tabelas)' : 'Dossier Miroir France (7 sections, 7 tableaux)',
      sub: IS_PT ? 'Usos INSEE, investimentos, startups, clusters de IA e EU AI Act' : 'Usages INSEE, investissements, startups, clusters IA et AI Act',
      href: relUrl(ROUTES.france + '#fr-sec-summary')
    });
  }

  if (matches.length === 0) {
    resultsEl.innerHTML = IS_PT ? '<div class="spotlight-item" style="cursor:default;"><span class="spotlight-item-title">Nenhum resultado para "' + rawQuery.replace(/</g, '&lt;') + '"</span><span class="spotlight-item-sub">Tente outra palavra-chave (ex.: CoreWeave, Acemoglu, PBIA, Mistral, Moravec).</span></div>' : '<div class="spotlight-item" style="cursor:default;"><span class="spotlight-item-title">Aucun résultat pour « ' + rawQuery.replace(/</g, '&lt;') + ' »</span><span class="spotlight-item-sub">Essayez un autre mot-clé (ex. CoreWeave, Acemoglu, PBIA, Mistral, Moravec).</span></div>';
    resultsEl.classList.add('is-open');
    return;
  }

  const onEpisodesHub = !!document.getElementById('ep-hub-1');
  resultsEl.innerHTML = matches.slice(0, 10).map((m, i) => {
    const href = (onEpisodesHub && m.hubHref) ? m.hubHref : m.href;
    return '<a class="spotlight-item" id="spotlight-opt-' + i + '" role="option" href="' + href + '">' +
      '<span class="spotlight-item-head">' +
        '<span class="spotlight-item-title">' + m.title + '</span>' +
        '<span class="badge ' + m.badgeClass + '">' + m.type + '</span>' +
      '</span>' +
      '<span class="spotlight-item-sub">' + m.sub + '</span>' +
    '</a>';
  }).join('');
  spotlightActiveIndex = -1;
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

// --- Spotlight : aller à la cible exacte (fiche, épisode, fact-check, concept) ---
function spotlightItems() {
  const resultsEl = document.getElementById('spotlight-results');
  if (!resultsEl || !resultsEl.classList.contains('is-open')) return [];
  return Array.from(resultsEl.querySelectorAll('a.spotlight-item'));
}

function setSpotlightActive(index) {
  const items = spotlightItems();
  if (!items.length) { spotlightActiveIndex = -1; return; }
  const n = items.length;
  spotlightActiveIndex = ((index % n) + n) % n;
  items.forEach((it, i) => {
    const active = i === spotlightActiveIndex;
    it.classList.toggle('is-active', active);
    it.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  const el = items[spotlightActiveIndex];
  if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest' });
  const input = document.getElementById('spotlight-search');
  if (input) input.setAttribute('aria-activedescendant', el.id);
}

function closeSpotlightResults() {
  const resultsEl = document.getElementById('spotlight-results');
  if (resultsEl) resultsEl.classList.remove('is-open');
  spotlightActiveIndex = -1;
  const input = document.getElementById('spotlight-search');
  if (input) input.removeAttribute('aria-activedescendant');
}

// Si les filtres de la page masquent la cible, on les réinitialise pour la rendre visible.
function revealSearchTarget(target) {
  if (!target) return false;
  const hidden = () => target.style.display === 'none' || getComputedStyle(target).display === 'none';
  if (!hidden()) return false;
  if (target.classList.contains('entity-card') && typeof resetDirectory === 'function') resetDirectory();
  else if (target.classList.contains('glossary-card') && typeof setGlossaryCat === 'function') setGlossaryCat('all');
  else if (target.classList.contains('fc-card') && typeof resetFactCheckFilters === 'function') resetFactCheckFilters();
  else if (target.closest && target.closest('[data-br-startup-group]') && typeof setBrazilStartupFilter === 'function') setBrazilStartupFilter('all');
  if (hidden()) {
    // Dernier recours : on réaffiche la cible elle-même.
    target.style.display = '';
  }
  return true;
}

function highlightSearchTarget(target) {
  if (!target) return;
  document.querySelectorAll('.is-search-target').forEach(el => el.classList.remove('is-search-target'));
  // Relance l'animation même si la même cible est choisie deux fois.
  void target.offsetWidth;
  target.classList.add('is-search-target');
  clearTimeout(highlightSearchTarget._t);
  highlightSearchTarget._t = setTimeout(() => target.classList.remove('is-search-target'), 3600);
}

function idFromHash(hash) {
  if (!hash || hash.length < 2) return '';
  try { return decodeURIComponent(hash.slice(1)); } catch (_) { return hash.slice(1); }
}

function goToSearchTarget(hash, updateHistory) {
  const id = idFromHash(hash);
  const target = id ? document.getElementById(id) : null;
  if (!target) return false;
  revealSearchTarget(target);
  closeSpotlightResults();
  if (updateHistory) {
    if (history && history.pushState) history.pushState(null, '', '#' + id);
    else location.hash = '#' + id;
  }
  const settle = () => { if (typeof scrollToAnchorCleanly === 'function') scrollToAnchorCleanly('#' + id, 'auto'); };
  settle();
  [80, 220, 450, 800].forEach(ms => setTimeout(settle, ms));
  highlightSearchTarget(target);
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  try { target.focus({ preventScroll: true }); } catch (_) {}
  return true;
}

function samePageUrl(url) {
  const norm = p => p.replace(/index\.html$/, '');
  return url.origin === location.origin && norm(url.pathname) === norm(location.pathname);
}

function activateSpotlightItem(link) {
  if (!link) return;
  const href = link.getAttribute('href') || '';
  let url;
  try { url = new URL(href, location.href); } catch (_) { return; }
  if (url.hash && samePageUrl(url) && document.getElementById(idFromHash(url.hash))) {
    goToSearchTarget(url.hash, true);
    return;
  }
  // Autre page : navigation normale ; à l'arrivée, l'ancre est révélée, recalée et surlignée.
  closeSpotlightResults();
  window.location.href = url.href;
}

function initSpotlightNavigation() {
  const input = document.getElementById('spotlight-search');
  const resultsEl = document.getElementById('spotlight-results');
  if (!input || !resultsEl) return;
  resultsEl.setAttribute('role', 'listbox');
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-controls', 'spotlight-results');
  input.setAttribute('aria-autocomplete', 'list');

  resultsEl.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a.spotlight-item');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    activateSpotlightItem(link);
  });

  input.addEventListener('keydown', (e) => {
    const items = spotlightItems();
    if (e.key === 'ArrowDown' && items.length) {
      e.preventDefault();
      setSpotlightActive(spotlightActiveIndex + 1);
    } else if (e.key === 'ArrowUp' && items.length) {
      e.preventDefault();
      setSpotlightActive(spotlightActiveIndex <= 0 ? items.length - 1 : spotlightActiveIndex - 1);
    } else if (e.key === 'Enter' && items.length) {
      e.preventDefault();
      activateSpotlightItem(items[spotlightActiveIndex >= 0 ? spotlightActiveIndex : 0]);
    } else if (e.key === 'Escape') {
      closeSpotlightResults();
    }
  });

  // Arrivée par URL avec ancre (même page rechargée ou autre page) : révéler puis surligner.
  function revealFromHash() {
    const id = idFromHash(location.hash);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    const changed = revealSearchTarget(target);
    if (/^(ent-|gl-|fc-|ep-hub-|ep-video$|br-sec-summary$|fr-sec-summary$)/.test(id)) highlightSearchTarget(target);
    if (changed && typeof scrollToAnchorCleanly === 'function') {
      [0, 120, 400].forEach(ms => setTimeout(() => scrollToAnchorCleanly(location.hash, 'auto'), ms));
    }
  }
  revealFromHash();
  window.addEventListener('hashchange', () => setTimeout(revealFromHash, 0));
  window.addEventListener('pageshow', () => setTimeout(revealFromHash, 0));
}

document.addEventListener('DOMContentLoaded', initSpotlightNavigation);

// =========================================================================
// FORMULAIRE DE CONTACT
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
    feedback.textContent = IS_PT ? "Por favor, informe seu nome, um e-mail válido e sua mensagem antes de enviar." : "Merci de renseigner votre nom, une adresse e-mail valide et votre message avant d'envoyer.";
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
  if (submitLabel) submitLabel.textContent = IS_PT ? 'Enviando...' : 'Envoi en cours...';
  feedback.className = 'contact-feedback';
  feedback.textContent = IS_PT ? 'Enviando sua mensagem…' : 'Envoi de votre message en cours…';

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
      throw new Error((data && data.error) || (IS_PT ? 'Erro no servidor' : 'Erreur serveur'));
    }
    const safeName = name.replace(/</g, '&lt;');
    feedback.className = 'contact-feedback is-success';
    feedback.innerHTML = IS_PT ? ('<strong>Obrigado, ' + safeName + '!</strong> Sua mensagem foi enviada para Pierre. Ele responderá no e-mail informado.') : ('<strong>Merci ' + safeName + ' !</strong> Votre message a bien été transmis à Pierre. Il vous répondra à l\'adresse e-mail indiquée.');
    form.reset();
  } catch (_) {
    feedback.className = 'contact-feedback is-error';
    feedback.innerHTML = IS_PT ? 'Desculpe, sua mensagem não pôde ser enviada no momento. Tente novamente em alguns instantes ou escreva para Pierre pelo <a href="https://www.linkedin.com/in/pierreguillou/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.' : 'Désolé, votre message n\'a pas pu être envoyé pour le moment. Merci de réessayer dans quelques instants, ou d\'écrire à Pierre via <a href="https://www.linkedin.com/in/pierreguillou/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.';
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    if (submitLabel) submitLabel.textContent = originalLabel;
  }
}

// =========================================================================
// UTILITAIRES & INITIALISATION
// =========================================================================
function copyText(text, btn) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  if (!btn) return;
  const label = btn.querySelector('span');
  const orig = label ? label.textContent : 'Copier';
  btn.classList.add('is-copied');
  if (label) label.textContent = IS_PT ? 'Copiado!' : 'Copié !';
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


// Pré-remplissage du formulaire de contact quand on arrive depuis
// « Proposer une source ou un complément » (?sujet=complement&page=…&url=…#contact).
// Une visite directe de demarche-sources/#contact ne change rien.
function applyContributionPrefill() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const params = new URLSearchParams(window.location.search);
  if (params.get('sujet') !== 'complement') return;

  const page = String(params.get('page') || '').replace(/\s+/g, ' ').trim().slice(0, 180);
  const rawUrl = String(params.get('url') || '').trim().slice(0, 300);
  let url = '';
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' && parsed.hostname === 'piegu.github.io' && parsed.pathname.indexOf('/insiders/') === 0) {
      url = parsed.origin + parsed.pathname;
    }
  } catch (_) {}

  const label = page || 'cette page';
  const topicText = 'Complément / source pour : ' + label + (url ? ' — ' + url : '');

  const topicEl = document.getElementById('contact-topic');
  if (topicEl) {
    let opt = Array.from(topicEl.options).find(o => o.value === topicText);
    if (!opt) {
      opt = document.createElement('option');
      opt.value = topicText;
      opt.textContent = topicText;
      topicEl.appendChild(opt);
    }
    topicEl.value = topicText;
  }

  const panel = document.getElementById('contact');
  if (panel && !document.getElementById('contact-context')) {
    const note = document.createElement('p');
    note.id = 'contact-context';
    note.className = 'contact-context';
    note.textContent = url
      ? 'Votre proposition concerne : ' + label + ' — ' + url
      : 'Votre proposition concerne : ' + label;
    const sub = panel.querySelector('.contact-panel-sub');
    if (sub && sub.parentNode) sub.insertAdjacentElement('afterend', note);
    else panel.insertBefore(note, form);
  }

  const msgEl = document.getElementById('contact-message');
  if (msgEl && !msgEl.value) {
    msgEl.placeholder = IS_PT ? 'Informe a fonte verificável, o dado recente ou o complemento útil…' : 'Indiquez la source vérifiable, le chiffre récent ou le complément utile…';
  }
}

document.addEventListener('DOMContentLoaded', function () {
  refreshIcons();

  // Graphiques Chart.js si présents sur la page
  if (document.getElementById('macro-chart')) {
    renderChart();
  }
  if (document.getElementById('br-usage-chart')) {
    renderBrazilUsageChart();
  }

  // Scroll-spy Miroir Brésil / Miroir France
  setupScrollSpy('br-subnav', 'data-br-target', [
    'br-sec-summary', 'br-sec-usage', 'br-sec-invest', 'br-sec-geo',
    'br-sec-startups', 'br-sec-unis', 'br-sec-eco', 'br-sec-law'
  ]);
  setupScrollSpy('fr-subnav', 'data-fr-target', [
    'fr-sec-summary', 'fr-sec-usage', 'fr-sec-invest', 'fr-sec-startups',
    'fr-sec-geo', 'fr-sec-law'
  ]);

  applyUrlQueryParams();
  applyContributionPrefill();
});

function normalizeQueryValue(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function applyUrlQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get('q');
  if (qParam) {
    const spotlight = document.getElementById('spotlight-search') || document.getElementById('spotlight-input');
    if (spotlight) {
      spotlight.value = qParam;
      if (typeof handleSpotlightInput === 'function') handleSpotlightInput(qParam);
    }
    const dirSearch = document.getElementById('dir-search');
    if (dirSearch) {
      dirSearch.value = qParam;
      if (typeof updateDirectoryUI === 'function') updateDirectoryUI();
    }
  }

  if (document.getElementById('directory-grid')) {
    const pays = params.get('pays');
    const countryEl = document.getElementById('dir-country-select');
    if (pays && countryEl) {
      const wanted = normalizeQueryValue(pays);
      const aliases = {
        bresil: 'BR', brazil: 'BR', br: 'BR',
        france: 'FR', fr: 'FR',
        'etats unis': 'US', usa: 'US', us: 'US', 'united states': 'US', eua: 'US',
        canada: 'CA', ca: 'CA',
        'royaume uni': 'GB', uk: 'GB', gb: 'GB',
        'pays bas': 'NL', nl: 'NL',
        italie: 'IT', italy: 'IT', it: 'IT',
        taiwan: 'TW', tw: 'TW'
      };
      const aliasCode = aliases[wanted] || null;
      let matched = null;
      Array.from(countryEl.options).forEach(opt => {
        if (matched || opt.value === 'all') return;
        const label = normalizeQueryValue(opt.textContent);
        const val = normalizeQueryValue(opt.value);
        if (aliasCode && opt.value === aliasCode) matched = opt.value;
        else if (!aliasCode && (val === wanted || label === wanted || label.indexOf(wanted) !== -1)) matched = opt.value;
      });
      if (!matched && aliasCode) {
        Array.from(countryEl.options).forEach(opt => {
          if (!matched && opt.value === aliasCode) matched = opt.value;
        });
      }
      if (matched) {
        countryEl.value = matched;
        updateDirectoryUI();
      }
    }
  }

  if (document.getElementById('factcheck-list')) {
    const epParam = params.get('ep');
    if (epParam && /^[1-6]$/.test(epParam)) {
      state.fcEpisode = epParam;
      updateFactCheckUI();
    }
    const themeParam = params.get('theme');
    if (themeParam) {
      const wanted = normalizeQueryValue(themeParam);
      let matched = null;
      document.querySelectorAll('[data-fc-topic]').forEach(btn => {
        const topic = btn.getAttribute('data-fc-topic');
        if (!topic || topic === 'all' || matched) return;
        const norm = normalizeQueryValue(topic);
        if (norm === wanted || norm.indexOf(wanted) !== -1 || wanted.indexOf(norm) !== -1) matched = topic;
      });
      if (matched) {
        state.fcTopic = matched;
        updateFactCheckUI();
      }
    }
  }

  const catParam = params.get('cat');
  if (catParam && document.getElementById('glossary-cat-tabs')) {
    const wanted = normalizeQueryValue(catParam);
    let matched = null;
    document.querySelectorAll('[data-glossary-cat]').forEach(btn => {
      const cat = btn.getAttribute('data-glossary-cat');
      if (!cat || cat === 'all' || matched) return;
      const norm = normalizeQueryValue(cat);
      if (norm === wanted || norm.indexOf(wanted) !== -1 || wanted.indexOf(norm) !== -1) matched = cat;
    });
    if (matched && typeof setGlossaryCat === 'function') setGlossaryCat(matched);
  }
}


// =========================================================================
// BARRE DE PROGRESSION DE LECTURE (HAUT D'ÉCRAN) + SCROLL-SPY MENU INTERNE
// =========================================================================
function initReadingProgress() {
  const wrap = document.getElementById('reading-progress');
  const bar = document.getElementById('reading-progress-bar');
  if (!wrap || !bar) return;

  let ticking = false;
  function update() {
    ticking = false;
    const doc = document.documentElement;
    const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
    bar.style.width = pct.toFixed(2) + '%';
    wrap.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

function initPageSubnavSpy() {
  const nav = document.getElementById('page-subnav');
  if (!nav || typeof IntersectionObserver === 'undefined') return;
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const targets = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if (!targets.length) return;

  const obs = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(a => {
          const active = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', active);
          if (active) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
        break;
      }
    }
  }, { rootMargin: '-18% 0px -68% 0px' });

  targets.forEach(t => obs.observe(t));
}

function initStickySubnavAndBackToTop() {
  const topbar = document.querySelector('.site-topbar');
  function syncTopbarHeight() {
    if (!topbar) return;
    const h = Math.round(topbar.getBoundingClientRect().height || 58);
    document.documentElement.style.setProperty('--topbar-h', h + 'px');
  }
  syncTopbarHeight();
  window.addEventListener('resize', syncTopbarHeight, { passive: true });

  const subnav = document.getElementById('page-subnav');
  if (subnav && subnav.parentNode && typeof IntersectionObserver !== 'undefined') {
    const sentinel = document.createElement('div');
    sentinel.className = 'page-subnav-sentinel';
    sentinel.setAttribute('aria-hidden', 'true');
    subnav.parentNode.insertBefore(sentinel, subnav);

    const topOffset = (topbar ? Math.round(topbar.getBoundingClientRect().height || 58) : 58) + 5;
    const stickyObs = new IntersectionObserver(entries => {
      const entry = entries[0];
      if (!entry) return;
      const stuck = !entry.isIntersecting && entry.boundingClientRect.top < topOffset;
      subnav.classList.toggle('is-stuck', stuck);
    }, { rootMargin: `-${topOffset}px 0px 0px 0px`, threshold: 0 });
    stickyObs.observe(sentinel);
  }

  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    let ticking = false;
    function updateBackBtn() {
      ticking = false;
      backBtn.classList.toggle('is-visible', window.scrollY > 420);
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateBackBtn);
      }
    }, { passive: true });
    backBtn.addEventListener('click', () => {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
    updateBackBtn();
  }
}


function scrollToAnchorCleanly(hash, behavior) {
  if (!hash || hash.length < 2) return;
  let id;
  try { id = decodeURIComponent(hash.slice(1)); } catch (_) { id = hash.slice(1); }
  const target = document.getElementById(id);
  if (!target) return;

  const gap = 16;
  // Bas réel de toutes les barres fixes/collantes visibles en haut de l'écran
  // (barre du site + sous-menu interne s'il est encore visible).
  function coverBottom() {
    let bottom = 0;
    const topbar = document.querySelector('.site-topbar');
    if (topbar) {
      const r = topbar.getBoundingClientRect();
      if (r.height > 0 && r.bottom > 0) bottom = Math.max(bottom, r.bottom);
    }
    const subnav = document.getElementById('page-subnav');
    if (subnav) {
      const r = subnav.getBoundingClientRect();
      const cs = getComputedStyle(subnav);
      const visible = r.height > 0 && r.bottom > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
      // Le sous-menu ne compte que s'il est collé juste sous la barre du site.
      if (visible && r.top <= bottom + 12) bottom = Math.max(bottom, r.bottom);
    }
    return bottom;
  }
  // On aligne le haut de l'élément ciblé lui-même (et son titre s'il était plus haut),
  // jamais un titre intérieur décalé par le padding du bloc (cas du panneau #contact).
  function alignTop() {
    const tTop = target.getBoundingClientRect().top;
    const h = /^H[1-6]$/.test(target.tagName) ? target : target.querySelector('h1, h2, h3, h4, h5, h6');
    if (!h) return tTop;
    return Math.min(tTop, h.getBoundingClientRect().top);
  }
  function jump(y) {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: Math.max(0, Math.min(maxScroll, Math.round(y))), behavior: 'instant' });
  }

  const token = (scrollToAnchorCleanly._token = (scrollToAnchorCleanly._token || 0) + 1);
  // Quelques passes suffisent : la hauteur du sous-menu change quand il devient collant.
  for (let i = 0; i < 4; i++) {
    if (token !== scrollToAnchorCleanly._token) return;
    const delta = alignTop() - (coverBottom() + gap);
    if (Math.abs(delta) < 1) break;
    const before = window.scrollY;
    jump(before + delta);
    if (Math.abs(window.scrollY - before) < 1) break; // butée haut/bas de page
  }
}

function initCleanAnchorScroll() {
  // Tout lien interne vers une ancre de la même page (sous-menu, sommaires, boutons).
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest && e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.length < 2) return;
    let id;
    try { id = decodeURIComponent(href.slice(1)); } catch (_) { id = href.slice(1); }
    if (!document.getElementById(id)) return;
    e.preventDefault();
    if (history && history.pushState) history.pushState(null, '', href);
    else location.hash = href;
    scrollToAnchorCleanly(href, 'smooth');
  });

  // Arrivée directe par URL avec #ancre : le navigateur saute vers l'ancre après
  // DOMContentLoaded, parfois après le chargement (polices, images). On recale donc
  // plusieurs fois, sauf si le visiteur a déjà fait défiler lui-même.
  let userActed = false;
  const markUser = () => { userActed = true; };
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => window.addEventListener(ev, markUser, { passive: true }));

  function settleFromUrl() {
    if (userActed) return;
    if (location.hash && location.hash.length > 1) scrollToAnchorCleanly(location.hash, 'auto');
  }
  function scheduleSettle() {
    [0, 60, 160, 320, 600, 1000, 1600].forEach(ms => window.setTimeout(settleFromUrl, ms));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => settleFromUrl());
  }
  if (location.hash && location.hash.length > 1) {
    scheduleSettle();
    window.addEventListener('load', scheduleSettle);
    window.addEventListener('pageshow', scheduleSettle);
  }
  window.addEventListener('hashchange', () => {
    userActed = false;
    scheduleSettle();
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initReadingProgress();
  initPageSubnavSpy();
  initStickySubnavAndBackToTop();
  initCleanAnchorScroll();
});


// Filtre pays : menu personnalisé avec drapeaux SVG (les <option> ne peuvent pas afficher d'image).
function flagAssetRoot() {
  const link = document.querySelector('link[rel="stylesheet"][href*="assets/css/"]');
  if (!link) return './';
  return link.getAttribute('href').replace(/assets\/css\/styles\.css.*$/, '');
}

function flagImgsForCodes(codes, root) {
  return String(codes || '').split(',').filter(Boolean).map(code => {
    const img = document.createElement('img');
    img.className = 'flag-img';
    img.src = root + 'assets/images/flags/' + code.trim().toLowerCase() + '.svg';
    img.alt = '';
    img.width = 20;
    img.height = 15;
    img.decoding = 'async';
    return img;
  });
}

function syncCountryFlagPicker() {
  const select = document.getElementById('dir-country-select');
  const picker = document.getElementById('dir-country-picker');
  if (!select || !picker) return;
  const btn = picker.querySelector('.dir-country-btn');
  if (!btn) return;
  const opt = select.options[select.selectedIndex];
  const flags = btn.querySelector('.dir-country-btn-flags');
  const label = btn.querySelector('.dir-country-btn-label');
  if (label) label.textContent = opt ? opt.textContent.trim() : '';
  if (flags) {
    flags.replaceChildren(...flagImgsForCodes(opt ? opt.getAttribute('data-flag-codes') : '', flagAssetRoot()));
  }
  picker.querySelectorAll('.dir-country-option').forEach(item => {
    item.setAttribute('aria-selected', String(item.getAttribute('data-value') === select.value));
  });
}

function initCountryFlagPicker() {
  const select = document.getElementById('dir-country-select');
  if (!select || document.getElementById('dir-country-picker')) return;
  const picker = document.createElement('div');
  picker.className = 'dir-country-picker is-enhanced';
  picker.id = 'dir-country-picker';
  select.parentNode.insertBefore(picker, select);
  picker.appendChild(select);
  select.classList.add('dir-country-native');
  select.setAttribute('tabindex', '-1');
  select.setAttribute('aria-hidden', 'true');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'dir-country-btn form-control';
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', IS_PT ? 'Filtrar por país' : 'Filtrer par pays');
  const flags = document.createElement('span');
  flags.className = 'dir-country-btn-flags';
  const label = document.createElement('span');
  label.className = 'dir-country-btn-label';
  btn.appendChild(flags);
  btn.appendChild(label);
  picker.appendChild(btn);

  const menu = document.createElement('ul');
  menu.className = 'dir-country-menu';
  menu.hidden = true;
  menu.setAttribute('role', 'listbox');
  const root = flagAssetRoot();
  Array.from(select.options).forEach(opt => {
    const li = document.createElement('li');
    li.setAttribute('role', 'none');
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'dir-country-option';
    item.setAttribute('role', 'option');
    item.setAttribute('data-value', opt.value);
    flagImgsForCodes(opt.getAttribute('data-flag-codes'), root).forEach(img => item.appendChild(img));
    const text = document.createElement('span');
    text.textContent = opt.textContent.trim();
    item.appendChild(text);
    item.addEventListener('click', () => {
      select.value = opt.value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      if (typeof renderDirectory === 'function') renderDirectory();
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      syncCountryFlagPicker();
    });
    li.appendChild(item);
    menu.appendChild(li);
  });
  picker.appendChild(menu);

  btn.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!picker.contains(e.target)) {
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }
  });
  select.addEventListener('change', syncCountryFlagPicker);
  syncCountryFlagPicker();
}

document.addEventListener('DOMContentLoaded', initCountryFlagPicker);
