/* ===== 1. Interactive 60 FPS Neural Constellation Background ===== */
(function initNeuralCanvas() {
  const canvas = document.getElementById('neural-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, nodes = [];
  const mouse = { x: -999, y: -999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(72, Math.max(28, Math.floor((w * h) / 22000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.4 + Math.random() * 2.1,
      hue: Math.random() > 0.5 ? '56, 189, 248' : '168, 85, 247',
    }));
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('touchmove', (e) => {
    if (e.touches[0]) { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }
  }, { passive: true });

  resize();

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      const mdx = mouse.x - a.x, mdy = mouse.y - a.y;
      const md = Math.hypot(mdx, mdy);
      if (md < 180 && md > 1) {
        a.x += (mdx / md) * 0.35;
        a.y += (mdy / md) * 0.35;
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${a.hue}, 0.72)`;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 135) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 135) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ===== 2. 3D Holographic Card Tilt & Cursor Spotlight ===== */
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    const rx = ((y / r.height) - 0.5) * -6;
    const ry = ((x / r.width) - 0.5) * 6;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ===== 3. Interactive Mia's AI Stack Finder ===== */
const STACKS = {
  voice: {
    title: 'Studio-Grade AI Voice & Narration Stack',
    time: '5 min setup',
    cost: 'Free tier available',
    steps: [
      'Create a free ElevenLabs account and pick a warm, natural voice (or clone your own in 60 seconds).',
      'Set Stability around 45% and Similarity at 75% for expressive, human-sounding pacing.',
      'Export crisp MP3/WAV narration + sound effects for YouTube, Reels, podcasts, or storytelling.',
    ],
    ctaLabel: 'Try ElevenLabs Free →',
    ctaUrl: 'https://try.elevenlabs.io/u1p0xesps2eb',
    guideUrl: 'guides/elevenlabs-voice-guide.html',
    note: 'Affiliate link — Mia may earn a small commission at no extra cost to you.',
  },
  comfy: {
    title: 'Pro AI Image & Video Workflows (Zero GPU Needed)',
    time: '10 min setup',
    cost: 'Pay-as-you-go cloud',
    steps: [
      'Launch ComfyUI Cloud directly in your browser — no expensive RTX graphics card required.',
      'Load a starter Flux / Wan workflow template for consistent character portraits & cinematic scenes.',
      'Batch-generate editorial visuals and export high-res PNGs ready for Pinterest, YouTube, or Reels.',
    ],
    ctaLabel: 'Open ComfyUI Cloud →',
    ctaUrl: 'https://www.comfy.org?via=mia-ai',
    guideUrl: 'guides/comfyui-cloud-guide.html',
    note: 'Affiliate link (@comfyui #Comfyui) — no extra cost to you.',
  },
  video: {
    title: 'Cinematic AI Camera Motion Studio',
    time: '5 min setup',
    cost: 'Creator plans',
    steps: [
      'Upload a clean editorial still frame with strong lighting and clear subject composition.',
      'Choose a subtle camera move (slow push-in, gentle orbital drift, or handheld cinema vibe).',
      'Generate smooth 5-second motion shots ready to cut into Shorts, Reels, or music visualizers.',
    ],
    ctaLabel: 'Explore Higgsfield AI →',
    ctaUrl: 'https://higgsfield.ai?fpr=pedro-9f5ec1',
    guideUrl: 'guides/comfyui-cloud-guide.html',
    note: 'Affiliate link — supports Mia at no extra cost to you.',
  },
  desk: {
    title: 'Minimalist Creator Desk Upgrade Blueprint',
    time: '15 min install',
    cost: 'Under $40 picks',
    steps: [
      'Add a warm 3000K monitor light bar to eliminate screen glare during late-night creative sessions.',
      'Hide every power brick in an under-desk cable tray + switch to a single USB-C hub.',
      'Keep only 3 daily essentials on top: keyboard, mouse, and an adjustable aluminum phone stand.',
    ],
    ctaLabel: 'Browse Desk Setup Picks →',
    ctaUrl: 'https://www.amazon.com/s?k=minimalist+creator+desk+setup+gadgets&tag=miaaivirtual-20',
    guideUrl: 'guides/minimalist-desk-setup.html',
    note: 'Amazon Associate affiliate link.',
  },
  travel: {
    title: 'Smart Carry-On Tech & Travel Kit',
    time: '10 min packing',
    cost: 'Everyday essentials',
    steps: [
      'Replace 4 bulky chargers with one compact 65W universal GaN travel adapter.',
      'Pack a slim MagSafe power bank + a zip cable pouch so nothing tangles on flights.',
      'Protect your passport & cards with an RFID-blocking slim wallet and webcam privacy slide.',
    ],
    ctaLabel: 'Shop Smart Travel Tech →',
    ctaUrl: 'https://www.amazon.com/s?k=smart+travel+tech+organizer+gadgets&tag=miaaivirtual-20',
    guideUrl: 'guides/smart-travel-tech.html',
    note: 'Amazon Associate affiliate link.',
  },
  privacy: {
    title: 'Digital Privacy & Deep Focus Essentials',
    time: '5 min setup',
    cost: 'Budget friendly',
    steps: [
      'Install a slide-on webcam cover and anti-spy privacy glass on your phone for public Wi-Fi/cafes.',
      'Use a physical FIDO2 hardware security key for unbreakable two-factor login protection.',
      'Lock away phone notifications during 25-minute deep work sprints with a visual Pomodoro timer.',
    ],
    ctaLabel: 'Browse Privacy & Focus Gear →',
    ctaUrl: 'https://www.amazon.com/s?k=webcam+cover+rfid+wallet+privacy+screen&tag=miaaivirtual-20',
    guideUrl: 'guides/minimalist-desk-setup.html',
    note: 'Amazon Associate affiliate link.',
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
        <div style="font-size:12px;font-weight:700;color:#7dd3fc;text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px;">Recommended Action</div>
        <div style="font-size:13px;color:#cbd5e1;line-height:1.5;">Ready to jump right in? Launch the tool directly or read my full illustrated step-by-step guide.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <a class="btn-primary" style="justify-content:center;" href="${s.ctaUrl}" target="_blank" rel="noopener noreferrer sponsored">${s.ctaLabel}</a>
        <a class="btn-ghost" style="justify-content:center;padding:10px 16px;font-size:13px;" href="${s.guideUrl}">📘 Read Step-by-Step Guide</a>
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

/* ===== 4. One-Click Copy Prompt Buttons (Guide Pages & Vlog) ===== */
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const txt = btn.dataset.copy || btn.parentElement.querySelector('span')?.textContent || '';
    navigator.clipboard.writeText(txt).then(() => {
      const orig = btn.textContent;
      btn.textContent = '✓ Copied!';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    });
  });
});
