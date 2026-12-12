// ==========================================
// DATA PROFIL UTAMA ALFREDO (TERMASUK FOTO PROFIL)
// ==========================================
const ALFREDO_PROFILE = {
  name: "Muhammad Alfredo",
  role: "Mahasiswa S1 Informatika • Web & Visual Enthusiast",
  motto: "Membangun web kreatif dengan nuansa Minecraft & Roblox yang hidup.",
  avatar: "assets/profile-alfredo.jpeg",
  hobbies: [
    {
      id: "modif-motor",
      badge: "ITEM • touring",
      title: "touring",
      image: "assets/hobby-motor.jpeg",
      note: "Menikmati suasana kota orang dengan nuansa yang berbeda denngan kota sendiri itu adalah kenikmatan yang wajib disyukuri."
    },
    {
      id: "menggambar",
      badge: "ITEM • MENGGAMBAR",
      title: "Menggambar & Visual Sketch",
      image: "assets/hobby-mikasa.jpeg",
      note: "Menuangkan ide, karakter, dan konsep visual ke dalam bentuk gambar dan sketsa."
    }
  ],
  favoriteFood: {
    id: "nasi-goreng",
    badge: "FOOD • MAKANAN FAVORIT",
    title: "Nasi Goreng",
    image: "assets/nasi-goreng.jpeg",
    note: "Makanan favorit utama Alfredo—gurih, praktis, dan selalu pas kapan saja."
  }
};

// ==========================================
// DATA RIWAYAT PENDIDIKAN + GOOGLE MAPS
// ==========================================
const EDUCATION_DATA = [
  {
    id: "kuliah",
    level: "kuliah",
    badge: "S1 INFORMATIKA • KAMPUS",
    title: "Universitas Gunadarma",
    period: "2026 – Sekarang",
    address: "Jl. Margonda Raya No. 100, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat 16424",
    image: "assets/gunadarma.jpeg",
    note: "Menempuh pendidikan S1 Informatika dengan fokus pada pengembangan web, algoritma, dan aplikasi interaktif."
  },
  {
    id: "sma",
    level: "sma",
    badge: "SMA • LULUSAN 2026",
    title: "SMA Perguruan Rakyat 1 Jakarta",
    period: "Lulusan 2026",
    address: "Jl. Yon Zikon 14, RT. 04/RW. 06, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12640",
    image: "assets/smaypr.jpeg",
    note: "Menyelesaikan pendidikan menengah atas di Jakarta Selatan."
  },
  {
    id: "smp",
    level: "smp",
    badge: "SMP • LULUSAN 2023",
    title: "SMP Negeri 254 Jakarta",
    period: "Lulusan 2023",
    address: "Jl. Gandaria V No. 4, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
    image: "assets/smpn254.jpeg",
    note: "Menempuh pendidikan menengah pertama di kawasan Jagakarsa, Jakarta Selatan."
  },
  {
    id: "sd",
    level: "sd",
    badge: "SD • LULUSAN 2020",
    title: "SDN Jagakarsa 05 Pagi",
    period: "Lulusan 2020",
    address: "Jl. Sirsak No. 67, RT. 001/RW. 002, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
    image: "assets/sdn05.jpeg",
    note: "Pendidikan dasar di SDN Jagakarsa 05 Pagi, Jakarta Selatan."
  }
];

// ==========================================
// DATA KUESIONER / PERTANYAAN UMUM
// ==========================================
const QUESTIONNAIRE_ITEMS = [
  {
    id: "q1",
    question: "1. Waktu paling produktif untuk belajar atau ngoding?",
    options: [
      { label: "Pagi hari (segar & fokus)", tag: "Early Bird", points: 25 },
      { label: "Sore menjelang malam", tag: "Dusk Builder", points: 20 },
      { label: "Malam hari (tenang & minim gangguan)", tag: "Night Owl", points: 25 }
    ]
  },
  {
    id: "q2",
    question: "2. Gaya recharge favorit setelah aktivitas padat?",
    options: [
      { label: "touring/ jalan santai menikmati suasana", tag: "Road & Vibe", points: 25 },
      { label: "Menggambar / bikin sketsa & desain", tag: "Visual Mind", points: 25 },
      { label: "Makan nasi goreng & rebahan sebentar", tag: "Comfort First", points: 20 }
    ]
  },
  {
    id: "q3",
    question: "3. Pola tidur & pemulihan tubuh dalam beberapa hari terakhir?",
    options: [
      { label: "Cukup (7–8 jam per malam)", tag: "Well Rested", points: 30 },
      { label: "Sedang (5–6 jam per malam)", tag: "Moderate Rest", points: 20 },
      { label: "Kurang tidur / sering begadang", tag: "Needs Recovery", points: 10 }
    ]
  },
  {
    id: "q4",
    question: "4. Cara paling cepat memahami materi atau fitur baru?",
    options: [
      { label: "Langsung praktik & coba-coba sendiri", tag: "Hands-On", points: 25 },
      { label: "Lihat contoh visual / alur kerja", tag: "Visual Learner", points: 20 },
      { label: "Baca ringkasan poin penting dulu", tag: "Structured", points: 20 }
    ]
  }
];

// ==========================================
// HELPER GOOGLE MAPS & ESCAPE HTML
// ==========================================
function getGoogleMapsSearchUrl(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || "")}`;
}

function getGoogleMapsDirectionsUrl(address) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address || "")}`;
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

// ==========================================
// EFEK SUARA ALA MINECRAFT (WEB AUDIO API)
// ==========================================
let mcSoundOn = true;
let mcAudioCtx = null;

function getMcAudio() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!mcAudioCtx) mcAudioCtx = new Ctx();
  if (mcAudioCtx.state === "suspended") mcAudioCtx.resume().catch(() => {});
  return mcAudioCtx;
}

function playMinecraftClick(type = "click") {
  if (!mcSoundOn) return;
  try {
    const ctx = getMcAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === "pop") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.075);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === "orb") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(880, now + 0.055);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else {
      // Suara ketukan blok/tombol ala Minecraft
      osc.type = "square";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.045);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    }
  } catch {
    // Abaikan jika browser memblokir audio
  }
}

