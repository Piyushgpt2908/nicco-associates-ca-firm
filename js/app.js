/* ==========================================================================
   Nicco & Associates — Router, Smooth Page Transitions & Interactions
   ========================================================================== */

(function (global) {
  const CAApp = (global.CAApp = global.CAApp || {});

  const ROUTE_META = {
    home: 'Nicco & Associates — Chartered Accountants & Business Advisors',
    services: 'Services — Nicco & Associates, Chartered Accountants',
    about: 'About Us — Nicco & Associates, Chartered Accountants',
    calculator: 'Tax & Financial Calculators — Nicco & Associates',
    blog: 'Blog — Nicco & Associates, Chartered Accountants',
    insights: 'Insights & Statutory Portals — Nicco & Associates',
    contact: 'Contact Us — Nicco & Associates, Chartered Accountants'
  };

  let currentRoute = null;
  let isTransitioning = false;
  let revealObserver = null;

  function getRouteFromHash() {
    const raw = (window.location.hash || '#home').replace('#', '').trim().toLowerCase();
    return CAApp.pages[raw] ? raw : 'home';
  }

  function isServiceRoute(route) {
    return (CAApp.servicesList || []).some((s) => s.slug === route);
  }

  function getRouteTitle(route) {
    if (ROUTE_META[route]) return ROUTE_META[route];
    const svc = (CAApp.servicesList || []).find((s) => s.slug === route);
    return svc ? `${svc.title} — Nicco & Associates, Chartered Accountants` : ROUTE_META.home;
  }

  function updateNavState(route) {
    const navRoute = isServiceRoute(route) ? 'services' : route;

    // Desktop nav buttons
    const navLinks = document.querySelectorAll('.nav-route-btn');
    let activeEl = null;

    navLinks.forEach((btn) => {
      const isMatch = btn.dataset.route === navRoute;
      btn.classList.toggle('text-light-primary', isMatch);
      btn.classList.toggle('font-semibold', isMatch);
      btn.classList.toggle('text-light-on-surface-variant', !isMatch);
      btn.setAttribute('aria-current', isMatch ? 'page' : 'false');
      if (isMatch) activeEl = btn;
    });

    // Sliding active indicator pill
    const pill = document.getElementById('nav-active-pill');
    const navWrap = document.getElementById('desktop-nav-wrap');
    if (pill && navWrap && activeEl) {
      const wrapRect = navWrap.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();
      pill.style.left = linkRect.left - wrapRect.left + 'px';
      pill.style.width = linkRect.width + 'px';
      pill.style.opacity = '1';
    } else if (pill) {
      pill.style.opacity = '0';
    }

    // Mobile nav buttons
    document.querySelectorAll('.mobile-route-btn').forEach((btn) => {
      const isMatch = btn.dataset.route === navRoute;
      btn.classList.toggle('bg-light-secondary-container', isMatch);
      btn.classList.toggle('text-light-on-secondary-container', isMatch);
      btn.classList.toggle('font-semibold', isMatch);
      btn.classList.toggle('text-light-on-surface', !isMatch);
    });
  }

  function initScrollReveal() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => revealObserver.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = Number(el.dataset.countTo || 0);
      const suffix = el.dataset.countSuffix || '';
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = val.toLocaleString('en-IN') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  function bindPageInteractions(route, prefillService) {
    if (route === 'home') {
      const selectEl = document.getElementById('heroServiceSelect');
      if (selectEl && prefillService) {
        const match = Array.from(selectEl.options).find(
          (opt) => opt.value.toLowerCase() === prefillService.toLowerCase() || opt.text.toLowerCase().includes(prefillService.toLowerCase())
        );
        if (match) selectEl.value = match.value;
      }

      const heroForm = document.getElementById('heroEnquiryForm');
      if (heroForm) {
        heroForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = (document.getElementById('heroName')?.value || '').trim();
          const service = selectEl ? selectEl.value : 'Advisory';
          const status = document.getElementById('heroFormStatus');
          const summary = document.getElementById('heroStatusSummary');
          if (summary) {
            summary.textContent = `Thank you${name ? ', ' + name : ''}! Your ${service} enquiry has been received. A CA advisor will call you within 2 business hours.`;
          }
          if (status) {
            status.classList.remove('hidden');
            status.classList.add('filter-item-enter');
          }
        });
      }
    }

    if (route === 'services') {
      const tabs = document.querySelectorAll('.filter-tab');
      const cards = document.querySelectorAll('.service-card');
      const countLabel = document.getElementById('serviceCount');

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const filter = tab.dataset.filter;
          tabs.forEach((t) => {
            t.classList.remove('bg-light-primary', 'text-light-on-primary');
            t.classList.add('bg-light-surface-container-lowest', 'text-light-on-surface-variant', 'border', 'border-light-outline-variant');
          });
          tab.classList.add('bg-light-primary', 'text-light-on-primary');
          tab.classList.remove('bg-light-surface-container-lowest', 'text-light-on-surface-variant', 'border', 'border-light-outline-variant');

          let visible = 0;
          cards.forEach((card) => {
            if (filter === 'all' || card.dataset.category === filter) {
              card.classList.remove('hidden', 'filter-item-enter');
              void card.offsetWidth;
              card.classList.add('filter-item-enter');
              card.classList.add('is-visible');
              visible++;
            } else {
              card.classList.add('hidden');
            }
          });
          if (countLabel) {
            countLabel.textContent = `Showing ${visible} practice area${visible === 1 ? '' : 's'}`;
          }
        });
      });
    }

    if (route === 'calculator') {
      CAApp.initCalculators();
    }

    if (route === 'blog') {
      const topicTabs = document.querySelectorAll('.topic-tab');
      const blogCards = document.querySelectorAll('.blog-card');

      topicTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const topic = tab.dataset.topic;
          topicTabs.forEach((t) => {
            t.classList.remove('bg-light-primary', 'text-light-on-primary');
            t.classList.add('bg-light-surface-container-low', 'text-light-primary', 'border', 'border-light-outline-variant');
          });
          tab.classList.add('bg-light-primary', 'text-light-on-primary');
          tab.classList.remove('bg-light-surface-container-low', 'text-light-primary', 'border', 'border-light-outline-variant');

          blogCards.forEach((card) => {
            if (topic === 'all' || card.dataset.topic === topic) {
              card.classList.remove('hidden', 'filter-item-enter');
              void card.offsetWidth;
              card.classList.add('filter-item-enter');
              card.classList.add('is-visible');
            } else {
              card.classList.add('hidden');
            }
          });
        });
      });
    }

    if (route === 'contact') {
      const contactSelect = document.getElementById('contactServiceSelect');
      if (contactSelect && prefillService) {
        const match = Array.from(contactSelect.options).find(
          (opt) => opt.value.toLowerCase() === prefillService.toLowerCase() || opt.text.toLowerCase().includes(prefillService.toLowerCase())
        );
        if (match) contactSelect.value = match.value;
      }

      const contactForm = document.getElementById('contactPageForm');
      if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const status = document.getElementById('contactFormStatus');
          if (status) {
            status.classList.remove('hidden');
            status.classList.add('filter-item-enter');
          }
        });
      }
    }

    if (isServiceRoute(route)) {
      // Interactive document readiness checklist
      const docChecks = document.querySelectorAll('.doc-check');
      const docCounter = document.getElementById('docReadyCounter');
      const docBar = document.getElementById('docReadyBar');
      if (docChecks.length) {
        const updateDocProgress = () => {
          const checked = Array.from(docChecks).filter((c) => c.checked).length;
          const total = docChecks.length;
          if (docCounter) docCounter.textContent = `${checked} / ${total} Ready`;
          if (docBar) docBar.style.width = `${Math.round((checked / total) * 100)}%`;
        };
        docChecks.forEach((cb) => cb.addEventListener('change', updateDocProgress));
      }

      const serviceForm = document.getElementById('servicePageEnquiryForm');
      if (serviceForm) {
        serviceForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const status = document.getElementById('servicePageFormStatus');
          const statusText = document.getElementById('servicePageStatusText');
          const svcTitle = serviceForm.dataset.serviceTitle || 'this service';
          const name = (document.getElementById('serviceLeadName')?.value || '').trim();
          if (statusText) {
            statusText.textContent = `Thank you${name ? ', ' + name : ''}! Your ${svcTitle} enquiry has been received—a senior CA partner will call you within 2 business hours.`;
          }
          if (status) {
            status.classList.remove('hidden');
            status.classList.add('filter-item-enter');
          }
        });
      }
    }
  }

  function renderPage(route, options = {}) {
    const viewport = document.getElementById('page-viewport');
    const progress = document.getElementById('route-progress');
    if (!viewport || !CAApp.pages[route]) return;

    const { prefillService = null, focusEnquiry = false, skipLeave = false } = options;

    if (progress) {
      progress.classList.remove('complete');
      void progress.offsetWidth;
      progress.classList.add('active');
    }

    const mountNewPage = () => {
      viewport.innerHTML = `<div class="page-stage">${CAApp.pages[route]()}</div>`;
      currentRoute = route;
      document.title = getRouteTitle(route);
      updateNavState(route);
      bindPageInteractions(route, prefillService);
      initScrollReveal();
      initCounters();

      window.scrollTo({ top: 0, behavior: 'instant' });

      if (focusEnquiry) {
        setTimeout(() => {
          const nameInput = document.getElementById('heroName');
          if (nameInput) nameInput.focus();
        }, 280);
      }

      if (progress) {
        progress.classList.remove('active');
        progress.classList.add('complete');
      }
      isTransitioning = false;
    };

    const existingStage = viewport.querySelector('.page-stage');
    if (existingStage && !skipLeave) {
      isTransitioning = true;
      existingStage.classList.add('is-leaving');
      setTimeout(mountNewPage, 200);
    } else {
      mountNewPage();
    }
  }

  CAApp.navigateTo = function (route, options = {}) {
    const target = CAApp.pages[route] ? route : 'home';
    if (isTransitioning) return;

    if (target === currentRoute && !options.force) {
      if (options.focusEnquiry) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (options.prefillService) {
          const selectEl = document.getElementById('heroServiceSelect');
          if (selectEl) {
            const match = Array.from(selectEl.options).find((o) =>
              o.value.toLowerCase().includes(options.prefillService.toLowerCase())
            );
            if (match) selectEl.value = match.value;
          }
        }
        setTimeout(() => {
          const nameInput = document.getElementById('heroName');
          if (nameInput) nameInput.focus();
        }, 320);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (window.location.hash !== `#${target}`) {
      history.pushState({ route: target }, '', `#${target}`);
    }
    renderPage(target, options);
  };

  /* Article Reader Modal */
  function openArticleModal(articleId) {
    const article = CAApp.articles[articleId];
    const modal = document.getElementById('article-modal');
    if (!article || !modal) return;

    document.getElementById('modal-article-category').textContent = article.category;
    document.getElementById('modal-article-meta').textContent = `${article.readTime} • ${article.author}`;
    document.getElementById('modal-article-title').textContent = article.title;
    document.getElementById('modal-article-summary').textContent = article.summary;
    document.getElementById('modal-article-points').innerHTML = article.points
      .map(
        (pt) => `
      <li class="flex items-start gap-2.5">
        <span class="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5" aria-hidden="true">check_circle</span>
        <span class="font-body text-body-md text-light-on-surface">${pt}</span>
      </li>
    `
      )
      .join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeArticleModal() {
    const modal = document.getElementById('article-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* Mobile Drawer */
  function setDrawerOpen(open) {
    const drawer = document.getElementById('mobile-drawer');
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Inject brand emblem SVG
    const logoSlot = document.getElementById('brand-logo-slot');
    if (logoSlot && CAApp.svg.brandLogo) {
      logoSlot.innerHTML = CAApp.svg.brandLogo;
    }

    // Delegated click handler for routes, enquiry triggers, and blog modal
    document.addEventListener('click', (e) => {
      const routeTrigger = e.target.closest('[data-route]');
      if (routeTrigger) {
        e.preventDefault();
        setDrawerOpen(false);
        CAApp.navigateTo(routeTrigger.dataset.route);
        return;
      }

      const enquireTrigger = e.target.closest('[data-enquire-service]');
      if (enquireTrigger) {
        e.preventDefault();
        setDrawerOpen(false);
        CAApp.navigateTo('home', {
          prefillService: enquireTrigger.dataset.enquireService,
          focusEnquiry: true
        });
        return;
      }

      const articleTrigger = e.target.closest('[data-read-article]');
      if (articleTrigger) {
        e.preventDefault();
        openArticleModal(articleTrigger.dataset.readArticle);
        return;
      }
    });

    // Mobile drawer controls
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-close-btn');
    const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');
    if (menuBtn) menuBtn.addEventListener('click', () => setDrawerOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawerOpen(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));

    // Article modal controls
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBackdrop = document.getElementById('article-modal-backdrop');
    const modalEnquireBtn = document.getElementById('modal-enquire-btn');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeArticleModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeArticleModal);
    if (modalEnquireBtn) {
      modalEnquireBtn.addEventListener('click', () => {
        closeArticleModal();
        CAApp.navigateTo('home', { focusEnquiry: true });
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeArticleModal();
        setDrawerOpen(false);
      }
    });

    window.addEventListener('hashchange', () => {
      const next = getRouteFromHash();
      if (next !== currentRoute) {
        renderPage(next);
      }
    });

    window.addEventListener('resize', () => {
      if (currentRoute) updateNavState(currentRoute);
    });

    // Initial page mount
    const initialRoute = getRouteFromHash();
    renderPage(initialRoute, { skipLeave: true });
  });
})(window);
