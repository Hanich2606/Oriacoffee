/* ================================================================
   script.js — ORIA Coffee Shop  |  Bilingual FR / EN
   ================================================================ */

'use strict';

/* ── Références DOM ── */
const catNavTrack = document.getElementById('cat-nav-track');
const menuMain    = document.getElementById('menu-main');
const siteHeader  = document.getElementById('site-header');

/* ================================================================
   INTERNATIONALISATION
   ================================================================ */

/* Langue courante — persiste dans localStorage */
let currentLang = localStorage.getItem('oria-lang') || 'fr';

/* Chaînes UI */
const UI = {
  fr: {
    heroTitle:   'Bienvenue chez ORIA',
    heroSub:     'Un lieu pour savourer, partager et prendre le temps.',
    itemCount:   (n) => `${n} article${n > 1 ? 's' : ''}`,
    hours:       'Ouvert tous les jours · 8h00 – 23h00',
    copy:        '© 2026 ORIA Coffee Shop. Tous droits réservés.',
    credit:      'Conçu et développé par Hani CHABIR (HC Design)',
    navLabel:    'Catégories du menu',
    menuLabel:   'Menu ORIA Coffee Shop',
  },
  en: {
    heroTitle:   'Welcome to ORIA',
    heroSub:     'A place to savor, share, and take your time.',
    itemCount:   (n) => `${n} item${n > 1 ? 's' : ''}`,
    hours:       'Open every day · 8am – 11pm',
    copy:        '© 2026 ORIA Coffee Shop. All rights reserved.',
    credit:      'Designed & developed by Hani CHABIR (HC Design)',
    navLabel:    'Menu categories',
    menuLabel:   'ORIA Coffee Shop Menu',
  },
};

/* Raccourcis de traduction */
const t = (obj, field) => {
  const enKey = field + 'En';
  return (currentLang === 'en' && obj[enKey]) ? obj[enKey] : obj[field];
};

/* ── Appliquer la langue ── */
function setLang(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  localStorage.setItem('oria-lang', lang);
  document.getElementById('html-root').lang = lang;

  /* Mettre à jour les boutons du toggle */
  document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');
  document.getElementById('btn-fr').setAttribute('aria-pressed', lang === 'fr');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-en').setAttribute('aria-pressed', lang === 'en');

  /* Mettre à jour les infos statiques */
  const hoursEl = document.getElementById('hours-text');
  if (hoursEl) hoursEl.textContent = UI[lang].hours;

  const copyEl = document.getElementById('footer-copy');
  if (copyEl) copyEl.textContent = UI[lang].copy;
  
  const creditEl = document.getElementById('footer-credit');
  if (creditEl) creditEl.textContent = UI[lang].credit;
  
  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) heroTitle.textContent = UI[lang].heroTitle;
  
  const heroSub = document.getElementById('hero-sub');
  if (heroSub) heroSub.textContent = UI[lang].heroSub;

  /* Re-rendre le menu complet */
  reRender();
}

/* ── Initialiser les boutons de langue au chargement ── */
function initLangToggle() {
  document.getElementById('btn-fr').classList.toggle('active', currentLang === 'fr');
  document.getElementById('btn-fr').setAttribute('aria-pressed', currentLang === 'fr');
  document.getElementById('btn-en').classList.toggle('active', currentLang === 'en');
  document.getElementById('btn-en').setAttribute('aria-pressed', currentLang === 'en');
  document.getElementById('html-root').lang = currentLang;

  /* Texte footer selon langue actuelle */
  const hoursEl = document.getElementById('hours-text');
  if (hoursEl) hoursEl.textContent = UI[currentLang].hours;
  const copyEl = document.getElementById('footer-copy');
  if (copyEl) copyEl.textContent = UI[currentLang].copy;
  const creditEl = document.getElementById('footer-credit');
  if (creditEl) creditEl.textContent = UI[currentLang].credit;

  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) heroTitle.textContent = UI[currentLang].heroTitle;
  const heroSub = document.getElementById('hero-sub');
  if (heroSub) heroSub.textContent = UI[currentLang].heroSub;
}

/* ================================================================
   SVG FALLBACKS PAR CATÉGORIE
   ================================================================ */
