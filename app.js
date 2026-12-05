/* ===== 1. 3D Perspective Holographic Grid + Warp Starfield + Synaptic Cursor ===== */
(function initHoloEngine() {
  const canvas = document.getElementById('neural-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, stars = [], nodes = [], tGrid = 0;
  const mouse = { x: -999, y: -999 };
  const halo = document.getElementById('cursor-halo');

  function getAccentRGB() {
    const v = getComputedStyle(document.body).getPropertyValue('--accent-rgb').trim();
    return v || '56, 189, 248';
  }
  function getAccent2RGB() {
    const v = getComputedStyle(document.body).getPropertyValue('--accent2-rgb').trim();
    return v || '168, 85, 247';
  }

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: 85 }, () => ({
      x: (Math.random() - 0.5) * w * 1.4,
      y: (Math.random() - 0.5) * h * 1.4,
      z: Math.random() * w,
    }));
    const nCount = Math.min(48, Math.max(20, Math.floor((w * h) / 32000)));
    nodes = Array.from({ length: nCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.72,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.4 + Math.random() * 1.8,
    }));
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (halo) { halo.style.left = `${e.clientX}px`; halo.style.top = `${e.clientY}px`; }
  });
  resize();

  function tick() {
    ctx.clearRect(0, 0, w, h);
    const rgb1 = getAccentRGB();
    const rgb2 = getAccent2RGB();

    // A) 3D Warp Starfield
    const cx = w / 2, cy = h * 0.36;
    for (const s of stars) {
      s.z -= 1.35;
      if (s.z <= 2) {
        s.x = (Math.random() - 0.5) * w * 1.4;
        s.y = (Math.random() - 0.5) * h * 1.4;
        s.z = w;
      }
      const k = 260 / s.z;
      const px = cx + s.x * k;
      const py = cy + s.y * k;
      if (px >= 0 && px <= w && py >= 0 && py <= h) {
        const alpha = Math.min(0.85, (1 - s.z / w) * 0.9);
        const rad = Math.max(0.6, (1 - s.z / w) * 2.1);
        ctx.fillStyle = `rgba(${rgb1}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // B) 3D Perspective Cyber-Grid Floor
    const horizonY = h * 0.66;
    tGrid = (tGrid + 0.012) % 1;
    ctx.save();
    ctx.strokeStyle = `rgba(${rgb1}, 0.14)`;
    ctx.lineWidth = 1;
    const cols = 14;
    for (let i = -cols; i <= cols; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * 32, horizonY);
      ctx.lineTo(cx + i * 195, h + 40);
      ctx.stroke();
    }
    for (let j = 0; j < 11; j++) {
      const p = (j + tGrid) / 11;
      const y = horizonY + Math.pow(p, 2.25) * (h - horizonY + 20);
      ctx.strokeStyle = `rgba(${rgb2}, ${p * 0.22})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();

    // C) Reactive Synaptic Constellation
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h * 0.72) a.vy *= -1;
      const md = Math.hypot(mouse.x - a.x, mouse.y - a.y);
      if (md < 170 && md > 1) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${rgb1}, ${(1 - md / 170) * 0.35})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      ctx.fillStyle = `rgba(${rgb1}, 0.75)`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${rgb2}, ${(1 - d / 130) * 0.2})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ===== 2. Scroll Progress Laser + Live HUD Clock + Energy Theme Switcher ===== */
const laser = document.getElementById('scroll-laser');
window.addEventListener('scroll', () => {
  if (!laser) return;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  laser.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
}, { passive: true });

const hudClock = document.getElementById('hud-clock');
if (hudClock) {
  const tickClock = () => {
    const now = new Date();
    hudClock.textContent = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WET';
  };
  tickClock();
  setInterval(tickClock, 1000);
}

document.querySelectorAll('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.theme-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const th = btn.dataset.theme;
    if (th === 'cyan') document.body.removeAttribute('data-theme');
    else document.body.setAttribute('data-theme', th);
  });
});

