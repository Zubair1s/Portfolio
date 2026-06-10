/* ═══════════════════════════════════════════════════════════
   ZUBAIR AHMED — PORTFOLIO SCRIPTS
   ═══════════════════════════════════════════════════════════ */

/* ── CURSOR ─────────────────────────────────────────────────── */
const ring = document.getElementById('cursor-ring');
const dot  = document.getElementById('cursor-dot');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
});
document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));

document.querySelectorAll('a, button, .project-card, .skill-badge, .sticky-note, .cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

/* ── PROGRESS BAR ────────────────────────────────────────────── */
const bar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  bar.style.width = pct + '%';
});

/* ── THEME TOGGLE ────────────────────────────────────────────── */
const html  = document.documentElement;
const tBtn  = document.getElementById('theme-toggle');
const tIcon = document.getElementById('theme-icon');
const tLbl  = document.getElementById('theme-label');
let dark = false;

tBtn.addEventListener('click', () => {
  dark = !dark;
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  tIcon.textContent = dark ? '☀️' : '🌙';
  tLbl.textContent  = dark ? 'LIGHT' : 'DARK';
});

/* ── TYPEWRITER ──────────────────────────────────────────────── */
const phrases = [
  'Computer Scientist // ML Engineer // Systems Builder',
  'Python · TensorFlow · Flask · Docker · AWS',
  '1st Place @ FPSC 2025 // ICPC Contestant',
  'Currently: building production ML systems',
  'Available for internships & full-time roles',
];
let pi = 0, ci = 0, deleting = false;
const twEl = document.getElementById('typewriter-text');

function typeStep() {
  const phrase = phrases[pi];
  if (!deleting) {
    ci++;
    twEl.innerHTML = phrase.slice(0, ci) + '<span class="tw-cursor">|</span>';
    if (ci === phrase.length) { deleting = true; setTimeout(typeStep, 1800); return; }
    setTimeout(typeStep, 48);
  } else {
    ci--;
    twEl.innerHTML = phrase.slice(0, ci) + '<span class="tw-cursor">|</span>';
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(typeStep, 300); return; }
    setTimeout(typeStep, 22);
  }
}
setTimeout(typeStep, 900);

/* ── GLITCH hover nudge ──────────────────────────────────────── */
document.querySelectorAll('.glitch').forEach(el => {
  el.addEventListener('mouseenter', () => {
    el.style.animation = 'none';
    setTimeout(() => el.style.animation = '', 50);
  });
});

/* ── STAT COUNTER ────────────────────────────────────────────── */
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.stat-number[data-target]').forEach(el => {
      const target = parseInt(el.dataset.target);
      let cur = 0;
      const step = () => { cur++; el.textContent = cur + '+'; if (cur < target) setTimeout(step, 80); };
      step();
    });
    countObserver.unobserve(e.target);
  });
}, { threshold: 0.4 });
document.querySelectorAll('.hand-drawn-stats').forEach(el => countObserver.observe(el));

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    revealObs.unobserve(e.target);
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal, .reveal-children').forEach(el => revealObs.observe(el));

/* ── PARALLAX BLOBS ──────────────────────────────────────────── */
const blob1 = document.querySelector('.hero-blob');
const blob2 = document.querySelector('.hero-blob2');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (blob1) blob1.style.transform = `translateY(${y * 0.18}px)`;
  if (blob2) blob2.style.transform = `translateY(${y * 0.1}px)`;
});

/* ── TERMINAL ────────────────────────────────────────────────── */
const overlay   = document.getElementById('terminal-overlay');
const termBody  = document.getElementById('term-body');
const termInp   = document.getElementById('term-input');
const termBtn   = document.getElementById('terminal-btn');
const termClose = document.getElementById('term-close');

