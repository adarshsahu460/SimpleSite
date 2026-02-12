/* ═══════════════════════════════════════════════════════════════
   TEMPLATEZ — Premium Template Showcase
   script.js
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── TEMPLATE DATA ─────────────────────────────────────────── */
const TEMPLATES = [
  {
    name: 'Nebula',
    category: 'saas',
    description: 'Conversion-focused landing page with animated pricing tiers and feature comparisons.',
    image: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=600&h=400&fit=crop&q=80',
    rating: 4.9,
    url: 'https://html5up.net/hyperspace/live-demo'
  },
  {
    name: 'Folio X',
    category: 'portfolio',
    description: 'Minimal portfolio with full-screen project showcases and smooth page transitions.',
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=600&h=400&fit=crop&q=80',
    rating: 4.8,
    url: 'https://html5up.net/strata/live-demo'
  },
  {
    name: 'Meridian',
    category: 'agency',
    description: 'Bold creative agency template with parallax scrolling and team grid layout.',
    image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&h=400&fit=crop&q=80',
    rating: 4.7,
    url: 'https://html5up.net/forty/live-demo'
  },
  {
    name: 'Storefront Pro',
    category: 'ecommerce',
    description: 'High-performance shop template with quick-view modals and dynamic filtering.',
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=600&h=400&fit=crop&q=80',
    rating: 4.9,
    url: 'https://html5up.net/phantom/live-demo'
  },
  {
    name: 'Chronicle',
    category: 'blog',
    description: 'Editorial-style blog with magazine layouts, reading progress bar, and dark mode.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop&q=80',
    rating: 4.6,
    url: 'https://html5up.net/massively/live-demo'
  },
  {
    name: 'Apex Dashboard',
    category: 'dashboard',
    description: 'Admin dashboard with data visualization components, charts, and real-time widgets.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop&q=80',
    rating: 4.8,
    url: 'https://html5up.net/solid-state/live-demo'
  },
  {
    name: 'Lumina',
    category: 'portfolio',
    description: 'Photography portfolio featuring lightbox galleries and masonry grid layouts.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop&q=80',
    rating: 4.7,
    url: 'https://html5up.net/multiverse/live-demo'
  },
  {
    name: 'Velocity',
    category: 'saas',
    description: 'Startup landing page with animated hero, feature sections, and testimonial carousels.',
    image: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=600&h=400&fit=crop&q=80',
    rating: 4.8,
    url: 'https://html5up.net/stellar/live-demo'
  },
  {
    name: 'Artisan',
    category: 'ecommerce',
    description: 'Handcrafted goods marketplace with product zoom and collection filtering.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop&q=80',
    rating: 4.5,
    url: 'https://html5up.net/overflow/live-demo'
  },
  {
    name: 'Prism',
    category: 'agency',
    description: 'Digital agency template with case study layouts and interactive service cards.',
    image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&h=400&fit=crop&q=80',
    rating: 4.9,
    url: 'https://html5up.net/spectral/live-demo'
  },
  {
    name: 'Zenith',
    category: 'saas',
    description: 'API documentation and developer tool landing page with code snippet previews.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600&h=400&fit=crop&q=80',
    rating: 4.7,
    url: 'https://html5up.net/dimension/live-demo'
  },
  {
    name: 'Wanderlust',
    category: 'blog',
    description: 'Travel blog with immersive hero images, location tags, and Instagram-style grid.',
    image: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=600&h=400&fit=crop&q=80',
    rating: 4.6,
    url: 'https://html5up.net/story/live-demo'
  },
  {
    name: 'Construct',
    category: 'business',
    description: 'Corporate template with structured layouts, team showcases, and contact forms.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop&q=80',
    rating: 4.5,
    url: 'https://html5up.net/editorial/live-demo'
  },
  {
    name: 'Pixel Studio',
    category: 'portfolio',
    description: 'Designer portfolio with drag-to-browse projects and animated case study reveals.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop&q=80',
    rating: 4.8,
    url: 'https://html5up.net/paradigm-shift/live-demo'
  },
  {
    name: 'Bazaar',
    category: 'ecommerce',
    description: 'Multi-vendor marketplace with seller profiles, ratings, and mega navigation.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&h=400&fit=crop&q=80',
    rating: 4.7,
    url: 'https://html5up.net/alpha/live-demo'
  },
  {
    name: 'Catalyst',
    category: 'saas',
    description: 'Product launch template with waitlist capture, countdown timer, and changelog.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop&q=80',
    rating: 4.9,
    url: 'https://html5up.net/eventually/live-demo'
  },
  {
    name: 'Ember',
    category: 'blog',
    description: 'Personal blog with newsletter integration, tag cloud, and reading-time estimates.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=80',
    rating: 4.6,
    url: 'https://html5up.net/read-only/live-demo'
  },
  {
    name: 'Horizon',
    category: 'agency',
    description: 'Full-service studio template with horizontal scroll showcase and video backgrounds.',
    image: 'https://images.unsplash.com/photo-1614851099511-773084f6911d?w=600&h=400&fit=crop&q=80',
    rating: 4.8,
    url: 'https://html5up.net/landed/live-demo'
  },
  {
    name: 'NovaPay',
    category: 'fintech',
    description: 'Finance landing page with trust badges, security sections, and animated counters.',
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=600&h=400&fit=crop&q=80',
    rating: 4.7,
    url: 'https://html5up.net/prologue/live-demo'
  },
  {
    name: 'Atelier',
    category: 'portfolio',
    description: 'Architect & interior design portfolio with before-after sliders and project timelines.',
    image: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=600&h=400&fit=crop&q=80',
    rating: 4.8,
    url: 'https://html5up.net/aerial/live-demo'
  }
];

