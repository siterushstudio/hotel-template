/* ╔══════════════════════════════════════════════════════════╗
   ║  HOTEL TEMPLATE — MAIN JS                                ║
   ║  Reads js/config.js and builds the site automatically.   ║
   ║  Open index.html directly in browser — no server needed. ║
   ╚══════════════════════════════════════════════════════════╝ */
'use strict';

const WA_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

function startHotelSite() {
  if (!window.CONFIG) {
    console.error('CONFIG missing — use js/bootstrap.js to load config.js');
    return;
  }

  try {
    applyConfig();
  } catch (err) {
    console.error('applyConfig failed:', err);
    document.body.setAttribute('data-config-error', String(err.message));
    return;
  }

  document.body.setAttribute('data-config-loaded', CONFIG.hotel?.name || 'ok');

  applyCSSVars();
  initNav();
  initReveal();
  initMarquee();
  initWAFloat();

  const pg = document.body.dataset.page;
  if (pg === 'home') { initHeroDesktop(); initHeroMobile(); }

  initRoomLightbox();
  initGalleryFilter();
  initGalleryLightbox();
  setActiveNav();
  fillYear();
  injectWALinks();
}

window.startHotelSite = startHotelSite;

/* ══════════════════════════════════════
   PATH HELPERS (works with file:// and http://)
══════════════════════════════════════ */
function isSubPage() {
  const p = (location.pathname || location.href || '').replace(/\\/g, '/');
  return /\/pages\//i.test(p) || /pages\/[^/]+\.html/i.test(p);
}

