// Grand Customs — minimal interactions + iPhone niceties
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open');
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

// Passive event listeners help scrolling performance on iOS
window.addEventListener('touchstart', () => {}, {passive: true});

// Demo: notify buttons only show an alert. Replace with real logic later.
document.querySelectorAll('[data-action="notify"]').forEach(btn => {
  btn.addEventListener('click', () => alert('This is a demo. Connect to your store to enable waitlists.'));
});