/* ─── CATEGORY LABELS ───────────────────────────────────────── */
const CATEGORY_LABELS = {
  saas: 'SaaS',
  portfolio: 'Portfolio',
  agency: 'Agency',
  ecommerce: 'E-commerce',
  blog: 'Blog',
  dashboard: 'Dashboard',
  business: 'Business',
  fintech: 'Fintech'
};


/* ═══════════════════════════════════════════════════════════════
   INITIALIZATION
   ═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderTemplates();
  initThemeToggle();
  initNavbarScroll();
  initScrollReveal();
  initCardTilt();
  initFilterChips();
  initSearchOverlay();
  initMagneticButtons();
  initCursorGlow();
  initMobileMenu();
});


/* ═══════════════════════════════════════════════════════════════
   RENDER TEMPLATE CARDS
   ═══════════════════════════════════════════════════════════════ */
function renderTemplates(filter = 'all', searchQuery = '') {
  const grid = document.getElementById('templatesGrid');
  const empty = document.getElementById('templatesEmpty');

  let filtered = TEMPLATES;

  if (filter !== 'all') {
    filtered = filtered.filter(t => t.category === filter);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    grid.style.display = 'none';
    empty.style.display = 'flex';
    empty.style.flexDirection = 'column';
    empty.style.alignItems = 'center';
    return;
  }

  grid.style.display = '';
  empty.style.display = 'none';

  grid.innerHTML = filtered.map((t, i) => `
    <a class="template-card reveal"
       href="${t.url}"
       target="_blank"
       rel="noopener noreferrer"
       data-category="${t.category}"
       data-name="${t.name}"
       style="--stagger: ${i % 5}">
      <div class="template-card__image-wrap">
        <div class="template-card__skeleton"></div>
        <img class="template-card__image"
             src="${t.image}"
             alt="${t.name} template preview"
             loading="lazy"
             decoding="async">
        <div class="template-card__glare"></div>
        <div class="template-card__rating">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          ${t.rating}
        </div>
      </div>
      <div class="template-card__body">
        <h3 class="template-card__title">${t.name}</h3>
        <p class="template-card__desc">${t.description}</p>
        <div class="template-card__footer">
          <span class="template-card__category">${CATEGORY_LABELS[t.category] || t.category}</span>
          <span class="template-card__arrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
          </span>
        </div>
      </div>
    </a>
  `).join('');

  // Re-init interactions for new cards
  initCardTilt();
  initImageLoad();
  initScrollReveal();
}


/* ═══════════════════════════════════════════════════════════════
   IMAGE LOAD — Remove skeleton shimmer
   ═══════════════════════════════════════════════════════════════ */
function initImageLoad() {
  document.querySelectorAll('.template-card__image').forEach(img => {
    const skeleton = img.previousElementSibling;
    if (!skeleton) return;

    if (img.complete && img.naturalWidth > 0) {
      skeleton.classList.add('loaded');
    } else {
      img.addEventListener('load', () => skeleton.classList.add('loaded'), { once: true });
      img.addEventListener('error', () => skeleton.classList.add('loaded'), { once: true });
    }
  });
}


/* ═══════════════════════════════════════════════════════════════
   THEME TOGGLE
   ═══════════════════════════════════════════════════════════════ */
function initThemeToggle() {
  const toggle = document.querySelector('.navbar__theme-toggle');
  const html = document.documentElement;

  // Load saved preference
  const saved = localStorage.getItem('templatez-theme');
  if (saved) {
    html.setAttribute('data-theme', saved);
  }

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('templatez-theme', next);
  });
}


/* ═══════════════════════════════════════════════════════════════
   NAVBAR SCROLL BEHAVIOR
   ═══════════════════════════════════════════════════════════════ */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}


