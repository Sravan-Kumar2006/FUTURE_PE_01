/* ═══════════════════════════════════════════════
   LUMINARY AI STUDIO — SHARED JS UTILITIES
   ═══════════════════════════════════════════════ */

// ── Cursor Glow ──
(function() {
  const el = document.querySelector('.cursor-glow');
  if (!el) return;
  document.addEventListener('mousemove', e => {
    el.style.left = e.clientX + 'px';
    el.style.top  = e.clientY + 'px';
  });
})();

// ── Nav Scroll ──
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

// ── Toast ──
function showToast(msg, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✦', error: '✗', info: '◈' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon" style="color:${type==='success'?'var(--teal)':type==='error'?'var(--rose)':'var(--gold)'}">${icons[type]||'◈'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transform='translateX(40px)'; toast.style.transition='all 0.4s'; setTimeout(()=>toast.remove(),400); }, 3500);
}

// ── Modal ──
function openModal(id) { document.getElementById(id)?.classList.add('active'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('active'); }
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('active');
});

// ── Copy to Clipboard ──
function copyToClipboard(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn ? btn.innerHTML : '';
    if (btn) { btn.innerHTML = '✓ Copied!'; btn.style.color = 'var(--teal)'; }
    setTimeout(() => { if (btn) { btn.innerHTML = orig; btn.style.color = ''; } }, 2000);
    showToast('Copied to clipboard!', 'success');
  }).catch(() => showToast('Copy failed', 'error'));
}

// ── Number Animator ──
function animateNumber(el, from, to, duration = 1500, suffix = '') {
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(from + (to - from) * eased);
    el.textContent = val.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ── Intersection Observer for Animations ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

// ── Active Nav Link ──
(function() {
  const current = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });
  document.querySelectorAll('.sidebar-item').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });
})();

// ── Mobile Sidebar Toggle ──
function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('open');
}

// ── Theme Persistence ──
const savedTheme = localStorage.getItem('lum_theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

// ── API Key Generator ──
function generateAPIKey(prefix = 'lum') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let key = prefix + '_sk_';
  for (let i = 0; i < 32; i++) key += chars[Math.floor(Math.random() * chars.length)];
  return key;
}

// ── Debounce ──
function debounce(fn, delay) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
}

// ── Format Date ──
function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));
}

// ── Local Storage Helpers ──
const Store = {
  get: (k) => { try { return JSON.parse(localStorage.getItem('lum_' + k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem('lum_' + k, JSON.stringify(v)),
  remove: (k) => localStorage.removeItem('lum_' + k),
};

// ── Anthropic API Call ──
async function callLuminaryAI(prompt, systemPrompt = '') {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt || 'You are Luminary AI, a premium website content writer for local businesses. Be professional, persuasive and precise.',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  if (!res.ok) throw new Error('API error ' + res.status);
  const data = await res.json();
  return data.content.map(i => i.text || '').join('');
}