const CATEGORY_ICONS = {
  'mojitos':          `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="8" width="16" height="22" rx="4" stroke="#7C4E2D" stroke-width="1.5"/><path d="M16 14 Q20 11 24 14" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><line x1="20" y1="4" x2="20" y2="8" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><path d="M17 18 Q19 16 21 18 Q23 16 25 18" stroke="#bab398" stroke-width="1.2" stroke-linecap="round"/><rect x="18" y="29" width="4" height="3" rx="1" fill="#bab398"/></svg>`,
  'smoothies':        `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 10 L14 30 Q14 32 20 32 Q26 32 26 30 L27 10Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.15)"/><path d="M13 10 H27" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><circle cx="17" cy="19" r="2" fill="#7C4E2D" opacity=".4"/><circle cx="22" cy="16" r="1.5" fill="#7C4E2D" opacity=".4"/><line x1="20" y1="4" x2="20" y2="10" stroke="#bab398" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'healthy':          `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 8 C14 8 10 14 10 20 C10 26 14 32 20 32 C26 32 30 26 30 20 C30 14 26 8 20 8Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M16 20 L19 23 L25 17" stroke="#7C4E2D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  'frappuccino':      `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 14 L15 30 Q15 32 20 32 Q25 32 25 30 L27 14Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.15)"/><path d="M11 14 H29" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><path d="M14 14 C14 10 26 10 26 14" stroke="#bab398" stroke-width="1.5" fill="rgba(124,78,45,.1)"/><line x1="22" y1="5" x2="22" y2="12" stroke="#bab398" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'crepes-salees':    `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="22" rx="12" ry="6" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.15)"/><path d="M8 22 Q14 14 20 16 Q26 18 32 22" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><circle cx="17" cy="21" r="1.5" fill="#7C4E2D" opacity=".5"/><circle cx="22" cy="20" r="1.5" fill="#7C4E2D" opacity=".5"/></svg>`,
  'crepes-sucrees':   `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="16" width="24" height="14" rx="3" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M8 16 H32 M8 21 H32" stroke="#7C4E2D" stroke-width="1" opacity=".4"/><path d="M14 10 Q20 7 26 10" stroke="#bab398" stroke-width="1.5" stroke-linecap="round"/><circle cx="24" cy="24" r="2" fill="#7C4E2D" opacity=".4"/></svg>`,
  'omelettes-panini': `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="17" width="26" height="10" rx="3" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.15)"/><rect x="7" y="14" width="26" height="3" rx="1.5" stroke="#7C4E2D" stroke-width="1.2" fill="rgba(124,78,45,.1)"/><rect x="7" y="27" width="26" height="3" rx="1.5" stroke="#7C4E2D" stroke-width="1.2" fill="rgba(124,78,45,.1)"/><line x1="7" y1="22" x2="33" y2="22" stroke="#bab398" stroke-width="1" opacity=".6"/></svg>`,
  'toast-sale':       `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="18" width="24" height="12" rx="2" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.15)"/><path d="M8 18 Q20 10 32 18" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.2)"/><circle cx="16" cy="22" r="2.5" fill="#7C4E2D" opacity=".3"/><circle cx="24" cy="23" r="2" fill="#7C4E2D" opacity=".3"/></svg>`,
  'toast-sucre':      `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="18" width="24" height="12" rx="2" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.15)"/><path d="M8 18 Q20 10 32 18" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.2)"/><path d="M14 22 Q20 20 26 22" stroke="#bab398" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="25" r="1.5" fill="#7C4E2D" opacity=".4"/></svg>`,
  'cafe':             `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 20 H26 L25 30 Q25 32 20 32 Q15 32 15 30 L14 20Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M26 22 Q32 22 32 26 Q32 30 26 30" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><path d="M14 16 C14 13 18 13 18 16" stroke="#bab398" stroke-width="1.2" stroke-linecap="round"/><path d="M20 14 C20 11 24 11 24 14" stroke="#bab398" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  'yummy-macchiato':  `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 20 H28 L27 30 Q27 32 20 32 Q13 32 13 30Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M12 20 H28" stroke="#7C4E2D" stroke-width="1.2"/><path d="M15 24 Q20 21 25 24" stroke="#bab398" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="17" r="4" stroke="#7C4E2D" stroke-width="1.2" fill="rgba(124,78,45,.08)"/></svg>`,
  'yummy-hot':        `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 20 H26 L25 30 Q25 32 18 32 Q11 32 11 30Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M26 23 Q31 23 31 27 Q31 31 26 31" stroke="#7C4E2D" stroke-width="1.4"/><path d="M15 14 Q17 10 15 8" stroke="#bab398" stroke-width="1.3" stroke-linecap="round"/><path d="M20 14 Q22 10 20 8" stroke="#bab398" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  'the':              `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 20 H25 L24 30 Q24 32 18 32 Q12 32 12 30Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M25 23 Q30 23 30 27 Q30 31 25 31" stroke="#7C4E2D" stroke-width="1.4"/><path d="M15 17 Q18 12 21 17" stroke="#bab398" stroke-width="1.5" stroke-linecap="round"/><line x1="18" y1="12" x2="18" y2="17" stroke="#bab398" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  'softs':            `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="10" width="12" height="20" rx="4" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><line x1="14" y1="16" x2="26" y2="16" stroke="#bab398" stroke-width="1.2"/><circle cx="20" cy="22" r="2" fill="#7C4E2D" opacity=".3"/><line x1="20" y1="5" x2="20" y2="10" stroke="#bab398" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'iced-coffee':      `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 12 L15 30 Q15 32 20 32 Q25 32 25 30 L27 12Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M13 12 H27" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><path d="M16 21 Q18 19 20 21 Q22 19 24 21" stroke="#bab398" stroke-width="1.2" stroke-linecap="round"/><line x1="22" y1="5" x2="22" y2="12" stroke="#bab398" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  'iced-shake':       `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 14 L14 30 Q14 32 20 32 Q26 32 26 30 L28 14Z" stroke="#7C4E2D" stroke-width="1.5" fill="rgba(186,179,152,.12)"/><path d="M10 14 H30" stroke="#7C4E2D" stroke-width="1.5" stroke-linecap="round"/><path d="M10 14 C10 10 30 10 30 14" stroke="#bab398" stroke-width="1.5" fill="rgba(124,78,45,.08)"/><line x1="23" y1="4" x2="23" y2="11" stroke="#bab398" stroke-width="1.5" stroke-linecap="round"/></svg>`,
};

