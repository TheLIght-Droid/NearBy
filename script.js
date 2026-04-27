/* ─────────────────────────────────────────
   NearBy — Local News  |  script.js
───────────────────────────────────────── */

// ─── DATE LINE ───
(function() {
  const d = new Date();
  const el = document.getElementById('date-line');
  if (el) el.textContent = d.toLocaleDateString('en-IN', {
    weekday:'long', day:'numeric', month:'long', year:'numeric'
  });
})();


// ─── NAV ACTIVE STATE ───
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function () {
    document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
    this.classList.add('active');
  });
});


// ─── LOCATION MODAL ───
const modal    = document.getElementById('modal');
const locInput = document.getElementById('loc-input');
const locDisp  = document.getElementById('loc-display');
const weatherLoc = document.getElementById('weather-loc');

// Restore saved location
const savedLoc = localStorage.getItem('nearby_loc');
if (savedLoc) {
  if (locDisp)    locDisp.textContent    = savedLoc;
  if (weatherLoc) weatherLoc.textContent = savedLoc;
}

function openModal()  { if (modal) modal.classList.add('open'); }
function closeModal() { if (modal) modal.classList.remove('open'); }

function setLocation() {
  const val = locInput ? locInput.value.trim() : '';
  if (!val) return;
  localStorage.setItem('nearby_loc', val);
  if (locDisp)    locDisp.textContent    = val;
  if (weatherLoc) weatherLoc.textContent = val;
  closeModal();
}

if (locInput) {
  locInput.addEventListener('keydown', e => { if (e.key === 'Enter') setLocation(); });
}

// Close modal on backdrop click
if (modal) {
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
}

// Expose to HTML onclick
window.openModal   = openModal;
window.closeModal  = closeModal;
window.setLocation = setLocation;


// ─── SCROLL REVEAL ───
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealEls.forEach(el => observer.observe(el));


// ─── TICKER DUPLICATE (seamless loop) ───
(function() {
  const inner = document.querySelector('.ticker-inner');
  if (!inner) return;
  // Clone content for seamless scroll
  inner.innerHTML += inner.innerHTML;
})();


// ─── CARD HOVER LIFT ───
document.querySelectorAll('.news-card, .hero-sub, .list-item').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'background .2s ease, box-shadow .2s ease';
  });
});


// ─── SIMPLE LIVE CLOCK in ticker area (optional enhancement) ───
function updateTicker() {
  const el = document.getElementById('live-time');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
}
updateTicker();
setInterval(updateTicker, 60000);