// ==========================================
// EFEK JATUH ELEMEN ROBLOX (ROBUX / GEM / COIN)
// ==========================================
function spawnRobloxDropBurst(count = 14) {
  const container = document.getElementById("roblox-drop-layer");
  if (!container) return;
  const glyphs = ["R$", "💎", "🪙", "🟩", "⚡"];

  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "rbx-falling-token";
    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    const startX = 6 + Math.random() * 88;
    const drift = (Math.random() - 0.5) * 110;
    const dur = 1.15 + Math.random() * 0.9;
    const delay = Math.random() * 0.25;
    const rot = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 320);

    el.style.left = `${startX}%`;
    el.style.setProperty("--rbx-drift", `${drift}px`);
    el.style.setProperty("--rbx-rot", `${rot}deg`);
    el.style.animation = `rbxDropAnim ${dur}s cubic-bezier(0.22, 0.8, 0.36, 1) ${delay}s forwards`;
    container.appendChild(el);

    setTimeout(() => el.remove(), (dur + delay) * 1000 + 80);
  }
}

// ==========================================
// TEMA MINECRAFT + ELEMEN ROBLOX + ANIMASI OPEN
// ==========================================
function injectMinecraftRobloxStyles() {
  if (document.getElementById("mc-rbx-theme-style")) return;
  const style = document.createElement("style");
  style.id = "mc-rbx-theme-style";
  style.textContent = `
    :root {
      --mc-bg: #121214;
      --mc-panel: #1d1d22;
      --mc-slot: #282830;
      --mc-grass: #5da636;
      --mc-grass-dark: #3b7320;
      --mc-diamond: #4be8dc;
      --mc-gold: #ffd23f;
      --mc-rbx-green: #00b06f;
      --mc-text: #f7f7fa;
      --mc-muted: #c2c2cf;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body.mc-rbx-body {
      margin: 0;
      font-family: "Trebuchet MS", "Segoe UI", sans-serif;
      color: var(--mc-text);
      background:
        linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        radial-gradient(circle at top, rgba(93, 166, 54, 0.16), transparent 48%),
        #101013;
      background-size: 32px 32px, 32px 32px, 100% 100%, 100% 100%;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* ANIMASI GERBANG / BLOK PEMBUKA (OPEN) */
    .mc-open-gate {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: grid;
      grid-template-rows: 1fr 1fr;
      pointer-events: none;
    }

    .mc-gate-half {
      background: #17171c;
      border-bottom: 4px solid var(--mc-grass);
      transition: transform 0.85s cubic-bezier(0.75, 0, 0.25, 1);
    }

    .mc-gate-half.top {
      border-bottom: 4px solid var(--mc-grass);
    }

    .mc-gate-half.bottom {
      border-top: 4px solid var(--mc-diamond);
      border-bottom: none;
    }

    .mc-gate-badge {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) scale(1);
      z-index: 10001;
      padding: 12px 22px;
      background: #23232b;
      border: 3px solid var(--mc-diamond);
      box-shadow: 0 0 0 3px #0c0c0f, 0 12px 28px rgba(0, 0, 0, 0.65);
      color: #fff;
      font-weight: 800;
      letter-spacing: 0.08em;
      font-size: 0.9rem;
      pointer-events: none;
      transition: opacity 0.4s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }

    body.mc-is-open .mc-gate-half.top {
      transform: translateY(-100%);
    }

    body.mc-is-open .mc-gate-half.bottom {
      transform: translateY(100%);
    }

    body.mc-is-open .mc-gate-badge {
      opacity: 0;
      transform: translate(-50%, -50%) scale(1.15);
    }

    /* LAYER JATUH ELEMEN ROBLOX */
    #roblox-drop-layer {
      position: fixed;
      inset: 0;
      z-index: 9995;
      pointer-events: none;
      overflow: hidden;
    }

    .rbx-falling-token {
      position: fixed;
      top: -40px;
      padding: 4px 8px;
      border-radius: 8px;
      background: rgba(24, 24, 30, 0.92);
      border: 2px solid var(--mc-rbx-green);
      box-shadow: 0 0 14px rgba(0, 176, 111, 0.45);
      color: #7dffbe;
      font-weight: 900;
      font-size: 0.95rem;
      user-select: none;
    }

    @keyframes rbxDropAnim {
      0% {
        opacity: 1;
        transform: translate3d(0, -20px, 0) rotate(0deg) scale(0.95);
      }
      85% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translate3d(var(--rbx-drift, 0px), 102vh, 0) rotate(var(--rbx-rot, 180deg)) scale(1.08);
      }
    }

    .mc-container {
      width: 100%;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 18px;
    }

    /* TOPBAR GAYA BLOCK / HOTBAR */
    .mc-topbar {
      position: sticky;
      top: 0;
      z-index: 80;
      background: rgba(20, 20, 25, 0.94);
      backdrop-filter: blur(8px);
      border-bottom: 4px solid var(--mc-grass);
      box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
    }

    .mc-topbar-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 0;
    }

    .mc-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: #fff;
      font-weight: 900;
      letter-spacing: 0.04em;
      font-size: 1rem;
    }

    .mc-grass-cube {
      width: 34px;
      height: 34px;
      border: 2px solid #0e0e11;
      box-shadow: inset 0 8px 0 var(--mc-grass), inset 0 11px 0 var(--mc-grass-dark), inset 0 -26px 0 #6e472b;
      display: inline-block;
    }

    .mc-nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .mc-nav a {
      text-decoration: none;
      color: var(--mc-muted);
      font-size: 0.86rem;
      font-weight: 700;
      padding: 7px 11px;
      background: var(--mc-slot);
      border: 2px solid #3f3f4d;
      box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.08);
      transition: transform 0.14s ease, border-color 0.14s ease, color 0.14s ease;
    }

    .mc-nav a:hover {
      transform: translateY(-2px);
      border-color: var(--mc-diamond);
      color: #fff;
    }

    /* HERO + FOTO PROFIL + HOBI + MAKANAN FAVORIT */
    .mc-hero {
      padding: 28px 0 14px;
    }

    .mc-hero-box {
      background: var(--mc-panel);
      border: 3px solid #454554;
      box-shadow: 0 0 0 3px #0d0d10, 0 18px 40px rgba(0, 0, 0, 0.55);
      padding: 24px;
      position: relative;
      overflow: hidden;
    }

    .mc-hero-box::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 6px;
      background: linear-gradient(90deg, var(--mc-grass), var(--mc-diamond), var(--mc-gold), var(--mc-rbx-green));
    }

    .mc-hero-top {
      display: grid;
      grid-template-columns: 165px minmax(0, 1fr);
      gap: 22px;
      align-items: center;
      margin-bottom: 20px;
    }

    @media (max-width: 680px) {
      .mc-hero-top {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .mc-avatar-frame {
        margin: 0 auto;
      }
      .mc-hero-actions {
        justify-content: center;
      }
    }

    .mc-avatar-frame {
      width: 160px;
      height: 160px;
      background: var(--mc-slot);
      border: 3px solid var(--mc-diamond);
      box-shadow: 0 0 0 3px #0d0d10, 0 10px 24px rgba(0, 0, 0, 0.5);
      overflow: hidden;
      cursor: pointer;
      position: relative;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease;
    }

    .mc-avatar-frame:hover {
      transform: scale(1.03);
      border-color: var(--mc-gold);
    }

    .mc-avatar-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mc-img-placeholder {
      width: 100%;
      height: 100%;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 10px;
      font-size: 0.78rem;
      color: var(--mc-muted);
      background: repeating-linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.02),
        rgba(255, 255, 255, 0.02) 10px,
        rgba(0, 0, 0, 0.14) 10px,
        rgba(0, 0, 0, 0.14) 20px
      );
    }

    .mc-tag {
      display: inline-block;
      padding: 4px 10px;
      background: rgba(75, 232, 220, 0.14);
      border: 2px solid var(--mc-diamond);
      color: var(--mc-diamond);
      font-size: 0.75rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      margin-bottom: 8px;
    }

    .mc-hero-name {
      margin: 0 0 6px;
      font-size: clamp(1.7rem, 3.8vw, 2.5rem);
      font-weight: 900;
      color: #fff;
    }

    .mc-hero-sub {
      margin: 0 0 14px;
      color: var(--mc-muted);
      font-size: 0.96rem;
      line-height: 1.55;
    }

    .mc-hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    /* KARTU RINGKAS HOBI & MAKANAN FAVORIT DI DEKAT PROFIL */
    .mc-quick-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 12px;
    }

    .mc-quick-slot {
      background: var(--mc-slot);
      border: 2px solid #3d3d4b;
      box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.07);
      padding: 14px 16px;
      cursor: pointer;
      transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease;
    }

    .mc-quick-slot:hover {
      transform: translateY(-3px);
      border-color: var(--mc-gold);
    }

    .mc-quick-label {
      display: block;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--mc-gold);
      margin-bottom: 5px;
    }

    .mc-quick-title {
      margin: 0 0 4px;
      font-size: 1rem;
      font-weight: 800;
      color: #fff;
    }

    .mc-quick-desc {
      margin: 0;
      font-size: 0.84rem;
      color: var(--mc-muted);
      line-height: 1.42;
    }

    /* SECTION UMUM */
    .mc-section {
      padding: 26px 0;
    }

    .mc-section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 16px;
      padding-bottom: 10px;
      border-bottom: 3px solid #353542;
    }

    .mc-section-title {
      margin: 0;
      font-size: 1.38rem;
      font-weight: 900;
      color: #fff;
    }

    .mc-section-sub {
      margin: 4px 0 0;
      font-size: 0.88rem;
      color: var(--mc-muted);
    }

    /* KARTU GALERI DENGAN SLOT IMAGE SELALU TERSEDIA */
    .mc-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(275px, 1fr));
      gap: 16px;
    }

    .mc-card {
      background: var(--mc-panel);
      border: 3px solid #3f3f4d;
      box-shadow: 0 0 0 2px #0d0d10, 0 12px 26px rgba(0, 0, 0, 0.42);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease;
    }

    .mc-card:hover {
      transform: translateY(-4px);
      border-color: var(--mc-diamond);
    }

    .mc-card-img-wrap {
      width: 100%;
      height: 195px;
      background: var(--mc-slot);
      border-bottom: 3px solid #353542;
      overflow: hidden;
      cursor: pointer;
      position: relative;
    }

    .mc-card-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.3s ease;
    }

    .mc-card:hover .mc-card-img-wrap img {
      transform: scale(1.04);
    }

    .mc-card-body {
      padding: 15px 16px 17px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      flex: 1;
    }

    .mc-badge {
      display: inline-block;
      width: fit-content;
      padding: 3px 9px;
      background: rgba(93, 166, 54, 0.18);
      border: 1.5px solid var(--mc-grass);
      color: #9be870;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.04em;
    }

    .mc-card-title {
      margin: 0;
      font-size: 1.08rem;
      font-weight: 800;
      color: #fff;
    }

    .mc-card-text {
      margin: 0;
      font-size: 0.88rem;
      color: var(--mc-muted);
      line-height: 1.48;
      flex: 1;
    }

    /* TOMBOL & FILTER GAYA BLOCK */
    .mc-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 13px;
      background: var(--mc-slot);
      border: 2px solid #555568;
      box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.1), 0 3px 0 #0d0d10;
      color: #fff;
      font-size: 0.84rem;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.12s ease, border-color 0.14s ease, background 0.14s ease;
    }

    .mc-btn:hover {
      transform: translateY(-2px);
      border-color: var(--mc-diamond);
    }

    .mc-btn:active {
      transform: translateY(1px);
    }

    .mc-btn-grass {
      background: var(--mc-grass-dark);
      border-color: #7cd44c;
      color: #fff;
    }

    .mc-btn-rbx {
      background: #0d6e47;
      border-color: #36e89d;
      color: #e9fff5;
    }

    .mc-btn-maps {
      background: #1d5c3c;
      border-color: #5ee69f;
      color: #fff;
    }

    .mc-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .mc-filter-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }

    .mc-filter-btn {
      appearance: none;
      padding: 7px 13px;
      background: var(--mc-slot);
      border: 2px solid #434352;
      color: var(--mc-muted);
      font-size: 0.83rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.14s ease;
    }

    .mc-filter-btn.active,
    .mc-filter-btn:hover {
      background: var(--mc-grass);
      border-color: #9be870;
      color: #0e1709;
    }

    /* FITUR KESEHATAN & KUESIONER */
    .mc-tool-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }

    .mc-tab-btn {
      appearance: none;
      padding: 9px 15px;
      background: var(--mc-slot);
      border: 2px solid #464657;
      color: var(--mc-muted);
      font-size: 0.86rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .mc-tab-btn.active {
      background: #1e4d49;
      border-color: var(--mc-diamond);
      color: #fff;
    }

    .mc-tool-panel {
      display: none;
      background: var(--mc-panel);
      border: 3px solid #414150;
      box-shadow: 0 0 0 2px #0d0d10;
      padding: 20px;
      animation: mcFadeIn 0.24s ease;
    }

    .mc-tool-panel.active {
      display: block;
    }

    @keyframes mcFadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .mc-form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
      gap: 12px;
      margin-bottom: 14px;
    }

    .mc-field label {
      display: block;
      font-size: 0.8rem;
      font-weight: 800;
      color: var(--mc-gold);
      margin-bottom: 5px;
    }

    .mc-input, .mc-select {
      width: 100%;
      padding: 9px 11px;
      background: #121216;
      border: 2px solid #444455;
      color: #fff;
      font-size: 0.9rem;
      outline: none;
    }

    .mc-input:focus, .mc-select:focus {
      border-color: var(--mc-diamond);
    }

    .mc-result-box {
      margin-top: 14px;
      padding: 14px 16px;
      background: #141419;
      border: 2px solid #464657;
    }

    .mc-meter-track {
      width: 100%;
      height: 12px;
      background: #25252e;
      border: 2px solid #494959;
      margin: 9px 0 7px;
      overflow: hidden;
    }

    .mc-meter-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #5da636, #ffd23f, #ff5e5e);
      transition: width 0.45s ease;
    }

    .mc-quiz-card {
      padding: 13px 15px;
      background: #15151b;
      border: 2px solid #353543;
      margin-bottom: 10px;
    }

    .mc-quiz-opts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 8px;
      margin-top: 9px;
    }

    .mc-opt-btn {
      appearance: none;
      text-align: left;
      padding: 9px 11px;
      background: var(--mc-slot);
      border: 2px solid #424252;
      color: #fff;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
    }

    .mc-opt-btn.selected {
      background: #224722;
      border-color: #9be870;
      color: #e8ffd9;
    }

    /* SCROLL REVEAL */
    .mc-reveal {
      opacity: 0;
      transform: translateY(14px);
      transition: opacity 0.48s ease, transform 0.48s ease;
    }

    .mc-reveal.shown {
      opacity: 1;
      transform: translateY(0);
    }

    /* MODAL */
    .mc-modal {
      position: fixed;
      inset: 0;
      z-index: 9998;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(6, 6, 8, 0.84);
      backdrop-filter: blur(4px);
    }

    .mc-modal.open {
      display: flex;
      animation: mcFadeIn 0.2s ease;
    }

    .mc-modal-card {
      width: 100%;
      max-width: 680px;
      background: var(--mc-panel);
      border: 3px solid var(--mc-diamond);
      box-shadow: 0 0 0 3px #0c0c0f, 0 24px 60px rgba(0, 0, 0, 0.7);
      padding: 18px;
      color: #fff;
    }

    .mc-modal-img {
      width: 100%;
      max-height: 55vh;
      object-fit: contain;
      background: #101014;
      border: 2px solid #3c3c4b;
      margin-bottom: 10px;
      display: block;
    }

    .mc-footer {
      margin-top: 28px;
      padding: 20px 0 30px;
      border-top: 3px solid #32323f;
      text-align: center;
      color: var(--mc-muted);
      font-size: 0.84rem;
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// RENDER HALAMAN UTAMA (FOTO PROFIL + HOBI + FAVORIT + FITUR + PENDIDIKAN)
// ==========================================
function buildMinecraftRobloxSite() {
  injectMinecraftRobloxStyles();
  document.body.classList.add("mc-rbx-body");

  const personalCards = [...ALFREDO_PROFILE.hobbies, ALFREDO_PROFILE.favoriteFood];

  document.body.innerHTML = `
    <!-- LAYER JATUH ELEMEN ROBLOX -->
    <div id="roblox-drop-layer" aria-hidden="true"></div>

    <!-- ANIMASI PEMBUKA HALAMAN (OPEN) -->
    <div class="mc-open-gate" aria-hidden="true">
      <div class="mc-gate-half top"></div>
      <div class="mc-gate-half bottom"></div>
    </div>
    <div class="mc-gate-badge" aria-hidden="true">⛏️ ALFREDO • CRAFT &amp; ROBLOX MODE</div>

    <header class="mc-topbar">
      <div class="mc-container mc-topbar-inner">
        <a href="#profil" class="mc-brand">
          <span class="mc-grass-cube" aria-hidden="true"></span>
          <span>ALFREDO.CRAFT</span>
        </a>
        <nav class="mc-nav" aria-label="Navigasi Utama">
          <a href="#profil">Profil</a>
          <a href="#hobi-favorit">Hobi &amp; Favorit</a>
          <a href="#fitur-tambahan">Kesehatan &amp; Kuesioner</a>
          <a href="#pendidikan">Pendidikan &amp; Maps</a>
          <button type="button" id="mc-btn-rbx-drop" class="mc-btn mc-btn-rbx">💎 Roblox Drop</button>
          <button type="button" id="mc-btn-sound" class="mc-btn mc-btn-grass">🔊 MC Sound: ON</button>
        </nav>
      </div>
    </header>

    <main class="mc-container">
      <!-- HERO + FOTO PROFIL + HOBI & MAKANAN FAVORIT -->
      <section id="profil" class="mc-hero mc-reveal">
        <div class="mc-hero-box">
          <div class="mc-hero-top">
            <div class="mc-avatar-frame" id="mc-avatar-trigger" title="Klik untuk melihat foto profil">
              <img
                src="${escapeHtml(ALFREDO_PROFILE.avatar)}"
                alt="Foto Profil ${escapeHtml(ALFREDO_PROFILE.name)}"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <div class="mc-img-placeholder">
                <strong>Foto Profil</strong>
                <span>Taruh di <code>${escapeHtml(ALFREDO_PROFILE.avatar)}</code></span>
              </div>
            </div>

            <div>
              <span class="mc-tag">⛏️ MINECRAFT &amp; ROBLOX EDITION</span>
              <h1 class="mc-hero-name">${escapeHtml(ALFREDO_PROFILE.name)}</h1>
              <p class="mc-hero-sub">
                ${escapeHtml(ALFREDO_PROFILE.role)} — ${escapeHtml(ALFREDO_PROFILE.motto)}
              </p>
              <div class="mc-hero-actions">
                <button type="button" id="mc-btn-preview-avatar" class="mc-btn">🖼️ Lihat Foto Profil</button>
                <button type="button" id="mc-btn-burst-2" class="mc-btn mc-btn-rbx">🪙 Lempar Robux &amp; Gem</button>
              </div>
            </div>
          </div>

          <!-- HOBI (TOURING/MODIF MOTOR & MENGGAMBAR) + MAKANAN FAVORIT (NASI GORENG) DI DEKAT PROFIL -->
          <div class="mc-quick-grid">
            <div class="mc-quick-slot" data-jump-personal="TOURING">
              <span class="mc-quick-label">🏍️ HOBI • TOURING &amp; TOURING</span>
              <p class="mc-quick-title">touring &amp; Modifikasi Motor</p>
              <p class="mc-quick-desc">Menyukai suasana kota orang dengan nuansa yang berbeda denngan kota sendiri itu adalah kenikmatan yang wajib disyukuri.</p>
            </div>
            <div class="mc-quick-slot" data-jump-personal="menggambar">
              <span class="mc-quick-label">🎨 HOBI • MENGGAMBAR</span>
              <p class="mc-quick-title">Menggambar &amp; Visual Sketch</p>
              <p class="mc-quick-desc">Menuangkan ide, karakter, dan coretan visual ke dalam gambar.</p>
            </div>
            <div class="mc-quick-slot" data-jump-personal="nasi-goreng">
              <span class="mc-quick-label">🍛 MAKANAN FAVORIT</span>
              <p class="mc-quick-title">${escapeHtml(ALFREDO_PROFILE.favoriteFood.title)}</p>
              <p class="mc-quick-desc">${escapeHtml(ALFREDO_PROFILE.favoriteFood.note)}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- DETAIL HOBI & MAKANAN FAVORIT (DENGAN SLOT IMAGE TETAP ADA) -->
      <section id="hobi-favorit" class="mc-section mc-reveal">
        <div class="mc-section-head">
          <div>
            <h2 class="mc-section-title">Hobi &amp; Makanan Favorit Alfredo</h2>
            <p class="mc-section-sub">Slot gambar siap diisi asetmu di folder <code>assets/</code> dan bisa diklik untuk diperbesar.</p>
          </div>
        </div>
        <div id="mc-personal-grid" class="mc-cards-grid"></div>
      </section>

      <!-- FITUR TAMBAHAN: IDEAL TB/BB, DETAK JANTUNG (BPM), & KUESIONER UMUM -->
      <section id="fitur-tambahan" class="mc-section mc-reveal">
        <div class="mc-section-head">
          <div>
            <h2 class="mc-section-title">Fitur Cek Kesehatan &amp; Kuesioner</h2>
            <p class="mc-section-sub">Hitung berat badan ideal, cek detak jantung (BPM), dan isi kuesioner pertanyaan umum.</p>
          </div>
        </div>

        <div class="mc-tool-tabs" role="tablist" aria-label="Pilih Fitur">
          <button type="button" class="mc-tab-btn active" data-tool="bmi">⚖️ Cek Ideal TB &amp; BB</button>
          <button type="button" class="mc-tab-btn" data-tool="bpm">💓 Detak Jantung (BPM)</button>
          <button type="button" class="mc-tab-btn" data-tool="quiz">📝 Kuesioner Umum</button>
        </div>

        <!-- FITUR 1: IDEAL TINGGI & BERAT BADAN -->
        <div id="tool-bmi" class="mc-tool-panel active">
          <h3 style="margin:0 0 6px;color:#fff;">Cek Ideal Tinggi Badan &amp; Berat Badan</h3>
          <p class="mc-section-sub" style="margin-bottom:12px;">
            Masukkan tinggi badan (cm) dan berat badan (kg) untuk melihat posisi BMI dan perkiraan berat ideal.
          </p>
          <div class="mc-form-grid">
            <div class="mc-field">
              <label for="bmi-height">Tinggi Badan (cm)</label>
              <input type="number" id="bmi-height" class="mc-input" min="100" max="240" value="170" />
            </div>
            <div class="mc-field">
              <label for="bmi-weight">Berat Badan (kg)</label>
              <input type="number" id="bmi-weight" class="mc-input" min="25" max="250" value="62" />
            </div>
            <div class="mc-field">
              <label for="bmi-gender">Gender (Broca)</label>
              <select id="bmi-gender" class="mc-select">
                <option value="male">Laki-laki</option>
                <option value="female">Perempuan</option>
              </select>
            </div>
          </div>
          <button type="button" id="btn-calc-bmi" class="mc-btn mc-btn-grass">⚖️ Hitung Ideal</button>

          <div id="bmi-result" class="mc-result-box">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
              <div>
                <div style="font-size:0.76rem;color:#ffd23f;font-weight:800;">HASIL</div>
                <div id="bmi-summary-text" style="font-size:1rem;font-weight:800;margin-top:2px;">-</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:0.76rem;color:#c2c2cf;">BMI</div>
                <div id="bmi-score-text" style="font-size:1.2rem;font-weight:900;color:#4be8dc;">-</div>
              </div>
            </div>
            <div class="mc-meter-track">
              <div id="bmi-meter-fill" class="mc-meter-fill"></div>
            </div>
            <div id="bmi-detail-text" style="font-size:0.86rem;color:#c2c2cf;line-height:1.45;"></div>
          </div>
        </div>

        <!-- FITUR 2: DETAK JANTUNG (BPM) -->
        <div id="tool-bpm" class="mc-tool-panel">
          <h3 style="margin:0 0 6px;color:#fff;">Cek Detak Jantung (BPM) &amp; Tap Denyut</h3>
          <p class="mc-section-sub" style="margin-bottom:12px;">
            Hitung zona BPM berdasarkan usia &amp; kondisi, atau ketuk tombol <strong>Ketuk Denyut</strong> mengikuti nadimu.
          </p>
          <div class="mc-form-grid">
            <div class="mc-field">
              <label for="bpm-age">Usia (Tahun)</label>
              <input type="number" id="bpm-age" class="mc-input" min="10" max="100" value="19" />
            </div>
            <div class="mc-field">
              <label for="bpm-activity">Kondisi Aktivitas</label>
              <select id="bpm-activity" class="mc-select">
                <option value="rest">Istirahat / Santai</option>
                <option value="light">Ringan / Jalan</option>
                <option value="moderate">Sedang / Aerobik</option>
                <option value="vigorous">Intens / Keras</option>
              </select>
            </div>
          </div>
          <div class="mc-actions">
            <button type="button" id="btn-calc-bpm" class="mc-btn mc-btn-grass">💓 Hitung Zona BPM</button>
            <button type="button" id="btn-tap-bpm" class="mc-btn mc-btn-rbx">👆 Ketuk Denyut</button>
            <button type="button" id="btn-reset-bpm" class="mc-btn">Reset Ketukan</button>
          </div>
          <div id="bpm-result" class="mc-result-box">
            <div id="bpm-zone-headline" style="font-size:1rem;font-weight:800;color:#ffd23f;">-</div>
            <p id="bpm-zone-desc" style="margin:5px 0 0;font-size:0.86rem;color:#c2c2cf;line-height:1.45;"></p>
            <p id="bpm-tap-readout" style="margin:7px 0 0;font-size:0.86rem;color:#fff;"></p>
          </div>
        </div>

        <!-- FITUR 3: KUESIONER UMUM -->
        <div id="tool-quiz" class="mc-tool-panel">
          <h3 style="margin:0 0 6px;color:#fff;">Kuesioner Pertanyaan Umum</h3>
          <p class="mc-section-sub" style="margin-bottom:12px;">
            Pilih jawaban yang paling sesuai untuk melihat ringkasan kebiasaan &amp; ritme harianmu.
          </p>
          <div id="mc-quiz-list"></div>
          <div class="mc-actions">
            <button type="button" id="btn-submit-quiz" class="mc-btn mc-btn-grass">📜 Cek Hasil Kuesioner</button>
            <button type="button" id="btn-reset-quiz" class="mc-btn">Reset</button>
          </div>
          <div id="quiz-result-box" class="mc-result-box" style="display:none;">
            <div id="quiz-result-title" style="font-size:1rem;font-weight:800;color:#ffd23f;"></div>
            <p id="quiz-result-desc" style="margin:5px 0 0;font-size:0.86rem;color:#c2c2cf;line-height:1.45;"></p>
          </div>
        </div>
      </section>

      <!-- RIWAYAT PENDIDIKAN + GOOGLE MAPS (DENGAN SLOT IMAGE TETAP ADA) -->
      <section id="pendidikan" class="mc-section mc-reveal">
        <div class="mc-section-head">
          <div>
            <h2 class="mc-section-title">Riwayat Pendidikan &amp; Google Maps</h2>
            <p class="mc-section-sub">Filter jenjang pendidikan, lihat foto lokasi, dan buka Google Maps.</p>
          </div>
        </div>

        <div class="mc-filter-row" role="tablist" aria-label="Filter Jenjang">
          <button type="button" class="mc-filter-btn active" data-edu-filter="all">Semua</button>
          <button type="button" class="mc-filter-btn" data-edu-filter="kuliah">Kuliah</button>
          <button type="button" class="mc-filter-btn" data-edu-filter="sma">SMA</button>
          <button type="button" class="mc-filter-btn" data-edu-filter="smp">SMP</button>
          <button type="button" class="mc-filter-btn" data-edu-filter="sd">SD</button>
        </div>

        <div id="mc-edu-grid" class="mc-cards-grid"></div>
      </section>
    </main>

    <footer class="mc-footer">
      <div class="mc-container">
        ${escapeHtml(ALFREDO_PROFILE.name)} • Tema Minecraft &amp; Roblox • Semua Slot Aset Gambar Aktif
      </div>
    </footer>

    <!-- MODAL DETAIL & PREVIEW GAMBAR -->
    <div id="mc-modal" class="mc-modal" aria-hidden="true">
      <div class="mc-modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <span id="mc-modal-badge" class="mc-badge">Detail</span>
          <button type="button" id="mc-modal-close" class="mc-btn">✕ Tutup</button>
        </div>
        <img id="mc-modal-img" class="mc-modal-img" src="" alt="" />
        <h3 id="mc-modal-title" style="margin:0 0 6px;font-size:1.15rem;color:#fff;"></h3>
        <p id="mc-modal-sub" style="margin:0 0 6px;font-size:0.84rem;color:#4be8dc;"></p>
        <p id="mc-modal-desc" style="margin:0;font-size:0.9rem;color:#c2c2cf;line-height:1.5;"></p>
        <div id="mc-modal-extra" class="mc-actions"></div>
      </div>
    </div>
  `;

  // Animasi buka tirai saat halaman dimuat
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.body.classList.add("mc-is-open");
      playMinecraftClick("pop");
    }, 180);
  });

  // Tombol suara & efek jatuh Robux
  const soundBtn = document.getElementById("mc-btn-sound");
  soundBtn?.addEventListener("click", () => {
    mcSoundOn = !mcSoundOn;
    soundBtn.textContent = mcSoundOn ? "🔊 MC Sound: ON" : "🔇 MC Sound: OFF";
    if (mcSoundOn) playMinecraftClick("orb");
  });

  const triggerRbx = () => {
    playMinecraftClick("orb");
    spawnRobloxDropBurst(16);
  };
  document.getElementById("mc-btn-rbx-drop")?.addEventListener("click", triggerRbx);
  document.getElementById("mc-btn-burst-2")?.addEventListener("click", triggerRbx);

  // Efek suara klik umum saat mencet tombol/kartu/link di web
  document.addEventListener("click", (e) => {
    const interactive = e.target.closest("button, a, .mc-quick-slot, .mc-card-img-wrap, .mc-avatar-frame");
    if (interactive && interactive.id !== "mc-btn-rbx-drop" && interactive.id !== "mc-btn-burst-2") {
      playMinecraftClick("click");
    }
  });

  // Preview foto profil
  const openAvatarPreview = () => {
    openMcModal({
      badge: "FOTO PROFIL • ALFREDO",
      image: ALFREDO_PROFILE.avatar,
      title: ALFREDO_PROFILE.name,
      sub: ALFREDO_PROFILE.role,
      desc: `Taruh foto profilmu di ${ALFREDO_PROFILE.avatar} agar tampil di sini.`
    });
  };
  document.getElementById("mc-avatar-trigger")?.addEventListener("click", openAvatarPreview);
  document.getElementById("mc-btn-preview-avatar")?.addEventListener("click", openAvatarPreview);

  // Render kartu hobi & makanan favorit + slot gambar
  const personalGrid = document.getElementById("mc-personal-grid");
  if (personalGrid) {
    personalGrid.innerHTML = personalCards
      .map(
        (item) => `
        <article class="mc-card" id="card-${escapeHtml(item.id)}">
          <div class="mc-card-img-wrap" title="Klik untuk memperbesar gambar">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(item.title)}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="mc-img-placeholder">
              <strong>${escapeHtml(item.title)}</strong>
              <span>Taruh gambar di <code>${escapeHtml(item.image)}</code></span>
            </div>
          </div>
          <div class="mc-card-body">
            <span class="mc-badge">${escapeHtml(item.badge)}</span>
            <h3 class="mc-card-title">${escapeHtml(item.title)}</h3>
            <p class="mc-card-text">${escapeHtml(item.note)}</p>
            <div class="mc-actions">
              <button type="button" class="mc-btn" data-open-personal="${escapeHtml(item.id)}">
                Lihat Gambar
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    personalGrid.querySelectorAll("[data-open-personal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = personalCards.find((it) => it.id === btn.dataset.openPersonal);
        if (found) {
          openMcModal({
            badge: found.badge,
            image: found.image,
            title: found.title,
            desc: found.note
          });
        }
      });
    });

    personalGrid.querySelectorAll(".mc-card-img-wrap").forEach((wrap) => {
      wrap.addEventListener("click", () => {
        const card = wrap.closest(".mc-card");
        const id = card?.id?.replace("card-", "");
        const found = personalCards.find((it) => it.id === id);
        if (found) {
          openMcModal({
            badge: found.badge,
            image: found.image,
            title: found.title,
            desc: found.note
          });
        }
      });
    });
  }

  // Lompat ke kartu hobi/makanan favorit dari slot cepat di dekat profil
  document.querySelectorAll("[data-jump-personal]").forEach((slot) => {
    slot.addEventListener("click", () => {
      const targetCard = document.getElementById(`card-${slot.dataset.jumpPersonal}`);
      targetCard?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // Switch tab fitur (Ideal TB/BB, Detak Jantung, Kuesioner)
  document.querySelectorAll(".mc-tab-btn[data-tool]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const tool = tab.dataset.tool;
      if (!tool) return;
      document.querySelectorAll(".mc-tab-btn[data-tool]").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".mc-tool-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`tool-${tool}`)?.classList.add("active");
    });
  });

  // Render riwayat pendidikan + Google Maps
  renderMcEducation("all");
  document.querySelectorAll("[data-edu-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-edu-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMcEducation(btn.dataset.eduFilter || "all");
    });
  });

  initMcBmi();
  initMcBpm();
  initMcQuiz();
  initMcReveal();
}

