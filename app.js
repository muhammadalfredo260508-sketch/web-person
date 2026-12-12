// ==========================================
// DATA PROFIL, PENDIDIKAN, HOBI & FAVORIT
// ==========================================
const SITE_DATA = {
  profile: {
    name: "Muhammad Alfredo",
    role: "Mahasiswa S1 Informatika • Kreator Web & Visual — Menyukai suasana ngabers/modif motor, menggambar, dan nasi goreng.",
    avatar: "assets/profile-alfredo.jpg"
  },
  education: [
    {
      id: "kuliah",
      level: "kuliah",
      badge: "S1 INFORMATIKA",
      title: "Universitas Gunadarma",
      period: "2026 – Sekarang",
      address: "Jl. Margonda Raya No. 100, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat 16424",
      image: "assets/gunadarma.jpeg",
      note: "Menempuh pendidikan S1 Informatika dengan fokus pengembangan web modern, algoritma, dan antarmuka interaktif."
    },
    {
      id: "sma",
      level: "sma",
      badge: "SMA",
      title: "SMA Perguruan Rakyat 1 Jakarta",
      period: "Lulusan 2024",
      address: "Jl. Yon Zikon 14, RT. 04/RW. 06, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12640",
      image: "assets/smaypr.jpeg",
      note: "Menyelesaikan pendidikan menengah atas di Jakarta Selatan."
    },
    {
      id: "smp",
      level: "smp",
      badge: "SMP",
      title: "SMP Negeri 254 Jakarta",
      period: "Lulusan 2023",
      address: "Jl. Gandaria V No. 4, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
      image: "assets/smpn254.jpeg",
      note: "Menempuh pendidikan menengah pertama di kawasan Jagakarsa, Jakarta Selatan."
    },
    {
      id: "sd",
      level: "sd",
      badge: "SD",
      title: "SDN Jagakarsa 05 Pagi",
      period: "Lulusan 2020",
      address: "Jl. Sirsak No. 67, RT. 001/RW. 002, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
      image: "assets/sdn05.jpeg",
      note: "Pendidikan dasar di SDN Jagakarsa 05 Pagi, Jakarta Selatan."
    }
  ],
  hobbiesAndFood: [
    {
      id: "modif-motor",
      badge: "HOBI • NGABERS & MODIF MOTOR",
      title: "Ngabers & Modifikasi Motor",
      image: "assets/hobby-motor.jpg",
      note: "Menikmati suasana ngabers serta detail rombakan tampilan dan modifikasi motor."
    },
    {
      id: "menggambar",
      badge: "HOBI • MENGGAMBAR",
      title: "Menggambar",
      image: "assets/hobby-gambar.jpg",
      note: "Menuangkan ide, karakter, dan konsep visual ke dalam gambar."
    },
    {
      id: "nasi-goreng",
      badge: "MAKANAN FAVORIT",
      title: "Nasi Goreng",
      image: "assets/nasi-goreng.jpg",
      note: "Makanan favorit utama Alfredo—gurih, praktis, dan selalu pas."
    }
  ],
  questions: [
    {
      id: "q1",
      q: "1. Waktu paling nyaman untuk belajar atau beraktivitas fokus?",
      opts: [
        { label: "Pagi hari (segar & tenang)", tag: "Pagi Produktif", pts: 25 },
        { label: "Sore hari (santai sambil ngabers/jalan)", tag: "Vibe Sore", pts: 20 },
        { label: "Malam hari (fokus penuh)", tag: "Malam Fokus", pts: 25 }
      ]
    },
    {
      id: "q2",
      q: "2. Cara paling ampuh mengembalikan mood?",
      opts: [
        { label: "Ngabers / lihat-lihat modif motor", tag: "Motor & Jalan", pts: 25 },
        { label: "Menggambar / bikin coretan visual", tag: "Gambar & Kreasi", pts: 25 },
        { label: "Makan nasi goreng hangat", tag: "Nasi Goreng Mood", pts: 20 }
      ]
    },
    {
      id: "q3",
      q: "3. Pola istirahat & tidurmu belakangan ini?",
      opts: [
        { label: "Cukup (7–8 jam)", tag: "Istirahat Cukup", pts: 30 },
        { label: "Cukup lumayan (5–6 jam)", tag: "Istirahat Sedang", pts: 20 },
        { label: "Kurang tidur / sering larut", tag: "Perlu Istirahat", pts: 10 }
      ]
    },
    {
      id: "q4",
      q: "4. Gaya belajar yang paling pas buat kamu?",
      opts: [
        { label: "Langsung praktik & utak-atik", tag: "Praktik Langsung", pts: 25 },
        { label: "Lihat contoh visual / tampilan", tag: "Visual", pts: 20 },
        { label: "Baca poin-poin ringkas", tag: "Ringkas", pts: 20 }
      ]
    }
  ]
};

// ==========================================
// HELPER MAPS & ESCAPE HTML
// ==========================================
function mapsSearchUrl(addr) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr || "")}`;
}

function mapsDirUrl(addr) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr || "")}`;
}

