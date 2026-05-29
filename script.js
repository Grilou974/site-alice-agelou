/* ============================================
   Alice Agelou — interactions
   ============================================ */

// --- Nav scrolled state ---
const nav = document.getElementById('nav');
const setNavState = () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
};
window.addEventListener('scroll', setNavState, { passive: true });
setNavState();

// --- Mobile burger menu ---
const burger = document.getElementById('burger');
burger?.addEventListener('click', () => {
    nav.classList.toggle('open');
});
// Close menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
});

// --- Reveal animations on scroll ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// --- Footer year ---
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// --- Contact form (demo handler) ---
const form = document.getElementById('contact-form');
form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // For now, opens the user's mail client with the form pre-filled.
    // Replace with a real backend (Formspree, Netlify Forms, EmailJS, etc.) when ready.
    const subject = encodeURIComponent(`Demande de réservation — ${data.name || 'Site web'}`);
    const body = encodeURIComponent(
        `Bonjour Alice,\n\n` +
        `Je souhaite réserver une séance.\n\n` +
        `Nom : ${data.name || ''}\n` +
        `Email : ${data.email || ''}\n` +
        `Téléphone : ${data.phone || ''}\n` +
        `Soin souhaité : ${data.service || ''}\n\n` +
        `Message :\n${data.message || ''}\n\n` +
        `Merci, à bientôt !`
    );
    window.location.href = `mailto:contact@alice-agelou.fr?subject=${subject}&body=${body}`;
});