function pageUrl(path) {
  const sub = isSubPage();
  if (!path) return sub ? '../index.html' : 'index.html';
  if (path === 'index.html') return sub ? '../index.html' : 'index.html';
  const file = path.replace(/^pages\//, '');
  return sub ? file : 'pages/' + file;
}

function esc(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function headingGold(text, goldWords = 1) {
  const words = (text || '').trim().split(/\s+/);
  if (words.length <= goldWords) return esc(text);
  return `${esc(words.slice(0, -goldWords).join(' '))}<br><span class="t-it t-gold">${esc(words.slice(-goldWords).join(' '))}</span>`;
}

function setText(sel, text) {
  const el = document.querySelector(sel);
  if (el && text != null) el.textContent = text;
}

function setHTML(sel, html) {
  const el = document.querySelector(sel);
  if (el && html != null) el.innerHTML = html;
}

function setAttr(sel, attr, val) {
  const el = document.querySelector(sel);
  if (el && val != null) el.setAttribute(attr, val);
}

/* ══════════════════════════════════════
   APPLY CONFIG — builds site from config.js
══════════════════════════════════════ */
function applyConfig() {
  applySEO();
  applyGlobal();
  applyFooter();

  const pg = document.body.dataset.page;
  if (pg === 'home') applyHome();
  if (pg === 'rooms') applyRoomsPage();
  if (pg === 'gallery') applyGalleryPage();
  if (pg === 'about') applyAboutPage();
  if (pg === 'contact') applyContactPage();
}

function applySEO() {
  const pg = document.body.dataset.page;
  const seo = CONFIG.seo || {};
  const titles = {
    home: seo.titleHome,
    rooms: seo.titleRooms,
    gallery: seo.titleGallery,
    about: seo.titleAbout,
    contact: seo.titleContact,
  };
  if (titles[pg]) document.title = titles[pg];
  const desc = document.querySelector('meta[name="description"]');
  if (desc && seo.description) desc.setAttribute('content', seo.description);
  const og = document.querySelector('meta[property="og:title"]');
  if (og && CONFIG.hotel?.name) og.setAttribute('content', CONFIG.hotel.name);
  const ogImg = document.querySelector('meta[property="og:image"]');
  if (ogImg && seo.ogImage) ogImg.setAttribute('content', seo.ogImage);
}

function logoHTML() {
  const L = CONFIG.logo || {};
  const name = (CONFIG.hotel?.name || 'Hotel').trim();
  const words = name.split(/\s+/);
  let before, accent;
  if (L.useCustom) {
    before = L.before || words[0];
    accent = L.accent || words.slice(1).join(' ') || words[0];
  } else {
    before = words[0] || 'Hotel';
    accent = words.slice(1).join(' ') || words[0] || '';
  }
  return `${esc(before)}<span>${esc(accent)}</span>`;
}

function applyGlobal() {
  const h = CONFIG.hotel || {};
  const nav = CONFIG.nav || {};

  document.querySelectorAll('.nav-logo, .footer-logo').forEach(el => {
    el.innerHTML = logoHTML();
    if (el.classList.contains('nav-logo')) el.href = pageUrl('index.html');
  });

  setText('.nav-book', nav.bookText || 'Book Now');
  document.querySelectorAll('.nav-book').forEach(a => { a.href = pageUrl('contact.html'); });

  document.querySelectorAll('.nav-links a, .mob a').forEach(a => {
    const t = (a.textContent || '').trim().toLowerCase();
    const map = {
      home: pageUrl('index.html'),
      rooms: pageUrl('rooms.html'),
      gallery: pageUrl('gallery.html'),
      about: pageUrl('about.html'),
      contact: pageUrl('contact.html'),
    };
    if (map[t]) a.href = map[t];
  });
}

function applyFooter() {
  const f = CONFIG.footer || {};
  const h = CONFIG.hotel || {};
  setText('.footer-tagline', f.tagline || h.tagline);
  document.querySelectorAll('.footer-copy').forEach((el, i) => {
    if (i === 0) el.innerHTML = `© <span class="yr"></span> ${esc(f.copyright || h.name + ' Luxury Hotel')}. All rights reserved.`;
    else if (f.tagline || h.tagline) el.textContent = f.tagline || h.tagline;
  });

  const soc = document.querySelector('.footer-soc');
  if (soc && CONFIG.social?.length) {
    soc.innerHTML = CONFIG.social.map(s =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`
    ).join('');
  }
}

function renderStats(container) {
  if (!container || !CONFIG.stats) return;
  container.innerHTML = CONFIG.stats.map((s, i) => `
    <div class="stat-c rv" data-d="${i + 1}">
      <div class="stat-v">${esc(s.value)}${s.suffix ? `<span>${esc(s.suffix)}</span>` : ''}</div>
      <div class="stat-l">${esc(s.label)}</div>
    </div>`).join('');
}

function renderRoomCard(room, opts = {}) {
  const { showFeatures = false, delay = 0 } = opts;
  const badge = room.highlight
    ? `<div class="room-badge">${esc(room.highlight)}</div>` : '';
  const img = room.images?.[0] || '';
  const feats = showFeatures && room.features?.length
    ? `<div class="room-feats">${room.features.slice(0, 3).map(f => `<span class="room-feat">${esc(f)}</span>`).join('')}</div>`
    : '';
  const cap = showFeatures && room.capacity ? ` · ${room.capacity}` : '';
  const d = delay ? ` data-d="${delay}"` : '';
  return `
    <div class="room-card rv"${d}>
      ${badge}
      <div class="room-img"><img src="${esc(img)}" alt="${esc(room.name)}" loading="lazy"/></div>
      <div class="room-info">
        <div class="room-top"><div class="room-name">${esc(room.name)}</div><div class="room-price">${esc(room.price)}</div></div>
        <div class="room-type">${esc(room.type)} · ${esc(room.size)}${cap}</div>
        ${feats}
        <button class="btn btn-p room-detail-btn" data-room-id="${room.id}"><span>View Details</span></button>
        <a href="#" class="room-wa" data-wa="${esc(room.name)}" target="_blank">${WA_SVG} Enquire on WhatsApp</a>
      </div>
    </div>`;
}

function renderRoomsGrid(sel, roomIds, showFeatures) {
  const grid = document.querySelector(sel);
  if (!grid) return;
  const rooms = (CONFIG.rooms || []).filter(r => roomIds.includes(r.id));
  grid.innerHTML = rooms.map((r, i) => renderRoomCard(r, { showFeatures, delay: i % 3 })).join('');
}

/* ── HOME PAGE ── */
function applyHome() {
  const hd = CONFIG.heroDesktop || {};
  const hm = CONFIG.heroMobile || {};
  const home = CONFIG.home || {};
  const h = CONFIG.hotel || {};
  const stars = '★'.repeat(Math.min(5, Math.max(1, h.stars || 5)));

  const slidesEl = document.querySelector('.hero-slides');
  const dotsEl = document.querySelector('.hero-dots');
  if (slidesEl && hd.slides?.length) {
    slidesEl.innerHTML = hd.slides.map((src, i) =>
      `<div class="hero-slide"><img src="${esc(src)}" alt="${esc(h.name)}" loading="${i ? 'lazy' : 'eager'}"/></div>`
    ).join('');
    if (dotsEl) {
      dotsEl.innerHTML = hd.slides.map((_, i) =>
        `<div class="hdot${i === 0 ? ' active' : ''}"></div>`
      ).join('');
    }
  }

  const eyebrow = hd.eyebrow || `Est. ${h.since} · ${h.shortLoc} · ${stars}`;
  setHTML('.hero-ey .t-lbl', esc(eyebrow));
  const heroTitles = document.querySelectorAll('.hero-title .clip-in');
  if (heroTitles[0]) heroTitles[0].textContent = hd.headline1 || h.tagline || '';
  if (heroTitles[1]) heroTitles[1].innerHTML = `<span class="t-it t-gold">${esc(hd.headline2 || '')}</span>`;
  setText('.hero-sub', hd.subtext);

  const cta1 = document.querySelector('.hero-ctas .btn-p');
  const cta2 = document.querySelector('.hero-ctas .btn-o');
  if (cta1) {
    cta1.href = pageUrl(hd.cta1Link || 'rooms.html');
    cta1.querySelector('span') && (cta1.querySelector('span').textContent = hd.cta1Text || 'Explore Rooms');
  }
  if (cta2) {
    const wa = CONFIG.contact?.whatsapp;
    cta2.href = hd.cta2Link || (wa ? `${wa}?text=${encodeURIComponent(CONFIG.contact.whatsappMsg || '')}` : pageUrl('contact.html'));
    cta2.querySelector('span') && (cta2.querySelector('span').textContent = hd.cta2Text || 'Book via WhatsApp');
  }

  const mobImg = document.querySelector('.hero-mob-img img');
  if (mobImg && hm.image) { mobImg.src = hm.image; mobImg.alt = h.name; }
  setHTML('.hero-mob .mob-ey .t-lbl', esc(hm.eyebrow || `${h.stars}-Star · ${h.shortLoc}`));
  const mobTitles = document.querySelectorAll('.mob-title .clip-in');
  if (mobTitles[0]) mobTitles[0].textContent = hm.headline1 || 'Luxury';
  if (mobTitles[1]) mobTitles[1].innerHTML = `<span class="t-it t-gold">${esc(hm.headline2 || 'Redefined.')}</span>`;
  setText('.mob-sub', hm.subtext);
  const mobCta = document.querySelector('.mob-ctas .btn-p');
  if (mobCta) {
    mobCta.href = pageUrl(hm.ctaLink || 'rooms.html');
    mobCta.querySelector('span') && (mobCta.querySelector('span').textContent = hm.ctaText || 'Explore Rooms');
  }

  const marquee = document.querySelector('.marquee-t');
  if (marquee && CONFIG.marquee?.length) {
    marquee.innerHTML = CONFIG.marquee.map(t =>
      `<div class="marquee-i">${esc(t)} <span class="mq-dot">●</span></div>`
    ).join('');
  }

  setText('[data-cfg="home.aboutLabel"]', home.aboutLabel);
  setHTML('[data-cfg="home.aboutH1"]', esc(home.aboutHeading1));
  setHTML('[data-cfg="home.aboutH2"]', `<span class="t-it t-gold">${esc(home.aboutHeading2)}</span>`);
  setText('[data-cfg="home.aboutBody"]', home.aboutBody);
  const abImg = document.querySelector('[data-cfg="home.aboutImage"]');
  if (abImg && home.aboutImage) { abImg.src = home.aboutImage; abImg.alt = h.name; }
  const abCta = document.querySelector('[data-cfg="home.aboutCta"]');
  if (abCta) {
    abCta.href = pageUrl(home.aboutCtaLink || 'about.html');
    const sp = abCta.querySelector('span');
    if (sp) sp.textContent = home.aboutCta || 'Our Story';
  }

  renderStats(document.querySelector('[data-cfg="stats"]'));

  setText('[data-cfg="home.roomsLabel"]', home.roomsLabel);
  setText('[data-cfg="home.roomsTitle"]', home.roomsTitle);
  renderRoomsGrid('[data-cfg="rooms-grid"]', home.featuredRoomIds || [1, 2, 3], false);

  setText('[data-cfg="home.diningLabel"]', home.diningLabel);
  setHTML('[data-cfg="home.diningHeading"]', headingGold(home.diningHeading, 1));
  setText('[data-cfg="home.diningBody"]', home.diningBody);
  const dinImg = document.querySelector('[data-cfg="home.diningImage"]');
  if (dinImg && home.diningImage) dinImg.src = home.diningImage;
  const dinCta = document.querySelector('[data-cfg="home.diningCta"]');
  if (dinCta) {
    dinCta.href = pageUrl(home.diningCtaLink || 'about.html');
    dinCta.querySelector('span') && (dinCta.querySelector('span').textContent = home.diningCta || 'Learn More');
  }

  setText('[data-cfg="home.expLabel"]', home.expLabel);
  setHTML('[data-cfg="home.expHeading"]', headingGold(home.expHeading, 3));
  setText('[data-cfg="home.expBody"]', home.expBody);
  const expImg = document.querySelector('[data-cfg="home.expImage"]');
  if (expImg && home.expImage) expImg.src = home.expImage;

  setText('[data-cfg="home.reviewsLabel"]', home.reviewsLabel);
  setHTML('[data-cfg="home.reviewsTitle"]', `${esc(home.reviewsTitle1)}<br><span class="t-it t-gold">${esc(home.reviewsTitle2)}</span>`);
  renderTestimonials('[data-cfg="testimonials"]');

  setText('[data-cfg="home.ctaLabel"]', home.ctaLabel);
  setHTML('[data-cfg="home.ctaTitle"]', `${esc(home.ctaTitle1)}<br><span class="t-it t-gold">${esc(home.ctaTitle2)}</span>`);
  const ctaB1 = document.querySelector('[data-cfg="home.ctaBtn1"]');
  const ctaB2 = document.querySelector('[data-cfg="home.ctaBtn2"]');
  if (ctaB1) {
    const wa = CONFIG.contact?.whatsapp;
    ctaB1.href = wa ? `${wa}?text=${encodeURIComponent(CONFIG.contact.whatsappMsg || '')}` : pageUrl('contact.html');
    ctaB1.querySelector('span') && (ctaB1.querySelector('span').textContent = home.ctaBtn1 || 'Book via WhatsApp');
  }
  if (ctaB2) {
    ctaB2.href = pageUrl('rooms.html');
    ctaB2.querySelector('span') && (ctaB2.querySelector('span').textContent = home.ctaBtn2 || 'Explore Rooms');
  }
}

function renderTestimonials(sel) {
  const box = document.querySelector(sel);
  if (!box || !CONFIG.testimonials?.length) return;
  box.innerHTML = CONFIG.testimonials.map((t, i) => `
    <div class="test-c rv" data-d="${i + 1}">
      <div class="test-stars">${'★'.repeat(t.stars || 5)}</div>
      <p class="test-q">${esc(t.text)}</p>
      <div class="flex fxc g-md mt-sm">
        <div class="test-av"><img src="${esc(t.avatar)}" alt="${esc(t.name)}" loading="lazy"/></div>
        <div>
          <p style="font-size:14px;font-weight:500;color:var(--text);">${esc(t.name)}</p>
          <p class="t-lbl mt-xs">${esc(t.role)}</p>
        </div>
      </div>
    </div>`).join('');
}

/* ── ROOMS PAGE ── */
function applyRoomsPage() {
  const p = CONFIG.pages?.rooms || {};
  setText('[data-cfg="page.label"]', p.label);
  setHTML('[data-cfg="page.title"]', `${esc(p.title1)}<br><span class="t-it t-gold">${esc(p.title2)}</span>`);
  setText('[data-cfg="page.subtitle"]', p.subtitle);
  const ids = (CONFIG.rooms || []).map(r => r.id);
  renderRoomsGrid('[data-cfg="rooms-grid"]', ids, true);
}

/* ── GALLERY PAGE ── */
function applyGalleryPage() {
  const p = CONFIG.pages?.gallery || {};
  const g = CONFIG.gallery || {};
  setText('[data-cfg="page.label"]', p.label);
  setText('[data-cfg="page.title"]', p.title);
  setText('[data-cfg="page.subtitle"]', p.subtitle);

  const filters = document.querySelector('[data-cfg="gallery-filters"]');
  if (filters && g.categories?.length) {
    filters.innerHTML = g.categories.map((c, i) =>
      `<button class="fb${i === 0 ? ' act' : ''}" data-filter="${esc(c.id)}">${esc(c.label)}</button>`
    ).join('');
  }

  const grid = document.querySelector('[data-cfg="gallery-grid"]');
  if (grid && g.photos?.length) {
    grid.innerHTML = g.photos.map((ph, i) => {
      const d = i % 3 === 1 ? ' data-d="1"' : i % 3 === 2 ? ' data-d="2"' : '';
      const size = ph.size && ph.size !== 'normal' ? ` data-size="${ph.size}"` : '';
      return `
        <div class="gal-item rv"${d}${size} data-cat="${esc(ph.cat)}">
          <button class="gal-expand">⤢</button>
          <img class="gal-img" src="${esc(ph.src)}" alt="${esc(ph.cat)}" loading="lazy"/>
        </div>`;
    }).join('');
  }
}

/* ── ABOUT PAGE ── */
function applyAboutPage() {
  const a = CONFIG.about || {};
  setText('[data-cfg="page.label"]', a.pageLabel);
  setHTML('[data-cfg="page.title"]', `${esc(a.pageTitle1)}<br><span class="t-it t-gold">${esc(a.pageTitle2)}</span>`);
  const heroImg = document.querySelector('[data-cfg="about.heroImage"]');
  if (heroImg && a.pageHeroImage) heroImg.src = a.pageHeroImage;

  setText('[data-cfg="about.storyLabel"]', a.storyLabel);
  setHTML('[data-cfg="about.storyHeadline"]', headingGold(a.storyHeadline, 2));
  setText('[data-cfg="about.para1"]', a.para1);
  setText('[data-cfg="about.para2"]', a.para2);
  const img1 = document.querySelector('[data-cfg="about.image1"]');
  const img2 = document.querySelector('[data-cfg="about.image2"]');
  if (img1 && a.image1) img1.src = a.image1;
  if (img2 && a.image2) img2.src = a.image2;

  renderStats(document.querySelector('[data-cfg="stats"]'));

  setText('[data-cfg="about.valuesLabel"]', a.valuesLabel);
  setHTML('[data-cfg="about.valuesTitle"]', headingGold(a.valuesTitle, 3));
  const valGrid = document.querySelector('[data-cfg="values-grid"]');
  if (valGrid && a.values?.length) {
    valGrid.innerHTML = a.values.map((v, i) => `
      <div class="val-card rv" data-d="${i + 1}">
        <div class="val-icon">${v.icon}</div>
        <div class="val-title">${esc(v.title)}</div>
        <p class="t-body">${esc(v.desc)}</p>
      </div>`).join('');
  }

  setText('[data-cfg="about.awardsLabel"]', a.awardsLabel);
  setHTML('[data-cfg="about.awardsTitle"]', headingGold(a.awardsTitle, 2));
  setText('[data-cfg="about.awardsSubtitle"]', a.awardsSubtitle);
  const awardsBox = document.querySelector('[data-cfg="awards-list"]');
  if (awardsBox && a.awards?.length) {
    awardsBox.innerHTML = a.awards.map((aw, i) => `
      <div class="award-row rv" data-d="${i + 1}">
        <div class="award-dot"></div>
        <div>
          <p style="font-size:15px;font-weight:500;color:var(--text);">${esc(aw.title)}</p>
          <p class="t-lbl mt-xs">${esc(aw.org)}</p>
        </div>
        <span class="award-yr">${esc(aw.year)}</span>
      </div>`).join('');
  }

  setHTML('[data-cfg="about.ctaTitle"]', headingGold(a.ctaTitle, 3));
  const abCta1 = document.querySelector('[data-cfg="about.ctaBtn1"]');
  const abCta2 = document.querySelector('[data-cfg="about.ctaBtn2"]');
  if (abCta1) {
    abCta1.href = pageUrl('contact.html');
    abCta1.querySelector('span') && (abCta1.querySelector('span').textContent = a.ctaBtn1 || 'Book Your Stay');
  }
  if (abCta2) {
    abCta2.href = pageUrl('rooms.html');
    abCta2.querySelector('span') && (abCta2.querySelector('span').textContent = a.ctaBtn2 || 'View Rooms');
  }
}

/* ── CONTACT PAGE ── */
function applyContactPage() {
  const c = CONFIG.contact || {};
  setText('[data-cfg="page.label"]', c.pageLabel);
  setHTML('[data-cfg="page.title"]', headingGold(c.headline, 1));
  setText('[data-cfg="page.subtitle"]', c.subtext);

  const waBtn = document.querySelector('[data-cfg="contact.waBtn"]');
  if (waBtn && c.whatsapp) {
    const msg = encodeURIComponent(c.whatsappMsg || '');
    waBtn.href = `${c.whatsapp}?text=${msg}`;
    const label = c.waButtonText || 'Message on WhatsApp';
    waBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> ${esc(label)}`;
  }

  const phone1 = document.querySelector('[data-cfg="contact.phone1"]');
  const phone2 = document.querySelector('[data-cfg="contact.phone2"]');
  const phone2Row = document.querySelector('[data-cfg="contact.phone2row"]');
  if (phone1 && c.phone) {
    phone1.href = `tel:${c.phone.replace(/\s+/g, '')}`;
    phone1.textContent = c.phone;
  }
  if (phone2 && c.phone2) {
    phone2.href = `tel:${c.phone2.replace(/\s+/g, '')}`;
    phone2.textContent = c.phone2;
    if (phone2Row) phone2Row.style.display = '';
  } else if (phone2Row) phone2Row.style.display = 'none';

  const email = document.querySelector('[data-cfg="contact.email"]');
  if (email && c.email) {
    email.href = `mailto:${c.email}`;
    email.textContent = c.email;
  }

  setHTML('[data-cfg="contact.address"]', esc(c.address || '').replace(/, /g, ',<br>'));

  setText('[data-cfg="contact.checkIn"]', c.checkIn);
  setText('[data-cfg="contact.checkOut"]', c.checkOut);

  const map = document.querySelector('[data-cfg="contact.map"]');
  if (map && c.mapEmbed) map.src = c.mapEmbed;

  setText('[data-cfg="contact.quote"]', c.quoteText);
  setText('[data-cfg="contact.quoteAuthor"]', c.quoteAuthor);
}

/* ══════════════════════════════════════
   CSS VARS
══════════════════════════════════════ */
function applyCSSVars() {
  if (!CONFIG?.colors) return;
  const r = document.documentElement, c = CONFIG.colors;
  const map = { '--bg': c.bg, '--bg2': c.bg2, '--surface': c.surface, '--border': c.border, '--text': c.text, '--muted': c.muted, '--dim': c.dim, '--accent': c.accent, '--accentL': c.accentLight };
  Object.entries(map).forEach(([k, v]) => v && r.style.setProperty(k, v));
}

/* ── Nav ── */
function initNav() {
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.burger');
  const mob = document.querySelector('.mob');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });
  if (burger && mob) {
    burger.addEventListener('click', () => {
      const o = burger.classList.toggle('open');
      mob.classList.toggle('open', o);
      document.body.style.overflow = o ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open'); mob.classList.remove('open'); document.body.style.overflow = '';
    }));
  }
}

