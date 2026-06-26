// Minimal interactivity: mobile menu toggle and menu tab switching
document.addEventListener('DOMContentLoaded', function(){
  // Dark mode toggle
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme){
    document.documentElement.setAttribute('data-theme', savedTheme);
    if(themeToggle) themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
      localStorage.setItem('theme', next);
    });
  }

  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navCallBtn = document.getElementById('nav-call-btn');

  if(hamburger && mobileMenu){
    hamburger.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('open');
      mobileMenu.setAttribute('aria-hidden', String(expanded));
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(a=>{
      a.addEventListener('click', ()=>{
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded','false');
        mobileMenu.setAttribute('aria-hidden','true');
        document.body.style.overflow = '';
      })
    });
  }

  // Small enhancement: smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Scroll reveal animations
  const revealElements = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
        }
      });
    }, {threshold: 0.1});
    revealElements.forEach(el=>observer.observe(el));
  } else {
    revealElements.forEach(el=>el.classList.add('visible'));
  }
});
