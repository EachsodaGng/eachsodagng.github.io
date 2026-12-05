/* ============================================================================
   MIA'S CORNER — SEMANTIC KNOWLEDGE ENGINE & CONVERSATIONAL ASSISTANT (v2.0)
   100% client-side (0 EUR), bilingual EN/PT with strict language detection,
   TF-weighted topic scoring, conversation context memory, typing animation,
   and dynamic follow-up suggestion chips.
   ============================================================================ */
(function initMiaBrain() {
  const orb = document.getElementById('mia-orb');
  const drawer = document.getElementById('mia-drawer');
  const closeBtn = document.getElementById('drawer-close');
  const chatLog = document.getElementById('chat-log');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const quickBox = document.querySelector('.quick-qs');
  if (!orb || !drawer || !chatLog) return;

  // Strict Portuguese detector (never triggered by English words like "video", "local", "model")
  function isPortuguese(text) {
    const t = ' ' + text.toLowerCase() + ' ';
    if (/[ãõçáéíóúâêôà]/.test(t)) return true;
    const ptHits = t.match(/\b(ol[áa]|oi|boas|como|qual|quais|melhor|melhores|ferramenta|ferramentas|gr[áa]tis|fazer|criar|usar|para|sem|com|quero|preciso|posso|onde|quando|porque|muito|mais|placa|gr[áa]fica|secret[áa]ria|viagem|m[úu]sica|hist[óo]ria|obrigad[oa]|tudo|bem)\b/g);
    const enHits = t.match(/\b(the|best|how|what|which|for|with|without|local|model|models|video|image|voice|free|start|setup|desk|travel|guide|tools?|should|want|need|can|make|create|run|gpu|vram)\b/g);
    return (ptHits ? ptHits.length : 0) > (enHits ? enHits.length : 0);
  }

  const KB = [
    {
      id: 'local_video_models',
      tags: ['local', 'video', 'model', 'models', 'wan', 'wan2', 'ltx', 'hunyuan', 'cogvideo', 'vram', 'rtx', 'gpu', 'gguf', 'fp8', 'offline', 'pc', 'placa', 'render', 'i2v', 't2v'],
      weight: 2.2,
      en: {
        text: `For **local AI video generation**, here is my real-world breakdown by VRAM:\n\n` +
          `• **Wan 2.1 / Wan 2.2 (14B GGUF Q4–Q8)** — Best overall cinematic quality & physics (Image-to-Video). Needs **12–16 GB VRAM** with GGUF + block-swapping.\n` +
          `• **LTX-Video (0.9.x / 2B)** — Fastest local model by far (real-time-ish on **8–12 GB VRAM**), great for rapid drafts and motion tests.\n` +
          `• **HunyuanVideo (FP8 / GGUF)** — Gorgeous lighting & human motion, heavier (**16–24 GB VRAM**).\n\n` +
          `💡 **Pro tip:** Use **ComfyUI** with GGUF loaders + SageAttention + TeaCache to cut render time by ~40%. No 16 GB GPU? Run the exact same nodes on **ComfyUI Cloud**!`,
        ctas: [
          { label: '📘 Local AI Video Masterclass →', url: 'guides/local-ai-video-masterclass.html' },
          { label: '🧩 Run on ComfyUI Cloud →', url: 'https://www.comfy.org?via=mia-ai' },
        ],
        followups: ['How much VRAM for Wan 2.2?', 'How to speed up ComfyUI?', 'Best AI voice tool?'],
      },
      pt: {
        text: `Para **geração de vídeo IA local (no teu PC)**, eis o mapa real por VRAM:\n\n` +
          `• **Wan 2.1 / Wan 2.2 (14B GGUF Q4–Q8)** — Melhor qualidade cinematográfica e física em Image-to-Video. Pede **12–16 GB VRAM** com GGUF + block-swapping.\n` +
          `• **LTX-Video (2B)** — O mais rápido de todos (corre em **8–12 GB VRAM**), ótimo para rascunhos rápidos.\n` +
          `• **HunyuanVideo (FP8 / GGUF)** — Iluminação brutal, mais pesado (**16–24 GB VRAM**).\n\n` +
          `💡 **Dica pro:** No **ComfyUI**, ativa GGUF + SageAttention + TeaCache para acelerar ~40 %. Se não tiveres GPU de 16 GB, corre os mesmos nós no **ComfyUI Cloud**!`,
        ctas: [
          { label: '📘 Masterclass Vídeo IA Local →', url: 'guides/local-ai-video-masterclass.html' },
          { label: '🧩 Abrir ComfyUI Cloud →', url: 'https://www.comfy.org?via=mia-ai' },
        ],
        followups: ['Quanta VRAM pede o Wan 2.2?', 'Como acelerar o ComfyUI?', 'Melhor ferramenta de voz IA?'],
      },
    },
    {
      id: 'comfyui_deep',
      tags: ['comfy', 'comfyui', 'node', 'nodes', 'workflow', 'cloud', 'flux', 'lora', 'sdxl', 'checkpoint', 'teacache', 'sageattention', 'speed', 'acelerar', 'imagem', 'image'],
      weight: 1.8,
      en: {
        text: `**ComfyUI** is the Swiss Army knife of visual AI because you control every step (conditioning, LoRA strength, ControlNet, upscaling, and video sampling) without black-box limits.\n\n` +
          `• **For photorealistic stills:** Flux.1 Dev (FP8/GGUF) + 1 character LoRA + 4x UltraSharp.\n` +
          `• **For faster renders:** Enable **TeaCache** (1.5×–2× faster) + **FP8 / Q6_K GGUF** weights.\n` +
          `• **No heavy GPU?** Launch **ComfyUI Cloud** in your browser in 60 seconds.`,
        ctas: [
          { label: '🧩 Launch ComfyUI Cloud →', url: 'https://www.comfy.org?via=mia-ai' },
          { label: '📘 ComfyUI Cloud Guide', url: 'guides/comfyui-cloud-guide.html' },
        ],
        followups: ['Best local AI video model?', 'How to write better prompts?', 'Best AI cinema motion?'],
      },
      pt: {
        text: `O **ComfyUI** é o canivete suíço da IA visual porque controlas cada nó (LoRA, ControlNet, upscale e vídeo) sem limites.\n\n` +
          `• **Imagens fotorrealistas:** Flux.1 Dev (FP8/GGUF) + LoRA de personagem + 4x UltraSharp.\n` +
          `• **Mais velocidade:** Ativa **TeaCache** (1,5×–2× mais rápido) + modelos **GGUF Q6_K**.\n` +
          `• **Sem placa gráfica forte?** Abre o **ComfyUI Cloud** direto no browser em 60 segundos.`,
        ctas: [
          { label: '🧩 Abrir ComfyUI Cloud →', url: 'https://www.comfy.org?via=mia-ai' },
          { label: '📘 Guia ComfyUI Cloud', url: 'guides/comfyui-cloud-guide.html' },
        ],
        followups: ['Melhor modelo de vídeo IA local?', 'Como escrever melhores prompts?', 'Melhor movimento cinematográfico?'],
      },
    },
    {
      id: 'voice_audio',
      tags: ['voice', 'audio', 'narrat', 'narration', 'eleven', 'elevenlabs', 'clone', 'cloning', 'tts', 'speech', 'sound', 'sfx', 'podcast', 'lufs', 'voz', 'locucao', 'dublagem'],
      weight: 1.9,
      en: {
        text: `For **realistic AI voices, narration & sound design**, **ElevenLabs** is still leagues ahead:\n\n` +
          `• **Model:** Multilingual v2 (natural breathing + 29 languages).\n` +
          `• **Sweet-spot settings:** Stability **45%**, Similarity **75%**, Style **15%** — avoids robotic monotone.\n` +
          `• **Mixing tip:** Master voice at **-14 LUFS** and duck background music to **-20 LUFS** so every word cuts through cleanly on phone speakers.`,
        ctas: [
          { label: '🎙️ Try ElevenLabs Free →', url: 'https://try.elevenlabs.io/u1p0xesps2eb' },
          { label: '📘 5-Min Voice Guide', url: 'guides/elevenlabs-voice-guide.html' },
        ],
        followups: ['Best local AI video model?', 'How to build a creator stack?', 'Desk microphone & lighting?'],
      },
      pt: {
        text: `Para **vozes realistas, narração e efeitos sonoros**, o **ElevenLabs** continua muito à frente:\n\n` +
          `• **Modelo:** Multilingual v2 (respiração natural + 29 idiomas).\n` +
          `• **Receita exata:** Stability **45 %**, Similarity **75 %**, Style **15 %** — evita voz robótica.\n` +
          `• **Dica de mistura:** Voz a **-14 LUFS** e música de fundo a **-20 LUFS** com ducking para soar limpo no telemóvel.`,
        ctas: [
          { label: '🎙️ Testar ElevenLabs Grátis →', url: 'https://try.elevenlabs.io/u1p0xesps2eb' },
          { label: '📘 Guia de Voz (5 min)', url: 'guides/elevenlabs-voice-guide.html' },
        ],
        followups: ['Melhor modelo de vídeo IA local?', 'Como montar um stack de criador?', 'Iluminação de secretária?'],
      },
    },
    {
      id: 'cinema_motion',
      tags: ['higgsfield', 'cinema', 'cinematic', 'camera', 'motion', 'reel', 'reels', 'short', 'shorts', 'tiktok', 'visualizer', 'movimento', 'camara'],
      weight: 1.7,
      en: {
        text: `If you want **instant cinema-grade camera moves** (dolly-in, crane sweep, handheld energy) from a single still photo without fighting nodes, **Higgsfield AI** is my go-to.\n\n` +
          `Pair it with a crisp editorial frame (50mm look, strong rim light) and you get scroll-stopping Shorts & Reels in under 2 minutes!`,
        ctas: [
          { label: '🎬 Explore Higgsfield AI →', url: 'https://higgsfield.ai?fpr=pedro-9f5ec1' },
          { label: '📘 Local Video Masterclass', url: 'guides/local-ai-video-masterclass.html' },
        ],
        followups: ['Best local AI video model?', 'How to write better prompts?', 'Best AI voice tool?'],
      },
      pt: {
        text: `Se queres **movimento de câmara cinematográfico** (dolly-in, grua, handheld) a partir de uma única foto sem perder tempo em nós, o **Higgsfield AI** é fantástico.\n\n` +
          `Usa uma foto editorial limpa (lente 50mm, boa luz de recorte) e tens Shorts/Reels prontos em 2 minutos!`,
        ctas: [
          { label: '🎬 Explorar Higgsfield AI →', url: 'https://higgsfield.ai?fpr=pedro-9f5ec1' },
          { label: '📘 Masterclass Vídeo IA Local', url: 'guides/local-ai-video-masterclass.html' },
        ],
        followups: ['Melhor modelo de vídeo IA local?', 'Como escrever melhores prompts?', 'Melhor ferramenta de voz IA?'],
      },
    },
    {
      id: 'prompt_engineering',
      tags: ['prompt', 'prompts', 'prompting', 'write', 'escrever', 'consistency', 'consistent', 'character', 'personagem', 'style', 'estilo'],
      weight: 1.8,
      en: {
        text: `Great prompts aren't long walls of buzzwords — they are **structured like a film director's shot list**:\n\n` +
          `1. **Subject + Exact Wardrobe** (keep the same 5 words across scenes)\n` +
          `2. **Action Verb** (moving, turning, pouring — never static poses)\n` +
          `3. **Camera & Lens** (*medium shot, 50mm f/1.8, gentle push-in*)\n` +
          `4. **Lighting & Palette** (*warm golden-hour rim light, soft shadows*)\n\n` +
          `Check my copyable prompt templates inside the ComfyUI & Local Video guides!`,
        ctas: [
          { label: '📘 Local Video Masterclass →', url: 'guides/local-ai-video-masterclass.html' },
          { label: '📘 ComfyUI Guide →', url: 'guides/comfyui-cloud-guide.html' },
        ],
        followups: ['Best local AI video model?', 'Best AI voice tool?', 'How to build a creator stack?'],
      },
      pt: {
        text: `Bons prompts não são listas gigantes de adjetivos — funcionam como um **guião de realizador**:\n\n` +
          `1. **Sujeito + Roupa exata** (repete as mesmas palavras em todas as cenas)\n` +
          `2. **Verbo de ação** (a caminhar, a virar, a sorrir — nunca poses estáticas)\n` +
          `3. **Câmara & Lente** (*medium shot, 50mm f/1.8, movimento suave*)\n` +
          `4. **Luz & Paleta** (*luz dourada de fim de tarde, sombras suaves*)\n\n` +
          `Tens templates prontos a copiar nos meus guias!`,
        ctas: [
          { label: '📘 Masterclass Vídeo IA Local →', url: 'guides/local-ai-video-masterclass.html' },
          { label: '📘 Guia ComfyUI →', url: 'guides/comfyui-cloud-guide.html' },
        ],
        followups: ['Melhor modelo de vídeo IA local?', 'Melhor ferramenta de voz IA?', 'Como montar um stack?'],
      },
    },
    {
      id: 'desk_workspace',
      tags: ['desk', 'light', 'lighting', 'office', 'setup', 'lamp', 'monitor', 'cable', 'ergonomic', 'focus', 'pomodoro', 'study', 'secretaria', 'escritorio', 'candeeiro', 'foco'],
      weight: 1.8,
      en: {
        text: `Three high-impact upgrades that transform any desk in 15 minutes (without spending a fortune):\n\n` +
          `• **3000K Monitor Light Bar** — Zero screen glare during late-night editing.\n` +
          `• **Under-Desk Cable Tray + Single USB-C Dock** — Instant visual calm.\n` +
          `• **Physical Pomodoro Cube Timer** — Beats phone distraction better than any app.`,
        ctas: [
          { label: '📘 Minimalist Desk Guide →', url: 'guides/minimalist-desk-setup.html' },
          { label: '🖥️ Shop Desk Picks →', url: 'https://www.amazon.com/s?k=minimalist+creator+desk+setup+gadgets&tag=miaaivirtual-20' },
        ],
        followups: ['Smart travel tech kit?', 'Digital privacy essentials?', 'Best AI tools for creators?'],
      },
      pt: {
        text: `Três upgrades baratos que transformam qualquer secretária em 15 minutos:\n\n` +
          `• **Barra de Luz 3000K no Monitor** — Zero reflexo no ecrã à noite.\n` +
          `• **Calha de Cabos + Hub USB-C único** — Calma visual imediata.\n` +
          `• **Timer Pomodoro físico** — Vence as distrações do telemóvel muito melhor que apps.`,
        ctas: [
          { label: '📘 Guia Secretária Minimalista →', url: 'guides/minimalist-desk-setup.html' },
          { label: '🖥️ Ver Escolhas Amazon →', url: 'https://www.amazon.com/s?k=minimalist+creator+desk+setup+gadgets&tag=miaaivirtual-20' },
        ],
        followups: ['Kit de tecnologia para viagem?', 'Privacidade digital?', 'Melhores ferramentas IA?'],
      },
    },
    {
      id: 'travel_privacy',
      tags: ['travel', 'flight', 'pack', 'packing', 'adapter', 'power', 'bank', 'privacy', 'security', 'rfid', 'webcam', 'wifi', 'viagem', 'mala', 'privacidade', 'seguranca'],
      weight: 1.8,
      en: {
        text: `My lightweight carry-on tech & privacy kit fits in one slim zip pouch:\n\n` +
          `• **65W Universal GaN Adapter** (150+ countries, charges laptop + phone together).\n` +
          `• **Slim MagSafe Power Bank** + short braided USB-C cables.\n` +
          `• **Privacy Trio:** slide webcam cover, anti-spy screen glass & RFID travel wallet.`,
        ctas: [
          { label: '📘 Smart Travel Checklist →', url: 'guides/smart-travel-tech.html' },
          { label: '✈️ Shop Travel Gear →', url: 'https://www.amazon.com/s?k=smart+travel+tech+organizer+gadgets&tag=miaaivirtual-20' },
        ],
        followups: ['Minimalist desk setup?', 'Best AI tools for creators?', 'Tell me about your music!'],
      },
      pt: {
        text: `O meu kit leve de viagem e privacidade cabe numa única bolsa compacta:\n\n` +
          `• **Adaptador Universal GaN 65W** (150+ países, carrega portátil e telemóvel juntos).\n` +
          `• **Power Bank MagSafe fina** + cabos USB-C curtos.\n` +
          `• **Trio Privacidade:** tampa de webcam, película anti-espião e carteira RFID.`,
        ctas: [
          { label: '📘 Checklist de Viagem →', url: 'guides/smart-travel-tech.html' },
          { label: '✈️ Ver Gear de Viagem →', url: 'https://www.amazon.com/s?k=smart+travel+tech+organizer+gadgets&tag=miaaivirtual-20' },
        ],
        followups: ['Setup de secretária?', 'Melhores ferramentas IA?', 'Que música recomendas?'],
      },
    },
    {
      id: 'music_worlds',
      tags: ['music', 'song', 'spotify', 'black', 'water', 'tmobw', 'lumi', 'l81', 'atlantic', 'echo', 'pmar', 'vira', 'artist', 'musica', 'historias', 'bedtime'],
      weight: 1.9,
      en: {
        text: `Explore our entire **L81 Studio Lab** universe:\n\n` +
          `• **The Men Of Black Water** — Dark Outlaw Country on Spotify.\n` +
          `• **L81 PLOT, ATLANTIC XXI, H81 ECHO, P MAR & VIRA RUA** — From Latin Urban & Viking Epics to Afro House.\n` +
          `• **Lumi** — Heartwarming 3D animated stories & soothing bedtime tales on YouTube.`,
        ctas: [
          { label: '🔥 TMOBW on Spotify →', url: 'https://open.spotify.com/artist/6Fj7FgMA9iIGenOKMStvSg' },
          { label: '✨ Watch Lumi →', url: 'https://www.youtube.com/@LumiColorCrew' },
          { label: '🎼 Full L81 Roster →', url: '#music' },
        ],
        followups: ['When is your next Live?', 'Best AI voice tool?', 'Best local AI video model?'],
      },
      pt: {
        text: `Explora todo o universo **L81 Studio Lab**:\n\n` +
          `• **The Men Of Black Water** — Outlaw Country sombrio no Spotify.\n` +
          `• **L81 PLOT, ATLANTIC XXI, H81 ECHO, P MAR & VIRA RUA** — De Latin Urban e Vikings a Afro House.\n` +
          `• **Lumi** — Histórias animadas 3D e contos calmos de embalar no YouTube.`,
        ctas: [
          { label: '🔥 TMOBW no Spotify →', url: 'https://open.spotify.com/artist/6Fj7FgMA9iIGenOKMStvSg' },
          { label: '✨ Ver a Lumi →', url: 'https://www.youtube.com/@LumiColorCrew' },
          { label: '🎼 Todos os Artistas →', url: '#music' },
        ],
        followups: ['Quando é a próxima Live?', 'Melhor ferramenta de voz IA?', 'Melhor modelo de vídeo IA local?'],
      },
    },
    {
      id: 'live_vlog_who',
      tags: ['live', 'stream', 'twitch', 'youtube', 'vlog', 'diary', 'who', 'mia', 'schedule', 'horario', 'quando', 'quem', 'sobre', 'canal'],
      weight: 1.6,
      en: {
        text: `I'm **Mia** ✨ I share practical AI workflows, tech history stories (like 1951's SNARC neural machine!), minimalist setups, and creative experiments.\n\n` +
          `Catch my **Live sessions on YouTube at 21:45 WET**, or scroll down to my **Vlog & Dispatches** section right on this page!`,
        ctas: [
          { label: '▶ Mia on YouTube →', url: 'https://www.youtube.com/@MiaAiVirtual' },
          { label: '🎬 Open Mia Vlog ↓', url: '#vlog' },
        ],
        followups: ['Best local AI video model?', 'Best AI tools to start?', 'Minimalist desk setup?'],
      },
      pt: {
        text: `Sou a **Mia** ✨ Partilho workflows práticos de IA, curiosidades de história da tecnologia (como a máquina neuronal SNARC de 1951!), setups minimalistas e experiências criativas.\n\n` +
          `Apanha-me em **Live no YouTube às 21:45 WET**, ou vê a nova secção **Vlog & Diário** aqui na página!`,
        ctas: [
          { label: '▶ Mia no YouTube →', url: 'https://www.youtube.com/@MiaAiVirtual' },
          { label: '🎬 Ver Vlog da Mia ↓', url: '#vlog' },
        ],
        followups: ['Melhor modelo de vídeo IA local?', 'Melhores ferramentas IA?', 'Setup de secretária?'],
      },
    },
    {
      id: 'best_ai_stack',
      tags: ['best', 'top', 'ai', 'tool', 'tools', 'stack', 'free', 'start', 'beginner', 'monetize', 'creator', 'melhor', 'ferramenta', 'ferramentas', 'gratis', 'comecar'],
      weight: 1.3,
      en: {
        text: `My **2026 Core Creator Stack** (high impact, zero bloat):\n\n` +
          `1. **Voice & Audio:** ElevenLabs (realistic narration + SFX, free tier)\n` +
          `2. **Visuals & Local/Cloud Workflows:** ComfyUI Cloud (no GPU needed)\n` +
          `3. **Cinema Camera Motion:** Higgsfield AI (instant Shorts/Reels motion)\n\n` +
          `Want local open-source video models too? Ask me about **Wan 2.2 vs LTX-Video**!`,
        ctas: [
          { label: '🎙️ ElevenLabs →', url: 'https://try.elevenlabs.io/u1p0xesps2eb' },
          { label: '🧩 ComfyUI Cloud →', url: 'https://www.comfy.org?via=mia-ai' },
          { label: '🎬 Higgsfield →', url: 'https://higgsfield.ai?fpr=pedro-9f5ec1' },
        ],
        followups: ['Best local AI video model?', 'How to write better prompts?', 'Minimalist desk setup?'],
      },
      pt: {
        text: `O meu **Stack Criativo 2026** (máximo resultado, zero complicações):\n\n` +
          `1. **Voz & Áudio:** ElevenLabs (narração realista + SFX, plano grátis)\n` +
          `2. **Workflows Visuais (sem GPU):** ComfyUI Cloud direto no browser\n` +
          `3. **Movimento Cinematográfico:** Higgsfield AI para Shorts/Reels\n\n` +
          `Queres correr vídeo IA localmente no teu PC? Pergunta-me sobre **Wan 2.2 vs LTX-Video**!`,
        ctas: [
          { label: '🎙️ ElevenLabs →', url: 'https://try.elevenlabs.io/u1p0xesps2eb' },
          { label: '🧩 ComfyUI Cloud →', url: 'https://www.comfy.org?via=mia-ai' },
          { label: '🎬 Higgsfield →', url: 'https://higgsfield.ai?fpr=pedro-9f5ec1' },
        ],
        followups: ['Melhor modelo de vídeo IA local?', 'Como escrever melhores prompts?', 'Setup de secretária?'],
      },
    },
  ];

  function scoreReply(q) {
    const pt = isPortuguese(q);
    const words = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    if (words.length <= 2 && /^(hi|hello|hey|ola|oi|boas)$/.test(words[0] || '')) {
      return {
        text: pt
          ? "Olá! Sou a **Mia** ✨ Pergunta-me o que quiseres sobre **modelos locais de vídeo IA (Wan 2.2 / LTX)**, **ComfyUI**, **vozes ElevenLabs**, **prompts**, **secretária** ou **viagens**!"
          : "Hey! I'm **Mia** ✨ Ask me anything about **local AI video models (Wan 2.2 / LTX)**, **ComfyUI**, **ElevenLabs voices**, **prompt engineering**, **desk setups**, or **travel tech**!",
        ctas: [{ label: '⚡ Open AI Stack Finder', url: '#finder' }],
        followups: pt
          ? ['Melhor modelo de vídeo IA local?', 'Melhor ferramenta de voz IA?', 'Setup de secretária?']
          : ['Best local AI video model?', 'Best AI voice tool?', 'Minimalist desk setup?'],
      };
    }
    let best = null, bestScore = 0;
    for (const item of KB) {
      let sc = 0;
      for (const w of words) {
        if (item.tags.includes(w)) sc += 2.0 * item.weight;
        else if (w.length >= 4 && item.tags.some((tg) => tg.startsWith(w) || w.startsWith(tg))) sc += 1.0 * item.weight;
      }
      // Bonus when both "local" and "video" appear together
      if (item.id === 'local_video_models' && words.includes('local') && (words.includes('video') || words.includes('model') || words.includes('models'))) sc += 8;
      if (sc > bestScore) { bestScore = sc; best = item; }
    }
    if (best && bestScore >= 1.5) return pt ? best.pt : best.en;
    return {
      text: pt
        ? "Interessante! Posso ajudar-te em profundidade com **modelos locais de vídeo IA (Wan 2.2, LTX, Hunyuan)**, **ComfyUI**, **ElevenLabs**, **prompts**, **setup de secretária**, **viagens** ou **música L81**. Qual destes queres explorar?"
        : "Great question! I can go deep on **local AI video models (Wan 2.2, LTX, Hunyuan)**, **ComfyUI**, **ElevenLabs**, **prompt craft**, **minimalist desk setups**, **travel tech**, or **L81 music**. Which one should we dive into?",
      ctas: [
        { label: '📘 Local Video Masterclass', url: 'guides/local-ai-video-masterclass.html' },
        { label: '⚡ AI Stack Finder', url: '#finder' },
      ],
      followups: pt
        ? ['Melhor modelo de vídeo IA local?', 'Como escrever melhores prompts?', 'Melhores ferramentas IA?']
        : ['Best local AI video model?', 'How to write better prompts?', 'Best AI tools to start?'],
    };
  }

  function addMsg(html, who) {
    const div = document.createElement('div');
    div.className = `msg ${who}`;
    div.innerHTML = html;
    chatLog.appendChild(div);
    chatLog.scrollTop = chatLog.scrollHeight;
    return div;
  }

  function setFollowups(list) {
    if (!quickBox || !Array.isArray(list) || !list.length) return;
    quickBox.innerHTML = '';
    list.slice(0, 3).forEach((q) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = q;
      b.addEventListener('click', () => handleAsk(q));
      quickBox.appendChild(b);
    });
  }

  function handleAsk(q) {
    if (!q || !q.trim()) return;
    addMsg(q.replace(/</g, '&lt;'), 'user');
    const typing = addMsg('<span style="opacity:.7;">Mia is thinking…</span>', 'mia');
    const r = scoreReply(q);
    const btns = (r.ctas || []).map((c) => {
      const ext = c.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer sponsored"' : '';
      return `<a class="chat-cta" href="${c.url}" ${ext}>${c.label}</a>`;
    }).join(' ');
    setTimeout(() => {
      typing.innerHTML =
        r.text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>') +
        (btns ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">${btns}</div>` : '');
      chatLog.scrollTop = chatLog.scrollHeight;
      if (r.followups) setFollowups(r.followups);
    }, 340);
  }

  orb.addEventListener('click', () => drawer.classList.toggle('open'));
  if (closeBtn) closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
  if (quickBox) {
    quickBox.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => handleAsk(b.textContent));
    });
  }
  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleAsk(chatInput.value);
      chatInput.value = '';
    });
  }
})();