// ==========================================
// MODAL PREVIEW & DETAIL
// ==========================================
const mcModal = document.getElementById("mc-modal");

function openMcModal({ badge, image, title, sub = "", desc = "", extraHtml = "" }) {
  if (!mcModal) return;
  const badgeEl = document.getElementById("mc-modal-badge");
  const imgEl = document.getElementById("mc-modal-img");
  const titleEl = document.getElementById("mc-modal-title");
  const subEl = document.getElementById("mc-modal-sub");
  const descEl = document.getElementById("mc-modal-desc");
  const extraEl = document.getElementById("mc-modal-extra");

  if (badgeEl) badgeEl.textContent = badge || "Detail";
  if (imgEl) {
    imgEl.src = image || "";
    imgEl.alt = title || "";
    imgEl.onerror = () => {
      imgEl.alt = "Gambar belum tersedia di folder assets";
    };
  }
  if (titleEl) titleEl.textContent = title || "";
  if (subEl) {
    subEl.textContent = sub;
    subEl.style.display = sub ? "block" : "none";
  }
  if (descEl) descEl.textContent = desc;
  if (extraEl) extraEl.innerHTML = extraHtml;

  mcModal.classList.add("open");
  mcModal.setAttribute("aria-hidden", "false");
}

function closeMcModal() {
  if (!mcModal) return;
  mcModal.classList.remove("open");
  mcModal.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", (e) => {
  if (e.target && (e.target.id === "mc-modal-close" || e.target.id === "mc-modal")) {
    closeMcModal();
  }
});