/* ===== 3. Interactive 3-Photo Hologram Chamber ===== */
const holoImg = document.getElementById('holo-img');
const holoTitle = document.getElementById('holo-title');
const holoSub = document.getElementById('holo-sub');
const HOLO_SLIDES = [
  { src: 'assets/mia-hero.jpg', title: 'Mia · Neural Studio 2026', sub: 'AI Workflows, Tutorials & Live Hub' },
  { src: 'assets/guide-voice.jpg', title: 'Audio Lab · -14 LUFS Precision', sub: 'ElevenLabs Voice & Sound Design' },
  { src: 'assets/guide-workflow.jpg', title: 'Cinema Engine · Wan 2.2 & ComfyUI', sub: 'Local GPU & Cloud Node Pipelines' },
];
let holoIdx = 0;
function setHolo(idx) {
  if (!holoImg) return;
  holoIdx = idx % HOLO_SLIDES.length;
  const s = HOLO_SLIDES[holoIdx];
  holoImg.style.opacity = '0.25';
  setTimeout(() => {
    holoImg.src = s.src;
    if (holoTitle) holoTitle.textContent = s.title;
    if (holoSub) holoSub.textContent = s.sub;
    holoImg.style.opacity = '1';
  }, 150);
  document.querySelectorAll('.holo-tab').forEach((b, i) => b.classList.toggle('active', i === holoIdx));
}
document.querySelectorAll('.holo-tab').forEach((btn) => {
  btn.addEventListener('click', () => setHolo(Number(btn.dataset.idx || 0)));
});
if (holoImg) setInterval(() => setHolo(holoIdx + 1), 6500);

/* ===== 4. 3D Holographic Card Tilt & Cursor Spotlight ===== */
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    const rx = ((y / r.height) - 0.5) * -6;
    const ry = ((x / r.width) - 0.5) * 6;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ===== 5. Command Palette (Ctrl+K / ⌘K) ===== */
const cmdOpen = document.getElementById('cmd-open');
const cmdBackdrop = document.getElementById('cmd-backdrop');
const cmdInput = document.getElementById('cmd-input');
const cmdList = document.getElementById('cmd-list');
const CMD_ITEMS = [
  { label: '📘 2026 Masterclass: Local AI Video (Wan 2.2 · LTX · ComfyUI)', url: 'guides/local-ai-video-masterclass.html', tag: 'Masterclass' },
  { label: '🎙️ ElevenLabs — Studio AI Voices (Free Tier)', url: 'https://try.elevenlabs.io/u1p0xesps2eb', tag: 'AI Tool' },
  { label: '🧩 ComfyUI Cloud — Run Workflows Without a GPU', url: 'https://www.comfy.org?via=mia-ai', tag: 'AI Tool' },
  { label: '🎬 Higgsfield AI — Cinema Camera Motion', url: 'https://higgsfield.ai?fpr=pedro-9f5ec1', tag: 'AI Tool' },
  { label: '📘 5-Minute ElevenLabs Voice Guide', url: 'guides/elevenlabs-voice-guide.html', tag: 'Guide' },
  { label: '📘 7 Minimalist Desk Upgrades Under $40', url: 'guides/minimalist-desk-setup.html', tag: 'Guide' },
  { label: '📘 Smart Travel Tech & Digital Privacy Checklist', url: 'guides/smart-travel-tech.html', tag: 'Guide' },
  { label: '🔥 The Men Of Black Water — Spotify', url: 'https://open.spotify.com/artist/6Fj7FgMA9iIGenOKMStvSg', tag: 'Music' },
  { label: '✨ Lumi — Animated Stories & Bedtime Tales', url: 'https://www.youtube.com/@LumiColorCrew', tag: 'Stories' },
];
function renderCmd(filter = '') {
  if (!cmdList) return;
  const q = filter.toLowerCase().trim();
  const rows = CMD_ITEMS.filter((i) => !q || i.label.toLowerCase().includes(q) || i.tag.toLowerCase().includes(q));
  cmdList.innerHTML = rows.map((i) => {
    const ext = i.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer sponsored"' : '';
    return `<a class="cmd-item" href="${i.url}" ${ext}><span>${i.label}</span><span class="mini-badge">${i.tag}</span></a>`;
  }).join('') || '<div style="padding:14px;color:#94a3b8;font-size:13px;">No match — try asking Mia ✨ in the bottom-right chat!</div>';
}
function toggleCmd(open) {
  if (!cmdBackdrop) return;
  cmdBackdrop.classList.toggle('open', open);
  if (open && cmdInput) { cmdInput.value = ''; renderCmd(''); setTimeout(() => cmdInput.focus(), 50); }
}
if (cmdOpen) cmdOpen.addEventListener('click', () => toggleCmd(true));
if (cmdBackdrop) cmdBackdrop.addEventListener('click', (e) => { if (e.target === cmdBackdrop) toggleCmd(false); });
if (cmdInput) cmdInput.addEventListener('input', () => renderCmd(cmdInput.value));
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggleCmd(!cmdBackdrop?.classList.contains('open')); }
  if (e.key === 'Escape') toggleCmd(false);
});

