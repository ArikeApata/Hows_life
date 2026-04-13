// ==========================================
//  LUMIÈRE BLOG — MAIN JS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Render latest posts on homepage ──
  if (typeof renderPosts === 'function') {
    renderPosts('postsGrid');
  }

  // ── Navbar scroll behavior ──
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ── Mobile nav toggle ──
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks?.classList.toggle('open');
  });

  // ── Scroll-triggered fade-ups ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ── Newsletter form ──
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    const btn = newsletterForm.querySelector('button');
    const email = input?.value.trim();

    if (!email) return;

    btn.textContent = '✓ Subscribed!';
    btn.style.background = '#9aad9a';
    btn.disabled = true;
    input.value = '';
    input.placeholder = 'Thank you! ✨';

    setTimeout(() => {
      btn.textContent = 'Subscribe';
      btn.style.background = '';
      btn.disabled = false;
      input.placeholder = 'your@email.com';
    }, 4000);
  });

  // ── Active nav link ──
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop();
    if (href === currentPage) link.classList.add('active');
  });

  // ── Smooth page transition on load ──
  document.body.classList.add('page-enter');
});