// ==========================================
// RENDER PENDIDIKAN + GOOGLE MAPS
// ==========================================
function renderMcEducation(filter = "all") {
  const grid = document.getElementById("mc-edu-grid");
  if (!grid) return;

  const list = filter === "all"
    ? EDUCATION_DATA
    : EDUCATION_DATA.filter((item) => item.level === filter);

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="mc-card">
        <div class="mc-card-img-wrap" title="Klik untuk melihat detail">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="mc-img-placeholder">
            <strong>${escapeHtml(item.title)}</strong>
            <span>Taruh di <code>${escapeHtml(item.image)}</code></span>
          </div>
        </div>
        <div class="mc-card-body">
          <span class="mc-badge">${escapeHtml(item.badge)} • ${escapeHtml(item.period)}</span>
          <h3 class="mc-card-title">${escapeHtml(item.title)}</h3>
          <p class="mc-card-text">${escapeHtml(item.address)}</p>
          <div class="mc-actions">
            <button type="button" class="mc-btn" data-mc-edu-detail="${escapeHtml(item.id)}">
              Detail &amp; Salin
            </button>
            <a
              class="mc-btn mc-btn-maps"
              href="${getGoogleMapsSearchUrl(item.address)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 Google Maps
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-mc-edu-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = EDUCATION_DATA.find((d) => d.id === btn.dataset.mcEduDetail);
      if (!target) return;
      openMcModal({
        badge: `${target.badge} • ${target.period}`,
        image: target.image,
        title: target.title,
        sub: target.address,
        desc: target.note,
        extraHtml: `
          <button type="button" class="mc-btn" id="mc-copy-addr">📋 Salin Alamat</button>
          <a
            class="mc-btn mc-btn-maps"
            href="${getGoogleMapsSearchUrl(target.address)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            📍 Buka di Google Maps
          </a>
          <a
            class="mc-btn"
            href="${getGoogleMapsDirectionsUrl(target.address)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            🧭 Petunjuk Arah
          </a>
          <span id="mc-copy-status" style="font-size:0.84rem;color:#4be8dc;align-self:center;"></span>
        `
      });

      document.getElementById("mc-copy-addr")?.addEventListener("click", async () => {
        const st = document.getElementById("mc-copy-status");
        try {
          await navigator.clipboard.writeText(target.address);
          if (st) st.textContent = "Alamat disalin!";
        } catch {
          if (st) st.textContent = "Gagal menyalin.";
        }
      });
    });
  });
}

