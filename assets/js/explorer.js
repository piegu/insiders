// Explorer INSIDERS — onglets accessibles, lecteur YouTube léger, agrandissement des images, quiz.
// Aucune collecte : le score du quiz est gardé au plus dans le stockage local du navigateur.
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  function store(key, value) {
    try {
      if (value === undefined) {
        var raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { return null; }
  }

  ready(function () {
    var root = document.getElementById('explorer');
    if (!root) return;
    initTabs(root);
    initVideos(root);
    var viewer = initLightbox(root);
    initReaders(root, viewer);
    initFlashcards(root);
    initQuiz(root);
  });

  // ---------------------------------------------------------------- Onglets
  function initTabs(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    var defaultId = root.getAttribute('data-default') || tabs[0].getAttribute('data-format');
    var wrap = root.querySelector('.explorer-tabs-wrap');

    function panelOf(tab) { return document.getElementById(tab.getAttribute('aria-controls')); }

    // Position naturelle (non collée) de la barre d'onglets : on se cale sur le
    // conteneur, jamais sur la barre collante elle-même ni sur l'onglet.
    function anchorY() {
      var stickyTop = parseFloat(getComputedStyle(wrap).top) || 64;
      var sentinel = root.querySelector(':scope > .page-subnav-sentinel');
      var natural = root.getBoundingClientRect().top + window.scrollY;
      if (sentinel) natural = sentinel.getBoundingClientRect().bottom + window.scrollY + (parseFloat(getComputedStyle(root).rowGap) || 0);
      return Math.max(0, Math.round(natural - stickyTop));
    }
    function alignToTabs() {
      var y = anchorY();
      if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: 'instant' });
    }

    function activate(id, opts) {
      opts = opts || {};
      var found = false;
      tabs.forEach(function (tab) {
        var on = tab.getAttribute('data-format') === id;
        if (on) found = true;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        var panel = panelOf(tab);
        if (panel) panel.hidden = !on;
        if (on && opts.focus) tab.focus({ preventScroll: true });
        if (on) {
          var list = tab.parentNode;
          if (list && list.scrollWidth > list.clientWidth + 1) {
            var rel = tab.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
            var left = rel - (list.clientWidth - tab.offsetWidth) / 2;
            list.scrollTo({ left: Math.max(0, left), behavior: opts.instant ? 'auto' : 'smooth' });
          }
        }
      });
      if (found) root.dispatchEvent(new CustomEvent('explorer:format', { detail: id }));
      return found;
    }

    function idFromHash() {
      var h = location.hash ? location.hash.slice(1) : '';
      try { h = decodeURIComponent(h); } catch (e) {}
      return h;
    }
    function isKnown(id) { return tabs.some(function (t) { return t.getAttribute('data-format') === id; }); }

    function setHash(id) {
      if (location.hash === '#' + id) return;
      if (history && history.pushState) history.pushState(null, '', '#' + id);
      else location.hash = '#' + id;
    }

    function fromUrl(instant) {
      var id = idFromHash();
      var known = isKnown(id);
      activate(known ? id : defaultId, { instant: instant });
      if (known) {
        alignToTabs();
        window.requestAnimationFrame(alignToTabs);
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function (e) {
        var id = tab.getAttribute('data-format');
        activate(id, {});
        setHash(id);
        alignToTabs();
        window.requestAnimationFrame(alignToTabs);
        // Après un clic souris ou tactile, les flèches du clavier pilotent le
        // contenu affiché (BD, fiches) au lieu de changer d'onglet.
        if (e.detail > 0) {
          var panel = panelOf(tab);
          var target = panel && (panel.querySelector('[data-reader]') || panel);
          if (target) target.focus({ preventScroll: true });
        }
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        var id = tabs[next].getAttribute('data-format');
        activate(id, { focus: true });
        setHash(id);
        alignToTabs();
      });
    });

    root.querySelectorAll('[data-goto-format]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-goto-format');
        activate(id, { focus: true });
        setHash(id);
        alignToTabs();
      });
    });

    if (history && 'scrollRestoration' in history && isKnown(idFromHash())) history.scrollRestoration = 'manual';
    fromUrl(true);
    if (isKnown(idFromHash())) {
      window.addEventListener('load', function () { if (isKnown(idFromHash())) alignToTabs(); });
    }
    window.addEventListener('hashchange', function () { fromUrl(false); });
    window.addEventListener('popstate', function () { fromUrl(false); });
    void wrap;
  }

  // ------------------------------------------------------- Lecteur YouTube léger
  function initVideos(root) {
    root.querySelectorAll('.explorer-video[data-youtube-id]').forEach(function (box) {
      var btn = box.querySelector('.explorer-video-play');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var id = box.getAttribute('data-youtube-id');
        if (!/^[A-Za-z0-9_-]{6,20}$/.test(id)) return;
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0';
        iframe.title = box.getAttribute('data-title') || 'Vidéo';
        iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        box.innerHTML = '';
        box.appendChild(iframe);
        iframe.focus();
      });
    });
  }


  // ------------------------------------------- Visionneuse plein écran (partagée)
  // Utilisée par l'infographie et par les planches de la BD : zoom (molette,
  // boutons + et −, pincement, double-clic), déplacement, fermeture (Échap,
  // bouton Fermer, balayage vers le bas à 100 %), focus piégé puis rendu.
  function initLightbox(root) {
    var dialog = document.getElementById('explorer-lightbox');
    if (!dialog) return null;
    var nav = dialog.querySelector('[data-viewer-nav]');
    var navPrev = dialog.querySelector('[data-viewer-prev]');
    var navNext = dialog.querySelector('[data-viewer-next]');
    var navCount = dialog.querySelector('[data-viewer-count]');
    var pager = null;
    var stage = dialog.querySelector('[data-viewer-stage]');
    var img = stage.querySelector('img');
    var caption = dialog.querySelector('.explorer-viewer-caption');
    var level = dialog.querySelector('[data-viewer-level]');
    var closeBtn = dialog.querySelector('[data-viewer-close]');
    var opener = null;
    var scale = 1, tx = 0, ty = 0, fitW = 0, fitH = 0;
    var natW = 0, natH = 0;
    var MAX = 6;
    var pointers = {};
    var pinch = null, drag = null, swipe = null, lastTap = 0;

    function maxScale() {
      if (!fitW || !natW) return MAX;
      return Math.max(2, Math.min(MAX, (natW / fitW) * 1.5));
    }
    function clamp() {
      var sw = stage.clientWidth, sh = stage.clientHeight;
      var w = fitW * scale, h = fitH * scale;
      var mx = Math.max(0, (w - sw) / 2), my = Math.max(0, (h - sh) / 2);
      tx = Math.max(-mx, Math.min(mx, tx));
      ty = Math.max(-my, Math.min(my, ty));
    }
    function apply() {
      clamp();
      img.style.width = fitW + 'px';
      img.style.height = fitH + 'px';
      img.style.transform = 'translate(-50%, -50%) translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
      level.textContent = Math.round(scale * 100) + ' %';
      dialog.classList.toggle('is-zoomed', scale > 1.01);
    }
    function fit() {
      natW = Number(img.getAttribute('data-w')) || img.naturalWidth || 1;
      natH = Number(img.getAttribute('data-h')) || img.naturalHeight || 1;
      var sw = stage.clientWidth, sh = stage.clientHeight;
      var k = Math.min(sw / natW, sh / natH);
      fitW = natW * k; fitH = natH * k;
    }
    // Zoom autour d'un point (coordonnées relatives au centre de la scène).
    function zoomAt(next, px, py) {
      next = Math.max(1, Math.min(maxScale(), next));
      var ratio = next / scale;
      tx = px - (px - tx) * ratio;
      ty = py - (py - ty) * ratio;
      scale = next;
      if (scale === 1) { tx = 0; ty = 0; }
      apply();
    }
    function centerOf(e) {
      var r = stage.getBoundingClientRect();
      return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
    }
    function reset() { scale = 1; tx = 0; ty = 0; fit(); apply(); }

    function setImage(btn) {
      img.setAttribute('data-w', btn.getAttribute('data-zoom-width') || '');
      img.setAttribute('data-h', btn.getAttribute('data-zoom-height') || '');
      img.alt = btn.getAttribute('data-alt') || '';
      caption.textContent = btn.getAttribute('data-caption') || '';
      caption.hidden = !caption.textContent;
      img.src = btn.getAttribute('data-full');
    }
    function syncPager() {
      if (!nav) return;
      nav.hidden = !pager;
      if (!pager) return;
      var i = pager.index(), n = pager.count;
      navCount.textContent = (i + 1) + ' / ' + n;
      navPrev.disabled = i === 0;
      navNext.disabled = i === n - 1;
    }
    function turn(delta) {
      if (!pager) return;
      var next = pager.index() + delta;
      if (next < 0 || next >= pager.count) return;
      pager.go(next);
      setImage(pager.button());
      syncPager();
      reset();
    }
    function open(btn, from, pg) {
      opener = from || btn;
      pager = pg || null;
      syncPager();
      img.setAttribute('data-w', btn.getAttribute('data-zoom-width') || '');
      img.setAttribute('data-h', btn.getAttribute('data-zoom-height') || '');
      img.alt = btn.getAttribute('data-alt') || '';
      caption.textContent = btn.getAttribute('data-caption') || '';
      caption.hidden = !caption.textContent;
      img.src = btn.getAttribute('data-full');
      document.documentElement.classList.add('explorer-viewer-open');
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      reset();
      if (!img.complete) img.addEventListener('load', function () { fit(); apply(); }, { once: true });
      closeBtn.focus();
    }
    function close() {
      if (typeof dialog.close === 'function' && dialog.open) dialog.close();
      else { dialog.removeAttribute('open'); onClosed(); }
    }
    function onClosed() {
      document.documentElement.classList.remove('explorer-viewer-open');
      img.removeAttribute('src');
      pointers = {}; pinch = null; drag = null; swipe = null;
      if (opener) opener.focus({ preventScroll: true });
    }

    root.querySelectorAll('.explorer-zoom').forEach(function (btn) {
      if (btn.closest('[data-reader]')) return;
      btn.addEventListener('click', function () { open(btn); });
    });
    if (navPrev) navPrev.addEventListener('click', function () { turn(-1); });
    if (navNext) navNext.addEventListener('click', function () { turn(1); });
    closeBtn.addEventListener('click', close);
    var widthBtn = dialog.querySelector('[data-viewer-width]');
    if (widthBtn) widthBtn.addEventListener('click', function () {
      var k = stage.clientWidth / fitW;
      if (k <= 1.05 || Math.abs(scale - k) < 0.05) { reset(); return; }
      scale = Math.min(maxScale(), k); tx = 0; ty = (fitH * scale - stage.clientHeight) / 2; apply();
    });
    dialog.querySelector('[data-viewer-in]').addEventListener('click', function () { zoomAt(scale * 1.4, 0, 0); });
    dialog.querySelector('[data-viewer-out]').addEventListener('click', function () { zoomAt(scale / 1.4, 0, 0); });
    dialog.addEventListener('close', onClosed);
    dialog.addEventListener('cancel', function () { /* Échap : le navigateur ferme, l'événement close suit */ });

    // Focus piégé (en plus du comportement natif de <dialog>).
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAt(scale * 1.4, 0, 0); return; }
      if (e.key === '-') { e.preventDefault(); zoomAt(scale / 1.4, 0, 0); return; }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        if (pager && scale <= 1.01 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { turn(e.key === 'ArrowRight' ? 1 : -1); return; }
        if (scale > 1.01) {
          var step = 60;
          if (e.key === 'ArrowLeft') tx += step;
          if (e.key === 'ArrowRight') tx -= step;
          if (e.key === 'ArrowUp') ty += step;
          if (e.key === 'ArrowDown') ty -= step;
          apply();
        }
        return;
      }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.slice.call(dialog.querySelectorAll('button')).filter(function (b) { return !b.disabled && !b.closest('[hidden]'); });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var c = centerOf(e);
      zoomAt(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), c.x, c.y);
    }, { passive: false });

    stage.addEventListener('dblclick', function (e) {
      var c = centerOf(e);
      if (scale > 1.01) reset(); else zoomAt(2.5, c.x, c.y);
    });

    function pts() { return Object.keys(pointers).map(function (k) { return pointers[k]; }); }
    stage.addEventListener('pointerdown', function (e) {
      stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var p = pts();
      if (p.length === 2) {
        var dx = p[0].x - p[1].x, dy = p[0].y - p[1].y;
        pinch = { d: Math.hypot(dx, dy), s: scale };
        drag = null; swipe = null;
      } else if (p.length === 1) {
        drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, moved: false };
        swipe = { x: e.clientX, y: e.clientY, t: Date.now() };
      }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pointers[e.pointerId]) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var p = pts();
      if (pinch && p.length === 2) {
        var dx = p[0].x - p[1].x, dy = p[0].y - p[1].y;
        var r = stage.getBoundingClientRect();
        var cx = (p[0].x + p[1].x) / 2 - r.left - r.width / 2;
        var cy = (p[0].y + p[1].y) / 2 - r.top - r.height / 2;
        zoomAt(pinch.s * Math.hypot(dx, dy) / pinch.d, cx, cy);
        return;
      }
      if (drag && p.length === 1) {
        var ddx = e.clientX - drag.x, ddy = e.clientY - drag.y;
        if (Math.abs(ddx) + Math.abs(ddy) > 4) drag.moved = true;
        if (scale > 1.01) {
          tx = drag.tx + ddx; ty = drag.ty + ddy;
          apply();
        } else if (swipe && ddy > 0 && Math.abs(ddy) > Math.abs(ddx)) {
          stage.style.transform = 'translateY(' + Math.min(ddy, 160) + 'px)';
        }
      }
    });
    function up(e) {
      var wasPinch = !!pinch;
      delete pointers[e.pointerId];
      var p = pts();
      if (p.length < 2) pinch = null;
      stage.style.transform = '';
      if (!wasPinch && swipe && p.length === 0) {
        var dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
        if (scale <= 1.01 && dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) { swipe = null; drag = null; close(); return; }
        if (pager && scale <= 1.01 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) { swipe = null; drag = null; turn(dx < 0 ? 1 : -1); return; }
        // Double-toucher : zoome ou revient à 100 %.
        if (e.pointerType === 'touch' && drag && !drag.moved) {
          var now = Date.now();
          if (now - lastTap < 320) {
            var c = centerOf(e);
            if (scale > 1.01) reset(); else zoomAt(2.5, c.x, c.y);
            lastTap = 0;
          } else lastTap = now;
        }
      }
      if (p.length === 0) { drag = null; swipe = null; }
    }
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', function (e) { delete pointers[e.pointerId]; pinch = null; drag = null; swipe = null; stage.style.transform = ''; });

    window.addEventListener('resize', function () { if (dialog.open) { var s = scale; fit(); scale = s; apply(); } });
    return { open: open };
  }

  // ---------------------------------------------------------------- Liseuse BD
  function initReaders(root, viewer) {
    root.querySelectorAll('[data-reader]').forEach(function (reader) {
      var pages = Array.prototype.slice.call(reader.querySelectorAll('.explorer-reader-page'));
      var n = pages.length;
      if (!n) return;
      var all = function (sel) { return Array.prototype.slice.call(reader.querySelectorAll(sel)); };
      var counter = reader.querySelector('[data-reader-counter]');
      var prevs = all('[data-reader-prev]');
      var nexts = all('[data-reader-next]');
      var thumbs = all('[data-reader-goto]');
      var strip = reader.querySelector('[data-reader-thumbs]');
      var stage = reader.querySelector('[data-reader-stage]');
      var frame = reader.querySelector('.explorer-reader-frame');
      var full = reader.querySelector('[data-reader-full]');
      var sideNum = reader.querySelector('[data-reader-side-num]');
      var sideText = reader.querySelector('[data-reader-side-text]');
      var panel = reader.closest('[role="tabpanel"]');
      var current = 0;

      function buttonOf(i) { return pages[i].querySelector('.explorer-zoom'); }
      function preload(i) {
        if (i < 0 || i >= n) return;
        var img = pages[i].querySelector('img');
        if (img && img.loading === 'lazy') img.loading = 'eager';
      }
      // Hauteur disponible sous la barre du site et la barre d'onglets.
      function fitHeight() {
        if (panel && panel.hidden) return;
        var topbar = document.querySelector('.site-topbar');
        var tabsWrap = root.querySelector('.explorer-tabs-wrap');
        var used = (topbar ? topbar.offsetHeight : 58) + 6 + (tabsWrap ? tabsWrap.offsetHeight : 66);
        used += frame.getBoundingClientRect().top - root.querySelector('.explorer-panels').getBoundingClientRect().top;
        used += parseFloat(getComputedStyle(root).rowGap) || 0;
        var h = Math.max(340, Math.floor(window.innerHeight - used - 10));
        frame.style.setProperty('--reader-h', h + 'px');
      }
      function show(i) {
        current = Math.max(0, Math.min(n - 1, i));
        pages.forEach(function (p, k) { p.hidden = k !== current; });
        preload(current); preload(current + 1); preload(current - 1);
        counter.textContent = (current + 1) + ' / ' + n;
        prevs.forEach(function (b) { b.disabled = current === 0; });
        nexts.forEach(function (b) { b.disabled = current === n - 1; });
        thumbs.forEach(function (t, k) {
          if (k === current) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
        });
        var t = thumbs[current];
        if (t && strip && strip.scrollWidth > strip.clientWidth + 1) {
          var rel = t.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft;
          strip.scrollTo({ left: Math.max(0, rel - (strip.clientWidth - t.offsetWidth) / 2), behavior: 'smooth' });
        }
        if (sideNum) sideNum.textContent = String(current + 1);
        if (sideText) sideText.textContent = (buttonOf(current).getAttribute('data-alt') || '').replace(/^Planche \d+\s*[:,]?\s*/, '');
      }
      function step(d) { show(current + d); }
      var pager = { count: n, index: function () { return current; }, go: show, button: function () { return buttonOf(current); } };

      reader.classList.add('is-enhanced');
      all('[data-reader-controls],[data-reader-arrow],[data-reader-thumbs],[data-reader-side]').forEach(function (el) { el.hidden = false; });
      prevs.forEach(function (b) { b.addEventListener('click', function () { step(-1); if (b.disabled) reader.focus({ preventScroll: true }); }); });
      nexts.forEach(function (b) { b.addEventListener('click', function () { step(1); if (b.disabled) reader.focus({ preventScroll: true }); }); });
      thumbs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); }); });

      var swiped = 0;
      pages.forEach(function (p, k) {
        var b = buttonOf(k);
        b.addEventListener('click', function () {
          if (Date.now() - swiped < 400) return;
          if (viewer) viewer.open(b, b, pager);
        });
      });
      if (full) full.addEventListener('click', function () { if (viewer) viewer.open(buttonOf(current), full, pager); });

      document.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        if (!panel || panel.hidden) return;
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target;
        if (t && t.closest && (t.closest('[role="tablist"]') || t.closest('#nav-drawer') || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
        var dialog = document.getElementById('explorer-lightbox');
        if (dialog && dialog.open) return;
        e.preventDefault();
        step(e.key === 'ArrowRight' ? 1 : -1);
      });

      var sx = null, sy = null;
      stage.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1) { sx = null; return; }
        sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      }, { passive: true });
      stage.addEventListener('touchmove', function (e) {
        if (sx === null || e.touches.length !== 1) return;
        var mx = e.touches[0].clientX - sx, my = e.touches[0].clientY - sy;
        if (Math.abs(mx) > 10 && Math.abs(mx) > Math.abs(my) && e.cancelable) e.preventDefault();
      }, { passive: false });
      stage.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var t = e.changedTouches[0];
        var dx = t.clientX - sx, dy = t.clientY - sy;
        sx = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
        swiped = Date.now();
        step(dx < 0 ? 1 : -1);
      }, { passive: true });
      stage.addEventListener('touchcancel', function () { sx = null; }, { passive: true });

      root.addEventListener('explorer:format', function () { fitHeight(); });
      window.addEventListener('resize', fitHeight);
      show(0);
      fitHeight();
    });
  }

  // ------------------------------------------------------- Cartes mémoire
  function initFlashcards(root) {
    root.querySelectorAll('[data-flashcards]').forEach(function (box) {
      var cards = Array.prototype.slice.call(box.querySelectorAll('[data-fc-card]'));
      if (!cards.length) return;
      var panel = box.closest('[role="tabpanel"]');
      var stage = box.querySelector('[data-fc-stage]');
      var counter = box.querySelector('[data-fc-counter]');
      var prev = box.querySelector('[data-fc-prev]');
      var next = box.querySelector('[data-fc-next]');
      var empty = box.querySelector('[data-fc-empty]');
      var live = box.querySelector('[data-fc-live]');
      var filters = { category: 'all', region: 'all' };
      var pos = 0;

      function visible() {
        return cards.filter(function (c) {
          return (filters.category === 'all' || c.getAttribute('data-category') === filters.category) &&
            (filters.region === 'all' || c.getAttribute('data-region') === filters.region);
        });
      }
      function setFlipped(card, on, announce) {
        var btn = card.querySelector('.explorer-fc-toggle');
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        card.classList.toggle('is-flipped', on);
        if (announce && live) {
          var back = card.querySelector('.explorer-fc-back-text');
          var take = card.querySelector('.explorer-fc-takeaway');
          live.textContent = on
            ? 'Verso. ' + (back ? back.textContent : '') + (take ? ' ' + take.textContent : '')
            : 'Recto. ' + (card.querySelector('.explorer-fc-front-text') || {}).textContent;
        }
      }
      function render() {
        var list = visible();
        if (pos >= list.length) pos = Math.max(0, list.length - 1);
        cards.forEach(function (c) { c.hidden = list.indexOf(c) !== pos; });
        if (!list.length) {
          counter.textContent = '0 / 0';
          prev.disabled = true;
          next.disabled = true;
          empty.hidden = false;
          return;
        }
        empty.hidden = true;
        counter.textContent = (pos + 1) + ' / ' + list.length;
        prev.disabled = pos === 0;
        next.disabled = pos === list.length - 1;
      }
      function go(delta) {
        var list = visible();
        if (!list.length) return;
        var target = pos + delta;
        if (target < 0 || target >= list.length) return;
        setFlipped(list[pos], false, false);
        pos = target;
        render();
      }

      box.classList.add('is-enhanced');
      box.querySelectorAll('[data-fc-controls]').forEach(function (el) { el.hidden = false; });

      cards.forEach(function (card) {
        var btn = card.querySelector('.explorer-fc-toggle');
        btn.addEventListener('click', function () {
          setFlipped(card, btn.getAttribute('aria-pressed') !== 'true', true);
        });
      });
      prev.addEventListener('click', function () { go(-1); });
      next.addEventListener('click', function () { go(1); });

      box.querySelectorAll('[data-fc-filter]').forEach(function (group) {
        var kind = group.getAttribute('data-fc-filter');
        group.addEventListener('click', function (e) {
          var chip = e.target.closest('.explorer-fc-chip');
          if (!chip) return;
          filters[kind] = chip.getAttribute('data-fc-value');
          group.querySelectorAll('.explorer-fc-chip').forEach(function (b) {
            b.setAttribute('aria-pressed', b === chip ? 'true' : 'false');
          });
          cards.forEach(function (c) { setFlipped(c, false, false); });
          pos = 0;
          render();
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        if (!panel || panel.hidden) return;
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target;
        if (t && t.closest && t.closest('[role="tablist"]')) return;
        if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        e.preventDefault();
        go(e.key === 'ArrowRight' ? 1 : -1);
      });

      var sx = null, sy = null;
      stage.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1) { sx = null; return; }
        sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      }, { passive: true });
      stage.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var t = e.changedTouches[0];
        var dx = t.clientX - sx, dy = t.clientY - sy;
        sx = null;
        if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
        go(dx < 0 ? 1 : -1);
      }, { passive: true });

      render();
    });
  }

  // ------------------------------------------------------------------- Quiz
  function initQuiz(root) {
    var box = document.getElementById('explorer-quiz');
    var dataEl = document.getElementById('explorer-quiz-data');
    if (!box || !dataEl) return;
    var data;
    try { data = JSON.parse(dataEl.textContent); } catch (e) { return; }
    var questions = data.questions || [];
    if (!questions.length) return;
    var key = data.storageKey || 'insiders-explorer-quiz';
    var letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    var state;

    function fresh() { return { index: 0, answers: [], done: false }; }

    function load() {
      var s = store(key);
      if (s && Array.isArray(s.answers) && s.answers.length <= questions.length && typeof s.index === 'number' && s.total === questions.length) {
        return { index: Math.min(s.index, questions.length - 1), answers: s.answers, done: !!s.done };
      }
      return fresh();
    }
    function save() {
      store(key, { index: state.index, answers: state.answers, done: state.done, total: questions.length });
    }

    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    }

    function score() {
      return state.answers.filter(function (a, i) { return a === questions[i].answer; }).length;
    }

    function renderStart() {
      box.innerHTML = '';
      var card = el('div', 'quiz-card quiz-start');
      card.appendChild(el('p', 'quiz-kicker', questions.length + ' questions'));
      card.appendChild(el('h3', 'quiz-question', data.title || 'Quiz INSIDERS'));
      if (data.description) card.appendChild(el('p', 'quiz-desc', data.description));
      var prev = store(key);
      if (prev && prev.best != null && prev.bestTotal === questions.length) {
        card.appendChild(el('p', 'quiz-best', 'Meilleur score enregistré dans ce navigateur : ' + prev.best + ' / ' + questions.length));
      }
      var actions = el('div', 'quiz-actions');
      var start = el('button', 'quiz-btn quiz-btn-primary', state.answers.length && !state.done ? 'Reprendre le quiz' : 'Commencer le quiz');
      start.type = 'button';
      start.addEventListener('click', function () {
        if (state.done) state = fresh();
        renderQuestion(true);
      });
      actions.appendChild(start);
      if (state.answers.length && !state.done) {
        var reset = el('button', 'quiz-btn', 'Recommencer');
        reset.type = 'button';
        reset.addEventListener('click', function () { state = fresh(); save(); renderQuestion(true); });
        actions.appendChild(reset);
      }
      card.appendChild(actions);
      card.appendChild(el('p', 'quiz-privacy', 'Votre progression et votre score restent dans ce navigateur. Rien n’est envoyé ni collecté.'));
      box.appendChild(card);
    }

    function renderQuestion(focus) {
      if (state.done || state.index >= questions.length) return renderResult(focus);
      var i = state.index;
      var q = questions[i];
      var answered = state.answers.length > i;
      box.innerHTML = '';
      var card = el('div', 'quiz-card');

      var head = el('div', 'quiz-head');
      head.appendChild(el('span', 'quiz-kicker', 'Question ' + (i + 1) + ' / ' + questions.length));
      head.appendChild(el('span', 'quiz-score-live', 'Score : ' + score()));
      card.appendChild(head);
      var prog = el('div', 'quiz-progress');
      prog.setAttribute('role', 'progressbar');
      prog.setAttribute('aria-valuemin', '0');
      prog.setAttribute('aria-valuemax', String(questions.length));
      prog.setAttribute('aria-valuenow', String(i + (answered ? 1 : 0)));
      prog.setAttribute('aria-label', 'Progression du quiz');
      var bar = el('span', 'quiz-progress-bar');
      bar.style.width = ((i + (answered ? 1 : 0)) / questions.length * 100) + '%';
      prog.appendChild(bar);
      card.appendChild(prog);

      var meta = el('div', 'quiz-meta');
      if (q.episodeLabel) meta.appendChild(el('span', 'quiz-chip', q.episodeLabel));
      if (q.topicLabel) meta.appendChild(el('span', 'quiz-chip quiz-chip-soft', q.topicLabel));
      if (meta.childNodes.length) card.appendChild(meta);

      var title = el('h3', 'quiz-question', q.question);
      title.id = 'quiz-question-title';
      title.tabIndex = -1;
      card.appendChild(title);

      var list = el('div', 'quiz-options');
      list.setAttribute('role', 'group');
      list.setAttribute('aria-labelledby', 'quiz-question-title');
      q.options.forEach(function (opt, k) {
        var b = el('button', 'quiz-option');
        b.type = 'button';
        b.appendChild(el('span', 'quiz-letter', letters[k] || String(k + 1)));
        b.appendChild(el('span', 'quiz-option-text', opt));
        if (answered) {
          b.disabled = true;
          if (k === q.answer) { b.classList.add('is-correct'); b.appendChild(el('span', 'quiz-mark', 'Bonne réponse')); }
          else if (k === state.answers[i]) { b.classList.add('is-wrong'); b.appendChild(el('span', 'quiz-mark', 'Votre réponse')); }
        } else {
          b.addEventListener('click', function () {
            state.answers[i] = k;
            save();
            renderQuestion(false);
            var fb = box.querySelector('.quiz-feedback');
            if (fb) fb.focus({ preventScroll: true });
          });
        }
        list.appendChild(b);
      });
      card.appendChild(list);

      if (!answered) {
        if (q.hint) {
          var hintBtn = el('button', 'quiz-hint-btn', 'Afficher un indice');
          hintBtn.type = 'button';
          hintBtn.setAttribute('aria-expanded', 'false');
          var hint = el('p', 'quiz-hint', q.hint);
          hint.hidden = true;
          hintBtn.addEventListener('click', function () {
            hint.hidden = !hint.hidden;
            hintBtn.setAttribute('aria-expanded', hint.hidden ? 'false' : 'true');
            hintBtn.textContent = hint.hidden ? 'Afficher un indice' : 'Masquer l’indice';
          });
          card.appendChild(hintBtn);
          card.appendChild(hint);
        }
      } else {
        var ok = state.answers[i] === q.answer;
        var fb = el('div', 'quiz-feedback ' + (ok ? 'is-correct' : 'is-wrong'));
        fb.tabIndex = -1;
        fb.setAttribute('role', 'status');
        fb.appendChild(el('p', 'quiz-feedback-title', ok ? 'Bonne réponse !' : 'Ce n’est pas la bonne réponse.'));
        if (!ok) fb.appendChild(el('p', 'quiz-feedback-answer', 'La bonne réponse était : ' + (letters[q.answer] || '') + '. ' + q.options[q.answer]));
        if (q.explanation) fb.appendChild(el('p', 'quiz-explanation', q.explanation));
        var links = el('div', 'quiz-links');
        if (q.episodeHref) {
          var a = el('a', 'quiz-link', 'Revoir ' + (q.episodeLabel || 'l’épisode') + ' →');
          a.href = q.episodeHref;
          links.appendChild(a);
        }
        if (q.sourceHref && q.sourceHref !== q.episodeHref) {
          var s = el('a', 'quiz-link', 'Voir le passage cité sur le site →');
          s.href = q.sourceHref;
          links.appendChild(s);
        }
        if (links.childNodes.length) fb.appendChild(links);
        card.appendChild(fb);

        var actions = el('div', 'quiz-actions');
        if (i > 0) {
          var prevBtn = el('button', 'quiz-btn', '← Précédente');
          prevBtn.type = 'button';
          prevBtn.addEventListener('click', function () { state.index = i - 1; renderReview(true); });
          actions.appendChild(prevBtn);
        }
        var next = el('button', 'quiz-btn quiz-btn-primary', i + 1 < questions.length ? 'Question suivante →' : 'Voir mon score →');
        next.type = 'button';
        next.addEventListener('click', function () {
          if (i + 1 < questions.length) {
            state.index = Math.max(state.index, i + 1);
            // Si l'on revient en arrière, avancer vers la question suivante déjà répondue ou la première non répondue.
            if (state.answers.length > i + 1) { state.index = i + 1; save(); return renderReview(true); }
            state.index = state.answers.length;
            if (state.index >= questions.length) state.done = true;
            save();
            renderQuestion(true);
          } else {
            state.done = true;
            save();
            renderResult(true);
          }
        });
        actions.appendChild(next);
        card.appendChild(actions);
      }
      box.appendChild(card);
      if (focus) title.focus({ preventScroll: true });
    }

    // Relecture d'une question déjà répondue (bouton « Précédente »).
    function renderReview(focus) {
      var saved = state.index;
      renderQuestion(focus);
      state.index = saved;
    }

    function renderResult(focus) {
      var total = questions.length;
      var sc = score();
      var prev = store(key) || {};
      var best = (prev.bestTotal === total && prev.best != null) ? Math.max(prev.best, sc) : sc;
      store(key, { index: total - 1, answers: state.answers, done: true, total: total, best: best, bestTotal: total });

      box.innerHTML = '';
      var card = el('div', 'quiz-card quiz-result');
      card.appendChild(el('p', 'quiz-kicker', 'Résultat'));
      var h = el('h3', 'quiz-question', 'Votre score : ' + sc + ' / ' + total);
      h.tabIndex = -1;
      card.appendChild(h);
      var pct = Math.round(sc / total * 100);
      var msg = pct === 100 ? 'Sans faute : vous connaissez INSIDERS sur le bout des doigts.'
        : pct >= 75 ? 'Très bon résultat : l’essentiel de la série est acquis.'
        : pct >= 50 ? 'Bon début : quelques épisodes méritent d’être revus.'
        : 'La série vous réserve encore des découvertes : les liens ci-dessous vous y ramènent.';
      card.appendChild(el('p', 'quiz-desc', msg));
      card.appendChild(el('p', 'quiz-best', 'Meilleur score dans ce navigateur : ' + best + ' / ' + total));

      // Épisodes à revoir : ceux où au moins une réponse est fausse.
      var missed = {};
      questions.forEach(function (q, i) {
        if (state.answers[i] !== q.answer && q.episode) {
          missed[q.episode] = missed[q.episode] || { label: q.episodeLabel, href: q.episodeHref, n: 0 };
          missed[q.episode].n++;
        }
      });
      var eps = Object.keys(missed).sort(function (a, b) { return a - b; });
      if (eps.length) {
        card.appendChild(el('p', 'quiz-review-title', 'À revoir en priorité'));
        var ul = el('ul', 'quiz-review-list');
        eps.forEach(function (ep) {
          var li = el('li');
          var a = el('a', 'quiz-link', missed[ep].label + ' · ' + missed[ep].n + (missed[ep].n > 1 ? ' réponses à revoir' : ' réponse à revoir'));
          a.href = missed[ep].href;
          li.appendChild(a);
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      var det = el('details', 'quiz-details');
      det.appendChild(el('summary', '', 'Revoir toutes les questions et leurs corrections'));
      var ol = el('ol', 'quiz-recap');
      questions.forEach(function (q, i) {
        var li = el('li', state.answers[i] === q.answer ? 'is-correct' : 'is-wrong');
        li.appendChild(el('p', 'quiz-recap-q', q.question));
        li.appendChild(el('p', 'quiz-recap-a', (state.answers[i] === q.answer ? '✓ ' : '✗ Votre réponse : ' + q.options[state.answers[i]] + ' · ') + 'Bonne réponse : ' + q.options[q.answer]));
        if (q.explanation) li.appendChild(el('p', 'quiz-explanation', q.explanation));
        ol.appendChild(li);
      });
      det.appendChild(ol);
      card.appendChild(det);

      var actions = el('div', 'quiz-actions');
      var again = el('button', 'quiz-btn quiz-btn-primary', 'Recommencer');
      again.type = 'button';
      again.addEventListener('click', function () {
        var p = store(key) || {};
        state = fresh();
        store(key, { index: 0, answers: [], done: false, total: total, best: p.best, bestTotal: p.bestTotal });
        renderQuestion(true);
      });
      actions.appendChild(again);
      card.appendChild(actions);
      box.appendChild(card);
      if (focus) h.focus({ preventScroll: true });
    }

    state = load();
    if (state.done) renderResult(false);
    else if (state.answers.length) renderQuestion(false);
    else renderStart();
  }
})();