/* ── Hero Desktop ── */
function initHeroDesktop() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hdot');
  const numEl = document.getElementById('h-num');
  if (!slides.length) return;
  let cur = 0, total = slides.length, timer;
  const go = n => {
    slides[cur].classList.remove('active'); dots[cur]?.classList.remove('active');
    cur = (n + total) % total;
    slides[cur].classList.add('active'); dots[cur]?.classList.add('active');
    if (numEl) numEl.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
  };
  const start = () => {
    const iv = CONFIG?.heroDesktop?.slideInterval || 5000;
    timer = setInterval(() => go(cur + 1), iv);
  };
  slides[0].classList.add('active'); dots[0]?.classList.add('active');
  if (numEl) numEl.textContent = '01 / ' + String(total).padStart(2, '0');
  start();
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); go(i); start(); }));

  setTimeout(() => document.querySelector('.hero-ey')?.classList.add('show'), 200);
  setTimeout(() => {
    document.querySelectorAll('.hero-title').forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 90));
  }, 300);
  setTimeout(() => document.querySelector('.hero-sub')?.classList.add('show'), 900);
  setTimeout(() => document.querySelector('.hero-ctas')?.classList.add('show'), 1100);
  setTimeout(() => {
    document.querySelector('.hero-counter')?.classList.add('show');
    document.querySelector('.hero-dots')?.classList.add('show');
  }, 1600);

  window.addEventListener('scroll', () => {
    document.querySelectorAll('.hero-slide img').forEach(img => {
      img.style.transform = `scale(1.06) translateY(${window.scrollY * .13}px)`;
    });
  }, { passive: true });
}

