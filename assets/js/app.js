/* ───────────────────────────────────────────────────────────────────────────
   Insty — first-launch onboarding

   A short story, one feature per page: a promise on top, a phone showing it
   under it, one button. Shaped like InvisChat's first launch (and the store's
   best): no question first, no badges, no cards of text — just the one thing
   each page is about. The pages are listed in FULL and LITE below; their
   words come from i18n.js.

   Query parameters (all optional)
     lang=en|tr|de|id|es|pt|ar|fr|ms|hi|af   language; falls back to the
                                             browser's, then English
     full=1|0         1 (default) the Instagram features; 0 the Studio-only
                      story the app asks for while its Instagram tools are
                      switched off (iOS review builds)
     platform=ios|android   names the store on the payment line
     theme=light|dark       defaults to the device setting
     start=<n>              opens on page n (from 1)

   Inside the app it talks to Flutter: it reports where the user is on the
   `AppBridge` handler, and Flutter steps it back through `window.Guide`.
   Opened in a plain browser both do nothing, and the last button starts the
   story over so it can be previewed.
   ─────────────────────────────────────────────────────────────────────────── */

(function () {
  'use strict';

  var I18N = window.GUIDE_I18N || {};
  var APP_NAME = window.GUIDE_APP_NAME || 'Insty';
  var FALLBACK_LANG = 'en';
  var RTL_LANGUAGES = ['ar'];

  // ── The pages ────────────────────────────────────────────────────────────
  //
  //   scene   the phone drawn under the words (see SCENES)
  //   title   a string id; words between *stars* are highlighted — keep the
  //           stars on what the user would lose or gain, not on a spec
  //   desc    one short line under it
  //
  // What people install Insty for comes first. The line under the button is
  // reassurance while there is more to see, and the disclaimer on the last.

  var FULL = [
    { scene: 'download', title: 'ob_download_title', desc: 'ob_download_desc' },
    { scene: 'ghost', title: 'ob_ghost_title', desc: 'ob_ghost_desc' },
    { scene: 'unsent', title: 'ob_unsent_title', desc: 'ob_unsent_desc' },
    { scene: 'caption', title: 'ob_studio_title', desc: 'ob_studio_desc' },
  ];

  // Review builds: nothing about Instagram, only what the Studio does.
  var LITE = [
    { scene: 'templates', title: 'ob_templates_title', desc: 'ob_templates_desc' },
    { scene: 'caption', title: 'ob_captions_title', desc: 'ob_captions_desc' },
    { scene: 'editor', title: 'ob_editor_title', desc: 'ob_editor_desc' },
  ];

  // ── Parameters ───────────────────────────────────────────────────────────

  var params = new URLSearchParams(window.location.search);
  var lang = pickLanguage(params.get('lang'));
  var isRtl = RTL_LANGUAGES.indexOf(lang) !== -1;
  var full = ['0', 'false', 'no'].indexOf(String(params.get('full'))) === -1;
  var platform = pickPlatform(params.get('platform'));
  var PAGES = full ? FULL : LITE;

  function pickLanguage(requested) {
    var known = Object.keys(I18N.continue || {});
    var wanted = [requested, navigator.language, (navigator.languages || [])[0]];
    for (var i = 0; i < wanted.length; i++) {
      if (!wanted[i]) continue;
      var code = String(wanted[i]).toLowerCase().split(/[-_]/)[0];
      if (known.indexOf(code) !== -1) return code;
    }
    return FALLBACK_LANG;
  }

  function pickPlatform(requested) {
    var wanted = String(requested || '').toLowerCase();
    if (wanted === 'ios' || wanted === 'android') return wanted;
    var agent = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(agent) || (/Macintosh/i.test(agent) && navigator.maxTouchPoints > 1)) return 'ios';
    return 'android';
  }

  // ── Words ────────────────────────────────────────────────────────────────

  /** The translation for a string id, falling back to English. */
  function t(id, vars) {
    var entry = I18N[id];
    if (!entry) return '';
    var value = entry[lang] || entry[FALLBACK_LANG] || '';
    return value.replace(/\{(\w+)\}/g, function (match, key) {
      if (key === 'app') return APP_NAME;
      return vars && key in vars ? String(vars[key]) : match;
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /** A translation, ready for markup. */
  function text(id, vars) {
    return escapeHtml(t(id, vars));
  }

  /** A title, its *starred* words in the brand gradient on a highlighter stroke. */
  function title(id) {
    return text(id).replace(/\*([^*]+)\*/g, '<span class="mk"><span class="hl">$1</span></span>');
  }

  // ── Icons: line icons on a 24×24 grid ────────────────────────────────────

  var ICONS = {
    download: '<path d="M12 4v11"/><path d="M7.5 10.8L12 15.3l4.5-4.5"/><path d="M5 19.5h14"/>',
    check: '<path d="M5.2 12.4l4.6 4.6L18.8 7.6"/>',
    ghost: '<path d="M5 20V11a7 7 0 0 1 14 0v9l-2.3-1.6L14.3 20 12 18.4 9.7 20l-2.4-1.6L5 20z"/><circle cx="9.5" cy="11" r=".7"/><circle cx="14.5" cy="11" r=".7"/>',
    'eye-off': '<path d="M10.6 6A9.8 9.8 0 0 1 12 5.8c5.4 0 9.2 6.2 9.2 6.2a16 16 0 0 1-2.4 3"/><path d="M6.4 7.6A16 16 0 0 0 2.8 12s3.8 6.2 9.2 6.2a9 9 0 0 0 4.4-1.2"/><path d="M3.5 3.5l17 17"/><path d="M10 10a2.7 2.7 0 0 0 4 4"/>',
    chat: '<path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.1-4.4A8.5 8.5 0 1 1 20.5 12z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    send: '<path d="M21 3.5L10.2 13.8"/><path d="M21 3.5l-6.7 17-4.1-6.7-6.7-4.1 17.5-6.2z"/>',
    restore: '<path d="M20.3 12a8.4 8.4 0 1 1-2.6-6.1"/><path d="M20.4 4.2v4.7h-4.7"/>',
    sparkle: '<path d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9L11 3.5z"/><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"/>',
    lock: '<rect x="4.8" y="10.4" width="14.4" height="10.2" rx="2.6"/><path d="M8.4 10.4V7.7a3.6 3.6 0 0 1 7.2 0v2.7"/>',
    chevron: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    scissors: '<circle cx="6.5" cy="6.5" r="2.8"/><circle cx="6.5" cy="17.5" r="2.8"/><path d="M8.6 8.4L20 17.5"/><path d="M8.6 15.6L20 6.5"/>',
    filters: '<circle cx="9" cy="9.5" r="5"/><circle cx="15" cy="9.5" r="5"/><circle cx="12" cy="14.8" r="5"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    play: '<path d="M7.5 4.8l11.5 7.2-11.5 7.2z"/>',
  };

  function icon(name, extraClass) {
    return '<svg class="icon ' + (extraClass || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  // ── The scenes ───────────────────────────────────────────────────────────
  //
  // Each scene is one phone, drawn in HTML so it reads in the user's own
  // language and downloads almost nothing, with at most a chip or two floating
  // beside it. It is laid out on a fixed board BOARD_W wide and scaled by
  // fitBoards() to the room its page has, so every phone sees the same
  // picture. Places are measured from the start of the line, so in Arabic the
  // picture mirrors with the words.
  //
  // A scene plays in beats of BEAT ms. Anything marked data-on="n" switches on
  // at beat n (it gets `is-on`); the scene carries data-beat for parts that
  // change more than once. After its last beat it starts again. Only the page
  // on screen plays, from its start; with reduced motion it is shown finished.

  var BOARD_W = 360;
  // How much of the board must show; below it the phone may run on under the
  // button, the way a store screenshot crops it.
  var BOARD_H = 420;
  var BEAT = 1300;
  var BEATS = { download: 4, ghost: 4, unsent: 4, caption: 4, templates: 3, editor: 4 };

  /** Where a floating part sits on the board. */
  function at(x, y) {
    return ' style="--x:' + x + 'px;--y:' + y + 'px"';
  }

  /** Two labels in one place: `a` until beat `on`, then `b`. */
  function swap(a, b, on) {
    return '<span class="swap"><span class="swap__b" data-on="' + on + '">' + b + '</span><span class="swap__a">' + a + '</span></span>';
  }

  function photo(name, extraClass) {
    return '<img class="' + (extraClass || '') + '" src="assets/img/' + name + '" alt="" decoding="async">';
  }

  function phone(extraClass, screen) {
    return '<span class="ph ' + (extraClass || '') + '">' + screen + '</span>';
  }

  /** A chip floating beside the phone: an icon on a tile, and a line or two. */
  function chip(x, y, on, tile, body, extraClass) {
    return (
      '<span class="chip ' + (extraClass || '') + (on ? ' reveal" data-on="' + on + '"' : '"') + at(x, y) + '>' +
      '<span class="chip__tile">' + tile + '</span>' +
      '<span class="chip__body">' + body + '</span>' +
      '</span>'
    );
  }

  /** A story's progress bars and who posted it, over the photo. */
  function storyTop(name) {
    return (
      '<span class="st__bars"><i></i><i></i><i></i></span>' +
      '<span class="st__who"><span class="av">' + photo('thumb.jpg') + '</span><b>' + name + '</b><small>2h</small></span>'
    );
  }

  var SCENES = {
    // A Reel, the app's download button tapped, and it is in the gallery.
    download: function () {
      return phone(
        'ph--media',
        photo('story.jpg', 'ph__photo') +
          '<span class="dl">' + icon('download') + '</span>' +
          '<span class="reel__side">' + icon('heart') + icon('chat') + icon('send') + '</span>' +
          '<span class="reel__who"><span class="av">' + photo('thumb.jpg') + '</span><b>emma.travels</b></span>' +
          '<span class="progress"><i></i></span>'
      ) + chip(14, 300, 2, icon('check'), '<b>' + text('s_saved') + '</b><span class="hd">HD</span>', 'chip--done');
    },

    // A story watched with Ghost Mode on, and the user not among its viewers.
    ghost: function () {
      return (
        phone('ph--media', photo('story.jpg', 'ph__photo ph__photo--alt') + storyTop('emma.travels') + '<span class="st__reply">' + text('s_reply') + '</span>') +
        chip(
          8, 86, 0,
          icon('ghost'),
          '<b>' + text('s_ghost') + '</b>' + swap(text('s_off'), text('s_on'), 1) + '<span class="switch" data-on="1"><i></i></span>',
          'chip--toggle'
        ) +
        chip(118, 300, 2, icon('eye-off'), '<b>' + text('s_not_viewer') + '</b>')
      );
    },

    // A message unsent in a chat, and the copy Insty kept of it.
    unsent: function () {
      return phone(
        'ph--chat',
        '<span class="dm__head">' + icon('chevron', 'dm__back') + '<span class="av av--letter">M</span>' +
          '<span class="dm__who"><b>mia.rose</b><small>' + text('s_active') + '</small></span></span>' +
          '<span class="dm__body">' +
          '<span class="msg">' + text('s_msg1') + '</span>' +
          '<span class="msg msg--gone" data-on="1">' + swap(text('s_msg2'), text('s_unsent', { name: 'mia.rose' }), 1) + '</span>' +
          '<span class="kept reveal" data-on="2">' +
          '<span class="kept__tag">' + icon('restore') + text('s_recovered') + '</span>' +
          '<span>' + text('s_msg2') + '</span>' +
          '</span>' +
          '</span>'
      );
    },

    // A story being made, and its caption written for it.
    caption: function () {
      return phone(
        'ph--media',
        photo('story.jpg', 'ph__photo') +
          '<span class="st__bars"><i></i><i></i><i></i></span>' +
          '<span class="canvas__title">' + text('s_canvas') + '</span>' +
          '<span class="caption">' +
          '<span class="caption__tag">' + icon('sparkle') + text('s_ai_caption') + '</span>' +
          '<span class="caption__body">' +
          '<span class="caption__wait" data-on="1"><i></i><i></i></span>' +
          '<span class="caption__text" data-on="1">' + text('s_caption') +
          '<span class="tags" data-on="2">#goldenhour #sunset #travel</span></span>' +
          '</span>' +
          '</span>'
      );
    },

    // Review builds: one photo, three templates in turn.
    templates: function () {
      return phone(
        'ph--media',
        photo('story.jpg', 'ph__photo') +
          '<span class="layout layout--0"><b>' + text('s_canvas') + '</b></span>' +
          '<span class="layout layout--1"><span class="polaroid">' + photo('thumb.jpg') + '</span><b>' + text('s_canvas') + '</b></span>' +
          '<span class="layout layout--2">' + photo('story.jpg') + photo('thumb.jpg') + '</span>' +
          '<span class="thumbs"><i></i><i></i><i></i></span>'
      );
    },

    // Review builds: trim, filter, music.
    editor: function () {
      return phone(
        'ph--editor',
        '<span class="editor__view">' + photo('story.jpg') +
          '<span class="editor__play">' + icon('play', 'icon--fill') + '</span>' +
          '<span class="music reveal" data-on="3">' + icon('music') + '<span class="wave"><i></i><i></i><i></i><i></i></span></span>' +
          '</span>' +
          '<span class="timeline"><span class="trim"></span></span>' +
          '<span class="tools">' +
          '<span class="tool tool--trim">' + icon('scissors') + text('s_trim') + '</span>' +
          '<span class="tool tool--filters">' + icon('filters') + text('s_filters') + '</span>' +
          '<span class="tool tool--music">' + icon('music') + text('s_music') + '</span>' +
          '</span>'
      );
    },
  };

  function scene(name) {
    var draw = SCENES[name];
    if (!draw) return '';
    return '<div class="scene scene--' + name + '" data-scene="' + name + '" data-beat="0"><div class="board">' + draw() + '</div></div>';
  }

  /** Moves a scene to a beat: everything due by then switches on. */
  function setBeat(el, beat) {
    el.setAttribute('data-beat', beat);
    var parts = el.querySelectorAll('[data-on]');
    for (var i = 0; i < parts.length; i++) {
      parts[i].classList.toggle('is-on', beat >= Number(parts[i].getAttribute('data-on')));
    }
  }

  function beatsOf(el) {
    return BEATS[el.getAttribute('data-scene')] || 1;
  }

  var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ── Theme ────────────────────────────────────────────────────────────────

  function applyTheme(theme) {
    var dark = theme === 'dark' || (theme !== 'light' && !!window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }

  applyTheme(params.get('theme'));

  // ── The bridge to the app ────────────────────────────────────────────────
  //
  // The app embeds the page with flutter_inappwebview, whose handler only
  // becomes callable once the platform says it is ready — so anything posted
  // before then waits in a queue. A plain `AppBridge.postMessage` channel is
  // understood too.

  var Bridge = {
    queue: [],
    get inApp() {
      return !!(window.flutter_inappwebview || (window.AppBridge && window.AppBridge.postMessage));
    },
    send: function (json) {
      try {
        if (window.AppBridge && typeof window.AppBridge.postMessage === 'function') {
          window.AppBridge.postMessage(json);
          return true;
        }
        var host = window.flutter_inappwebview;
        if (host && typeof host.callHandler === 'function') {
          host.callHandler('AppBridge', json);
          return true;
        }
      } catch (e) {
        /* the app is gone — nothing to do */
      }
      return false;
    },
    post: function (message) {
      var json = JSON.stringify(message);
      if (this.queue.length || !this.send(json)) {
        if (this.queue.length < 30) this.queue.push(json);
      }
    },
    flush: function () {
      while (this.queue.length && this.send(this.queue[0])) this.queue.shift();
    },
  };

  window.addEventListener('flutterInAppWebViewPlatformReady', function () { Bridge.flush(); });

  // ── Drawing ──────────────────────────────────────────────────────────────

  var app = document.getElementById('app');
  var track = document.getElementById('track');
  var dots = document.getElementById('dots');
  var cta = document.getElementById('cta');
  var ctaLabel = document.getElementById('cta-label');
  var footnote = document.getElementById('footnote');

  function renderPage(page, i) {
    return (
      '<li class="page' + (i === 0 ? ' is-active' : '') + '" aria-roledescription="slide" aria-label="' + (i + 1) + ' / ' + PAGES.length + '">' +
      '<div class="page__inner">' +
      '<div class="words">' +
      '<h1 class="title">' + title(page.title) + '</h1>' +
      '<p class="subtitle">' + text(page.desc) + '</p>' +
      '</div>' +
      '<div class="stage" aria-hidden="true">' + scene(page.scene) + '</div>' +
      '</div>' +
      '</li>'
    );
  }

  function build() {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = t('guide_title');

    track.innerHTML = PAGES.map(renderPage).join('');
    dots.innerHTML = PAGES.map(function (page, i) {
      return '<button class="dot' + (i === 0 ? ' is-active' : '') + '" type="button" data-dot="' + i + '" aria-label="' + (i + 1) + ' / ' + PAGES.length + '"></button>';
    }).join('');

    // A photo that never arrives leaves the phone's colour behind, not a hole.
    var images = track.querySelectorAll('img');
    for (var i = 0; i < images.length; i++) {
      images[i].addEventListener('error', function () { this.style.visibility = 'hidden'; });
    }

    var scenes = track.querySelectorAll('.scene');
    for (var j = 0; j < scenes.length; j++) {
      setBeat(scenes[j], reducedMotion ? beatsOf(scenes[j]) - 1 : 0);
    }

    fit();
    drawChrome();
    app.classList.remove('is-loading');
  }

  // ── Fitting: the same picture on every phone ─────────────────────────────

  // A title reads on one line: it shrinks to the width it has, down to
  // TITLE_MIN. A translation that would need smaller type wraps instead, onto
  // two balanced lines at TITLE_WRAPPED — readable beats short.
  var TITLE_MIN = 21;
  var TITLE_WRAPPED = 26;

  function fitTitles() {
    var titles = track.querySelectorAll('.title');
    for (var i = 0; i < titles.length; i++) {
      var el = titles[i];
      el.style.fontSize = '';
      el.style.whiteSpace = 'nowrap';
      var room = el.clientWidth;
      var need = el.scrollWidth;
      if (!room || need <= room) continue;
      var base = parseFloat(window.getComputedStyle(el).fontSize);
      // A hair under the exact ratio, so rounding never leaves it a pixel over.
      var size = Math.floor(((base * room * 0.98) / need) * 10) / 10;
      if (size >= TITLE_MIN) {
        el.style.fontSize = size + 'px';
      } else {
        el.style.whiteSpace = '';
        el.style.fontSize = Math.min(base, TITLE_WRAPPED) + 'px';
      }
    }
  }

  /** Scales each board to the room its page has. */
  function fitBoards() {
    var boards = track.querySelectorAll('.board');
    for (var i = 0; i < boards.length; i++) {
      var box = boards[i].parentNode;
      var w = box.clientWidth;
      var h = box.clientHeight;
      if (!w || !h) continue;
      var scale = Math.min(w / BOARD_W, h / BOARD_H, 1.5);
      boards[i].style.transform = 'translateX(-50%) scale(' + scale.toFixed(3) + ')';
    }
  }

  function fit() {
    fitTitles();
    fitBoards();
  }

  var fitPending = false;
  window.addEventListener('resize', function () {
    if (fitPending) return;
    fitPending = true;
    requestAnimationFrame(function () {
      fitPending = false;
      fit();
      showPage(index, true);
    });
  });
  // Web fonts can arrive after the first fit and change a title's width.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitles);

  // ── Moving through the pages ─────────────────────────────────────────────

  var index = 0;

  function pages() {
    return track.children;
  }

  /** The page nearest the middle of the track: the one being read. */
  function currentPage() {
    var box = track.getBoundingClientRect();
    var middle = box.left + box.width / 2;
    var nearest = 0;
    var best = Infinity;
    for (var i = 0; i < pages().length; i++) {
      var rect = pages()[i].getBoundingClientRect();
      var distance = Math.abs(rect.left + rect.width / 2 - middle);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    }
    return nearest;
  }

  // ── Sliding ──────────────────────────────────────────────────────────────

  // A tap slides the page in itself, quick and easing out, instead of handing
  // it to the browser's smooth scroll — whose pace each engine picks, and on
  // Android drifts. Snapping is off while it runs (a snapping track would jump
  // back to the nearest page on every frame) and on again when it lands.
  var SLIDE_MS = 320;
  var slide = null; // { to, frame } while one runs
  var aim = 0; // the page a slide is headed for, or the one on screen

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function stopSlide() {
    if (!slide) return;
    window.cancelAnimationFrame(slide.frame);
    slide = null;
    track.style.scrollSnapType = '';
  }

  /**
   * Brings a page to the middle. Measured on screen rather than in
   * scrollLeft, which counts backwards in Arabic — differently in each engine.
   */
  function showPage(i, instant) {
    var to = Math.max(0, Math.min(i, pages().length - 1));
    var target = pages()[to];
    if (!target) return;
    stopSlide();
    var box = track.getBoundingClientRect();
    var rect = target.getBoundingClientRect();
    var distance = rect.left + rect.width / 2 - (box.left + box.width / 2);
    aim = to;
    // The dots and the button answer the tap at once; the page follows.
    drawDots(to);
    if (instant || reducedMotion || Math.abs(distance) < 1) {
      track.scrollLeft += distance;
      onSettled();
      return;
    }
    var from = track.scrollLeft;
    var started = null;
    track.style.scrollSnapType = 'none';
    slide = { to: to, frame: 0 };
    var step = function (now) {
      if (started === null) started = now;
      var t = Math.min(1, (now - started) / SLIDE_MS);
      track.scrollLeft = from + distance * easeOut(t);
      if (t < 1) {
        slide.frame = window.requestAnimationFrame(step);
        return;
      }
      stopSlide();
      onSettled();
    };
    slide.frame = window.requestAnimationFrame(step);
  }

  // A finger on the track takes over from a slide still running.
  track.addEventListener('touchstart', stopSlide, { passive: true });

  function isLast() {
    return index === PAGES.length - 1;
  }

  var NOTES = {
    local: function () { return icon('lock') + '<span>' + text('p_local') + '</span>'; },
    drafts: function () { return icon('lock') + '<span>' + text('p_drafts') + '</span>'; },
    disclaimer: function () { return '<span>' + text('f_disclaimer') + '</span>'; },
    pay: function () { return icon('lock') + '<span>' + text('f_pay', { store: platform === 'ios' ? 'App Store' : 'Google Play' }) + '</span>'; },
  };

  /** The dots, the button and the line under it, for page [at]. Cheap: runs on the tap. */
  function drawDots(at) {
    var all = dots.children;
    for (var j = 0; j < all.length; j++) all[j].classList.toggle('is-active', j === at);
    var last = at === PAGES.length - 1;
    ctaLabel.textContent = last ? t('get_started') : t('continue');
    var note = last ? (full ? 'disclaimer' : 'pay') : full ? 'local' : 'drafts';
    footnote.innerHTML = NOTES[note]();
  }

  /** Everything that follows from the page on screen. Runs once it has landed. */
  function drawChrome() {
    for (var i = 0; i < pages().length; i++) pages()[i].classList.toggle('is-active', i === index);
    drawDots(index);

    // The scene arriving plays from its first beat.
    var el = pages()[index].querySelector('.scene');
    if (el && !reducedMotion) setBeat(el, 0);
  }

  function onSettled() {
    if (slide) return;
    var now = currentPage();
    aim = now;
    if (now === index) return;
    index = now;
    drawChrome();
    Bridge.post({ type: 'page', index: index, last: false, total: PAGES.length });
  }

  // The page is marked once the track comes to rest, never mid-slide:
  // lighting up the next page, starting its scene and messaging the app all
  // at once halfway through is what made the slide stutter. `scrollend` where
  // the engine has it; otherwise a moment without scrolling.
  var settle = 0;
  function settled() {
    window.clearTimeout(settle);
    onSettled();
  }
  track.addEventListener(
    'scroll',
    function () {
      if (slide) return;
      window.clearTimeout(settle);
      settle = window.setTimeout(settled, 120);
    },
    { passive: true }
  );
  if ('onscrollend' in window) track.addEventListener('scrollend', settled, { passive: true });

  // Only the page on screen plays, so a scene is always seen from its start.
  if (!reducedMotion) {
    window.setInterval(function () {
      if (document.hidden) return;
      var el = pages()[index] && pages()[index].querySelector('.scene');
      if (!el) return;
      var beats = beatsOf(el);
      if (beats > 1) setBeat(el, (Number(el.getAttribute('data-beat')) + 1) % beats);
    }, BEAT);
  }

  function finish() {
    // A page that reports itself last is what the app logs as completed.
    Bridge.post({ type: 'page', index: index + 1, last: true, total: PAGES.length });
    Bridge.post({ type: 'finish', reason: 'cta' });
    // In a browser there is no app to hand over to: start the story again.
    if (!Bridge.inApp) showPage(0);
  }

  cta.addEventListener('click', function () {
    // Taps faster than the slide go on from where it is headed. Still sliding
    // onto the last page, a tap waits for it to land rather than finishing.
    if (aim < PAGES.length - 1) showPage(aim + 1);
    else if (!slide && isLast()) finish();
  });

  dots.addEventListener('click', function (event) {
    var dot = event.target.closest && event.target.closest('[data-dot]');
    if (dot) showPage(Number(dot.getAttribute('data-dot')));
  });

  document.addEventListener('keydown', function (event) {
    var forward = isRtl ? 'ArrowLeft' : 'ArrowRight';
    var back = isRtl ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === forward) showPage(aim + 1);
    else if (event.key === back) showPage(aim - 1);
  });

  // ── What Flutter can call ────────────────────────────────────────────────

  window.Guide = {
    /** The system back gesture: one page back, or false at the first. */
    previous: function () {
      if (aim === 0) return false;
      showPage(aim - 1);
      return true;
    },
    setTheme: applyTheme,
    getState: function () {
      return { index: index, total: PAGES.length, full: full, lang: lang };
    },
  };

  // ── Go ───────────────────────────────────────────────────────────────────

  build();

  // ?start=<n> opens on page n (from 1) — for a support link or a preview.
  var start = Math.max(1, Math.min(Number(params.get('start')) || 1, PAGES.length)) - 1;
  if (start > 0) {
    index = start;
    showPage(start, true);
    drawChrome();
  }

  Bridge.post({ type: 'ready', total: PAGES.length, index: index, lang: lang, full: full });
})();
