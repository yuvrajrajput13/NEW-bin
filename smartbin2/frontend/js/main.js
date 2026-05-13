

// Sidebar toggle
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
});
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
});

// ── PAGE NAVIGATION ──
const PAGES = ['livebins','map','alerts','analytics','reports','collection','hotspots','citizens','settings'];
const mainLayout = document.querySelector('.layout');

function navigate(pageId) {
  // Show/hide main dashboard layout
  if (pageId === 'dashboard') {
    mainLayout.style.display = '';
  } else {
    mainLayout.style.display = 'none';
  }
  // Hide all extra pages
  PAGES.forEach(id => {
    const el = document.getElementById('page-' + id);
    if (el) el.style.display = 'none';
  });
  // Show target page (if not dashboard)
  if (pageId !== 'dashboard') {
    const target = document.getElementById('page-' + pageId);
    if (target) target.style.display = 'block';
  }
  // Update active nav
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  const activeItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (activeItem) activeItem.classList.add('active');
  // Close mobile sidebar
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
  window.scrollTo(0, 0);
}

// Animated counters
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start);
  }, 16);
}

// Donut chart helper
function animateDonut(segments) {
  // segments: [{el, pct, offset}]
  const circ = 238.76;
  segments.forEach(s => {
    setTimeout(() => {
      const filled = circ * s.pct;
      s.el.style.strokeDasharray = `${filled} ${circ - filled}`;
      s.el.style.strokeDashoffset = String(-s.offset);
    }, 200);
  });
}

// Init on load
window.addEventListener('load', () => {
  // Counters
  document.querySelectorAll('.metric-value[data-target]').forEach(el => {
    animateCounter(el, parseInt(el.dataset.target));
  });

  // Donut 1: green 56.8%, orange 27.2%, red 9.2%, gray 6.8%
  const circ = 238.76;
  const g1 = circ * 0.568, o1 = circ * 0.272, r1 = circ * 0.092, gr1 = circ * 0.068;
  setTimeout(() => {
    document.getElementById('d1-green').style.strokeDasharray = `${g1} ${circ}`;
    document.getElementById('d1-green').style.strokeDashoffset = '0';
  }, 300);
  setTimeout(() => {
    document.getElementById('d1-orange').style.strokeDasharray = `${o1} ${circ}`;
    document.getElementById('d1-orange').style.strokeDashoffset = String(-g1);
  }, 500);
  setTimeout(() => {
    document.getElementById('d1-red').style.strokeDasharray = `${r1} ${circ}`;
    document.getElementById('d1-red').style.strokeDashoffset = String(-(g1 + o1));
  }, 700);
  setTimeout(() => {
    document.getElementById('d1-gray').style.strokeDasharray = `${gr1} ${circ}`;
    document.getElementById('d1-gray').style.strokeDashoffset = String(-(g1 + o1 + r1));
  }, 900);

  // Donut 2: green 47%, blue 38%, red 15%
  const g2 = circ * 0.47, b2 = circ * 0.38, r2 = circ * 0.15;
  setTimeout(() => {
    document.getElementById('d2-green').style.strokeDasharray = `${g2} ${circ}`;
    document.getElementById('d2-green').style.strokeDashoffset = '0';
  }, 400);
  setTimeout(() => {
    document.getElementById('d2-blue').style.strokeDasharray = `${b2} ${circ}`;
    document.getElementById('d2-blue').style.strokeDashoffset = String(-g2);
  }, 600);
  setTimeout(() => {
    document.getElementById('d2-red').style.strokeDasharray = `${r2} ${circ}`;
    document.getElementById('d2-red').style.strokeDashoffset = String(-(g2 + b2));
  }, 800);

  // Trend lines
  setTimeout(() => {
    document.getElementById('trendRed').style.strokeDashoffset = '0';
    document.getElementById('trendOrange').style.strokeDashoffset = '0';
    document.getElementById('trendGreen').style.strokeDashoffset = '0';
  }, 500);

  // Vehicle bars
  document.querySelectorAll('.vehicle-bar').forEach(bar => {
    setTimeout(() => {
      bar.style.width = bar.dataset.width + '%';
    }, 600);
  });
});

// Fake real-time updates
setInterval(() => {
  const metrics = document.querySelectorAll('.metric-value[data-target]');
  if (metrics.length > 0) {
    // Slight fluctuation on overflow
    const overflow = metrics[3];
    const base = parseInt(overflow.dataset.target);
    const variation = Math.floor(Math.random() * 3) - 1;
    overflow.textContent = Math.max(20, base + variation);
  }
}, 5000);

// Notification click
document.querySelector('.icon-btn:last-of-type').addEventListener('click', () => {
  const badge = document.querySelector('.icon-btn .badge');
  if (badge) badge.style.display = 'none';
});

// Search interaction
const searchInput = document.querySelector('.header-search input');
searchInput.addEventListener('focus', () => {
  searchInput.parentElement.style.transform = 'scale(1.01)';
});
searchInput.addEventListener('blur', () => {
  searchInput.parentElement.style.transform = 'scale(1)';
});

// Hover glow on metric cards
document.querySelectorAll('.metric-card').forEach(card => {
  card.addEventListener('mouseenter', () => { card.style.transform = 'translateY(-3px) scale(1.02)'; });
  card.addEventListener('mouseleave', () => { card.style.transform = 'translateY(0) scale(1)'; });
});