/* ── Hero Mobile ── */
function initHeroMobile() {
  setTimeout(() => document.querySelector('.mob-ey')?.classList.add('show'), 300);
  setTimeout(() => {
    document.querySelectorAll('.mob-title').forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 90));
  }, 400);
  setTimeout(() => document.querySelector('.mob-sub')?.classList.add('show'), 900);
  setTimeout(() => document.querySelector('.mob-ctas')?.classList.add('show'), 1100);
}

/* ── Scroll Reveal ── */
function initReveal() {
  const els = document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-s,.clip');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => io.observe(el));
}

/* ── Marquee ── */
function initMarquee() {
  document.querySelectorAll('.marquee-t').forEach(t => { t.innerHTML += t.innerHTML; });
}

/* ── Floating WhatsApp ── */
function initWAFloat() {
  const btn = document.getElementById('wa-float');
  if (!btn || !CONFIG?.contact?.whatsapp) return;
  const msg = encodeURIComponent(CONFIG.contact.whatsappMsg || 'Hello! I would like to inquire about a booking.');
  btn.href = `${CONFIG.contact.whatsapp}?text=${msg}`;
}

/* ── Inject WhatsApp links ── */
function injectWALinks() {
  const wa = CONFIG?.contact?.whatsapp;
  if (!wa) return;
  document.querySelectorAll('[data-wa]').forEach(el => {
    const room = el.dataset.wa;
    const msg = encodeURIComponent(`Hello! I'm interested in booking the ${room} at ${CONFIG?.hotel?.name || 'your hotel'}. Please share availability and rates.`);
    el.href = `${wa}?text=${msg}`;
  });
}