function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

// ==========================================
// EFEK SUARA ALA MINECRAFT (WEB AUDIO)
// ==========================================
let sfxEnabled = true;
let sfxCtx = null;

function ensureSfxCtx() {
  if (typeof window === "undefined") return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sfxCtx) sfxCtx = new AudioCtor();
  if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
  return sfxCtx;
}

function playMcSound(mode = "tap") {
  if (!sfxEnabled) return;
  try {
    const ctx = ensureSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (mode === "drop") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.12);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (mode === "open") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(392, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    } else {
      // Suara ketuk lembut ala blok/ui Minecraft
      osc.type = "triangle";
      osc.frequency.setValueAtTime(610, now);
      osc.frequency.exponentialRampToValueAtTime(250, now + 0.05);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch {
    // Abaikan jika audio diblokir browser
  }
}

// ==========================================
// EFEK JATUH ELEMEN ROBLOX
// ==========================================
function triggerRobloxFall(count = 16) {
  const layer = document.getElementById("roblox-drop-layer");
  if (!layer) return;
  const icons = ["R$", "💎", "🪙", "✨", "🟩"];

  for (let i = 0; i < count; i++) {
    const token = document.createElement("span");
    token.className = "rbx-drop-item";
    token.textContent = icons[Math.floor(Math.random() * icons.length)];

    const leftPct = 5 + Math.random() * 90;
    const sway = (Math.random() - 0.5) * 120;
    const spin = (Math.random() > 0.5 ? 1 : -1) * (160 + Math.random() * 260);
    const dur = 1.25 + Math.random() * 0.95;
    const delay = Math.random() * 0.25;

    token.style.left = `${leftPct}%`;
    token.style.setProperty("--sway", `${sway}px`);
    token.style.setProperty("--spin", `${spin}deg`);
    token.style.animation = `rbxFallSmooth ${dur}s cubic-bezier(0.22, 0.78, 0.36, 1) ${delay}s forwards`;

    layer.appendChild(token);
    setTimeout(() => token.remove(), (dur + delay) * 1000 + 80);
  }
}

// ==========================================
// GAYA UI SMOOTH (MINECRAFT + ROBLOX, TIDAK KAKU)
// ==========================================
function injectSmoothCraftStyles() {
  if (document.getElementById("smooth-craft-style")) return;
  const style = document.createElement("style");
  style.id = "smooth-craft-style";
  style.textContent = `
    :root {
      --bg-dark: #0e1015;
      --surface-1: rgba(23, 26, 35, 0.88);
      --surface-2: rgba(33, 38, 50, 0.94);
      --emerald-mc: #4ec968;
      --emerald-deep: #2b8a44;
      --aqua-mc: #4ce3e8;
      --gold-mc: #ffd15c;
      --rbx-mint: #00c47d;
      --text-main: #f4f6fb;
      --text-dim: #b4bccb;
      --line-soft: rgba(255, 255, 255, 0.11);
      --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
      font-family: "Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif;
      color: var(--text-main);
      background:
        radial-gradient(circle at 18% 8%, rgba(78, 201, 104, 0.14), transparent 42%),
        radial-gradient(circle at 86% 14%, rgba(76, 227, 232, 0.12), transparent 42%),
        linear-gradient(180deg, #0c0e13 0%, #13161f 55%, #0b0d12 100%);
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* ANIMASI PEMBUKA HALAMAN HALUS */
    .smooth-open-backdrop {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(11, 13, 18, 0.96);
      backdrop-filter: blur(10px);
      transition: opacity 0.55s var(--ease-smooth), visibility 0.55s var(--ease-smooth);
    }

    body.site-ready .smooth-open-backdrop {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .smooth-open-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      padding: 24px 32px;
      border-radius: 24px;
      background: rgba(24, 28, 38, 0.92);
      border: 1px solid rgba(78, 201, 104, 0.38);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
      transform: scale(1);
      transition: transform 0.6s var(--ease-smooth);
    }

    body.site-ready .smooth-open-card {
      transform: scale(1.06);
    }

    .smooth-open-cube {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: linear-gradient(180deg, var(--emerald-mc) 0%, var(--emerald-mc) 36%, #7d5233 36%, #5c3b24 100%);
      border: 2px solid rgba(255, 255, 255, 0.25);
      box-shadow: 0 0 24px rgba(78, 201, 104, 0.4);
      animation: cubeFloat 1.2s ease-in-out infinite alternate;
    }

    @keyframes cubeFloat {
      from { transform: translateY(0px) rotate(-3deg); }
      to { transform: translateY(-6px) rotate(3deg); }
    }

    .smooth-open-label {
      font-size: 0.88rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--text-main);
    }

    /* JATUH ELEMEN ROBLOX */
    #roblox-drop-layer {
      position: fixed;
      inset: 0;
      z-index: 9990;
      pointer-events: none;
      overflow: hidden;
    }

    .rbx-drop-item {
      position: fixed;
      top: -36px;
      padding: 5px 9px;
      border-radius: 999px;
      background: rgba(18, 24, 29, 0.9);
      border: 1px solid rgba(0, 196, 125, 0.55);
      box-shadow: 0 8px 20px rgba(0, 196, 125, 0.25);
      color: #84ffcf;
      font-weight: 800;
      font-size: 0.9rem;
    }

    @keyframes rbxFallSmooth {
      0% {
        opacity: 0;
        transform: translate3d(0, -16px, 0) rotate(0deg) scale(0.88);
      }
      15% {
        opacity: 1;
      }
      85% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translate3d(var(--sway, 0px), 102vh, 0) rotate(var(--spin, 180deg)) scale(1.05);
      }
    }

    .smooth-container {
      width: 100%;
      max-width: 1120px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* HEADER SMOOTH GLASS */
    .smooth-header {
      position: sticky;
      top: 0;
      z-index: 70;
      background: rgba(14, 17, 23, 0.78);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--line-soft);
    }

    .smooth-header-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 13px 0;
    }

    .smooth-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: #fff;
      font-weight: 800;
      letter-spacing: 0.04em;
      font-size: 1rem;
    }

    .smooth-brand-icon {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: linear-gradient(180deg, var(--emerald-mc) 0%, var(--emerald-mc) 38%, #7d5233 38%, #5c3b24 100%);
      border: 1px solid rgba(255, 255, 255, 0.25);
      box-shadow: 0 0 14px rgba(78, 201, 104, 0.3);
    }

    .smooth-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .smooth-nav a {
      text-decoration: none;
      color: var(--text-dim);
      font-size: 0.88rem;
      font-weight: 600;
      padding: 7px 12px;
      border-radius: 999px;
      transition: background 0.22s var(--ease-smooth), color 0.22s var(--ease-smooth);
    }

    .smooth-nav a:hover {
      background: rgba(255, 255, 255, 0.07);
      color: #fff;
    }

    .smooth-top-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    /* TOMBOL SMOOTH */
    .s-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 15px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(34, 39, 52, 0.9);
      color: #fff;
      font-size: 0.85rem;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.22s var(--ease-smooth), background 0.22s var(--ease-smooth), border-color 0.22s var(--ease-smooth), box-shadow 0.22s var(--ease-smooth);
    }

    .s-btn:hover {
      transform: translateY(-2px);
      background: rgba(46, 53, 70, 0.96);
      border-color: rgba(76, 227, 232, 0.5);
    }

    .s-btn:active {
      transform: scale(0.97);
    }

    .s-btn-accent {
      background: linear-gradient(135deg, var(--emerald-mc), var(--emerald-deep));
      border-color: rgba(164, 245, 182, 0.45);
      color: #07150b;
    }

    .s-btn-accent:hover {
      box-shadow: 0 8px 22px rgba(78, 201, 104, 0.32);
    }

    .s-btn-rbx {
      background: linear-gradient(135deg, #00c47d, #008c59);
      border-color: rgba(145, 255, 214, 0.45);
      color: #051810;
    }

    .s-btn-rbx:hover {
      box-shadow: 0 8px 22px rgba(0, 196, 125, 0.34);
    }

    .s-btn-maps {
      background: linear-gradient(135deg, #32a86b, #1f7348);
      border-color: rgba(154, 247, 198, 0.4);
      color: #fff;
    }

    /* SECTION SPACING & REVEAL */
    .smooth-section {
      padding: 28px 0;
    }

    .smooth-reveal {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity 0.65s var(--ease-smooth), transform 0.65s var(--ease-smooth);
    }

    .smooth-reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* 1. HERO PROFIL */
    .hero-glass-box {
      border-radius: 24px;
      background: var(--surface-1);
      border: 1px solid var(--line-soft);
      box-shadow: 0 22px 54px rgba(0, 0, 0, 0.38);
      padding: 26px;
    }

    .hero-profile-layout {
      display: grid;
      grid-template-columns: 156px minmax(0, 1fr);
      gap: 24px;
      align-items: center;
      margin-bottom: 20px;
    }

    @media (max-width: 680px) {
      .hero-profile-layout {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .avatar-ring-wrap {
        margin: 0 auto;
      }
      .hero-btn-group {
        justify-content: center;
      }
    }

    .avatar-ring-wrap {
      width: 152px;
      height: 152px;
      border-radius: 26px;
      padding: 4px;
      background: linear-gradient(135deg, var(--emerald-mc), var(--aqua-mc), var(--gold-mc));
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.42);
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.28s var(--ease-smooth), box-shadow 0.28s var(--ease-smooth);
    }

    .avatar-ring-wrap:hover {
      transform: scale(1.04) rotate(1deg);
      box-shadow: 0 18px 38px rgba(76, 227, 232, 0.25);
    }

    .avatar-ring-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 22px;
      display: block;
    }

    .img-slot-fallback {
      width: 100%;
      height: 100%;
      border-radius: 22px;
      background: rgba(18, 21, 29, 0.95);
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 10px;
      font-size: 0.76rem;
      color: var(--text-dim);
      gap: 4px;
    }

    .hero-chip {
      display: inline-block;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(76, 227, 232, 0.12);
      border: 1px solid rgba(76, 227, 232, 0.34);
      color: var(--aqua-mc);
      font-size: 0.76rem;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .hero-title {
      margin: 0 0 6px;
      font-size: clamp(1.75rem, 3.8vw, 2.5rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #fff;
    }

    .hero-subtitle {
      margin: 0 0 14px;
      color: var(--text-dim);
      font-size: 0.96rem;
      line-height: 1.6;
      max-width: 680px;
    }

    .hero-btn-group {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .mini-highlights {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px;
    }

    .mini-tile {
      appearance: none;
      text-align: left;
      padding: 14px 16px;
      border-radius: 18px;
      background: var(--surface-2);
      border: 1px solid var(--line-soft);
      color: var(--text-main);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 3px;
      transition: transform 0.24s var(--ease-smooth), border-color 0.24s var(--ease-smooth), background 0.24s var(--ease-smooth);
    }

    .mini-tile:hover {
      transform: translateY(-3px);
      border-color: rgba(78, 201, 104, 0.5);
      background: rgba(41, 47, 62, 0.96);
    }

    .mini-tile-tag {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      color: var(--gold-mc);
    }

    .mini-tile-title {
      font-size: 0.98rem;
      font-weight: 700;
      color: #fff;
    }

    .mini-tile-sub {
      font-size: 0.82rem;
      color: var(--text-dim);
    }

    /* SECTION HEAD & GRID */
    .sec-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 16px;
    }

    .sec-title {
      margin: 0;
      font-size: 1.42rem;
      font-weight: 800;
      letter-spacing: -0.015em;
      color: #fff;
    }

    .sec-desc {
      margin: 4px 0 0;
      font-size: 0.89rem;
      color: var(--text-dim);
    }

    .filter-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }

    .filter-pill {
      appearance: none;
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid var(--line-soft);
      background: var(--surface-1);
      color: var(--text-dim);
      font-size: 0.83rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s var(--ease-smooth);
    }

    .filter-pill.active,
    .filter-pill:hover {
      background: linear-gradient(135deg, var(--emerald-mc), var(--emerald-deep));
      border-color: rgba(164, 245, 182, 0.5);
      color: #07150b;
    }

    .cards-grid-3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
      gap: 16px;
    }

    .smooth-card {
      border-radius: 20px;
      background: var(--surface-1);
      border: 1px solid var(--line-soft);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.28);
      transition: transform 0.28s var(--ease-smooth), border-color 0.28s var(--ease-smooth), box-shadow 0.28s var(--ease-smooth);
    }

    .smooth-card:hover {
      transform: translateY(-5px);
      border-color: rgba(76, 227, 232, 0.42);
      box-shadow: 0 20px 42px rgba(0, 0, 0, 0.42);
    }

    .card-img-box {
      width: 100%;
      height: 190px;
      background: var(--surface-2);
      border-bottom: 1px solid var(--line-soft);
      overflow: hidden;
      cursor: pointer;
    }

    .card-img-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.4s var(--ease-smooth);
    }

    .smooth-card:hover .card-img-box img {
      transform: scale(1.05);
    }

    .card-content {
      padding: 16px 18px 18px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      flex: 1;
    }

    .s-badge {
      display: inline-block;
      width: fit-content;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(78, 201, 104, 0.14);
      border: 1px solid rgba(78, 201, 104, 0.35);
      color: #8df0a2;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.04em;
    }

    .card-heading {
      margin: 0;
      font-size: 1.08rem;
      font-weight: 800;
      color: #fff;
    }

    .card-copy {
      margin: 0;
      font-size: 0.88rem;
      color: var(--text-dim);
      line-height: 1.5;
      flex: 1;
    }

    .btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    /* FITUR TAMBAHAN */
    .feature-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }

    .feature-tab {
      appearance: none;
      padding: 9px 16px;
      border-radius: 14px;
      border: 1px solid var(--line-soft);
      background: var(--surface-1);
      color: var(--text-dim);
      font-size: 0.86rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.22s var(--ease-smooth);
    }

    .feature-tab.active {
      background: rgba(76, 227, 232, 0.16);
      border-color: rgba(76, 227, 232, 0.55);
      color: #fff;
    }

    .feature-panel {
      display: none;
      border-radius: 22px;
      background: var(--surface-1);
      border: 1px solid var(--line-soft);
      padding: 22px;
      box-shadow: 0 16px 38px rgba(0, 0, 0, 0.32);
      animation: panelSmoothIn 0.32s var(--ease-smooth);
    }

    .feature-panel.active {
      display: block;
    }

    @keyframes panelSmoothIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .panel-heading {
      margin: 0 0 4px;
      font-size: 1.12rem;
      font-weight: 800;
      color: #fff;
    }

    .panel-sub {
      margin: 0 0 16px;
      font-size: 0.88rem;
      color: var(--text-dim);
    }

    .form-row-3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 12px;
      margin-bottom: 14px;
    }

    .form-row-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      margin-bottom: 14px;
    }

    .input-group label {
      display: block;
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--aqua-mc);
      margin-bottom: 6px;
    }

    .s-input, .s-select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(14, 17, 23, 0.92);
      color: #fff;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s ease;
    }

    .s-input:focus, .s-select:focus {
      border-color: var(--aqua-mc);
    }

    .output-card {
      margin-top: 16px;
      padding: 16px 18px;
      border-radius: 16px;
      background: rgba(14, 17, 23, 0.78);
      border: 1px solid var(--line-soft);
    }

    .output-top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
    }

    .output-kicker {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      color: var(--text-dim);
    }

    .output-main {
      font-size: 1rem;
      font-weight: 800;
      color: #fff;
      margin-top: 2px;
    }

    .output-big {
      font-size: 1.25rem;
      font-weight: 900;
      color: var(--aqua-mc);
    }

    .smooth-bar-bg {
      width: 100%;
      height: 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
      margin: 10px 0 8px;
    }

    .smooth-bar-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--emerald-mc), var(--gold-mc), #ff6b6b);
      transition: width 0.5s var(--ease-smooth);
    }

    .output-desc {
      margin: 0;
      font-size: 0.86rem;
      color: var(--text-dim);
      line-height: 1.5;
    }

    .output-highlight {
      margin: 8px 0 0;
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--gold-mc);
    }

    .quiz-item-box {
      padding: 14px 16px;
      border-radius: 16px;
      background: rgba(14, 17, 23, 0.72);
      border: 1px solid var(--line-soft);
      margin-bottom: 10px;
    }

    .quiz-opts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 8px;
      margin-top: 9px;
    }

    .quiz-choice {
      appearance: none;
      text-align: left;
      padding: 9px 12px;
      border-radius: 12px;
      border: 1px solid var(--line-soft);
      background: var(--surface-2);
      color: var(--text-main);
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s var(--ease-smooth);
    }

    .quiz-choice:hover {
      border-color: rgba(76, 227, 232, 0.45);
    }

    .quiz-choice.picked {
      background: rgba(78, 201, 104, 0.2);
      border-color: var(--emerald-mc);
      color: #c7ffd2;
    }

    /* MODAL */
    .smooth-modal {
      position: fixed;
      inset: 0;
      z-index: 9995;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(6, 8, 12, 0.82);
      backdrop-filter: blur(8px);
    }

    .smooth-modal.open {
      display: flex;
      animation: modalFadeIn 0.24s var(--ease-smooth);
    }

    @keyframes modalFadeIn {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }

    .smooth-modal-box {
      width: 100%;
      max-width: 680px;
      border-radius: 22px;
      background: #171b24;
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.65);
      padding: 20px;
      color: #fff;
    }

    .modal-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 12px;
    }

    .modal-preview-img {
      width: 100%;
      max-height: 54vh;
      object-fit: contain;
      border-radius: 14px;
      background: #0d1016;
      border: 1px solid var(--line-soft);
      margin-bottom: 12px;
      display: block;
    }

    .modal-title {
      margin: 0 0 6px;
      font-size: 1.15rem;
      font-weight: 800;
    }

    .modal-sub {
      margin: 0 0 6px;
      font-size: 0.85rem;
      color: var(--aqua-mc);
    }

    .modal-desc {
      margin: 0;
      font-size: 0.9rem;
      color: var(--text-dim);
      line-height: 1.55;
    }

    .smooth-footer {
      margin-top: 28px;
      padding: 22px 0 32px;
      border-top: 1px solid var(--line-soft);
      text-align: center;
      color: var(--text-dim);
      font-size: 0.85rem;
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// RENDER KARTU PENDIDIKAN & HOBI/FAVORIT
// ==========================================
const detailModal = document.getElementById("detail-modal");

function openDetailModal({ badge, image, title, sub = "", desc = "", extraHtml = "" }) {
  if (!detailModal) return;
  const badgeEl = document.getElementById("modal-badge");
  const imgEl = document.getElementById("modal-img");
  const titleEl = document.getElementById("modal-title");
  const subEl = document.getElementById("modal-sub");
  const descEl = document.getElementById("modal-desc");
  const extraEl = document.getElementById("modal-extra");

  if (badgeEl) badgeEl.textContent = badge || "Detail";
  if (imgEl) {
    imgEl.src = image || "";
    imgEl.alt = title || "";
  }
  if (titleEl) titleEl.textContent = title || "";
  if (subEl) {
    subEl.textContent = sub;
    subEl.style.display = sub ? "block" : "none";
  }
  if (descEl) descEl.textContent = desc;
  if (extraEl) extraEl.innerHTML = extraHtml;

  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
}

function closeDetailModal() {
  if (!detailModal) return;
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
}

function renderEducationSection(filter = "all") {
  const grid = document.getElementById("edu-cards-grid");
  if (!grid) return;

  const items = filter === "all"
    ? SITE_DATA.education
    : SITE_DATA.education.filter((x) => x.level === filter);

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="smooth-card">
        <div class="card-img-box" data-edu-img="${esc(item.id)}" title="Klik untuk memperbesar">
          <img
            src="${esc(item.image)}"
            alt="${esc(item.title)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="img-slot-fallback">
            <strong>${esc(item.title)}</strong>
            <span>Taruh di <code>${esc(item.image)}</code></span>
          </div>
        </div>
        <div class="card-content">
          <span class="s-badge">${esc(item.badge)} • ${esc(item.period)}</span>
          <h3 class="card-heading">${esc(item.title)}</h3>
          <p class="card-copy">${esc(item.address)}</p>
          <div class="btn-row">
            <button type="button" class="s-btn" data-edu-detail="${esc(item.id)}">Detail &amp; Salin</button>
            <a
              class="s-btn s-btn-maps"
              href="${mapsSearchUrl(item.address)}"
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

  const openEdu = (id) => {
    const target = SITE_DATA.education.find((d) => d.id === id);
    if (!target) return;
    openDetailModal({
      badge: `${target.badge} • ${target.period}`,
      image: target.image,
      title: target.title,
      sub: target.address,
      desc: target.note,
      extraHtml: `
        <button type="button" class="s-btn" id="btn-copy-edu-addr">📋 Salin Alamat</button>
        <a class="s-btn s-btn-maps" href="${mapsSearchUrl(target.address)}" target="_blank" rel="noopener noreferrer">📍 Buka di Google Maps</a>
        <a class="s-btn" href="${mapsDirUrl(target.address)}" target="_blank" rel="noopener noreferrer">🧭 Petunjuk Arah</a>
        <span id="edu-copy-status" style="font-size:0.84rem;color:#8df0a2;align-self:center;"></span>
      `
    });

    document.getElementById("btn-copy-edu-addr")?.addEventListener("click", async () => {
      const st = document.getElementById("edu-copy-status");
      try {
        await navigator.clipboard.writeText(target.address);
        if (st) st.textContent = "Alamat disalin!";
      } catch {
        if (st) st.textContent = "Gagal menyalin.";
      }
    });
  };

  grid.querySelectorAll("[data-edu-detail]").forEach((btn) => {
    btn.addEventListener("click", () => openEdu(btn.dataset.eduDetail));
  });
  grid.querySelectorAll("[data-edu-img]").forEach((box) => {
    box.addEventListener("click", () => openEdu(box.dataset.eduImg));
  });
}

function renderHobbiesAndFoodSection() {
  const grid = document.getElementById("hobby-food-grid");
  if (!grid) return;

  grid.innerHTML = SITE_DATA.hobbiesAndFood
    .map(
      (item) => `
      <article class="smooth-card">
        <div class="card-img-box" data-hf-img="${esc(item.id)}" title="Klik untuk memperbesar gambar">
          <img
            src="${esc(item.image)}"
            alt="${esc(item.title)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="img-slot-fallback">
            <strong>${esc(item.title)}</strong>
            <span>Taruh di <code>${esc(item.image)}</code></span>
          </div>
        </div>
        <div class="card-content">
          <span class="s-badge">${esc(item.badge)}</span>
          <h3 class="card-heading">${esc(item.title)}</h3>
          <p class="card-copy">${esc(item.note)}</p>
          <div class="btn-row">
            <button type="button" class="s-btn" data-hf-open="${esc(item.id)}">Lihat Gambar</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  const openHf = (id) => {
    const found = SITE_DATA.hobbiesAndFood.find((x) => x.id === id);
    if (!found) return;
    openDetailModal({
      badge: found.badge,
      image: found.image,
      title: found.title,
      desc: found.note
    });
  };

  grid.querySelectorAll("[data-hf-open]").forEach((btn) => {
    btn.addEventListener("click", () => openHf(btn.dataset.hfOpen));
  });
  grid.querySelectorAll("[data-hf-img]").forEach((box) => {
    box.addEventListener("click", () => openHf(box.dataset.hfImg));
  });
}

// ==========================================
// FITUR TAMBAHAN: IDEAL TB/BB, BPM & KUESIONER
// ==========================================
function setupExtraFeatures() {
  // Tab switch
  document.querySelectorAll(".feature-tab[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      if (!target) return;
      document.querySelectorAll(".feature-tab[data-tab]").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".feature-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`panel-${target}`)?.classList.add("active");
    });
  });

  // 1. Cek Ideal TB & BB
  const hInput = document.getElementById("input-height");
  const wInput = document.getElementById("input-weight");
  const gSelect = document.getElementById("input-gender");

  function updateBmi() {
    const h = Math.max(100, Math.min(240, Number(hInput?.value) || 170));
    const w = Math.max(25, Math.min(250, Number(wInput?.value) || 62));
    const gender = gSelect?.value === "female" ? "female" : "male";

    const m = h / 100;
    const bmi = w / (m * m);
    const broca = gender === "male" ? (h - 100) * 0.9 : (h - 100) * 0.85;
    const minW = (18.5 * m * m).toFixed(1);
    const maxW = (24.9 * m * m).toFixed(1);

    let cat = "Normal / Ideal";
    if (bmi < 18.5) cat = "Kurang Berat Badan";
    else if (bmi >= 25 && bmi < 30) cat = "Berat Berlebih";
    else if (bmi >= 30) cat = "Obesitas";

    const pct = Math.max(6, Math.min(100, ((bmi - 14) / (36 - 14)) * 100));

    const stEl = document.getElementById("bmi-status-label");
    const valEl = document.getElementById("bmi-value-label");
    const barEl = document.getElementById("bmi-bar-fill");
    const noteEl = document.getElementById("bmi-note-label");

    if (stEl) stEl.textContent = `${cat} • TB ${h} cm • BB ${w} kg`;
    if (valEl) valEl.textContent = bmi.toFixed(1);
    if (barEl) barEl.style.width = `${pct}%`;
    if (noteEl) {
      noteEl.textContent = `Perkiraan berat ideal (Broca): ±${broca.toFixed(1)} kg • Rentang berat sehat umum: ${minW} – ${maxW} kg.`;
    }
  }

  document.getElementById("btn-hitung-bmi")?.addEventListener("click", updateBmi);
  hInput?.addEventListener("input", updateBmi);
  wInput?.addEventListener("input", updateBmi);
  gSelect?.addEventListener("change", updateBmi);
  updateBmi();

  // 2. Detak Jantung (BPM)
  const ageInput = document.getElementById("input-age");
  const actSelect = document.getElementById("input-activity");
  let pulseTimes = [];

  function updateBpmZone() {
    const age = Math.max(10, Math.min(100, Number(ageInput?.value) || 19));
    const maxHr = 220 - age;
    const act = actSelect?.value || "rest";

    let label = "Istirahat (Resting)";
    let low = 60;
    let high = 100;
    let info = "Detak jantung istirahat dewasa umumnya 60–100 BPM.";

    if (act === "light") {
      label = "Aktivitas Ringan (50%–60% HRmax)";
      low = Math.round(maxHr * 0.5);
      high = Math.round(maxHr * 0.6);
      info = "Cocok untuk gerak santai atau jalan kaki.";
    } else if (act === "moderate") {
      label = "Olahraga Sedang (60%–70% HRmax)";
      low = Math.round(maxHr * 0.6);
      high = Math.round(maxHr * 0.7);
      info = "Zona nyaman untuk menjaga kebugaran kardio.";
    } else if (act === "vigorous") {
      label = "Latihan Intens (70%–85% HRmax)";
      low = Math.round(maxHr * 0.7);
      high = Math.round(maxHr * 0.85);
      info = "Latihan berat; perhatikan pemanasan & hidrasi.";
    }

    const headEl = document.getElementById("bpm-headline");
    const subEl = document.getElementById("bpm-subtext");
    if (headEl) headEl.textContent = `${label}: ${low} – ${high} BPM (Est. Maks: ${maxHr} BPM)`;
    if (subEl) subEl.textContent = info;
  }

  function updateTapPulseLabel() {
    const outEl = document.getElementById("bpm-tap-info");
    if (!outEl) return;
    if (pulseTimes.length < 2) {
      outEl.textContent = `Ketukan manual: ${pulseTimes.length}x • Rata-rata: - BPM (ketuk minimal 2x)`;
      return;
    }
    const gaps = [];
    for (let i = 1; i < pulseTimes.length; i++) gaps.push(pulseTimes[i] - pulseTimes[i - 1]);
    const avgMs = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    const bpm = Math.round(60000 / Math.max(250, avgMs));
    outEl.textContent = `Ketukan manual: ${pulseTimes.length}x • Estimasi denyut: ${bpm} BPM`;
  }

  document.getElementById("btn-hitung-bpm")?.addEventListener("click", updateBpmZone);
  ageInput?.addEventListener("input", updateBpmZone);
  actSelect?.addEventListener("change", updateBpmZone);

  document.getElementById("btn-tap-pulse")?.addEventListener("click", () => {
    const now = performance.now();
    if (pulseTimes.length && now - pulseTimes[pulseTimes.length - 1] > 3500) pulseTimes = [];
    pulseTimes.push(now);
    if (pulseTimes.length > 12) pulseTimes.shift();
    updateTapPulseLabel();
  });

  document.getElementById("btn-reset-pulse")?.addEventListener("click", () => {
    pulseTimes = [];
    updateTapPulseLabel();
  });

  updateBpmZone();
  updateTapPulseLabel();

  // 3. Kuesioner Umum
  const qWrap = document.getElementById("quiz-questions-wrap");
  const selectedAns = {};

  if (qWrap) {
    qWrap.innerHTML = SITE_DATA.questions
      .map(
        (item) => `
        <div class="quiz-item-box">
          <div style="font-weight:700;color:#fff;font-size:0.92rem;">${esc(item.q)}</div>
          <div class="quiz-opts-grid">
            ${item.opts
              .map(
                (opt, idx) => `
              <button type="button" class="quiz-choice" data-qid="${esc(item.id)}" data-idx="${idx}">
                ${esc(opt.label)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    qWrap.querySelectorAll(".quiz-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const idx = Number(btn.dataset.idx);
        const qObj = SITE_DATA.questions.find((x) => x.id === qid);
        if (!qObj || !qObj.opts[idx]) return;
        selectedAns[qid] = qObj.opts[idx];
        qWrap.querySelectorAll(`.quiz-choice[data-qid="${qid}"]`).forEach((b) => b.classList.remove("picked"));
        btn.classList.add("picked");
      });
    });
  }

  document.getElementById("btn-cek-quiz")?.addEventListener("click", () => {
    const list = Object.values(selectedAns);
    const outBox = document.getElementById("quiz-output-card");
    const outTitle = document.getElementById("quiz-output-title");
    const outDesc = document.getElementById("quiz-output-desc");
    if (!outBox || !outTitle || !outDesc) return;

    if (list.length < SITE_DATA.questions.length) {
      outBox.style.display = "block";
      outTitle.textContent = "Lengkapi Semua Pertanyaan Dulu";
      outDesc.textContent = `Baru ${list.length} dari ${SITE_DATA.questions.length} pertanyaan terjawab.`;
      return;
    }

    const total = list.reduce((a, b) => a + b.pts, 0);
    const max = SITE_DATA.questions.length * 30;
    const tags = list.map((x) => x.tag).join(" • ");
    outBox.style.display = "block";
    outTitle.textContent = `Hasil Kuesioner: ${total}/${max} Poin`;
    outDesc.textContent = `Ringkasan jawabanmu: ${tags}`;
  });

  document.getElementById("btn-reset-quiz")?.addEventListener("click", () => {
    Object.keys(selectedAns).forEach((k) => delete selectedAns[k]);
    qWrap?.querySelectorAll(".quiz-choice").forEach((b) => b.classList.remove("picked"));
    const outBox = document.getElementById("quiz-output-card");
    if (outBox) outBox.style.display = "none";
  });
}