/* ===== 6. Interactive Mia's AI Stack Finder ===== */
const STACKS = {
  voice: {
    title: 'Studio-Grade AI Voice & Narration Stack', time: '5 min setup', cost: 'Free tier available',
    steps: [
      'Create a free ElevenLabs account and pick Multilingual v2 for warm, expressive pacing.',
      'Set Stability around 45% and Similarity at 75% for natural breathing and emphasis.',
      'Master voice at -14 LUFS and duck music to -20 LUFS for YouTube, Reels & podcasts.',
    ],
    ctaLabel: 'Try ElevenLabs Free →', ctaUrl: 'https://try.elevenlabs.io/u1p0xesps2eb',
    guideUrl: 'guides/elevenlabs-voice-guide.html', note: 'Affiliate link — supports Mia at no extra cost to you.',
  },
  comfy: {
    title: 'Local & Cloud AI Video / Image Stack (Wan 2.2 + ComfyUI)', time: '10 min setup', cost: '0 GB GPU needed on Cloud',
    steps: [
      'On 12–16 GB local GPUs: run Wan 2.2 GGUF Q5_K_M + BlockSwap + TeaCache (~40% faster).',
      'On any thin laptop: launch ComfyUI Cloud in your browser with full 14B FP8 quality.',
      'Upscale cleanly with 4x-UltraSharp and export crisp frames for Pinterest, Reels & YouTube.',
    ],
    ctaLabel: 'Open ComfyUI Cloud →', ctaUrl: 'https://www.comfy.org?via=mia-ai',
    guideUrl: 'guides/local-ai-video-masterclass.html', note: 'Affiliate link (@comfyui #Comfyui) — no extra cost to you.',
  },
  video: {
    title: 'Cinematic AI Camera Motion Studio', time: '5 min setup', cost: 'Creator plans',
    steps: [
      'Upload a clean editorial still frame with strong lighting and clear subject composition.',
      'Choose a subtle camera move (slow dolly push-in, orbital sweep, or handheld cinema vibe).',
      'Export smooth 5-second motion shots ready for Shorts, Reels, or music visualizers.',
    ],
    ctaLabel: 'Explore Higgsfield AI →', ctaUrl: 'https://higgsfield.ai?fpr=pedro-9f5ec1',
    guideUrl: 'guides/local-ai-video-masterclass.html', note: 'Affiliate link — supports Mia at no extra cost to you.',
  },
  desk: {
    title: 'Minimalist Creator Desk Upgrade Blueprint', time: '15 min install', cost: 'Under $40 picks',
    steps: [
      'Add a warm 3000K monitor light bar to eliminate screen glare during late-night sessions.',
      'Hide every power brick in an under-desk cable tray + switch to a single USB-C dock.',
      'Keep only 3 daily essentials on top: keyboard, mouse & an aluminum phone stand.',
    ],
    ctaLabel: 'Browse Desk Setup Picks →', ctaUrl: 'https://www.amazon.com/s?k=minimalist+creator+desk+setup+gadgets&tag=miaaivirtual-20',
    guideUrl: 'guides/minimalist-desk-setup.html', note: 'Amazon Associate affiliate link.',
  },
  travel: {
    title: 'Smart Carry-On Tech & Travel Kit', time: '10 min packing', cost: 'Everyday essentials',
    steps: [
      'Replace 4 bulky chargers with one compact 65W universal GaN travel adapter.',
      'Pack a slim MagSafe power bank + a zip cable pouch so nothing tangles on flights.',
      'Protect your passport & cards with an RFID-blocking slim wallet and webcam privacy slide.',
    ],
    ctaLabel: 'Shop Smart Travel Tech →', ctaUrl: 'https://www.amazon.com/s?k=smart+travel+tech+organizer+gadgets&tag=miaaivirtual-20',
    guideUrl: 'guides/smart-travel-tech.html', note: 'Amazon Associate affiliate link.',
  },
  privacy: {
    title: 'Digital Privacy & Deep Focus Essentials', time: '5 min setup', cost: 'Budget friendly',
    steps: [
      'Install a slide-on webcam cover and anti-spy privacy glass on your phone for public Wi-Fi.',
      'Use a physical FIDO2 hardware security key for unbreakable two-factor login protection.',
      'Lock away phone notifications during 25-minute deep work sprints with a Pomodoro cube.',
    ],
    ctaLabel: 'Browse Privacy & Focus Gear →', ctaUrl: 'https://www.amazon.com/s?k=webcam+cover+rfid+wallet+privacy+screen&tag=miaaivirtual-20',
    guideUrl: 'guides/minimalist-desk-setup.html', note: 'Amazon Associate affiliate link.',
  },
};