// ==========================================
// FITUR 1: IDEAL TINGGI & BERAT BADAN
// ==========================================
function initMcBmi() {
  const hEl = document.getElementById("bmi-height");
  const wEl = document.getElementById("bmi-weight");
  const gEl = document.getElementById("bmi-gender");
  const calcBtn = document.getElementById("btn-calc-bmi");

  function runBmi() {
    const hCm = Math.max(100, Math.min(240, Number(hEl?.value) || 170));
    const wKg = Math.max(25, Math.min(250, Number(wEl?.value) || 62));
    const gender = gEl?.value === "female" ? "female" : "male";

    const hM = hCm / 100;
    const bmi = wKg / (hM * hM);
    const broca = gender === "male" ? (hCm - 100) * 0.9 : (hCm - 100) * 0.85;
    const minKg = (18.5 * hM * hM).toFixed(1);
    const maxKg = (24.9 * hM * hM).toFixed(1);

    let status = "Normal / Ideal";
    if (bmi < 18.5) status = "Kurang Berat Badan";
    else if (bmi >= 25 && bmi < 30) status = "Berat Berlebih";
    else if (bmi >= 30) status = "Obesitas";

    const pct = Math.max(6, Math.min(100, ((bmi - 14) / (36 - 14)) * 100));

    const sumEl = document.getElementById("bmi-summary-text");
    const scEl = document.getElementById("bmi-score-text");
    const fillEl = document.getElementById("bmi-meter-fill");
    const detEl = document.getElementById("bmi-detail-text");

    if (sumEl) sumEl.textContent = `${status} • TB ${hCm} cm • BB ${wKg} kg`;
    if (scEl) scEl.textContent = bmi.toFixed(1);
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (detEl) {
      detEl.textContent = `Perkiraan ideal (Broca): ±${broca.toFixed(1)} kg • Rentang sehat umum: ${minKg} – ${maxKg} kg.`;
    }
  }

  calcBtn?.addEventListener("click", runBmi);
  hEl?.addEventListener("input", runBmi);
  wEl?.addEventListener("input", runBmi);
  gEl?.addEventListener("change", runBmi);
  runBmi();
}