/* ================================================================
   RENDU — Navigation catégories
   ================================================================ */
function renderCatNav() {
  catNavTrack.innerHTML = '';
  MENU_CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className   = 'cat-pill';
    btn.id          = `pill-${cat.id}`;
    btn.textContent = t(cat, 'title');
    btn.setAttribute('aria-label', t(cat, 'title'));
    btn.addEventListener('click', () => scrollToSection(cat.id));
    catNavTrack.appendChild(btn);
  });
}

/* ================================================================
   RENDU — Sections du menu
   ================================================================ */
function renderMenu() {
  menuMain.innerHTML = '';

  MENU_CATEGORIES.forEach(cat => {
    const section = document.createElement('section');
    section.className = 'menu-section';
    section.id        = cat.id;

    /* ── En-tête de section ── */
    const head = document.createElement('div');
    head.className = 'section-head';

    /* Image */
    const img = document.createElement('img');
    img.src     = cat.image;
    img.alt     = t(cat, 'title');
    img.className = 'section-img';
    img.width   = 64;
    img.height  = 64;
    img.loading = 'lazy';
    img.onerror = function () {
      const placeholder = document.createElement('div');
      placeholder.className = 'section-img-placeholder';
      placeholder.setAttribute('aria-hidden', 'true');
      const icon = CATEGORY_ICONS[cat.id];
      placeholder.innerHTML = icon || cat.emoji || '☕';
      this.parentNode.replaceChild(placeholder, this);
    };

    /* Titre + compteur */
    const titleWrap = document.createElement('div');
    titleWrap.className = 'section-title-wrap';

    const h2 = document.createElement('h2');
    h2.className   = 'section-title';
    h2.textContent = t(cat, 'title');

    const itemCount = cat.subGroups
      ? cat.subGroups.reduce((acc, sg) => acc + sg.items.length, 0)
      : (cat.items || []).length;

    const count = document.createElement('span');
    count.className   = 'section-count';
    count.textContent = UI[currentLang].itemCount(itemCount);

    titleWrap.appendChild(h2);
    titleWrap.appendChild(count);
    head.appendChild(img);
    head.appendChild(titleWrap);
    section.appendChild(head);

    /* ── Items ou sous-groupes ── */
    const list = document.createElement('ul');
    list.className = 'items-list';

    if (cat.subGroups) {
      cat.subGroups.forEach(sg => {
        const label = document.createElement('li');
        label.className = 'subgroup-label';
        label.setAttribute('role', 'presentation');
        label.textContent = t(sg, 'label');
        list.appendChild(label);

        if (sg.note) {
          const note = document.createElement('li');
          note.className = 'subgroup-note';
          note.setAttribute('role', 'presentation');
          note.textContent = t(sg, 'note');
          list.appendChild(note);
        }

        sg.items.forEach(item => list.appendChild(createItemRow(item)));
      });
    } else if (cat.items) {
      cat.items.forEach(item => list.appendChild(createItemRow(item)));
    }

    section.appendChild(list);
    menuMain.appendChild(section);
  });
}

