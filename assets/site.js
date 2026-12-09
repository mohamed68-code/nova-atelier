/* NOVA — Halo H1
   motion: GSAP 3.13 + ScrollTrigger (inlined in assets/vendor.js)
   presets from UI UX Pro Max motion.csv:
     scrub pin · single pinned section · layered parallax (max 3)
     reveal 400-600ms power2.out · small y offset · reduced-motion final state
*/
(() => {
  'use strict';

  const doc = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (!hasGsap) {
    doc.classList.remove('js');
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ── nav, dots, progress ─────────────────────────────── */
  const nav = document.getElementById('nav');
  const progressBar = document.getElementById('progressBar');
  const dots = [...document.querySelectorAll('.dots a')];

  const onScroll = () => {
    if (nav) nav.classList.toggle('is-stuck', window.scrollY > 40);
    if (progressBar) {
      const max = doc.scrollHeight - window.innerHeight;
      progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (hasGsap) {
    const sections = ['hero', 'tech', 'specs', 'finish', 'lineup'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (!self.isActive) return;
          dots.forEach((d) => d.classList.toggle('is-on', d.dataset.dot === id));
        },
      });
    });
  }

  /* ── hero intro ──────────────────────────────────────── */
  if (hasGsap && !reduce) {
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .to('.display .line > span', { y: 0, yPercent: 0, duration: 1.3, stagger: 0.09 }, 0)
      .to('.hero .reveal', { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.3)
      .from('.hero-art', { opacity: 0, scale: 0.94, y: 26, duration: 1.5, ease: 'power3.out' }, 0.15);

    /* layered parallax, decorative layers only (motion.csv: keep 5-15%) */
    gsap.to('.hero-art .headphone', {
      yPercent: -9,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
    });
    gsap.to('.hero-halo', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.9 },
    });
    gsap.to('.hero-copy', {
      yPercent: 5,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
    });
  } else {
    gsap && gsap.set('.hero .reveal', { opacity: 1, y: 0 });
  }

  /* ── reveals ─────────────────────────────────────────── */
  if (hasGsap && !reduce) {
    gsap.utils.toArray('.reveal').forEach((el) => {
      if (el.closest('.hero')) return;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  }

  /* ── count-up numbers ────────────────────────────────── */
  if (hasGsap && !reduce) {
    gsap.utils.toArray('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count);
      el.textContent = '0';
      const obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            v: end,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.v); },
          });
        },
      });
    });
  }

  /* ── pinned technology section ───────────────────────── */
  const chapters = [...document.querySelectorAll('.chapter')];
  const chBar = document.getElementById('chBar');
  let activeCh = 0;

  const setChapter = (i) => {
    if (i === activeCh) return;
    activeCh = i;
    chapters.forEach((c, n) => c.classList.toggle('is-on', n === i));
  };
  chapters.forEach((c, n) => c.classList.toggle('is-on', n === 0));

  if (hasGsap && !reduce) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      gsap.set('.bp-label', { opacity: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.tech',
          start: 'top top',
          end: '+=230%',
          pin: '.tech-inner',
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            if (chBar) chBar.style.width = p * 100 + '%';
            const i = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
            setChapter(i);
          },
        },
      });
      tl.to('.bp-chamber', { scale: 1.1, rotate: 22, transformOrigin: '50% 50%', ease: 'none' }, 0)
        .to('.bp-driver', { scale: 0.84, rotate: -16, transformOrigin: '50% 50%', ease: 'none' }, 0)
        .to('.bp-pad', { scale: 1.2, opacity: 0.28, transformOrigin: '50% 50%', ease: 'none' }, 0)
        .to('.bp-grid', { rotate: 10, transformOrigin: '50% 50%', ease: 'none' }, 0)
        .to('.bp-label', { opacity: 1, stagger: 0.25, ease: 'none' }, 0);
      return () => { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); };
    });
  }


  /* ── finishes ────────────────────────────────────────── */
  const FINISHES = {
    obsidian: {
      label: 'Obsidian',
      desc: 'Obsidian — anodised, matte, and completely uninterested in fingerprints.',
      vars: { '--cup-hi': '#3A342C', '--cup': '#221E1A', '--cup-lo': '#100E0C', '--band-hi': '#5A5145', '--band': '#332D27', '--band-lo': '#15120F' },
    },
    bone: {
      label: 'Bone',
      desc: 'Bone — bead-blasted aluminium under a warm matte clear coat.',
      vars: { '--cup-hi': '#F7F1E6', '--cup': '#D9CCB8', '--cup-lo': '#A99A82', '--band-hi': '#F4EDE0', '--band': '#D2C3AB', '--band-lo': '#9E8D74' },
    },
    aurum: {
      label: 'Aurum',
      desc: 'Aurum — brushed, then anodised twice so the gold reads deep instead of bright.',
      vars: { '--cup-hi': '#F2DA92', '--cup': '#C9A227', '--cup-lo': '#7E6210', '--band-hi': '#E7C86A', '--band': '#B08E22', '--band-lo': '#6B5310' },
    },
  };

  const swatches = [...document.querySelectorAll('.swatch')];
  const finishName = document.getElementById('finishName');
  const finishDesc = document.getElementById('finishDesc');
  const finishArt = document.querySelector('.hp-finish');
  let currentFinish = 'obsidian';

  const applyFinish = (key) => {
    const f = FINISHES[key];
    if (!f) return;
    currentFinish = key;
    Object.entries(f.vars).forEach(([k, v]) => doc.style.setProperty(k, v));
    if (finishName) finishName.textContent = f.label;
    if (finishDesc) finishDesc.textContent = f.desc;
    swatches.forEach((s) => {
      const on = s.dataset.finish === key;
      s.classList.toggle('is-on', on);
      s.setAttribute('aria-pressed', String(on));
    });
    if (finishArt && !reduce) {
      finishArt.classList.add('is-swap');
      setTimeout(() => finishArt.classList.remove('is-swap'), 220);
    }
  };
  swatches.forEach((s) => s.addEventListener('click', () => applyFinish(s.dataset.finish)));
  applyFinish('obsidian');

  /* ── cart ────────────────────────────────────────────── */
  const PRODUCTS = {
    'halo-h1': { name: 'Halo H1', price: 349, meta: 'Over-ear · 60 h' },
    'halo-studio': { name: 'Halo Studio', price: 429, meta: 'Over-ear · wired' },
    pulse: { name: 'Pulse', price: 179, meta: 'In-ear · 8 h' },
  };

  const drawer = document.getElementById('cart');
  const scrim = document.getElementById('scrim');
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('subtotal');
  const shipBar = document.getElementById('shipBar');
  const shipNote = document.getElementById('shipNote');
  const toastEl = document.getElementById('toast');
  const FREE_AT = 300;

  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('nova.cart') || '{}') || {}; } catch { cart = {}; }

  const money = (n) => '$' + n.toLocaleString('en-US');
  const save = () => { try { localStorage.setItem('nova.cart', JSON.stringify(cart)); } catch {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((s, [sku, q]) => s + (PRODUCTS[sku]?.price || 0) * q, 0);

  const art = (sku) => {
    if (sku === 'pulse') {
      return '<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="24" width="12" height="22" rx="6" fill="url(#gCup)" stroke="#F4EFE7" stroke-opacity=".14"/><circle cx="20" cy="22" r="8" fill="url(#gCup)" stroke="#F4EFE7" stroke-opacity=".14"/><rect x="34" y="24" width="12" height="22" rx="6" fill="url(#gCup)" stroke="#F4EFE7" stroke-opacity=".14"/><circle cx="40" cy="22" r="8" fill="url(#gCup)" stroke="#F4EFE7" stroke-opacity=".14"/></svg>';
    }
    return '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M16 34 C16 16 44 16 44 34" fill="none" stroke="url(#gBand)" stroke-width="6" stroke-linecap="round"/><rect x="8" y="32" width="18" height="22" rx="8" fill="url(#gCup)" stroke="#F4EFE7" stroke-opacity=".14"/><rect x="34" y="32" width="18" height="22" rx="8" fill="url(#gCup)" stroke="#F4EFE7" stroke-opacity=".14"/><circle cx="17" cy="43" r="4" fill="none" stroke="url(#gGold)" stroke-width="1.2"/><circle cx="43" cy="43" r="4" fill="none" stroke="url(#gGold)" stroke-width="1.2"/></svg>';
  };

  const renderCart = () => {
    if (!cartItems) return;
    const keys = Object.keys(cart).filter((k) => cart[k] > 0 && PRODUCTS[k]);
    cartCount.textContent = String(count());

    if (!keys.length) {
      cartItems.innerHTML = '<li class="items-empty">Your cart is empty. Halo H1 is the one everyone buys.</li>';
    } else {
      cartItems.innerHTML = keys.map((sku) => {
        const p = PRODUCTS[sku];
        return `<li class="item" data-sku="${sku}">
          <div class="item-art">${art(sku)}</div>
          <div>
            <p class="item-name">${p.name}</p>
            <p class="item-meta">${p.meta}</p>
            <div class="qty">
              <button type="button" data-q="-1" aria-label="Remove one ${p.name}">−</button>
              <span>${cart[sku]}</span>
              <button type="button" data-q="1" aria-label="Add one ${p.name}">+</button>
            </div>
          </div>
          <div class="item-side">
            <span class="item-price">${money(p.price * cart[sku])}</span>
            <button type="button" class="item-x" data-remove aria-label="Remove ${p.name} from cart">Remove</button>
          </div>
        </li>`;
      }).join('');
    }

    const t = total();
    subtotalEl.textContent = money(t);
    const pct = Math.min(100, (t / FREE_AT) * 100);
    if (shipBar) shipBar.style.width = pct + '%';
    if (shipNote) {
      shipNote.textContent = t === 0
        ? `Free shipping over ${money(FREE_AT)}`
        : t >= FREE_AT
          ? 'Free shipping unlocked'
          : `${money(FREE_AT - t)} to free shipping`;
    }
    save();
  };

  let toastTimer;
  const toast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  };

  let lastFocus = null;
  const openCart = () => {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.hidden = false;
    scrim.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('is-on');
      scrim.classList.add('is-on');
    });
    cartBtn.setAttribute('aria-expanded', 'true');
    doc.style.overflow = 'hidden';
    cartClose.focus({ preventScroll: true });
  };
  const closeCart = () => {
    if (!drawer) return;
    drawer.classList.remove('is-on');
    scrim.classList.remove('is-on');
    cartBtn.setAttribute('aria-expanded', 'false');
    doc.style.overflow = '';
    setTimeout(() => { drawer.hidden = true; scrim.hidden = true; }, 480);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };

  const add = (sku) => {
    if (!PRODUCTS[sku]) return;
    cart[sku] = (cart[sku] || 0) + 1;
    renderCart();
    openCart();
    toast(`${PRODUCTS[sku].name} added to your cart.`);
  };

  document.querySelectorAll('[data-add]').forEach((b) => {
    b.addEventListener('click', () => add(b.dataset.add));
  });
  cartBtn && cartBtn.addEventListener('click', openCart);
  cartClose && cartClose.addEventListener('click', closeCart);
  scrim && scrim.addEventListener('click', closeCart);

  cartItems && cartItems.addEventListener('click', (e) => {
    const li = e.target.closest('.item');
    if (!li) return;
    const sku = li.dataset.sku;
    if (e.target.matches('[data-remove]')) {
      delete cart[sku];
    } else if (e.target.matches('[data-q]')) {
      cart[sku] = (cart[sku] || 0) + Number(e.target.dataset.q);
      if (cart[sku] <= 0) delete cart[sku];
    } else return;
    renderCart();
  });

  const checkout = document.getElementById('checkout');
  checkout && checkout.addEventListener('click', () => {
    if (!count()) { toast('Your cart is empty.'); return; }
    toast('Demo store — nothing was charged and no order was placed.');
  });

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) closeCart();
    if (e.key === 'Tab' && drawer && !drawer.hidden) {
      const f = drawer.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  renderCart();

  if (hasGsap) {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }

  /* ── refresh once webfonts settle (motion.csv: recalc after fonts load) ── */
  if (hasGsap && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
})();