const CMD_DATA = {
  help: () => [
    { text: 'Available commands:', cls: 'green' },
    { text: '  whoami       — who is Zubair?',         cls: 'amber' },
    { text: '  skills       — list all skills',         cls: 'amber' },
    { text: '  projects     — list all projects',       cls: 'amber' },
    { text: '  achievements — competition wins',        cls: 'amber' },
    { text: '  contact      — contact info',            cls: 'amber' },
    { text: '  education    — academic background',     cls: 'amber' },
    { text: '  status       — current availability',   cls: 'amber' },
    { text: '  clear        — clear terminal',          cls: 'amber' },
    { text: '  exit         — close terminal',          cls: 'amber' },
  ],
  whoami: () => [
    { text: 'Zubair Ahmed', cls: 'white' },
    { text: 'Final-year CS student @ FAST NUCES, Pakistan', cls: '' },
    { text: 'ML engineer. Systems builder. Competitive programmer.', cls: '' },
    { text: 'Philosophy: build complete things, not just demos.', cls: '' },
  ],
  skills: () => [
    { text: 'Languages:   Python · JavaScript · C/C++ · SQL · Bash', cls: 'amber' },
    { text: 'Frameworks:  Flask · React · Node.js · TensorFlow · OpenCV', cls: 'amber' },
    { text: 'Cloud/Infra: AWS · Docker · Linux · MongoDB · Firebase', cls: 'amber' },
    { text: 'ML/AI:       Deep Learning · CNNs · Scikit-learn · Pandas', cls: 'amber' },
  ],
  projects: () => [
    { text: '[2026] Fake Payment Screenshot Detector — TensorFlow · OpenCV · Flask', cls: 'white' },
    { text: '[2025] Linux Task Manager              — C++ · Raylib · Sockets',       cls: 'white' },
    { text: '[2025] MeetUp Chat Application         — Flask · Socket.IO · JS',       cls: 'white' },
    { text: '[2025] 3-Way Disease Classifier        — Scikit-learn · Streamlit',     cls: 'white' },
  ],
  achievements: () => [
    { text: '🏆 1st Place — FPSC 2025 (FAST NUCES)',             cls: 'green' },
    { text: '🥈 2nd Place — FPSC 2024 (FAST NUCES)',             cls: 'green' },
    { text: '🌍 ICPC Asia Regional Contestant',                   cls: 'green' },
    { text: '⚡ IEEE Xtreme 24-Hour Competition (2024 & 2025)',   cls: 'green' },
  ],
  contact: () => [
    { text: 'Email:    zasoomro111@gmail.com',         cls: 'amber' },
    { text: 'Phone:    +92 320 6686886',               cls: 'amber' },
    { text: 'GitHub:   github.com/zubair-ahmed',       cls: 'amber' },
    { text: 'LinkedIn: linkedin.com/in/zubair-ahmed',  cls: 'amber' },
  ],
  education: () => [
    { text: '2023–2026 · BS Computer Science · FAST NUCES',              cls: 'white' },
    { text: '2021–2023 · FSc Pre-Engineering · SONA School, Mirpur Mathelo', cls: 'white' },
  ],
  status: () => [
    { text: '● STATUS: AVAILABLE', cls: 'green' },
    { text: 'Actively seeking:', cls: '' },
    { text: '  → Internships (Summer 2026)', cls: '' },
    { text: '  → Full-time ML / Backend / DevOps roles', cls: '' },
    { text: '  → Research collaborations', cls: '' },
  ],
};

function addLines(lines) {
  lines.forEach(l => {
    const d = document.createElement('div');
    d.className = 'term-line';
    d.innerHTML = `<span class="term-out ${l.cls || ''}">${l.text}</span>`;
    termBody.appendChild(d);
  });
  const gap = document.createElement('div');
  gap.className = 'term-line';
  gap.innerHTML = '&nbsp;';
  termBody.appendChild(gap);
  termBody.scrollTop = termBody.scrollHeight;
}

function runCmd(raw) {
  const cmd = raw.trim().toLowerCase();
  const echo = document.createElement('div');
  echo.className = 'term-line';
  echo.innerHTML = `<span class="term-prompt">zubair@portfolio:~$</span> <span class="term-cmd">${escHtml(raw)}</span>`;
  termBody.appendChild(echo);

  if (!cmd) { termBody.scrollTop = termBody.scrollHeight; return; }
  if (cmd === 'clear') { termBody.innerHTML = ''; return; }
  if (cmd === 'exit')  { closeTerminal(); return; }

  if (CMD_DATA[cmd]) {
    addLines(CMD_DATA[cmd]());
  } else {
    addLines([{ text: `bash: ${cmd}: command not found. Type 'help' for commands.`, cls: '' }]);
  }
}

function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function openTerminal()  { overlay.classList.add('open');    setTimeout(() => termInp.focus(), 100); }
function closeTerminal() { overlay.classList.remove('open'); }

termBtn.addEventListener('click', openTerminal);
termClose.addEventListener('click', closeTerminal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeTerminal(); });

termInp.addEventListener('keydown', e => {
  if (e.key === 'Enter') { runCmd(termInp.value); termInp.value = ''; }
});

/* Command history */
let cmdHistory = [], histIdx = -1;
termInp.addEventListener('keydown', e => {
  if (e.key === 'Enter' && termInp.value.trim()) { cmdHistory.unshift(termInp.value.trim()); histIdx = -1; }
  if (e.key === 'ArrowUp')   { histIdx = Math.min(histIdx + 1, cmdHistory.length - 1); termInp.value = cmdHistory[histIdx] || ''; e.preventDefault(); }
  if (e.key === 'ArrowDown') { histIdx = Math.max(histIdx - 1, -1); termInp.value = histIdx < 0 ? '' : cmdHistory[histIdx]; e.preventDefault(); }
});

/* ── TOAST ───────────────────────────────────────────────────── */
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

/* ── KONAMI CODE ─────────────────────────────────────────────── */
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let ki = 0;
document.addEventListener('keydown', e => {
  if (e.key === KONAMI[ki]) {
    ki++;
    if (ki === KONAMI.length) {
      ki = 0;
      openTerminal();
      setTimeout(() => {
        addLines([
          { text: '🎉 KONAMI CODE ACTIVATED! You found the easter egg.', cls: 'green' },
          { text: 'Type "help" to get started.', cls: '' },
        ]);
      }, 200);
      showToast('🎉 Easter egg found!');
    }
  } else { ki = 0; }
  if (e.key === 'Escape') closeTerminal();
});

/* ── CONSOLE HINT ────────────────────────────────────────────── */
console.log('%c✨ Try the Konami code: ↑↑↓↓←→←→BA', 'color:#e8890c;font-size:14px;font-family:monospace;');
console.log('%cor click the terminal button (bottom-right)', 'color:#8a7a60;font-size:12px;font-family:monospace;');