/* ── Room Lightbox ── */
function initRoomLightbox() {
  const lb = document.getElementById('rlb');
  const lbImg = document.getElementById('rlb-img');
  const lbClose = document.getElementById('rlb-close');
  const lbPrev = document.getElementById('rlb-prev');
  const lbNext = document.getElementById('rlb-next');
  if (!lb) return;

  let imgs = [], idx = 0;

  const show = () => {
    if (!lbImg) return;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = imgs[idx];
      lbImg.onload = () => { lbImg.style.opacity = '1'; lbImg.style.transition = 'opacity .3s'; };
    }, 150);
    const cnt = lb.querySelector('.rlb-cnt');
    if (cnt) cnt.textContent = (idx + 1) + ' / ' + imgs.length;
  };

  const open = roomId => {
    const room = CONFIG?.rooms?.find(r => r.id === roomId);
    if (!room) return;
    imgs = room.images; idx = 0;

    const setEl = (id, v) => { const el = lb.querySelector('#' + id); if (el) el.textContent = v; };
    setEl('rlb-name', room.name);
    setEl('rlb-type', room.type);
    setEl('rlb-price', room.price);
    setEl('rlb-pnote', room.priceNote);
    setEl('rlb-size', room.size + ' · ' + room.capacity);
    setEl('rlb-desc', room.desc);

    const featsEl = lb.querySelector('#rlb-feats');
    if (featsEl) featsEl.innerHTML = room.features.map(f => `<span class="rlb-feat">${f}</span>`).join('');

    const waEl = lb.querySelector('#rlb-wa');
    if (waEl && CONFIG?.contact?.whatsapp) {
      const msg = encodeURIComponent(`Hello! I'd like to book the ${room.name} at ${CONFIG.hotel.name}. Please share availability.`);
      waEl.href = `${CONFIG.contact.whatsapp}?text=${msg}`;
    }
    const callEl = lb.querySelector('#rlb-call');
    if (callEl && CONFIG?.contact?.phone) {
      callEl.href = `tel:${CONFIG.contact.phone.replace(/\s+/g, '')}`;
      const sp = callEl.querySelector('span'); if (sp) sp.textContent = CONFIG.contact.phone;
    }

    show();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };

  lbClose?.addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  lbPrev?.addEventListener('click', () => { idx = (idx - 1 + imgs.length) % imgs.length; show(); });
  lbNext?.addEventListener('click', () => { idx = (idx + 1) % imgs.length; show(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') { idx = (idx - 1 + imgs.length) % imgs.length; show(); }
    if (e.key === 'ArrowRight') { idx = (idx + 1) % imgs.length; show(); }
  });

  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) { idx = dx < 0 ? (idx + 1) % imgs.length : (idx - 1 + imgs.length) % imgs.length; show(); }
  });

  document.querySelectorAll('[data-room-id]').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); open(parseInt(btn.dataset.roomId, 10)); });
  });
}

