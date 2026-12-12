/* =========================================================
   OUR YOUTH ♡ — main script
   ========================================================= */
(() => {
  const C = window.SITE_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Photos from Google Drive ---------- */
  const IDS = (window.PHOTO_IDS || []).slice();
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pool = shuffle(IDS.slice());
  let cursor = 0;
  const take = n => { const out = []; for (let i = 0; i < n && pool.length; i++) out.push(pool[(cursor++) % pool.length]); return out; };
  const src = (id, w = 800) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
  const src2 = (id, w = 800) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
  function img(id, w = 800, lazy = true) {
    const el = new Image();
    el.alt = 'Kỷ niệm của Hương';
    el.decoding = 'async';
    if (lazy) el.loading = 'lazy';
    el.referrerPolicy = 'no-referrer';
    el.onload = () => el.classList.add('loaded');
    el.onerror = () => { if (!el.dataset.fb) { el.dataset.fb = 1; el.src = src2(id, w); } };
    el.src = src(id, w);
    el.dataset.id = id;
    return el;
  }
  function photoBox(id, w) {
    const ph = document.createElement('div');
    ph.className = 'ph shimmer';
    const i = img(id, w);
    i.addEventListener('load', () => ph.classList.remove('shimmer'));
    ph.appendChild(i);
    return ph;
  }

  /* ---------- Fill content ---------- */
  $('.hero-name').textContent = C.name;
  $('#heroQuote').innerHTML = C.hero.quote;
  $('#chips').innerHTML = [
    `🎂 ${C.dob}`, `${C.zodiacIcon} Cung ${C.zodiac}`, `🐂 Tuổi ${C.lunarYear}`, `🎓 Class of ${C.classOf}`
  ].map(t => `<li>${t}</li>`).join('');
  $('#txLines').innerHTML = C.thanhXuanLa.map(l => `<p>${l}</p>`).join('');
  $('#pTitle').textContent = C.music.title;

  // section backgrounds
  $$('.sec-bg[data-bg]').forEach(el => el.style.backgroundImage = `url(assets/img/${el.dataset.bg}.jpg)`);

  // twinkles in intro
  const tw = $('.twinkles');
  for (let i = 0; i < 26; i++) {
    const t = document.createElement('i');
    t.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 70}%;--s:${4 + Math.random() * 7}px;--d:${2 + Math.random() * 3}s;--dl:${-Math.random() * 4}s`;
    tw.appendChild(t);
  }

  /* ---------- Music (mp3 → YouTube fallback) ---------- */
  const player = $('#player');
  const Music = {
    mode: 'file', audio: null, yt: null, ytReady: false, playing: false, wantPlay: false,
    init() {
      const a = new Audio();
      a.loop = true; a.preload = 'auto'; a.volume = C.music.volume ?? .55;
      a.addEventListener('error', () => this.toYT());
      a.src = C.music.file;
      this.audio = a;
    },
    toYT() {
      if (this.mode === 'yt') return;
      this.mode = 'yt';
      if (location.protocol === 'file:') console.info('[Our Youth] Không có file mp3 — YouTube chỉ phát được khi mở trang qua http(s).');
      const yid = String(C.music.youtubeId || '').match(/(?:v=|youtu\.be\/|embed\/)?([\w-]{11})(?:[?&#]|$)/)?.[1] || C.music.youtubeId;
      window.onYouTubeIframeAPIReady = () => {
        const holder = document.createElement('div'); $('#ytHolder').appendChild(holder);
        this.yt = new YT.Player(holder, {
          videoId: yid, width: 1, height: 1,
          playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: yid, playsinline: 1, rel: 0 },
          events: {
            onReady: () => { this.ytReady = true; this.yt.setVolume((C.music.volume ?? .55) * 100); if (this.wantPlay) this.play(); },
            onStateChange: e => this.set(e.data === 1),
            onError: () => toast('Nhạc YouTube chưa phát được — kiểm tra youtubeId trong config.js nhé')
          }
        });
      };
      const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
    },
    play() {
      this.wantPlay = true;
      if (this.mode === 'file') {
        this.audio.play().then(() => this.set(true)).catch(err => {
          if (err.name === 'NotSupportedError') { this.toYT(); }
        });
      } else if (this.ytReady) { this.yt.playVideo(); }
    },
    pause() {
      this.wantPlay = false;
      if (this.mode === 'file') { this.audio.pause(); this.set(false); }
      else if (this.ytReady) this.yt.pauseVideo();
    },
    toggle() { this.playing ? this.pause() : this.play(); },
    set(p) { this.playing = p; player.classList.toggle('playing', p); }
  };
  Music.init();
  $('#pBtn').addEventListener('click', e => { e.stopPropagation(); Music.toggle(); });

  /* ---------- Intro: open the card (GIF bé trâu nhảy ra + hào quang) ---------- */
  const intro = $('#intro'), envPop = $('#envPop');
  let opened = false;
  const POP_FRAMES = 9;
  const setFrame = i => envPop.style.backgroundPosition = `${(i / (POP_FRAMES - 1)) * 100}% 0`;
  setFrame(0);
  function playPop(seq, ms = 210) {
    return new Promise(res => {
      let k = 0;
      const t = setInterval(() => { setFrame(seq[k++]); if (k >= seq.length) { clearInterval(t); res(); } }, ms);
    });
  }
  async function openCard(target) {
    if (opened) return; opened = true;
    Music.play();
    if (location.protocol === 'file:') setTimeout(() => { if (!Music.playing) toast('Muốn có nhạc, mở web bằng file “Mo-web.bat” nhé ♫'); }, 5000);
    const r = $('#env').getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height * .3, 16);
    intro.classList.add('popping');
    const loop = playPop([0, 1, 2, 3, 4, 5, 6, 7, 8, 5, 6, 7, 8, 5, 6, 7, 8, 5, 6, 7, 8]);
    await sleep(reduce ? 0 : 2300);
    intro.classList.add('glowing');
    burstAt(innerWidth / 2, innerHeight / 2, 20);
    await sleep(reduce ? 0 : 1900);
    document.body.classList.remove('is-intro');
    document.body.classList.add('site-in');
    window.scrollTo(0, 0);
    intro.classList.add('gone');
    observeReveals();
    if (target) setTimeout(() => $('#' + target)?.scrollIntoView({ behavior: 'smooth' }), 600);
    loop.then(() => setTimeout(() => intro.remove(), 1200));
  }
  $('#env').addEventListener('click', () => openCard());
  $('#env').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); } });
  $('#openBtn').addEventListener('click', () => openCard());
  $$('.sign-hit').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openCard(a.dataset.go); }));

  /* ---------- Reveal on scroll (both directions) ---------- */
  let revealObs;
  function observeReveals() {
    if (revealObs) return;
    revealObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        const el = en.target;
        if (en.isIntersecting) { el.classList.add('in'); }
        else {
          // left through the top → next time it comes from above; through the bottom → from below
          const fromAbove = en.boundingClientRect.top < 0;
          el.style.setProperty('--dir', fromAbove ? -1 : 1);
          el.classList.remove('in');
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach((el, i) => revealObs.observe(el));
    // stagger children groups
    $$('.chips, .moment-cards').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--dl', `${i * 70}ms`)));
  }

  /* ---------- Scroll: parallax, progress, nav ---------- */
  const nav = $('#nav'), prog = $('#progress'), toTop = $('#toTop');
  const pars = []; // nền section đứng yên để mép hoà trộn luôn mềm
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    nav.classList.toggle('scrolled', y > 40);
    if (!nav.classList.contains('menu-open')) nav.classList.toggle('hide', y > lastY && y > 300);
    toTop.classList.toggle('show', y > innerHeight * .8);
    if (!reduce) pars.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const k = Math.min(parseFloat(el.dataset.parallax), .06);
      el.style.transform = `translate3d(0,${(r.top + r.height / 2 - innerHeight / 2) * -k}px,0)${el.classList.contains('flip') ? ' scaleX(-1)' : ''}`;
    });
    lastY = y; ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // active link
  const links = $$('.menu a');
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id === 'thanhxuan' ? 'home' : e.target.id === 'footer' ? 'guestbook' : e.target.id;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    }
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section, main > footer').forEach(s => secObs.observe(s));
  $('#burger').addEventListener('click', () => nav.classList.toggle('menu-open'));
  links.forEach(a => a.addEventListener('click', () => nav.classList.remove('menu-open')));

  /* ---------- Hero slideshow ---------- */
  const heroShow = $('#heroShow');
  const heroIds = take(8);
  heroIds.forEach((id, i) => { const im = img(id, 700, i > 0); if (i === 0) im.classList.add('on'); heroShow.appendChild(im); });
  heroShow.classList.add('shimmer');
  heroShow.firstChild.addEventListener('load', () => heroShow.classList.remove('shimmer'));
  let hi = 0;
  setInterval(() => {
    const ims = heroShow.children; ims[hi].classList.remove('on'); hi = (hi + 1) % ims.length; ims[hi].classList.add('on');
  }, 4200);
  heroShow.parentElement.addEventListener('click', () => openLightbox(heroIds, hi));

  /* ---------- Polaroid stack ---------- */
  const FEAT = C.featuredPhoto;
  const stackIds = take(3).filter(x => x !== FEAT).slice(0, 2);
  if (FEAT) stackIds.splice(1, 0, FEAT); else stackIds.push(take(1)[0]);
  $('#polaStack').innerHTML = '';
  stackIds.forEach((id, i) => {
    const f = document.createElement('figure'); f.className = `polaroid p${i}`;
    f.appendChild(photoBox(id, 500)); f.appendChild(document.createElement('figcaption'));
    f.addEventListener('click', () => openLightbox(stackIds, i));
    $('#polaStack').appendChild(f);
  });

  /* ---------- Memories carousel ---------- */
  const track = $('#memTrack'), dots = $('#memDots');
  const memIds = take(Math.min(20, IDS.length));
  memIds.forEach((id, i) => {
    const c = document.createElement('div'); c.className = 'mcard';
    c.appendChild(photoBox(id, 500));
    c.addEventListener('click', () => { if (!dragMoved) openLightbox(memIds, i); });
    track.appendChild(c);
  });
  const pageW = () => track.clientWidth;
  const pages = () => Math.max(1, Math.ceil((track.scrollWidth - 4) / pageW()));
  function buildDots() {
    dots.innerHTML = '';
    dots.style.display = pages() > 9 ? 'none' : '';
    for (let i = 0; i < pages(); i++) { const b = document.createElement('button'); b.setAttribute('aria-label', `Trang ${i + 1}`); b.onclick = () => track.scrollTo({ left: i * pageW() }); dots.appendChild(b); }
    syncDots();
  }
  function syncDots() { const p = Math.round(track.scrollLeft / pageW()); [...dots.children].forEach((d, i) => d.classList.toggle('on', i === p)); }
  track.addEventListener('scroll', () => requestAnimationFrame(syncDots), { passive: true });
  $('#memPrev').onclick = () => track.scrollBy({ left: -pageW() });
  $('#memNext').onclick = () => track.scrollBy({ left: pageW() });
  addEventListener('resize', buildDots); buildDots();
  // drag to scroll (desktop)
  let dragX = null, dragS = 0, dragMoved = false;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dragX = e.clientX; dragS = track.scrollLeft; dragMoved = false; track.style.scrollSnapType = 'none'; track.style.scrollBehavior = 'auto'; });
  addEventListener('pointermove', e => { if (dragX === null) return; const d = e.clientX - dragX; if (Math.abs(d) > 5) dragMoved = true; track.scrollLeft = dragS - d; });
  addEventListener('pointerup', () => { if (dragX === null) return; dragX = null; track.style.scrollSnapType = ''; track.style.scrollBehavior = ''; setTimeout(() => dragMoved = false, 50); });
  // gentle autoplay while visible
  let memVisible = false, memHover = false;
  new IntersectionObserver(es => memVisible = es[0].isIntersecting, { threshold: .4 }).observe(track);
  track.addEventListener('mouseenter', () => memHover = true); track.addEventListener('mouseleave', () => memHover = false);
  setInterval(() => {
    if (!memVisible || memHover || reduce) return;
    const end = track.scrollLeft + pageW() >= track.scrollWidth - 8;
    track.scrollTo({ left: end ? 0 : track.scrollLeft + pageW() });
  }, 5500);

  /* ---------- Little moments (flip cards) ---------- */
  const ICON_IMG = { camera: 'ic-camera', music: 'ic-music', film: 'ic-film', cup: 'ic-cup', star: 'ic-star' };
  const momIds = take(C.moments.length);
  $('#momentCards').innerHTML = '';
  C.moments.forEach((m, i) => {
    const d = document.createElement('div'); d.className = 'mo reveal'; d.dataset.r = 'up';
    d.innerHTML = `<div class="mo-in"><div class="mo-face mo-front"><img src="assets/img/stk/${ICON_IMG[m.icon] || 'ic-star'}.png" alt=""><span>${m.title}</span></div><div class="mo-face mo-back"><p>${m.line}</p></div></div>`;
    $('.mo-back', d).prepend(photoBox(momIds[i], 400));
    d.addEventListener('click', () => {
      if (d.classList.contains('flip') && d.dataset.ready) openLightbox(momIds, i);
      d.classList.toggle('flip'); d.dataset.ready = d.classList.contains('flip') ? 1 : '';
    });
    $('#momentCards').appendChild(d);
  });

  /* ---------- Gallery + lightbox ---------- */
  const gallery = $('#gallery'), gGrid = $('#gGrid');
  let gBuilt = false;
  function openGallery() {
    if (!gBuilt) {
      gBuilt = true;
      const gObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); gObs.unobserve(e.target); } }), { root: gallery, threshold: .05 });
      const fam = (C.familyPhotos || []).filter(x => IDS.includes(x));
      const ORDER = [...new Set([...fam, ...IDS])];
      ORDER.forEach((id, i) => {
        const d = document.createElement('div'); d.className = 'g-item';
        d.appendChild(img(id, 480)); d.onclick = () => openLightbox(ORDER, i);
        gGrid.appendChild(d); gObs.observe(d);
      });
    }
    gallery.classList.add('open'); gallery.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  }
  function closeGallery() { gallery.classList.remove('open'); gallery.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $('#seeAll').onclick = openGallery; $('#gClose').onclick = closeGallery;

  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  var lbList = [], lbI = 0;
  function showLb() {
    const id = lbList[lbI];
    lbImg.style.opacity = .3;
    lbImg.onload = () => lbImg.style.opacity = 1;
    lbImg.onerror = () => { if (!lbImg.dataset.fb) { lbImg.dataset.fb = 1; lbImg.src = src2(id, 1600); } };
    delete lbImg.dataset.fb; lbImg.referrerPolicy = 'no-referrer';
    lbImg.src = src(id, 1600);
    lbCap.textContent = `${lbI + 1} / ${lbList.length} ♡`;
  }
  function openLightbox(list, i) { lbList = list; lbI = i; showLb(); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); }
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); }
  const lbStep = d => { if (!lbList.length) return; lbI = (lbI + d + lbList.length) % lbList.length; showLb(); };
  $('#lbClose').onclick = closeLb; $('#lbPrev').onclick = () => lbStep(-1); $('#lbNext').onclick = () => lbStep(1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  let tsx = null;
  lb.addEventListener('touchstart', e => tsx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { if (tsx === null) return; const d = e.changedTouches[0].clientX - tsx; if (Math.abs(d) > 50) lbStep(d < 0 ? 1 : -1); tsx = null; });

  /* ---------- Letter modal (My Note) ---------- */
  const modal = $('#letterModal'), lmText = $('#lmText'), lmPhotos = $('#lmPhotos');
  let page = 0;
  function renderPage(p) {
    const L = C.letters[p];
    lmText.innerHTML = `<h4>${L.greeting}</h4>${L.paragraphs.map(x => `<p>${x}</p>`).join('')}
      <p class="hl">${L.highlight}</p>
      <svg class="uline" viewBox="0 0 200 16" fill="none" stroke="#4a64b5" stroke-width="2" stroke-linecap="round"><path d="M4 12C50 4 100 4 140 8"/><path d="M160 4c-3-5-11-2-8 4 1 3 7 6 8 9 1-3 7-6 8-9 3-6-5-9-8-4z"/></svg>
      <span class="lsign">${L.sign}</span>`;
    [...lmText.children].forEach((c, i) => c.style.transitionDelay = `${.15 + i * .14}s`);
    lmPhotos.innerHTML = '';
    const ids = take(3);
    ids.forEach((id, i) => {
      const f = document.createElement('figure'); f.className = `polaroid q${i}`;
      f.appendChild(photoBox(id, 400)); f.appendChild(document.createElement('figcaption'));
      f.onclick = () => openLightbox(ids, i);
      lmPhotos.appendChild(f);
    });
    $('#lmPage').textContent = `${p + 1} / ${C.letters.length}`;
    $('.lm-pager').style.display = C.letters.length > 1 ? '' : 'none';
    requestAnimationFrame(() => requestAnimationFrame(() => lmText.classList.add('ready')));
  }
  async function turn(d) {
    lmText.classList.add('swap'); lmText.classList.remove('ready');
    await sleep(380);
    page = (page + d + C.letters.length) % C.letters.length;
    renderPage(page);
    lmText.classList.remove('swap');
  }
  function openLetter() {
    page = 0; lmText.classList.remove('ready'); renderPage(0);
    modal.classList.remove('closing'); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => burstAt(innerWidth / 2, innerHeight * .45, 16), 700);
  }
  async function closeLetter() {
    modal.classList.add('closing'); lmText.classList.remove('ready');
    await sleep(450);
    modal.classList.remove('open', 'closing'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
  }
  // My Wish: hộp quà bé trâu, bấm vào thì hộp mở, bé nhảy ra rồi mở thiệp
  const wishPop = $('#wishPop');
  const wf = i => wishPop.style.backgroundPosition = `${(i / 8) * 100}% 0`;
  wf(0);
  let wishBusy = false;
  wishPop.addEventListener('mouseenter', () => { if (!wishBusy) wf(1); });
  wishPop.addEventListener('mouseleave', () => { if (!wishBusy) wf(0); });
  async function openWish() {
    if (wishBusy) return; wishBusy = true;
    const seq = [1, 2, 3, 4, 5, 6, 7, 8];
    for (const i of seq) { wf(i); await sleep(220); }
    await sleep(250);
    const r = wishPop.getBoundingClientRect(); burstAt(r.left + r.width / 2, r.top + r.height * .3, 14);
    openLetter();
    setTimeout(() => { wf(0); wishBusy = false; }, 1200);
  }
  wishPop.addEventListener('click', openWish);
  $('#openNote').onclick = openWish;
  $('#lmClose').onclick = closeLetter;
  $('.lm-backdrop').onclick = closeLetter;
  $('#lmPrev').onclick = () => turn(-1); $('#lmNext').onclick = () => turn(1);

  addEventListener('keydown', e => {
    if (lb.classList.contains('open')) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') lbStep(1); if (e.key === 'ArrowLeft') lbStep(-1); return; }
    if (modal.classList.contains('open')) { if (e.key === 'Escape') closeLetter(); if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); return; }
    if (gallery.classList.contains('open') && e.key === 'Escape') closeGallery();
  });

  /* ---------- Guestbook: dán ảnh + sticker, lưu Google Sheet (Apps Script) ---------- */
  const STK = {
    'heart-big': 56, 'heart-s1': 40, 'heart-s2': 40, 'heart-s3': 38, 'heart-btn': 42, 'star-badge': 44,
    'flower-blue': 54, 'flower-b2': 36, 'flower-b3': 36, 'daisy-1': 36, 'sparkle-a': 26,
    'hydrangea': 100, 'daisy-bouquet': 80, 'plane-heart': 110, 'cow': 84, 'cowstar': 74, 'seal': 52
  };
  const stkSrc = k => k === 'cow' ? 'assets/img/cow-peek.png' : k === 'cowstar' ? 'assets/img/cow-star.png' : k === 'seal' ? 'assets/img/seal.png' : `assets/img/stk/${k}.png`;
  const API = (C.guestbookApi || '').trim();
  const LOCAL_KEY = 'ourYouth.guestbook.v2', LIKE_KEY = 'ourYouth.likes.v2';
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const fmtDate = t => { const d = new Date(t); return isNaN(d) ? String(t || '') : `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`; };
  const gbWall = $('#gbWall'), gbStatus = $('#gbStatus');
  let remote = [];
  const defaults = C.guestbook.map((g, i) => ({ id: 'cfg' + i, name: g.name, message: g.message, time: g.date, likes: g.likes || 0, tone: g.tone || 'cream', stickers: g.stickers || [{ s: 'heart-big', x: 92, y: 8, r: 12 }, { s: 'flower-blue', x: 6, y: 90, r: -10 }] }));
  const allEntries = () => [...remote, ...store.get(LOCAL_KEY, []), ...defaults];

  async function loadRemote() {
    if (!API) { gbStatus.textContent = ''; return; }
    gbStatus.dataset.busy = 1; gbStatus.textContent = 'Đang tải lời chúc… ♡';
    try {
      const r = await fetch(API + (API.includes('?') ? '&' : '?') + 't=' + Date.now());
      const j = await r.json();
      remote = (j.data || []).map(x => ({ ...x, remote: true, stickers: typeof x.stickers === 'string' ? safeJSON(x.stickers) : (x.stickers || []) }));
      gbStatus.textContent = ''; delete gbStatus.dataset.busy;
    } catch (e) { delete gbStatus.dataset.busy; gbStatus.textContent = 'Chưa tải được lời chúc từ Google Sheet, thử lại sau nhé.'; }
    renderWall();
  }
  const safeJSON = t => { try { return JSON.parse(t) || []; } catch { return []; } };
  const photoUrl = p => !p ? '' : p.startsWith('data:') || p.startsWith('http') ? p : src(p, 900);

  function cardHTML(g, i) {
    const liked = store.get(LIKE_KEY, {})[g.id];
    const rot = ((i * 37) % 7 - 3) * .8;
    const stk = (g.stickers || []).slice(0, 8).map(t => STK[t.s] ? `<img class="stk" src="${stkSrc(t.s)}" alt="" style="--x:${+t.x}%;--y:${+t.y}%;--r:${+t.r || 0}deg;--w:${STK[t.s] * .82}px">` : '').join('');
    const ph = g.photo ? `<img class="g-photo" src="${esc(photoUrl(g.photo))}" alt="Ảnh kèm lời chúc" loading="lazy" referrerpolicy="no-referrer" data-ph="${esc(g.photo)}">` : '';
    return `<article class="gcard" data-tone="${esc(g.tone || 'cream')}" style="--rot:${rot}deg;animation-delay:${(i % 6) * 70}ms">
      ${ph}<p class="g-msg">${esc(g.message)}</p>
      <div class="g-foot"><span class="g-name">— ${esc(g.name)} ♡</span><span>${esc(fmtDate(g.time))}</span>
      <button class="like ${liked ? 'on' : ''}" data-id="${esc(g.id)}" aria-label="Thích">${liked ? '♥' : '♡'} <b>${(+g.likes || 0) + (liked && !g.remote ? 1 : 0)}</b></button></div>${stk}</article>`;
  }
  /* Tường lời chúc: hiện tối đa 5; nhiều hơn 5 thì tự cuộn lên 1 lời chúc mỗi 5 giây */
  const GB_SHOW = 5, GB_STEP_MS = 5000;
  let gbOffset = 0, gbHover = false, gbBusy = false;
  function renderWall() {
    const all = allEntries();
    if (!all.length) {
      gbWall.innerHTML = `<button class="gb-empty" onclick="document.getElementById('openCompose').click()">Hãy là người đầu tiên<br>gửi lời chúc cho Hương nhé ♡</button>`;
      gbWall.style.height = ''; return;
    }
    gbOffset %= all.length;
    const n = Math.min(GB_SHOW, all.length);
    const list = []; for (let k = 0; k < Math.min(n + 1, all.length); k++) list.push(all[(gbOffset + k) % all.length]);
    gbWall.innerHTML = `<div class="gb-track">${list.map((g, k) => cardHTML(g, gbOffset + k)).join('')}</div>`;
    if (!gbStatus.dataset.busy) gbStatus.textContent = all.length > GB_SHOW ? `${all.length} lời chúc ♡ tự cuộn mỗi 5 giây` : '';
    fitWall(n);
  }
  function fitWall(n) {
    const cards = $$('.gb-track .gcard', gbWall); if (!cards.length) return;
    requestAnimationFrame(() => {
      const track = $('.gb-track', gbWall), first = cards[0].offsetTop;
      const last = cards[Math.min(n, cards.length) - 1];
      gbWall.style.setProperty('--gb-h', (last.offsetTop + last.offsetHeight - first + 14) + 'px');
      track.style.transition = 'none'; track.style.transform = 'translateY(0)';
    });
  }
  async function stepWall() {
    const all = allEntries();
    if (all.length <= GB_SHOW || gbHover || gbBusy || document.hidden) return;
    const track = $('.gb-track', gbWall); if (!track) return;
    const cards = $$('.gcard', track); if (cards.length < 2) return;
    gbBusy = true;
    const d = cards[1].offsetTop - cards[0].offsetTop;
    cards[0].classList.add('leaving');
    track.style.transition = 'transform .9s cubic-bezier(.65,0,.35,1)';
    track.style.transform = `translateY(${-d}px)`;
    await sleep(950);
    gbOffset = (gbOffset + 1) % all.length;
    renderWall(); gbBusy = false;
  }
  setInterval(stepWall, GB_STEP_MS);
  gbWall.addEventListener('mouseenter', () => gbHover = true);
  gbWall.addEventListener('mouseleave', () => gbHover = false);
  addEventListener('resize', () => renderWall());
  gbWall.addEventListener('click', e => {
    const lk = e.target.closest('.like');
    if (lk) {
      const id = lk.dataset.id, L = store.get(LIKE_KEY, {});
      if (L[id]) return toast('Bạn đã thả tim rồi ♡');
      L[id] = 1; store.set(LIKE_KEY, L);
      const g = remote.find(x => String(x.id) === id); if (g) { g.likes = (+g.likes || 0) + 1; post({ action: 'like', id }); }
      const r = lk.getBoundingClientRect(); burstAt(r.left + 10, r.top, 9); renderWall(); return;
    }
    const ph = e.target.closest('.g-photo');
    if (ph) { lbImg.src = ph.src; lbCap.textContent = 'Ảnh kèm lời chúc ♡'; lb.classList.add('open'); lbList = []; }
  });
  $('#gbAll').addEventListener('click', () => { gbHover = false; stepWall(); });
  function post(body, ms = 45000) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctl.signal })
      .then(r => r.json()).finally(() => clearTimeout(t));
  }

  /* --- composer --- */
  const comp = $('#composer'), cpForm = $('#cpForm'), cpCard = $('#cpCard'), cpStk = $('#cpStickers'), cpPhoto = $('#cpPhoto');
  let draft = { stickers: [], photo: '', tone: 'cream' };
  $('#cpTray').innerHTML = Object.keys(STK).map(k => `<button type="button" data-s="${k}" aria-label="Sticker"><img src="${stkSrc(k)}" alt=""></button>`).join('');
  function openComposer() { comp.classList.add('open'); comp.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => cpForm.message.focus(), 350); }
  let sending = false;
  function closeComposer() { if (sending) return; comp.classList.remove('open'); comp.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $('#openCompose').addEventListener('click', openComposer);
  $('#cpClose').addEventListener('click', closeComposer);
  $('.cp-backdrop').addEventListener('click', closeComposer);
  addEventListener('keydown', e => { if (e.key === 'Escape' && comp.classList.contains('open')) closeComposer(); });
  function drawStickers() {
    cpStk.innerHTML = draft.stickers.map((t, i) => `<img class="stk" data-i="${i}" src="${stkSrc(t.s)}" alt="" draggable="false" style="--x:${t.x}%;--y:${t.y}%;--r:${t.r}deg;--w:${STK[t.s]}px">`).join('');
  }
  $('#cpTray').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (draft.stickers.length >= 8) return toast('Tối đa 8 sticker thôi nha ♡');
    draft.stickers.push({ s: b.dataset.s, x: Math.round(10 + Math.random() * 80), y: Math.round(8 + Math.random() * 84), r: Math.round((Math.random() - .5) * 40) });
    drawStickers();
  });
  // kéo sticker
  let drag = null, lastTap = { i: -1, t: 0 };
  cpStk.addEventListener('pointerdown', e => {
    const el = e.target.closest('.stk'); if (!el) return;
    e.preventDefault(); const i = +el.dataset.i, now = Date.now();
    if (lastTap.i === i && now - lastTap.t < 350) { draft.stickers.splice(i, 1); drawStickers(); lastTap = { i: -1, t: 0 }; return; }
    lastTap = { i, t: now };
    drag = { i, el }; el.classList.add('drag'); el.setPointerCapture(e.pointerId);
  });
  cpStk.addEventListener('pointermove', e => {
    if (!drag) return;
    const r = cpCard.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)), y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
    Object.assign(draft.stickers[drag.i], { x: Math.round(x), y: Math.round(y) });
    drag.el.style.setProperty('--x', x + '%'); drag.el.style.setProperty('--y', y + '%');
  });
  const endDrag = () => { if (drag) { drag.el.classList.remove('drag'); drag = null; } };
  cpStk.addEventListener('pointerup', endDrag); cpStk.addEventListener('pointercancel', endDrag);
  cpStk.addEventListener('dblclick', e => { const el = e.target.closest('.stk'); if (el) { draft.stickers.splice(+el.dataset.i, 1); drawStickers(); } });
  // màu giấy
  $('#cpTones').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#cpTones button').forEach(x => x.classList.toggle('on', x === b));
    draft.tone = b.dataset.tone; cpCard.dataset.tone = draft.tone;
  });
  // dán ảnh (nén còn ~1000px)
  $('#cpAddPhoto').addEventListener('click', () => $('#cpFile').click());
  $('#cpFile').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const bmp = await createImageBitmap(f);
      const k = Math.min(1, 1000 / Math.max(bmp.width, bmp.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
      cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
      draft.photo = cv.toDataURL('image/jpeg', .8);
      $('img', cpPhoto).src = draft.photo; cpPhoto.classList.add('has');
    } catch { toast('Ảnh này chưa đọc được, thử ảnh khác nhé'); }
    e.target.value = '';
  });
  $('#cpPhotoX').addEventListener('click', () => { draft.photo = ''; cpPhoto.classList.remove('has'); });
  /* Đang gửi: hộp quà bé trâu mở liên tục, khoá màn hình cho tới khi có kết quả */
  const cpSending = $('#cpSending'), cpGift = $('#cpGift'), cpSendMsg = $('#cpSendMsg');
  let giftTimer = null;
  function giftLoop(on) {
    clearInterval(giftTimer);
    if (!on) return;
    const seq = [0, 1, 2, 3, 4, 5, 6, 7, 8, 5, 6, 7, 8]; let k = 0;
    giftTimer = setInterval(() => { cpGift.style.backgroundPosition = `${(seq[k] / 8) * 100}% 0`; k = k + 1 < seq.length ? k + 1 : 5; }, 230);
  }
  function sendState(state, text) {
    cpSending.dataset.state = state; cpSendMsg.innerHTML = text;
    cpSending.classList.toggle('show', state !== 'idle');
    giftLoop(state === 'sending');
  }
  function finishSend() {
    sending = false; sendState('idle', '');
    cpForm.reset(); draft = { stickers: [], photo: '', tone: draft.tone }; drawStickers(); cpPhoto.classList.remove('has');
    closeComposer(); gbOffset = 0; renderWall();
    const r = gbWall.getBoundingClientRect(); burstAt(r.left + r.width / 2, Math.max(80, r.top + 40), 18);
  }
  let lastEntry = null;
  async function sendEntry(entry) {
    sending = true; document.activeElement?.blur(); cpForm.scrollTop = 0;
    sendState('sending', 'Bé trâu đang mang lời chúc đi gửi…<br><small>Chờ xíu nha, đừng tắt trang ♡</small>');
    if (!API) {
      await sleep(1200);
      const loc = store.get(LOCAL_KEY, []);
      loc.unshift({ ...entry, id: 'loc' + Date.now(), time: new Date().toISOString(), likes: 0 });
      store.set(LOCAL_KEY, loc.slice(0, 30));
      sendState('done', 'Đã lưu lời chúc ♡'); await sleep(1100); finishSend(); return;
    }
    let ok = false, err = '';
    try { const j = await post({ action: 'add', ...entry }); ok = !!j.ok; err = j.error || ''; }
    catch (e2) { err = e2.name === 'AbortError' ? 'Mạng chậm quá' : 'Không kết nối được'; }
    if (ok) {
      sendState('done', 'Gửi thành công rồi ♡');
      await loadRemote(); await sleep(1100); finishSend();
    } else {
      sendState('error', `Chưa gửi được lời chúc 😢<br><small>${esc(err || 'Có lỗi xảy ra')}. Lời chúc vẫn còn nguyên, bạn thử lại nhé.</small>`);
    }
  }
  $('#cpRetry').addEventListener('click', () => lastEntry && sendEntry(lastEntry));
  $('#cpBack').addEventListener('click', () => { sending = false; sendState('idle', ''); });
  cpForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    const name = cpForm.name.value.trim(), message = cpForm.message.value.trim();
    if (!name || !message) return;
    lastEntry = { name, message, tone: draft.tone, stickers: draft.stickers, photo: draft.photo };
    sendEntry(lastEntry);
  });
  renderWall(); loadRemote();

  /* ---------- Small joys ---------- */
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200); }
  function burstAt(x, y, n = 7) {
    if (reduce) return;
    const glyphs = ['♥', '♡', '✦', '✧', '★'];
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span'); s.className = 'burst';
      s.textContent = glyphs[i % glyphs.length];
      const a = Math.random() * Math.PI * 2, r = 40 + Math.random() * 70;
      s.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r - 30}px;--r:${(Math.random() - .5) * 120}deg;color:${['#ff8fb1', '#8fb0ff', '#ffd36b', '#fff'][i % 4]};font-size:${10 + Math.random() * 12}px`;
      document.body.appendChild(s); setTimeout(() => s.remove(), 950);
    }
  }
  document.addEventListener('pointerdown', e => {
    if (document.body.classList.contains('is-intro')) return;
    if (e.target.closest('button,a,input,textarea,.mcard,.polaroid,.mo,.g-item,.composer,.gcard')) return;
    burstAt(e.clientX, e.clientY, 5);
  });

  // gentle 3D tilt
  $$('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) rotate(4deg) scale(1.03)`;
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });

  onScroll();
})();
