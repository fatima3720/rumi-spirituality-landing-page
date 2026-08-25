// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a, button').forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// 40 Rules Subject Tab Switching
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.getAttribute('data-tab');

    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    const targetContent = document.getElementById(tabId);
    if (targetContent) targetContent.classList.add('active');
  });
});

// Toggle FAQ Section Visibility via Main Button
const toggleFaqBtn = document.getElementById('toggleFaqBtn');
const faqAccordion = document.getElementById('faqAccordion');

if (toggleFaqBtn && faqAccordion) {
  toggleFaqBtn.addEventListener('click', () => {
    const isOpen = faqAccordion.classList.toggle('open');
    if (isOpen) {
      toggleFaqBtn.querySelector('span').textContent = 'Hide Frequently Asked Questions';
      toggleFaqBtn.querySelector('.btn-arrow').textContent = '↑';
    } else {
      toggleFaqBtn.querySelector('span').textContent = 'Show Frequently Asked Questions';
      toggleFaqBtn.querySelector('.btn-arrow').textContent = '↓';
    }
  });
}

// Accordion Expand/Collapse Logic inside FAQs
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

// Modal Registration Popup Logic
const modalOverlay = document.getElementById('registrationModal');
const modalClose = document.getElementById('modalClose');
const courseSelect = document.getElementById('courseSelect');
const modalButtons = document.querySelectorAll('.open-modal-btn');

function openModal(courseType) {
  if (courseSelect && courseType) {
    if (courseType === '1-month') courseSelect.value = 'Executive Certificate (1 Month)';
    else if (courseType === '3-month') courseSelect.value = 'Intermediate Diploma (3 Months)';
    else if (courseType === '6-month') courseSelect.value = 'Master Fellowship (6 Months)';
  }
  if (modalOverlay) {
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
  }
}

function closeModal() {
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
  }
}

modalButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(btn.getAttribute('data-course'));
  });
});

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

// WhatsApp Direct Registration Submission
const regForm = document.getElementById('registrationForm');
if (regForm) {
  regForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const course = document.getElementById('courseSelect').value;
    const name = document.getElementById('fullName').value;
    const email = document.getElementById('emailAddr').value;
    const whatsapp = document.getElementById('whatsappNum').value;
    const city = document.getElementById('cityName').value;
    const msg = document.getElementById('userMsg').value;

    const text = `*New Admission Request - Rumi Master of Spirituality*%0A%0A` +
      `*Course:* ${course}%0A` +
      `*Name:* ${name}%0A` +
      `*Email:* ${email}%0A` +
      `*WhatsApp:* ${whatsapp}%0A` +
      `*City:* ${city}%0A` +
      `*Message:* ${msg}`;

    const iblWhatsApp = "92512287138";
    window.open(`https://wa.me/${iblWhatsApp}?text=${text}`, '_blank');

    closeModal();
    regForm.reset();
  });
}

// Auto Update Copyright Year
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Scroll Entrance Reveal Animations
const revealElements = document.querySelectorAll('.overview-card, .rule-card, .timeline li, .course-card, .stat-banner');
if ('IntersectionObserver' in window) {
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .7s ease, transform .7s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));
}