/* ── Gallery Filter ── */
function initGalleryFilter() {
  const btns = document.querySelectorAll('.fb');
  const items = document.querySelectorAll('.gal-item[data-cat]');
  if (!btns.length) return;
  items.forEach(c => { c.style.transition = 'opacity .35s,transform .35s'; });
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('act')); btn.classList.add('act');
      const cat = btn.dataset.filter;
      items.forEach(item => {
        const match = cat === 'all' || item.dataset.cat === cat;
        if (!match) {
          item.style.opacity = '0'; item.style.transform = 'scale(.96)';
          setTimeout(() => { item.classList.add('hide'); item.style.display = 'none'; }, 300);
        } else {
          item.classList.remove('hide'); item.style.display = '';
          setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'none'; }, 20);
        }
      });
    });
  });
}

/* ── Gallery Lightbox ── */
function initGalleryLightbox() {
  const lb = document.getElementById('glb');
  const img = document.getElementById('glb-img');
  const cnt = document.getElementById('glb-cnt');
  const close = document.getElementById('glb-close');
  const prev = document.getElementById('glb-prev');
  const next = document.getElementById('glb-next');
  if (!lb) return;

  let srcs = [], idx = 0;

  const show = () => {
    if (!img) return;
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = srcs[idx];
      img.onload = () => { img.style.opacity = '1'; img.style.transition = 'opacity .3s'; };
    }, 150);
    if (cnt) cnt.textContent = (idx + 1) + ' / ' + srcs.length;
  };

  const openLb = (allSrcs, i) => { srcs = allSrcs; idx = i; show(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };

  close?.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  prev?.addEventListener('click', () => { idx = (idx - 1 + srcs.length) % srcs.length; show(); });
  next?.addEventListener('click', () => { idx = (idx + 1) % srcs.length; show(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') { idx = (idx - 1 + srcs.length) % srcs.length; show(); }
    if (e.key === 'ArrowRight') { idx = (idx + 1) % srcs.length; show(); }
  });

  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) { idx = dx < 0 ? (idx + 1) % srcs.length : (idx - 1 + srcs.length) % srcs.length; show(); }
  });

  document.querySelectorAll('.gal-expand').forEach((btn, i) => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const allItems = document.querySelectorAll('.gal-item:not(.hide)');
      const allSrcs = [...allItems].map(it => it.querySelector('.gal-img')?.src).filter(Boolean);
      openLb(allSrcs, i);
    });
  });

  document.querySelectorAll('.gal-item').forEach((item, i) => {
    item.addEventListener('click', () => {
      const allItems = document.querySelectorAll('.gal-item:not(.hide)');
      const allSrcs = [...allItems].map(it => it.querySelector('.gal-img')?.src).filter(Boolean);
      openLb(allSrcs, i);
    });
  });
}

/* ── Active nav ── */
function setActiveNav() {
  const pg = document.body.dataset.page;
  document.querySelectorAll('.nav-links a, .mob a').forEach(a => {
    a.classList.remove('act');
    const t = (a.textContent || '').trim().toLowerCase();
    if ((pg === 'home' && t === 'home') || (pg === t)) a.classList.add('act');
  });
}

/* ── Year ── */
function fillYear() {
  document.querySelectorAll('.yr').forEach(el => el.textContent = new Date().getFullYear());
}
