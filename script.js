/* ===================================
   NAVIGATION TOGGLE
   Handles mobile menu functionality
   =================================== */
const toggle = document.querySelector('.nav-toggle');
const navlinks = document.querySelector('.navlinks');

if (toggle && navlinks) {
  toggle.addEventListener('click', () => navlinks.classList.toggle('open'));
}

/* ===================================
   SMOOTH SCROLL NAVIGATION
   Smooth scroll to sections + close menu
   =================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navlinks.classList.contains('open')) navlinks.classList.remove('open');
    }
  });
});

/* ===================================
   PROGRESS BAR ANIMATION
   Animates skill progress bars with
   custom fill values from data attributes
   =================================== */
function animateProgressBars() {
  document.querySelectorAll('.progress').forEach(bar => {
    const span = bar.querySelector('span');
    if (!span) return;
    const value = span.getAttribute('data-fill') || '0%';
    bar.style.setProperty('--fill', value);
    bar.classList.add('active');
  });
}

/* ===================================
   INTERSECTION OBSERVER
   Triggers progress animation when
   skills section enters viewport
   =================================== */
window.addEventListener('DOMContentLoaded', () => {
  const skills = document.querySelectorAll('.skill-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateProgressBars();
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) observer.observe(skillsSection);
  } else {
    // Fallback for browsers without IntersectionObserver
    animateProgressBars();
  }
});

