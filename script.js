/* ===========================
   PORTFOLIO SCRIPT
=========================== */

// ---- NAV SCROLL EFFECT ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(10,10,10,0.97)';
  } else {
    nav.style.background = 'rgba(10,10,10,0.85)';
  }
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// ---- REVEAL ON SCROLL ----
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger delay based on position among siblings
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, idx) => {
        if (sib === entry.target) delay = idx * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// ---- ACTIVE NAV LINK HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--fg)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ---- SMOOTH CURSOR TRAILER (desktop only) ----
if (window.matchMedia('(pointer: fine)').matches) {
  const trailer = document.createElement('div');
  trailer.style.cssText = `
    position: fixed;
    width: 6px;
    height: 6px;
    background: var(--accent, #e8ff47);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s ease;
    opacity: 0;
    mix-blend-mode: difference;
  `;
  document.body.appendChild(trailer);

  let mx = 0, my = 0, tx = 0, ty = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    trailer.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    trailer.style.opacity = '0';
  });

  function animateCursor() {
    tx += (mx - tx) * 0.18;
    ty += (my - ty) * 0.18;
    trailer.style.left = tx + 'px';
    trailer.style.top = ty + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}

// ---- HERO NAME GLITCH ON HOVER ----
const heroName = document.querySelector('.hero-name');
if (heroName) {
  heroName.addEventListener('mouseenter', () => {
    heroName.style.transition = 'letter-spacing 0.3s ease';
    heroName.style.letterSpacing = '-0.06em';
  });
  heroName.addEventListener('mouseleave', () => {
    heroName.style.letterSpacing = '-0.04em';
  });
}

// ---- TYPING EFFECT FOR HERO TAG ----
const heroTag = document.querySelector('.hero-tag');
if (heroTag) {
  const text = heroTag.textContent;
  heroTag.textContent = '';
  heroTag.style.opacity = '1';
  let i = 0;
  const type = () => {
    if (i < text.length) {
      heroTag.textContent += text[i++];
      setTimeout(type, 38);
    }
  };
  setTimeout(type, 600);
}
