// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking on a link
  const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });
}

// Demo notice banner
const demoNotice = document.getElementById('demoNotice');
const demoNoticeClose = document.getElementById('demoNoticeClose');

if (demoNotice && demoNoticeClose) {
  demoNoticeClose.addEventListener('click', () => {
    demoNotice.remove();
  });
}

// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
  } else {
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  root: null,
  rootMargin: '-50px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Pause animations initially and observe
document.querySelectorAll('.animate-fade-in, .animate-slide-left, .animate-slide-right, .animate-scale-in').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

// Add hover effects to cards
const cards = document.querySelectorAll('.equipment-card, .treatment-card');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px)';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
});

// Parallax effect on hero (subtle)
const hero = document.querySelector('.hero-bg');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (scrolled < 800) {
      hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  });
}

// Pre-Diagnóstico Form Logic
const formStep1 = document.getElementById('formStep1');
const formStep2 = document.getElementById('formStep2');
const motivoCards = document.querySelectorAll('.motivo-card');
const patientNameInput = document.getElementById('patientName');
const btnWhatsapp = document.getElementById('btnWhatsapp');
const formBackBtn = document.getElementById('formBackBtn');

let selectedMotivo = '';

motivoCards.forEach(card => {
  card.addEventListener('click', () => {
    selectedMotivo = card.getAttribute('data-motivo');
    motivoCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    // Short delay then go to step 2
    setTimeout(() => {
      formStep1.classList.add('form-step-hidden');
      formStep2.classList.remove('form-step-hidden');
      patientNameInput.focus();
    }, 300);
  });
});

if (formBackBtn) {
  formBackBtn.addEventListener('click', () => {
    formStep2.classList.add('form-step-hidden');
    formStep1.classList.remove('form-step-hidden');
  });
}

if (btnWhatsapp) {
  btnWhatsapp.addEventListener('click', () => {
    const name = patientNameInput.value.trim();
    if (!name) {
      patientNameInput.style.borderColor = '#e74c3c';
      patientNameInput.setAttribute('placeholder', 'Por favor ingresa tu nombre');
      patientNameInput.focus();
      return;
    }
    const message = encodeURIComponent(
      `Hola Dental Palermo, soy ${name}. Quisiera consultar por ${selectedMotivo}.`
    );
    window.open(`https://wa.me/5491155555555?text=${message}`, '_blank');
  });
}

if (patientNameInput) {
  patientNameInput.addEventListener('input', () => {
    patientNameInput.style.borderColor = '#E5E5E5';
  });
}