function renderStack(key) {
  const s = STACKS[key] || STACKS.voice;
  const box = document.getElementById('finder-result');
  if (!box) return;
  box.innerHTML = `
    <div>
      <div class="meta-badges" style="margin-bottom:10px;">
        <span class="mini-badge green">⏱ ${s.time}</span>
        <span class="mini-badge">💎 ${s.cost}</span>
      </div>
      <h3 style="font-family:'Space Grotesk',sans-serif;font-size:20px;margin-bottom:6px;">${s.title}</h3>
      <ul class="finder-steps">
        ${s.steps.map((st, idx) => `<li><span class="step-num">${idx + 1}</span><span>${st}</span></li>`).join('')}
      </ul>
    </div>
    <div class="finder-cta-card">
      <div>
        <div style="font-size:12px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px;">Recommended Action</div>
        <div style="font-size:13px;color:#cbd5e1;line-height:1.5;">Launch the tool directly or follow my full illustrated step-by-step masterclass.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <a class="btn-primary" style="justify-content:center;" href="${s.ctaUrl}" target="_blank" rel="noopener noreferrer sponsored">${s.ctaLabel}</a>
        <a class="btn-ghost" style="justify-content:center;padding:10px 16px;font-size:13px;" href="${s.guideUrl}">📘 Read Full Guide</a>
      </div>
      <div style="font-size:11px;color:#94a3b8;">${s.note}</div>
    </div>
  `;
}

document.querySelectorAll('.goal-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.goal-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderStack(btn.dataset.goal);
  });
});
if (document.getElementById('finder-result')) renderStack('voice');

/* ===== 7. Auto-Load Live Vlog Feed (data/feed.json updated by MiniAI) & One-Click Copy ===== */
function bindCopyButtons(root = document) {
  root.querySelectorAll('.copy-btn').forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => {
      const txt = btn.dataset.copy || btn.parentElement.querySelector('span')?.textContent || '';
      navigator.clipboard.writeText(txt).then(() => {
        const orig = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      });
    });
  });
}
bindCopyButtons();

const vlogGrid = document.getElementById('vlog-grid');
if (vlogGrid) {
  fetch('data/feed.json?v=' + Math.floor(Date.now() / 60000))
    .then((r) => (r.ok ? r.json() : null))
    .then((feed) => {
      if (!feed || !Array.isArray(feed.dispatches) || !feed.dispatches.length) return;
      vlogGrid.innerHTML = feed.dispatches.slice(0, 6).map((d) => {
        const safeCopy = String(d.fb_copy || '').replace(/"/g, '&quot;');
        const ext = String(d.link || '').startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : '';
        return `
          <article class="card">
            <div class="card-top"><span class="pill hot">${d.badge || 'AI Dispatch'}</span><span style="font-size:12px;color:#94a3b8;">${d.data || ''}</span></div>
            <h3>${d.titulo || ''}</h3>
            <p>${d.resumo || ''}</p>
            <div class="card-foot">
              <button class="copy-btn" type="button" data-copy="${safeCopy}">📋 Copy for Facebook</button>
              <a href="${d.link || '#tutorials'}" ${ext} style="color:var(--accent);text-decoration:none;">${d.link_label || 'Read →'}</a>
            </div>
          </article>
        `;
      }).join('');
      bindCopyButtons(vlogGrid);
    })
    .catch(() => {});
}
