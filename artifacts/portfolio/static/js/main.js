// === NAVBAR ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Mobile menu toggle
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    if (mobileMenu) mobileMenu.classList.remove('open');
  });
});

// === SCROLL ANIMATIONS ===
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '-60px' });

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  scrollObserver.observe(el);
});

// === SKILL BARS ===
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.skill-bar-fill');
      if (fill) {
        const pct = fill.getAttribute('data-pct') || '0';
        fill.style.width = pct + '%';
      }
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-bar-wrap').forEach(el => barObserver.observe(el));

// === COUNTER ANIMATION ===
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('[data-counter]');
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-counter'), 10);
        animateCounter(counter, target);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.getElementById('stats-section');
if (statsSection) counterObserver.observe(statsSection);

// === TYPING ANIMATION ===
const typingEl = document.getElementById('typing-text');
if (typingEl) {
  const texts = JSON.parse(typingEl.getAttribute('data-texts') || '[]');
  let index = 0, charIndex = 0, isDeleting = false;

  function type() {
    const current = texts[index % texts.length];
    if (!isDeleting) {
      typingEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        setTimeout(() => { isDeleting = true; type(); }, 1800);
        return;
      }
    } else {
      typingEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        index++;
      }
    }
    setTimeout(type, isDeleting ? 40 : 80);
  }
  type();
}

// === TESTIMONIALS CAROUSEL ===
const testimonialData = window.__testimonials || [];
let testimonialIndex = 0;
const testimonialEl = document.getElementById('testimonial-card');
const testimonialDots = document.getElementById('testimonial-dots');

function renderTestimonial(i) {
  if (!testimonialEl || !testimonialData.length) return;
  const t = testimonialData[i];
  testimonialEl.style.opacity = '0';
  testimonialEl.style.transform = 'translateY(10px)';
  setTimeout(() => {
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    const avatar = t.image_url
      ? `<img src="${t.image_url}" alt="${t.client_name}" class="w-12 h-12 rounded-full object-cover border-2 border-purple-500/30">`
      : `<div style="width:48px;height:48px;border-radius:9999px;background:linear-gradient(135deg,rgba(124,58,237,0.3),rgba(167,139,250,0.2));display:flex;align-items:center;justify-content:center;border:2px solid rgba(124,58,237,0.2);font-weight:700;color:#a78bfa;">${t.client_name[0]}</div>`;

    testimonialEl.innerHTML = `
      <div class="text-purple-400 text-5xl font-serif absolute top-4 right-6 opacity-20 select-none">"</div>
      <div style="color:#a78bfa;font-size:18px;margin-bottom:16px;">${stars}</div>
      <p style="font-size:17px;line-height:1.8;color:#e5e5e5;margin-bottom:28px;">${t.review}</p>
      <div style="display:flex;align-items:center;gap:14px;">
        ${avatar}
        <div>
          <p style="font-weight:700;font-size:15px;">${t.client_name}</p>
          <p style="font-size:13px;color:rgba(255,255,255,0.45);">${t.position}, ${t.company}</p>
        </div>
      </div>
    `;
    testimonialEl.style.opacity = '1';
    testimonialEl.style.transform = 'translateY(0)';
    // Update dots
    if (testimonialDots) {
      testimonialDots.querySelectorAll('button').forEach((btn, idx) => {
        btn.style.width = idx === i ? '24px' : '8px';
        btn.style.background = idx === i ? '#7c3aed' : 'rgba(255,255,255,0.2)';
      });
    }
  }, 200);
}

function buildDots() {
  if (!testimonialDots || !testimonialData.length) return;
  testimonialData.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.style.cssText = 'width:8px;height:8px;border-radius:9999px;border:none;background:rgba(255,255,255,0.2);cursor:pointer;transition:all 0.3s;';
    btn.addEventListener('click', () => { testimonialIndex = i; renderTestimonial(i); });
    testimonialDots.appendChild(btn);
  });
}

if (testimonialData.length) {
  buildDots();
  renderTestimonial(0);
  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonialData.length;
    renderTestimonial(testimonialIndex);
  }, 5000);

  document.getElementById('testimonial-prev')?.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex - 1 + testimonialData.length) % testimonialData.length;
    renderTestimonial(testimonialIndex);
  });
  document.getElementById('testimonial-next')?.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex + 1) % testimonialData.length;
    renderTestimonial(testimonialIndex);
  });
}

// === CONTACT FORM ===
const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');

function showToast(msg, type = 'success') {
  if (!toast) return;
  toast.textContent = msg;
  toast.className = `show ${type}`;
  setTimeout(() => { toast.className = ''; }, 4000);
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    const data = {
      name: contactForm.name.value,
      email: contactForm.email.value,
      subject: contactForm.subject.value,
      message: contactForm.message.value,
    };
    try {
      const resp = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': getCookie('csrftoken') },
        body: JSON.stringify(data),
      });
      const result = await resp.json();
      if (result.success) {
        showToast('Message sent! I\'ll get back to you soon.', 'success');
        contactForm.reset();
      } else {
        showToast(result.error || 'Something went wrong.', 'error');
      }
    } catch {
      showToast('Failed to send. Please try again.', 'error');
    }
    btn.disabled = false;
    btn.innerHTML = '<svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message';
  });
}

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

// === BACK TO TOP ===
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) backToTop?.classList.add('visible');
  else backToTop?.classList.remove('visible');
});
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// === PROJECT FILTER (projects page) ===
const filterBtns = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('[data-featured]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    filterBtns.forEach(b => {
      b.style.background = 'transparent';
      b.style.color = 'rgba(255,255,255,0.5)';
      b.style.borderColor = 'rgba(255,255,255,0.1)';
    });
    btn.style.background = '#7c3aed';
    btn.style.color = '#fff';
    btn.style.borderColor = '#7c3aed';

    projectCards.forEach(card => {
      if (filter === 'all' || (filter === 'featured' && card.getAttribute('data-featured') === 'true')) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Init first filter btn as active
if (filterBtns.length) {
  filterBtns[0].style.background = '#7c3aed';
  filterBtns[0].style.color = '#fff';
  filterBtns[0].style.borderColor = '#7c3aed';
}

// === GALLERY (project detail) ===
const galleryThumbs = document.querySelectorAll('[data-gallery-thumb]');
const mainImage = document.getElementById('main-gallery-image');
galleryThumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    if (mainImage) mainImage.src = thumb.getAttribute('data-src');
    galleryThumbs.forEach(t => t.style.opacity = '0.5');
    thumb.style.opacity = '1';
  });
});
if (galleryThumbs.length) galleryThumbs[0].style.opacity = '1';
