/* ============================================================
   Lucky21Labs - site.js
   Router · app data · tweaks protocol · interactions
   ============================================================ */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------------- DATA ---------------- */
  var APPS = [
    {
      slug: 'image-resizer', name: 'Togu Image Resizer', status: 'live', statusLabel: 'Live on the App Store', platform: 'iOS',
      tagline: 'Resize, crop, and convert images to exactly the dimensions you need - instantly, and entirely on your device.',
      cta: { label: 'Download on the App Store', href: '#' },
      feats: [
        { i: '⤢', h: 'Pixel-perfect resizing', p: 'Set exact dimensions, percentages, or presets for any platform. No guessing.' },
        { i: '◳', h: 'Batch in one tap', p: 'Resize a whole album at once. Your originals are never touched.' },
        { i: '⇆', h: 'Format conversion', p: 'JPEG, PNG, HEIC, WebP - convert between them without losing control of quality.' },
        { i: '⛁', h: 'Stays on your phone', p: 'Everything happens locally. Nothing uploads, nothing leaves your device.' }
      ]
    },
    {
      slug: 'media-watermarker', name: 'Togu Media Watermarker', status: 'testing', statusLabel: 'In final testing', platform: 'iOS',
      tagline: 'Stamp photos and videos with text or logo watermarks - protect your work without surrendering it to the cloud.',
      cta: { label: 'Join the TestFlight', href: '#' },
      feats: [
        { i: '©', h: 'Text & logo marks', p: 'Add custom text or drop in your own logo, with full control over size and opacity.' },
        { i: '▦', h: 'Tile or place', p: 'Repeat a watermark across the frame or position a single mark exactly where you want it.' },
        { i: '▶', h: 'Photos and video', p: 'Works on both - watermark a clip as easily as a still.' },
        { i: '⛁', h: 'Fully on-device', p: 'Your media is processed locally. We never see it.' }
      ]
    },
    {
      slug: 'canvas', name: 'Togu Canvas', status: 'planned', statusLabel: 'In planning', platform: 'iOS',
      tagline: 'An artful photo editor powered by on-device AI. Reimagine your images locally - no upload, no subscription, no compromise.',
      cta: { label: 'Get notified', href: '#' },
      feats: [
        { i: '✦', h: 'On-device AI', p: 'Local inference means your photos never leave your phone - even the smart features.' },
        { i: '🖌', h: 'Artful by design', p: 'Tasteful, expressive edits that feel made by a person, not a slot machine of filters.' },
        { i: '⚡', h: 'Fast & offline', p: 'No round-trips to a server. Edits happen instantly, anywhere.' },
        { i: '⛁', h: 'Private as ever', p: 'The whole Togu promise applies: no tracking, no cloud, pay once.' }
      ]
    },
    {
      slug: 'face-edit', name: 'Togu Face Edit', status: 'planned', statusLabel: 'In planning', platform: 'iOS',
      tagline: 'A respectful face editor built on local AI inference. Subtle, natural adjustments - computed entirely on your device.',
      cta: { label: 'Get notified', href: '#' },
      feats: [
        { i: '◉', h: 'Local face AI', p: 'Detection and editing run on-device. Your face is never uploaded to anyone.' },
        { i: '◑', h: 'Natural, not uncanny', p: 'Adjustments that enhance rather than erase - you, but on a good day.' },
        { i: '⚙', h: 'Full control', p: 'Every effect is tunable. Nothing happens that you didn\'t ask for.' },
        { i: '⛁', h: 'No cloud, ever', p: 'On-device only. The most personal photos deserve the strongest privacy.' }
      ]
    }
  ];

  var LEGAL = {
    privacy: [
      { id: 'overview', h: 'Overview', body: '<p>This is placeholder copy for the Lucky21Labs privacy policy. Replace it with your reviewed, jurisdiction-appropriate language before publishing. The structure below mirrors a typical app-studio policy and is a useful starting point.</p><p>In plain terms: our apps are built to collect as little as possible. Most of the Togu line never sends your data anywhere because it all runs on your device.</p>' },
      { id: 'collect', h: 'Information we collect', body: '<p>Describe the categories of data each product collects, if any. For on-device Togu apps this is typically <strong>none</strong>. For Sorina, list account details and any content stored to sync between partners.</p><ul><li>Account information (placeholder)</li><li>Usage diagnostics, if enabled (placeholder)</li><li>Content you create or share (placeholder)</li></ul>' },
      { id: 'use', h: 'How we use information', body: '<p>Explain the purposes: providing the service, syncing between devices, responding to support requests. State clearly that you do not sell personal data and do not train models on user content.</p>' },
      { id: 'sharing', h: 'Sharing & disclosure', body: '<p>List any processors or third parties (e.g. Apple, Google for delivery and payments) and the limited circumstances under which data may be disclosed.</p>' },
      { id: 'retention', h: 'Data retention', body: '<p>State how long data is kept and how users can request deletion.</p>' },
      { id: 'rights', h: 'Your rights', body: '<p>Summarize applicable rights (access, correction, deletion, portability) and how to exercise them.</p>' },
      { id: 'contact', h: 'Contact', body: '<p>Provide a contact address for privacy enquiries. Placeholder: privacy@lucky21labs.com.</p>' }
    ],
    terms: [
      { id: 'acceptance', h: 'Acceptance of terms', body: '<p>This is placeholder copy for the Lucky21Labs terms of use. Replace it with your reviewed language before publishing. By using our apps and services you agree to terms like these.</p>' },
      { id: 'license', h: 'License to use', body: '<p>Describe the license granted to users and any restrictions (no reverse engineering, no resale, etc.).</p>' },
      { id: 'purchases', h: 'Purchases', body: '<p>Explain one-time purchases on the Togu line, how payments are handled through the App Store, and your refund stance.</p>' },
      { id: 'conduct', h: 'Acceptable use', body: '<p>Set expectations for acceptable use, especially for shared/social features in Sorina.</p>' },
      { id: 'ip', h: 'Intellectual property', body: '<p>Clarify ownership of the software and of user-generated content.</p>' },
      { id: 'disclaimer', h: 'Disclaimers & liability', body: '<p>Standard warranty disclaimers and limitation of liability language goes here.</p>' },
      { id: 'changes', h: 'Changes to these terms', body: '<p>Explain how and when terms may change and how users will be notified.</p>' },
      { id: 'contact', h: 'Contact', body: '<p>Provide a contact address. Placeholder: legal@lucky21labs.com.</p>' }
    ],
    'privacy-togu': [
      { id: 'overview', h: 'Overview', body: '<p>This privacy policy applies to the Togu line of iOS apps made by Lucky21Labs. Replace with your reviewed, jurisdiction-appropriate language before publishing.</p><p>The short version: Togu apps do not collect, store, or transmit your personal data. Everything runs on your device.</p>' },
      { id: 'no-collection', h: 'What we collect (nothing)', body: '<p>Togu apps process your photos, videos, and media entirely on-device. No data is uploaded, no account is required, and no analytics SDK is embedded.</p><ul><li>No account or sign-in required</li><li>No crash analytics or telemetry</li><li>No advertising identifiers</li><li>No location data</li></ul>' },
      { id: 'on-device', h: 'On-device processing', body: '<p>All image and video processing happens locally using on-device compute. Your media is never transmitted to Lucky21Labs or any third party for processing.</p>' },
      { id: 'purchases', h: 'Purchases', body: '<p>Purchases are handled entirely by Apple via the App Store. Lucky21Labs does not receive or store payment information. Refer to Apple\'s privacy policy for details on how App Store purchases are handled.</p>' },
      { id: 'changes', h: 'Changes to this policy', body: '<p>If we update this policy, the revised version will be posted here with a new effective date. Because Togu apps collect no data, significant changes are unlikely.</p>' },
      { id: 'contact', h: 'Contact', body: '<p>Questions about this policy: <strong>privacy@lucky21labs.com</strong></p>' }
    ],
    'privacy-sorina': [
      { id: 'overview', h: 'Overview', body: '<p>This privacy policy applies to Sorina for iOS and Android, made by Lucky21Labs. Replace with your reviewed, jurisdiction-appropriate language before publishing.</p><p>Sorina is a shared app - it requires an account and stores some data to sync between partners. We take that responsibility seriously.</p>' },
      { id: 'collect', h: 'Information we collect', body: '<p>To provide the Sorina service, we collect and store:</p><ul><li><strong>Account information</strong> - email address used to create your account</li><li><strong>Partner pairing</strong> - an anonymised identifier to link your account with your partner</li><li><strong>App content</strong> - prompts, check-in responses, and shared rituals you create</li><li><strong>Usage data</strong> - basic app interaction logs used to improve the product (no third-party analytics)</li></ul>' },
      { id: 'how-used', h: 'How we use your data', body: '<p>We use the data we collect only to provide the Sorina service - syncing content between you and your partner and delivering the app experience. We do not sell your data, share it with advertisers, or use it to train machine learning models.</p>' },
      { id: 'sharing', h: 'Sharing and disclosure', body: '<p>Your relationship data is shared only with your connected partner within Sorina. We use Apple and Google infrastructure for app delivery. We do not share personal data with third parties beyond what is strictly necessary to operate the service.</p>' },
      { id: 'retention', h: 'Data retention and deletion', body: '<p>Your data is retained while your account is active. You can request deletion of your account and all associated data at any time from within the app or by contacting privacy@lucky21labs.com. Deletion is processed within 30 days.</p>' },
      { id: 'security', h: 'Security', body: '<p>Data is encrypted in transit and at rest. Access to production systems is strictly limited. We follow industry-standard practices for protecting your information.</p>' },
      { id: 'contact', h: 'Contact', body: '<p>Questions about this policy or requests about your data: <strong>privacy@lucky21labs.com</strong></p>' }
    ]
  };

  var STATUS_LABEL = { live: 'Live', testing: 'In testing', planned: 'Planned' };

  /* ---------------- RENDER: Togu grid ---------------- */
  function renderToguGrid() {
    var grid = document.getElementById('togu-grid');
    if (!grid || grid.dataset.done) return;
    grid.innerHTML = APPS.map(function (a) {
      return '<a class="card is-link" href="#app/' + a.slug + '" data-nav style="padding:30px; display:block">' +
        '<div class="pill-row" style="margin-bottom:18px"><span class="status" data-s="' + a.status + '">' + a.statusLabel + '</span></div>' +
        '<div style="margin-bottom:22px"><image-slot id="togu-card-' + a.slug + '" shape="rounded" radius="14" style="width:100%;height:200px" placeholder="Drop ' + a.name.replace('Togu ', '') + ' artwork"></image-slot></div>' +
        '<h3 class="display h-sm">' + a.name + '</h3>' +
        '<p class="muted" style="margin-top:10px; max-width:44ch">' + a.tagline + '</p>' +
        '<div class="btn-quiet" style="margin-top:18px; color:var(--accent)">' + (a.status === 'live' ? 'View app' : a.status === 'testing' ? 'Preview' : 'Learn more') + ' →</div>' +
      '</a>';
    }).join('');
    grid.dataset.done = '1';
  }

  /* ---------------- RENDER: App detail ---------------- */
  function renderApp(slug) {
    var a = APPS.filter(function (x) { return x.slug === slug; })[0] || APPS[0];
    document.getElementById('app-name').textContent = a.name;
    document.getElementById('app-tagline').textContent = a.tagline;
    var st = document.getElementById('app-status');
    st.setAttribute('data-s', a.status); st.textContent = a.statusLabel;
    document.getElementById('app-platform').textContent = a.platform;
    var cta = document.getElementById('app-cta');
    cta.innerHTML = '<a class="btn btn-primary" href="' + a.cta.href + '">' + a.cta.label + ' <span class="arr">→</span></a>';
    document.getElementById('app-shot').setAttribute('id', 'app-shot-' + a.slug);
    var slot = document.getElementById('app-shot-' + a.slug) || document.querySelector('[data-view="app"] image-slot');
    if (slot) { slot.setAttribute('id', 'shot-' + a.slug); slot.setAttribute('placeholder', 'Drop ' + a.name + ' screenshot'); }

    var half = Math.ceil(a.feats.length / 2);
    function featHtml(f) {
      return '<div class="feat"><div class="feat__icon">' + f.i + '</div><div><h4>' + f.h + '</h4><p>' + f.p + '</p></div></div>';
    }
    document.getElementById('app-feats-a').innerHTML = a.feats.slice(0, half).map(featHtml).join('');
    document.getElementById('app-feats-b').innerHTML = a.feats.slice(half).map(featHtml).join('');

    var more = APPS.filter(function (x) { return x.slug !== a.slug; }).slice(0, 3);
    document.getElementById('app-more').innerHTML = more.map(function (x) {
      return '<a class="card is-link" href="#app/' + x.slug + '" data-nav style="padding:24px; display:block">' +
        '<span class="status" data-s="' + x.status + '" style="margin-bottom:14px">' + STATUS_LABEL[x.status] + '</span>' +
        '<h4 class="display h-sm" style="font-size:21px; margin-top:14px">' + x.name + '</h4>' +
        '<p class="muted" style="margin-top:8px; font-size:14.5px">' + x.tagline.split('.')[0] + '.</p></a>';
    }).join('');
  }

  /* ---------------- RENDER: Legal ---------------- */
  function renderLegal(kind) {
    var sections = LEGAL[kind];
    var view = document.querySelector('[data-view="' + kind + '"]');
    if (!view || view.dataset.done) return;
    view.querySelector('[data-toc]').innerHTML = sections.map(function (s) {
      return '<a href="#' + kind + '/' + s.id + '" data-anchor>' + s.h + '</a>';
    }).join('');
    view.querySelector('[data-prose]').innerHTML = sections.map(function (s) {
      return '<section id="sec-' + s.id + '"><h2>' + s.h + '</h2>' + s.body + '</section>';
    }).join('');
    view.dataset.done = '1';
  }

  /* ---------------- ROUTER ---------------- */
  var VIEWS = ['home', 'togu', 'app', 'sorina', 'privacy', 'privacy-togu', 'privacy-sorina', 'terms', 'contact'];
  function showView(name) {
    document.querySelectorAll('.view').forEach(function (v) {
      v.classList.toggle('hidden', v.getAttribute('data-view') !== name);
    });
    document.querySelectorAll('[data-nav].nav__link').forEach(function (l) {
      var h = (l.getAttribute('href') || '').replace('#', '').split('/')[0];
      l.classList.toggle('is-active', h === name || (name === 'app' && h === 'togu'));
    });
  }

  function route() {
    var hash = (location.hash || '#home').replace(/^#/, '');
    var parts = hash.split('/');
    var key = parts[0];
    var anchorTargets = ['home', 'studio', 'work'];

    if (key === 'app') { renderApp(parts[1]); showView('app'); window.scrollTo(0, 0); }
    else if (key === 'togu') { renderToguGrid(); showView('togu'); window.scrollTo(0, 0); }
    else if (key === 'sorina') { showView('sorina'); window.scrollTo(0, 0); }
    else if (key === 'privacy') { renderLegal('privacy'); showView('privacy'); maybeScrollToSection(parts[1]); }
    else if (key === 'terms') { renderLegal('terms'); showView('terms'); maybeScrollToSection(parts[1]); }
    else if (key === 'privacy-togu') { renderLegal('privacy-togu'); showView('privacy-togu'); window.scrollTo(0, 0); }
    else if (key === 'privacy-sorina') { renderLegal('privacy-sorina'); showView('privacy-sorina'); window.scrollTo(0, 0); }
    else if (key === 'contact') { showView('contact'); window.scrollTo(0, 0); }
    else { // home + in-page anchors
      showView('home');
      if (key === 'studio' || key === 'work') {
        var el = document.getElementById(key);
        if (el) { var y = el.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: y, behavior: 'smooth' }); }
      } else { window.scrollTo(0, 0); }
    }
    runReveal();
  }

  function maybeScrollToSection(id) {
    if (!id) { window.scrollTo(0, 0); return; }
    setTimeout(function () {
      var el = document.getElementById('sec-' + id);
      if (el) { var y = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top: y, behavior: 'smooth' }); }
    }, 30);
  }

  /* close mobile menu on nav */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-nav]');
    if (a) { document.getElementById('navlinks').classList.remove('open'); }
  });

  window.addEventListener('hashchange', route);

  /* ---------------- NAV interactions ---------------- */
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.getElementById('burger').addEventListener('click', function () {
    document.getElementById('navlinks').classList.toggle('open');
  });

  /* ---------------- REVEAL on scroll ---------------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  function runReveal() {
    document.querySelectorAll('.view:not(.hidden) .reveal').forEach(function (el, i) {
      if (el.classList.contains('in')) return;
      // stagger only the first cluster
      el.style.transitionDelay = (Math.min(i, 6) * 55) + 'ms';
      io.observe(el);
    });
  }

  /* ============================================================
     TWEAKS
     ============================================================ */
  var state = Object.assign({}, window.L21_DEFAULTS || {});
  try { Object.assign(state, JSON.parse(localStorage.getItem('l21_tweaks') || '{}')); } catch (e) {}

  function applyState() {
    if (state.accent && state.accent !== 'auto') root.style.setProperty('--accent-override', state.accent);
    else root.style.removeProperty('--accent-override');
    if (state.radius && state.radius !== 'auto') root.style.setProperty('--radius-override', state.radius + 'px');
    else root.style.removeProperty('--radius-override');
    // headline
    var hl = (state.headline || '').trim();
    document.querySelectorAll('[data-view="home"] .hero h1').forEach(function (h) {
      if (hl) { if (!h.dataset.orig) h.dataset.orig = h.innerHTML; h.textContent = hl; }
      else if (h.dataset.orig) { h.innerHTML = h.dataset.orig; }
    });
    syncControls();
  }

  function persist() {
    try { localStorage.setItem('l21_tweaks', JSON.stringify(state)); } catch (e) {}
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: state }, '*'); } catch (e) {}
  }

  function syncControls() {
    document.querySelectorAll('#tw-accent .swatch').forEach(function (b) { b.classList.toggle('on', b.dataset.v === (state.accent || 'auto')); });
    document.querySelectorAll('#tw-radius button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === (state.radius || 'auto')); });
    var hf = document.getElementById('tw-headline');
    if (hf && document.activeElement !== hf) hf.value = state.headline || '';
  }

  document.getElementById('tw-accent').addEventListener('click', function (e) {
    var b = e.target.closest('.swatch'); if (!b) return; state.accent = b.dataset.v; applyState(); persist();
  });
  document.getElementById('tw-radius').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; state.radius = b.dataset.v; applyState(); persist();
  });
  document.getElementById('tw-headline').addEventListener('input', function (e) {
    state.headline = e.target.value; applyState(); persist();
  });

  /* Tweaks host protocol */
  var panel = document.getElementById('tweaks');
  window.addEventListener('message', function (e) {
    var t = e.data && e.data.type;
    if (t === '__activate_edit_mode') panel.classList.add('open');
    else if (t === '__deactivate_edit_mode') panel.classList.remove('open');
  });
  document.getElementById('tw-close').addEventListener('click', function () {
    panel.classList.remove('open');
    try { window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); } catch (e) {}
  });
  try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (e) {}

  /* ============================================================
     HERO WORD ROTATOR
     ============================================================ */
  function initRotator() {
    var rot = document.getElementById('rotator');
    if (!rot) return;
    var word = rot.querySelector('.rotator__word');
    var measure = rot.querySelector('.rotator__measure');
    var words = (rot.getAttribute('data-words') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (words.length < 2) return;
    var i = 0;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function lockWidth() {
      // only meaningful while rendered
      if (rot.offsetParent === null) return;
      measure.textContent = word.textContent;
      rot.style.width = measure.getBoundingClientRect().width + 'px';
    }
    // set initial width once fonts are ready
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(lockWidth); }
    setTimeout(lockWidth, 300);
    window.addEventListener('resize', lockWidth);

    function tick() {
      if (rot.offsetParent === null) return;            // paused while home view hidden
      if (document.getElementById('rotator') !== rot) return; // headline tweak replaced it
      i = (i + 1) % words.length;
      var next = words[i];
      measure.textContent = next;
      var w = measure.getBoundingClientRect().width;
      rot.classList.add('is-out');
      setTimeout(function () {
        word.textContent = next;
        rot.style.width = w + 'px';
        rot.classList.remove('is-out');
      }, reduce ? 220 : 420);
    }
    setInterval(tick, 2600);
  }

  /* ---------------- INIT ---------------- */
  applyState();
  onScroll();
  route();
  initRotator();
})();
