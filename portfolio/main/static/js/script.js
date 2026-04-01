// ══════════════════════════════════════════════
//  PORTFOLIO — Enhanced Interactions
// ══════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

  // ── SCROLL PROGRESS & NAVBAR ────────────────
  const progressBar = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  let ticking = false;

  function updateScroll() {
    const scrolled = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;

    // Progress bar
    progressBar.style.width = (scrolled / maxScroll * 100) + '%';

    // Navbar background
    navbar.classList.toggle('scrolled', scrolled > 50);

    // Back to top
    backToTop.classList.toggle('visible', scrolled > 500);

    // Active nav link
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrolled >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  });

  // ── BACK TO TOP ─────────────────────────────
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── MOBILE MENU ─────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      const icon = hamburger.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
      document.body.style.overflow = '';
    });
  });

  // ── TYPEWRITER EFFECT ───────────────────────
  const typeEl = document.querySelector('.typewriter');
  if (typeEl) {
    const text = typeEl.dataset.text || '';
    let i = 0;
    typeEl.textContent = '';

    function type() {
      if (i < text.length) {
        typeEl.textContent += text.charAt(i);
        i++;
        setTimeout(type, 45 + Math.random() * 30);
      }
    }

    setTimeout(type, 600);
  }

  // ── REVEAL ON SCROLL ────────────────────────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── SKILL BARS ANIMATION ────────────────────
  const skillCards = document.querySelectorAll('.skill-card');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          const fill = entry.target.querySelector('.skill-fill');
          const pct = entry.target.querySelector('.skill-pct');

          if (fill) {
            const level = fill.dataset.level;
            fill.style.width = level + '%';
          }

          if (pct) {
            const target = parseInt(pct.dataset.target);
            let count = 0;
            const duration = 1200;
            const increment = target / (duration / 16);

            const counter = setInterval(() => {
              count += increment;
              if (count >= target) {
                count = target;
                clearInterval(counter);
              }
              pct.textContent = Math.floor(count) + '%';
            }, 16);
          }
        }, index * 100);

        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillCards.forEach(card => skillObserver.observe(card));

  // ── MAGNETIC BUTTON EFFECT ──────────────────
  const magneticBtns = document.querySelectorAll('.btn');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ── PARALLAX HERO GLOW ──────────────────────
  const heroGlow = document.querySelector('.hero-glow');

  if (heroGlow && !window.matchMedia('(pointer: coarse)').matches) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;

      heroGlow.style.transform = `translate(${x}px, ${y}px) scale(1)`;
    });
  }

  // ── SECTION TITLE ANIMATION ─────────────────
  const sectionTitles = document.querySelectorAll('.section-title');

  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const words = entry.target.querySelectorAll('.title-word');
        words.forEach((word, i) => {
          word.style.animationDelay = `${i * 0.1}s`;
          word.classList.add('animate');
        });
        titleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  sectionTitles.forEach(title => titleObserver.observe(title));

  // ── SMOOTH SCROLL FOR ANCHOR LINKS ──────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ── PROJECT CARD 3D TILT ────────────────────
  const projectCards = document.querySelectorAll('.project-card');

  if (!window.matchMedia('(pointer: coarse)').matches) {
    projectCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ── FORM INTERACTIONS ───────────────────────
  const formInputs = document.querySelectorAll('.field input, .field textarea');

  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', () => {
      input.parentElement.classList.remove('focused');
    });
  });

  // ── CURSOR GLOW EFFECT ──────────────────────
  if (!window.matchMedia('(pointer: coarse)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    cursor.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(224,45,45,0.08) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
      opacity: 0;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
    });
  }

});