/* ============================================================================
   MIA'S AI DIRECTORY (TAAFT+ EDITION)
   Natural-language task search, dual Category + Price filters, hardware badges,
   persistent "My Saved Stack" (localStorage) & 1-click Share My Stack!
   ============================================================================ */
(function initDirectory() {
  const grid = document.getElementById('dir-grid');
  const searchInp = document.getElementById('dir-search');
  const countEl = document.getElementById('dir-count');
  const savedBadge = document.getElementById('saved-count');
  const shareBtn = document.getElementById('share-stack-btn');
  if (!grid) return;

  let TOOLS = [];
  let activeCat = 'all';
  let activePrice = 'all';
  let query = '';
  const STORE_KEY = 'mia_saved_stack_v1';

  function getSaved() {
    try { return new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]')); }
    catch { return new Set(); }
  }
  function setSaved(set) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...set])); } catch {}
    if (savedBadge) savedBadge.textContent = String(set.size);
  }

  const PRICE_LABEL = {
    free: '100% Free',
    freemium: 'Free Tier / Pro',
    local: 'Open Source · Local',
  };

  function matches(t, savedSet) {
    if (activeCat === 'saved' && !savedSet.has(t.id)) return false;
    if (activeCat !== 'all' && activeCat !== 'saved' && t.category !== activeCat) return false;
    if (activePrice === 'pick' && !t.pick) return false;
    if (activePrice !== 'all' && activePrice !== 'pick' && t.price !== activePrice) return false;
    if (query) {
      const hay = (t.name + ' ' + t.verdict + ' ' + t.hw + ' ' + (t.tasks || []).join(' ')).toLowerCase();
      return query.split(/\s+/).every((w) => hay.includes(w));
    }
    return true;
  }

  function render() {
    const saved = getSaved();
    if (savedBadge) savedBadge.textContent = String(saved.size);
    const list = TOOLS.filter((t) => matches(t, saved)).sort((a, b) => (b.pick ? 1 : 0) - (a.pick ? 1 : 0));
    if (countEl) countEl.textContent = `Showing ${list.length} of ${TOOLS.length} curated tools`;
    if (!list.length) {
      grid.innerHTML = `<div class="step-card" style="grid-column:1/-1;text-align:center;">
        <h3>No matching tool yet</h3>
        <p style="margin-top:6px;">Try clearing a filter or ask <strong>Mia ✨</strong> in the bottom-right chat for a custom recommendation!</p>
      </div>`;
      return;
    }
    grid.innerHTML = list.map((t) => {
      const isSaved = saved.has(t.id);
      const ext = t.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer' + (t.affiliate ? ' sponsored' : '') + '"' : '';
      const pickHtml = t.pick ? '<span class="pill hot">★ Mia\'s Pick</span>' : `<span class="mini-badge">${PRICE_LABEL[t.price] || t.price}</span>`;
      const guideHtml = t.guide ? `<a href="${t.guide}" style="color:#94a3b8;font-size:12px;text-decoration:none;">📘 Guide</a>` : '';
      return `
        <article class="card dir-card${t.pick ? ' dir-pick' : ''}">
          <div class="card-top">
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="icon-box" style="width:40px;height:40px;font-size:19px;">${t.icon}</div>
              <div>
                <h3 style="font-size:16px;line-height:1.2;">${t.name}</h3>
                <span style="font-size:11px;color:#94a3b8;font-family:ui-monospace,monospace;">${t.hw}</span>
              </div>
            </div>
            ${pickHtml}
          </div>
          <p style="font-size:13px;">${t.verdict}</p>
          <div class="dir-tags">${(t.tasks || []).slice(0, 3).map((tg) => `<span>#${tg}</span>`).join('')}</div>
          <div class="card-foot" style="gap:8px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <button class="save-btn${isSaved ? ' saved' : ''}" data-save="${t.id}" type="button">${isSaved ? '♥ Saved' : '♡ Save'}</button>
              ${guideHtml}
            </div>
            <a href="${t.url}" ${ext} style="color:var(--accent);text-decoration:none;font-weight:700;">Open →</a>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-save]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = getSaved();
        const id = btn.dataset.save;
        if (s.has(id)) s.delete(id); else s.add(id);
        setSaved(s);
        render();
      });
    });
  }

  document.querySelectorAll('[data-dir-cat]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-dir-cat]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      activeCat = b.dataset.dirCat;
      render();
    });
  });

  document.querySelectorAll('[data-dir-price]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-dir-price]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      activePrice = b.dataset.dirPrice;
      render();
    });
  });

  if (searchInp) {
    searchInp.addEventListener('input', () => {
      query = searchInp.value.toLowerCase().trim();
      render();
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const s = getSaved();
      const names = TOOLS.filter((t) => s.has(t.id)).map((t) => `• ${t.name} (${t.hw})`).join('\n');
      const txt = names
        ? `My saved AI Creator Stack from Mia's Corner:\n${names}\n\nExplore the full interactive AI directory: https://miaaivirtual.github.io/`
        : `Explore Mia's Interactive AI Directory & Free Masterclasses: https://miaaivirtual.github.io/`;
      navigator.clipboard.writeText(txt).then(() => {
        const orig = shareBtn.textContent;
        shareBtn.textContent = '✓ Stack Copied!';
        setTimeout(() => { shareBtn.textContent = orig; }, 1600);
      });
    });
  }

  fetch('data/tools.json?v=1')
    .then((r) => (r.ok ? r.json() : []))
    .then((data) => { TOOLS = Array.isArray(data) ? data : []; render(); })
    .catch(() => { if (countEl) countEl.textContent = 'Directory offline'; });
})();