// ==========================================
// SCROLL REVEAL & INTERAKSI GLOBAL
// ==========================================
function setupSmoothReveal() {
  const els = Array.from(document.querySelectorAll(".smooth-reveal"));
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );
  els.forEach((el) => {
    io.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      el.classList.add("visible");
    }
  });
}

(function initSite() {
  injectSmoothCraftStyles();
  renderEducationSection("all");
  renderHobbiesAndFoodSection();
  setupExtraFeatures();
  setupSmoothReveal();

  // Animasi buka halaman halus
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.body.classList.add("site-ready");
      playMcSound("open");
    }, 180);
  });

  // Tombol SFX & Roblox Drop
  const sfxBtn = document.getElementById("btn-mc-sfx");
  sfxBtn?.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    sfxBtn.textContent = sfxEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
    if (sfxEnabled) playMcSound("drop");
  });

  const runBurst = () => {
    playMcSound("drop");
    triggerRobloxFall(18);
  };
  document.getElementById("btn-rbx-burst")?.addEventListener("click", runBurst);
  document.getElementById("btn-drop-coins")?.addEventListener("click", runBurst);

  // Suara klik halus di elemen interaktif
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button, a, .mini-tile, .card-img-box, .avatar-ring-wrap");
    if (el && el.id !== "btn-rbx-burst" && el.id !== "btn-drop-coins" && el.id !== "btn-mc-sfx") {
      playMcSound("tap");
    }
  });

  // Foto profil preview
  const openAvatar = () => {
    openDetailModal({
      badge: "FOTO PROFIL • ALFREDO",
      image: SITE_DATA.profile.avatar,
      title: SITE_DATA.profile.name,
      sub: SITE_DATA.profile.role,
      desc: `Taruh foto profilmu di ${SITE_DATA.profile.avatar} agar muncul di sini.`
    });
  };
  document.getElementById("avatar-card-btn")?.addEventListener("click", openAvatar);
  document.getElementById("btn-open-avatar")?.addEventListener("click", openAvatar);

  // Scroll halus dari tile profil
  document.querySelectorAll("[data-scroll-target]").forEach((tile) => {
    tile.addEventListener("click", () => {
      const target = document.querySelector(tile.dataset.scrollTarget);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Filter pendidikan
  document.querySelectorAll("[data-edu-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-edu-filter]").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderEducationSection(pill.dataset.eduFilter || "all");
    });
  });

  // Tutup modal
  document.getElementById("btn-close-modal")?.addEventListener("click", closeDetailModal);
  detailModal?.addEventListener("click", (e) => {
    if (e.target === detailModal) closeDetailModal();
  });
})();