// ==========================================
// FITUR 2: DETAK JANTUNG (BPM)
// ==========================================
function initMcBpm() {
  const ageEl = document.getElementById("bpm-age");
  const actEl = document.getElementById("bpm-activity");
  const calcBtn = document.getElementById("btn-calc-bpm");
  const tapBtn = document.getElementById("btn-tap-bpm");
  const resetBtn = document.getElementById("btn-reset-bpm");
  let taps = [];

  function runZone() {
    const age = Math.max(10, Math.min(100, Number(ageEl?.value) || 19));
    const maxHr = 220 - age;
    const act = actEl?.value || "rest";

    let label = "Istirahat (Resting)";
    let low = 60;
    let high = 100;
    let note = "Rentang detak jantung istirahat umum dewasa berada di 60–100 BPM.";

    if (act === "light") {
      label = "Aktivitas Ringan (50%–60% HRmax)";
      low = Math.round(maxHr * 0.5);
      high = Math.round(maxHr * 0.6);
      note = "Cocok untuk gerak santai atau pemanasan.";
    } else if (act === "moderate") {
      label = "Aktivitas Sedang (60%–70% HRmax)";
      low = Math.round(maxHr * 0.6);
      high = Math.round(maxHr * 0.7);
      note = "Zona nyaman untuk menjaga daya tahan tubuh.";
    } else if (act === "vigorous") {
      label = "Aktivitas Intens (70%–85% HRmax)";
      low = Math.round(maxHr * 0.7);
      high = Math.round(maxHr * 0.85);
      note = "Latihan berat; perhatikan pemanasan dan cairan tubuh.";
    }

    const headEl = document.getElementById("bpm-zone-headline");
    const descEl = document.getElementById("bpm-zone-desc");
    if (headEl) headEl.textContent = `${label}: ${low} – ${high} BPM (Est. Maks: ${maxHr} BPM)`;
    if (descEl) descEl.textContent = note;
  }

  function renderTap() {
    const outEl = document.getElementById("bpm-tap-readout");
    if (!outEl) return;
    if (taps.length < 2) {
      outEl.innerHTML = `Ketukan: <strong>${taps.length}</strong> • Rata-rata: <strong>-</strong> BPM (ketuk minimal 2x)`;
      return;
    }
    const diffs = [];
    for (let i = 1; i < taps.length; i++) diffs.push(taps[i] - taps[i - 1]);
    const avgMs = diffs.reduce((a, b) => a + b, 0) / diffs.length;
    const bpm = Math.round(60000 / Math.max(250, avgMs));
    outEl.innerHTML = `Ketukan: <strong>${taps.length}</strong> • Rata-rata: <strong>${bpm} BPM</strong>`;
  }

  calcBtn?.addEventListener("click", runZone);
  ageEl?.addEventListener("input", runZone);
  actEl?.addEventListener("change", runZone);

  tapBtn?.addEventListener("click", () => {
    const now = performance.now();
    if (taps.length && now - taps[taps.length - 1] > 3500) taps = [];
    taps.push(now);
    if (taps.length > 12) taps.shift();
    renderTap();
  });

  resetBtn?.addEventListener("click", () => {
    taps = [];
    renderTap();
  });

  runZone();
  renderTap();
}