/* ═══════════════════════════════════════════════════════════════
   SCROLL REVEAL (IntersectionObserver)
   ═══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal:not(.visible)');
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}


/* ═══════════════════════════════════════════════════════════════
   3D CARD TILT
   ═══════════════════════════════════════════════════════════════ */
function initCardTilt() {
  const cards = document.querySelectorAll('.template-card');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  cards.forEach(card => {
    // Avoid double-binding
    if (card._tiltBound) return;
    card._tiltBound = true;

    let rafId = null;

    card.addEventListener('mousemove', (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;  // -1 to +1
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

        card.style.setProperty('--rx', `${-y * 8}deg`);
        card.style.setProperty('--ry', `${x * 8}deg`);

        // Glare position
        const mx = ((e.clientX - rect.left) / rect.width) * 100;
        const my = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${mx}%`);
        card.style.setProperty('--my', `${my}%`);

        rafId = null;
      });
    });

    card.addEventListener('mouseleave', () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}


/* ═══════════════════════════════════════════════════════════════
   FILTER CHIPS
   ═══════════════════════════════════════════════════════════════ */
function initFilterChips() {
  const chips = document.querySelectorAll('.filter-chip');
  let activeCategory = 'all';

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const category = chip.dataset.category;
      if (category === activeCategory) return;

      // Update active chip
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = category;

      // Clear search
      const searchInput = document.querySelector('.search-overlay__input');
      if (searchInput) searchInput.value = '';

      // Re-render
      renderTemplates(activeCategory);
    });
  });
}


/* ═══════════════════════════════════════════════════════════════
   SEARCH OVERLAY
   ═══════════════════════════════════════════════════════════════ */
function initSearchOverlay() {
  const overlay = document.querySelector('.search-overlay');
  const backdrop = overlay.querySelector('.search-overlay__backdrop');
  const input = overlay.querySelector('.search-overlay__input');
  const searchBtn = document.querySelector('.navbar__search-btn');
  let debounceTimer = null;

  function openSearch() {
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    setTimeout(() => input.focus(), 100);
    document.body.style.overflow = 'hidden';
  }

  function closeSearch() {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    input.value = '';
    // Reset to current filter
    const activeChip = document.querySelector('.filter-chip.active');
    const cat = activeChip ? activeChip.dataset.category : 'all';
    renderTemplates(cat);
  }

  searchBtn.addEventListener('click', openSearch);
  backdrop.addEventListener('click', closeSearch);

  // ESC to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeSearch();
    }
    // Cmd/Ctrl + K to open
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      if (overlay.classList.contains('active')) {
        closeSearch();
      } else {
        openSearch();
      }
    }
  });

  // Search input — debounced filtering
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = input.value.trim();
      // Reset active filter to "All" when searching
      if (query) {
        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        document.querySelector('.filter-chip[data-category="all"]').classList.add('active');
      }
      renderTemplates('all', query);
    }, 150);
  });
}


/* ═══════════════════════════════════════════════════════════════
   MAGNETIC BUTTONS
   ═══════════════════════════════════════════════════════════════ */
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.magnetic-btn');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Only on non-touch devices
  if ('ontouchstart' in window) return;

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - rect.left - rect.width / 2;
      const dy = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}


/* ═══════════════════════════════════════════════════════════════
   CURSOR GLOW
   ═══════════════════════════════════════════════════════════════ */
function initCursorGlow() {
  const glow = document.querySelector('.cursor-glow');
  if (!glow) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Only on non-touch, larger screens
  if ('ontouchstart' in window || window.innerWidth < 768) return;

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;
  let animating = false;

  function animate() {
    // Smooth lerp
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;

    glow.style.transform = `translate3d(${glowX - 300}px, ${glowY - 300}px, 0)`;

    if (animating) {
      requestAnimationFrame(animate);
    }
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!animating) {
      animating = true;
      glow.classList.add('active');
      animate();
    }
  });

  document.addEventListener('mouseleave', () => {
    animating = false;
    glow.classList.remove('active');
  });
}


/* ═══════════════════════════════════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════════════════════════════════ */
function initMobileMenu() {
  const toggle = document.querySelector('.navbar__mobile-toggle');
  const links = document.querySelector('.navbar__links');

  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');

    if (toggle.classList.contains('active')) {
      // Show links
      links.style.display = 'flex';
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.right = '0';
      links.style.flexDirection = 'column';
      links.style.padding = '1rem 1.25rem';
      links.style.background = 'rgba(var(--bg-rgb), 0.95)';
      links.style.backdropFilter = 'blur(20px)';
      links.style.borderRadius = '0 0 16px 16px';
      links.style.borderTop = '1px solid var(--border-subtle)';
      links.style.gap = '0.75rem';
    } else {
      links.style.display = '';
      links.removeAttribute('style');
    }
  });

  // Close on link click
  links.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.style.display = '';
      links.removeAttribute('style');
    });
  });
}
