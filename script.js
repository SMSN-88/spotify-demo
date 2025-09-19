// Demo front-end with A/B experiment tracking

const mockPlaylists = [
  { id: 1, title: 'Top Hits', desc: "Today's biggest tracks", cover: 'https://picsum.photos/200?random=1' },
  { id: 2, title: 'Chill Vibes', desc: 'Relax and unwind', cover: 'https://picsum.photos/200?random=2' },
  { id: 3, title: 'Workout', desc: 'Pump up the energy', cover: 'https://picsum.photos/200?random=3' },
  { id: 4, title: 'Throwbacks', desc: '90s & 00s classics', cover: 'https://picsum.photos/200?random=4'},
  { id: 5, title: 'Focus', desc: 'Deep concentration', cover: 'https://picsum.photos/200?random=5' },
  { id: 6, title: 'Discover Weekly', desc: 'New songs picked for you', cover: 'https://picsum.photos/200?random=6' }
];

const EXP_KEY = 'spotify_demo_experiment_v1';
const EXP_VIEWS = 'spotify_demo_views_v1';
const EXP_CONV = 'spotify_demo_conv_v1';

// Populate playlist cards
function populatePlaylists() {
  const container = document.getElementById('playlists');
  container.innerHTML = '';
  mockPlaylists.forEach(pl => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="cover" style="background-image:url('${pl.cover}')"></div>
      <div>
        <div style="font-weight:700">${pl.title}</div>
        <div style="color:var(--muted);font-size:13px">${pl.desc}</div>
      </div>
    `;
    card.addEventListener('click', () => setTrack(`${pl.title} — Demo track`));
    container.appendChild(card);
  });
}

// Player simulation
let playInterval = null;
function setTrack(title) {
  document.getElementById('track-title').textContent = title;
  document.getElementById('progress-bar').style.width = '0%';
}
function togglePlay() {
  const btn = document.getElementById('play-toggle');
  const fill = document.getElementById('progress-bar');
  if (btn.dataset.playing === 'true') {
    btn.textContent = '▶';
    btn.dataset.playing = 'false';
    clearInterval(playInterval);
  } else {
    btn.textContent = '⏸';
    btn.dataset.playing = 'true';
    let percent = 0;
    playInterval = setInterval(() => {
      percent += 2;
      if (percent > 100) percent = 0;
      fill.style.width = percent + '%';
    }, 500);
  }
}

// Modal
function openSignupModal() {
  document.getElementById('signup-modal').classList.remove('hidden');
}
function closeSignupModal() {
  document.getElementById('signup-modal').classList.add('hidden');
}

// Experiment helpers (per variant tracking)
function getVariant() {
  const saved = localStorage.getItem(EXP_KEY);
  if (saved) return saved;
  const v = Math.random() < 0.5 ? 'A' : 'B';
  localStorage.setItem(EXP_KEY, v);
  return v;
}

function recordView(variant) {
  const views = JSON.parse(localStorage.getItem(EXP_VIEWS)) || { A: 0, B: 0 };
  views[variant]++;
  localStorage.setItem(EXP_VIEWS, JSON.stringify(views));
}

function recordConversion(variant) {
  const conv = JSON.parse(localStorage.getItem(EXP_CONV)) || { A: 0, B: 0 };
  conv[variant]++;
  localStorage.setItem(EXP_CONV, JSON.stringify(conv));
}

function getStats() {
  const views = JSON.parse(localStorage.getItem(EXP_VIEWS)) || { A: 0, B: 0 };
  const conv = JSON.parse(localStorage.getItem(EXP_CONV)) || { A: 0, B: 0 };

  const crA = views.A > 0 ? ((conv.A / views.A) * 100).toFixed(1) : 0;
  const crB = views.B > 0 ? ((conv.B / views.B) * 100).toFixed(1) : 0;

  return { views, conv, crA, crB };
}

function renderExperimentUI(variant) {
  const cta = document.getElementById('cta-upgrade');
  if (variant === 'A') {
    cta.textContent = 'Get Premium';
    cta.className = 'btn primary';
    cta.style.background = '';
    cta.style.color = '#000';
  } else {
    cta.textContent = 'Try Premium — 1 month free';
    cta.style.background = 'linear-gradient(90deg,var(--accent-2),var(--accent))';
    cta.style.color = '#000';
  }
  document.getElementById('exp-variant').textContent = variant;
  recordView(variant);
  updateStats();
}

function updateStats() {
  const { views, conv, crA, crB } = getStats();
  document.getElementById('exp-views').textContent = `A: ${views.A} | B: ${views.B}`;
  document.getElementById('exp-conversions').textContent = `A: ${conv.A} | B: ${conv.B}`;
  document.getElementById('exp-cr').textContent = `A: ${crA}% | B: ${crB}%`;
}

// Event bindings
function bindEvents() {
  document.getElementById('play-toggle').addEventListener('click', togglePlay);
  document.getElementById('cta-upgrade').addEventListener('click', () => {
    const variant = localStorage.getItem(EXP_KEY);
    recordConversion();
    updateStats();
    openSignupModal();
  });
  document.getElementById('upgrade-mini').addEventListener('click', openSignupModal);
  document.getElementById('modal-close').addEventListener('click', closeSignupModal);
  document.getElementById('signup-form').addEventListener('submit', e => {
    e.preventDefault();
    recordConversion();
    updateStats();
    closeSignupModal();
    alert('Thanks for signing up! (demo)');
  });

  // Debug
  document.getElementById('force-a').addEventListener('click', () => {
    localStorage.setItem(EXP_KEY, 'A');
    renderExperimentUI('A');
  });
  document.getElementById('force-b').addEventListener('click', () => {
    localStorage.setItem(EXP_KEY, 'B');
    renderExperimentUI('B');
  });
  document.getElementById('reset-exp').addEventListener('click', () => {
    localStorage.clear();
    const v = getVariant();
    renderExperimentUI(v);
    updateStats();
  });

  // Search filter
  document.getElementById('search-input').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.card').forEach(c => {
      const title = c.querySelector('div > div').textContent.toLowerCase();
      c.style.display = title.includes(q) ? '' : 'none';
    });
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  populatePlaylists();
  bindEvents();
  renderExperimentUI(getVariant());
  updateStats();
});
