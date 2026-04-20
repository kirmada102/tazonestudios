/* ============================================
   TAZONE STUDIOS™ — MAIN JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── LOADER ── */
  const loader = document.getElementById('loader');
  const loaderCount = document.getElementById('loader-count');
  let count = 0;
  const countInterval = setInterval(() => {
    count = Math.min(count + Math.floor(Math.random() * 8) + 3, 100);
    if (loaderCount) loaderCount.textContent = count;
    if (count >= 100) {
      clearInterval(countInterval);
      setTimeout(() => {
        loader.classList.add('hidden');
        initHeroAnimations();
      }, 400);
    }
  }, 40);

  /* ── CURSOR ── */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    }
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    if (follower) {
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
    }
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect
  document.querySelectorAll('a, button, .product-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (follower) {
        follower.style.width = '60px';
        follower.style.height = '60px';
        follower.style.borderColor = 'rgba(255,255,255,0.6)';
      }
    });
    el.addEventListener('mouseleave', () => {
      if (follower) {
        follower.style.width = '36px';
        follower.style.height = '36px';
        follower.style.borderColor = 'rgba(255,255,255,0.4)';
      }
    });
  });

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = current;
  }, { passive: true });

  /* ── MENU TOGGLE ── */
  const menuToggle = document.getElementById('menu-toggle');
  const fullscreenMenu = document.getElementById('fullscreen-menu');

  menuToggle.addEventListener('click', () => {
    const isOpen = fullscreenMenu.classList.contains('open');
    if (isOpen) {
      fullscreenMenu.classList.remove('open');
      menuToggle.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      fullscreenMenu.classList.add('open');
      menuToggle.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });

  // Close menu on link click
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', () => {
      fullscreenMenu.classList.remove('open');
      menuToggle.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  /* ── HERO ANIMATIONS ── */
  function initHeroAnimations() {
    // Slide up title letters
    document.querySelectorAll('.title-line span').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 100 + i * 120);
    });

    setTimeout(() => {
      document.querySelectorAll('.hero-eyebrow, .hero-sub, .hero-cta').forEach(el => {
        el.classList.add('visible');
      });
    }, 600);
  }

  /* ── INTERSECTION OBSERVER — SCROLL REVEALS ── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.reveal, .reveal-fade, .reveal-card, .sustain-card, .sustain-quote, .word-reveal'
  ).forEach(el => revealObserver.observe(el));

  /* ── PHILOSOPHY PANEL SYSTEM ── */
  const philPanels = document.querySelectorAll('.phil-panel');
  const panelContainer = document.getElementById('philosophy-panels');
  let currentPanel = 0;
  let philScrollAccum = 0;
  const panelCount = philPanels.length;

  // Add navigation dots
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'phil-dots';
  philPanels.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'phil-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => switchPanel(i));
    dotsContainer.appendChild(dot);
  });

  const philLeft = document.querySelector('.philosophy-left');
  if (philLeft) philLeft.appendChild(dotsContainer);

  function switchPanel(index) {
    philPanels[currentPanel].classList.remove('active');
    document.querySelectorAll('.phil-dot')[currentPanel]?.classList.remove('active');
    currentPanel = index;
    philPanels[currentPanel].classList.add('active');
    document.querySelectorAll('.phil-dot')[currentPanel]?.classList.add('active');
  }

  // Auto cycle panels on scroll
  const philSection = document.querySelector('.philosophy');
  if (philSection) {
    let philObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startPanelCycle();
        } else {
          stopPanelCycle();
        }
      });
    }, { threshold: 0.3 });
    philObserver.observe(philSection);
  }

  let panelCycleTimer = null;
  function startPanelCycle() {
    if (panelCycleTimer) return;
    panelCycleTimer = setInterval(() => {
      switchPanel((currentPanel + 1) % panelCount);
    }, 3500);
  }
  function stopPanelCycle() {
    if (panelCycleTimer) {
      clearInterval(panelCycleTimer);
      panelCycleTimer = null;
    }
  }

  /* ── PARALLAX HERO BG ── */
  const heroBgText = document.querySelector('.hero-logo-bg');
  window.addEventListener('scroll', () => {
    if (heroBgText) {
      const y = window.scrollY;
      heroBgText.style.transform = `translateY(${y * 0.3}px)`;
    }
  }, { passive: true });

  /* ── SMOOTH SCROLL NAV ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

  /* ── HORIZONTAL MARQUEE PAUSE ON HOVER ── */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

  /* ── STAGGERED COLLECTION REVEAL ── */
  const productCards = document.querySelectorAll('.product-card');
  const collectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = document.querySelectorAll('.product-card');
        cards.forEach((card, i) => {
          setTimeout(() => card.classList.add('visible'), i * 140);
        });
        collectionObserver.disconnect();
      }
    });
  }, { threshold: 0.1 });

  const collectionSection = document.querySelector('.collection');
  if (collectionSection) collectionObserver.observe(collectionSection);

  /* ── SUSTAINABILITY CARDS STAGGER ── */
  const sustainCards = document.querySelectorAll('.sustain-card');
  const sustainObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sustainCards.forEach((card, i) => {
          setTimeout(() => card.classList.add('visible'), i * 120);
        });
        sustainObserver.disconnect();
      }
    });
  }, { threshold: 0.1 });

  const sustainSection = document.querySelector('.sustain-grid');
  if (sustainSection) sustainObserver.observe(sustainSection);

  /* ── TITLE LETTER HOVER EFFECT ── */
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.addEventListener('mousemove', (e) => {
      const rect = heroTitle.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      heroTitle.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg)`;
    });
    heroTitle.addEventListener('mouseleave', () => {
      heroTitle.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
    });
    heroTitle.style.transition = 'transform 0.4s ease';
  }

  /* ── MANIFESTO WORD REVEALS ── */
  const wordReveals = document.querySelectorAll('.word-reveal');
  const wordObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
        }, 100);
        wordObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  wordReveals.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s var(--ease-out-expo), transform 0.6s var(--ease-out-expo)';
    wordObserver.observe(el);
  });

  /* ── KEYBOARD ACCESSIBILITY ── */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && fullscreenMenu.classList.contains('open')) {
      fullscreenMenu.classList.remove('open');
      menuToggle.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  /* ── PAGE TRANSITION ── */
  document.querySelectorAll('a:not([href^="#"])').forEach(link => {
    link.addEventListener('click', (e) => {
      // Only for same-origin links with real href
      if (link.href && !link.href.startsWith('#') && link.hostname === window.location.hostname) {
        // Fade-out placeholder (GitHub ready)
      }
    });
  });

});
