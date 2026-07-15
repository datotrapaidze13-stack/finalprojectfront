document.addEventListener('DOMContentLoaded', function () {
  
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

 
  const hero = document.querySelector('.hero');
  const stage = document.querySelector('.hero-stage');
  const BASE_WIDTH = 1440;
  const BASE_HEIGHT = 854;
  const MOBILE_BREAKPOINT = 768;

  function scaleStage() {
    if (!hero || !stage) return;
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      
      stage.style.transform = 'none';
      hero.style.height = 'auto';
      return;
    }
    const available = hero.clientWidth;
    const scale = Math.min(available / BASE_WIDTH, 1);
    stage.style.transform = 'scale(' + scale + ')';
   
    hero.style.height = (BASE_HEIGHT * scale) + 'px';
  }

  scaleStage();
  window.addEventListener('resize', scaleStage);

  
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = document.getElementById('newsletter-feedback');
      feedback.textContent = "Thank you for subscribing!";
      newsletterForm.reset();
    });
  }

  
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = document.getElementById('contact-feedback');
      feedback.textContent = "Thanks for reaching out! We'll get back to you within one business day.";
      contactForm.reset();
    });
  }
});