// ==========================================
// FITUR 3: KUESIONER UMUM
// ==========================================
function initMcQuiz() {
  const listEl = document.getElementById("mc-quiz-list");
  const submitBtn = document.getElementById("btn-submit-quiz");
  const resetBtn = document.getElementById("btn-reset-quiz");
  const boxEl = document.getElementById("quiz-result-box");
  const titleEl = document.getElementById("quiz-result-title");
  const descEl = document.getElementById("quiz-result-desc");

  if (!listEl) return;
  const chosen = {};

  listEl.innerHTML = QUESTIONNAIRE_ITEMS.map(
    (q) => `
      <div class="mc-quiz-card">
        <div style="font-weight:800;color:#fff;font-size:0.92rem;">${escapeHtml(q.question)}</div>
        <div class="mc-quiz-opts">
          ${q.options
            .map(
              (opt, i) => `
            <button
              type="button"
              class="mc-opt-btn"
              data-qid="${escapeHtml(q.id)}"
              data-opt="${i}"
            >
              ${escapeHtml(opt.label)}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `
  ).join("");

  listEl.querySelectorAll(".mc-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.qid;
      const idx = Number(btn.dataset.opt);
      const q = QUESTIONNAIRE_ITEMS.find((it) => it.id === qid);
      if (!q || !q.options[idx]) return;
      chosen[qid] = q.options[idx];
      listEl.querySelectorAll(`.mc-opt-btn[data-qid="${qid}"]`).forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  submitBtn?.addEventListener("click", () => {
    const picked = Object.values(chosen);
    if (picked.length < QUESTIONNAIRE_ITEMS.length) {
      if (boxEl) boxEl.style.display = "block";
      if (titleEl) titleEl.textContent = "Pilih Semua Jawaban Dulu";
      if (descEl) descEl.textContent = `Terjawab ${picked.length} dari ${QUESTIONNAIRE_ITEMS.length} pertanyaan.`;
      return;
    }
    const pts = picked.reduce((sum, item) => sum + item.points, 0);
    const max = QUESTIONNAIRE_ITEMS.length * 30;
    const tags = picked.map((item) => item.tag).join(" • ");
    if (boxEl) boxEl.style.display = "block";
    if (titleEl) titleEl.textContent = `Skor Kuesioner: ${pts}/${max} Poin`;
    if (descEl) descEl.textContent = `Profil pilihanmu: ${tags}`;
  });

  resetBtn?.addEventListener("click", () => {
    Object.keys(chosen).forEach((k) => delete chosen[k]);
    listEl.querySelectorAll(".mc-opt-btn").forEach((b) => b.classList.remove("selected"));
    if (boxEl) boxEl.style.display = "none";
  });
}

// ==========================================
// SCROLL REVEAL
// ==========================================
function initMcReveal() {
  const els = Array.from(document.querySelectorAll(".mc-reveal"));
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("shown"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );
  els.forEach((el) => {
    io.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      el.classList.add("shown");
    }
  });
}

buildMinecraftRobloxSite();