/* ── Ligne d'item ── */
function createItemRow(item) {
  const li = document.createElement('li');
  li.className = 'item-row';

  const info = document.createElement('div');
  info.className = 'item-info';

  const name = document.createElement('span');
  name.className   = 'item-name';
  name.textContent = t(item, 'name');
  info.appendChild(name);

  const descText = t(item, 'desc');
  if (descText) {
    const desc = document.createElement('p');
    desc.className   = 'item-desc';
    desc.textContent = descText;
    info.appendChild(desc);
  }

  const price = document.createElement('span');
  price.className   = 'item-price';
  price.textContent = item.price;

  li.appendChild(info);
  li.appendChild(price);
  return li;
}

/* ================================================================
   RE-RENDU complet (changement de langue)
   ================================================================ */
function reRender() {
  renderCatNav();
  renderMenu();
  setupActiveNav();
  setupAnimations();

  /* Réactiver la pill par défaut (première catégorie) */
  const defaultId   = MENU_CATEGORIES[0].id;
  const defaultPill = document.getElementById(`pill-${defaultId}`);
  if (defaultPill) defaultPill.classList.add('active');
}

/* ================================================================
   NAVIGATION — Scroll vers une section
   ================================================================ */
function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  scrollPillIntoView(id);
}

function scrollPillIntoView(id) {
  const pill = document.getElementById(`pill-${id}`);
  if (!pill) return;
  pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

/* ================================================================
   INTERACTION — Pill active au scroll
   ================================================================ */
function setupActiveNav() {
  const sections = document.querySelectorAll('.menu-section[id]');

  const headerH  = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 60;
  const navH     = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'))    || 50;
  const offsetPx = headerH + navH;

  /* Guard : ignore les triggers initiaux pendant 400ms */
  let ready = false;
  setTimeout(() => { ready = true; }, 400);

  const observer = new IntersectionObserver(entries => {
    if (!ready) return;

    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

    if (visible.length === 0) return;

    const id = visible[0].target.id;
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));

    const pill = document.getElementById(`pill-${id}`);
    if (pill) {
      pill.classList.add('active');
      pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, {
    rootMargin: `-${offsetPx + 4}px 0px -55% 0px`,
    threshold: 0,
  });

  sections.forEach(sec => observer.observe(sec));
}

/* ================================================================
   HEADER — Ombre au scroll
   ================================================================ */
function setupHeaderScroll() {
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}

/* ================================================================
   ANIMATIONS — Entrée progressive
   ================================================================ */
function setupAnimations() {
  const elements = document.querySelectorAll('.section-head, .item-row');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const isRow = el.classList.contains('item-row');
      const delay = isRow ? (Array.from(el.parentNode.children).indexOf(el) % 8) * 40 : 0;
      setTimeout(() => el.classList.add('visible'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ================================================================
   INIT
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initLangToggle();
  renderCatNav();
  renderMenu();
  setupActiveNav();
  setupHeaderScroll();
  setupAnimations();

  /* Pill par défaut = première catégorie = Café */
  const defaultId   = MENU_CATEGORIES[0].id;
  const defaultPill = document.getElementById(`pill-${defaultId}`);
  if (defaultPill) defaultPill.classList.add('active');
});
