// ==========================================
// DATA UTAMA PORTOFOLIO (ALA REFERENSI VIDEO)
// ==========================================
const PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Alfredo",
    role: "Mahasiswa S1 Informatika • Kreator Web & Visual — Ngabers & Modif Motor, Menggambar, dan Nasi Goreng.",
    avatar: "assets/profile-alfredo.jpg"
  },
  education: [
    {
      id: "kuliah",
      level: "kuliah",
      badge: "2026 – Sekarang • S1 Informatika",
      title: "Universitas Gunadarma",
      period: "2026 – Sekarang",
      address: "Jl. Margonda Raya No. 100, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat 16424",
      image: "assets/gunadarma.jpeg",
      note: "Menempuh pendidikan S1 Informatika dengan fokus pengembangan web dan aplikasi interaktif."
    },
    {
      id: "sma",
      level: "sma",
      badge: "Lulusan 2024 • SMA",
      title: "SMA Perguruan Rakyat 1 Jakarta",
      period: "Lulusan 2024",
      address: "Jl. Yon Zikon 14, RT. 04/RW. 06, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12640",
      image: "assets/smaypr.jpeg",
      note: "Menyelesaikan pendidikan menengah atas di Jakarta Selatan."
    },
    {
      id: "smp",
      level: "smp",
      badge: "Lulusan 2023 • SMP",
      title: "SMP Negeri 254 Jakarta",
      period: "Lulusan 2023",
      address: "Jl. Gandaria V No. 4, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
      image: "assets/smpn254.jpeg",
      note: "Menempuh pendidikan menengah pertama di Jagakarsa, Jakarta Selatan."
    },
    {
      id: "sd",
      level: "sd",
      badge: "Lulusan 2020 • SD",
      title: "SDN Jagakarsa 05 Pagi",
      period: "Lulusan 2020",
      address: "Jl. Sirsak No. 67, RT. 001/RW. 002, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 12620",
      image: "assets/sdn05.jpeg",
      note: "Pendidikan dasar di SDN Jagakarsa 05 Pagi, Jakarta Selatan."
    }
  ],
  highlights: [
    {
      id: "modif-motor",
      tag: "HOBI • NGABERS & MODIF MOTOR",
      title: "Ngabers & Modifikasi Motor",
      image: "assets/hobby-motor.jpg",
      note: "Menikmati suasana ngabers serta detail rombakan dan tampilan modifikasi motor."
    },
    {
      id: "menggambar",
      tag: "HOBI • MENGGAMBAR",
      title: "Menggambar & Sketsa",
      image: "assets/hobby-gambar.jpg",
      note: "Menuangkan ide, karakter, dan konsep visual ke dalam gambar."
    },
    {
      id: "nasi-goreng",
      tag: "MAKANAN FAVORIT",
      title: "Nasi Goreng",
      image: "assets/nasi-goreng.jpg",
      note: "Makanan favorit utama Alfredo—gurih, praktis, dan selalu pas."
    }
  ],
  quiz: [
    {
      id: "q1",
      q: "1. Waktu paling enak buat fokus belajar atau ngoding?",
      opts: [
        { label: "Pagi hari", tag: "Pagi Fokus", pts: 25 },
        { label: "Sore santai / abis ngabers", tag: "Vibe Sore", pts: 20 },
        { label: "Malam hari", tag: "Malam Tenang", pts: 25 }
      ]
    },
    {
      id: "q2",
      q: "2. Cara paling pas buat balikin mood?",
      opts: [
        { label: "Ngabers / modif motor", tag: "Motor & Road", pts: 25 },
        { label: "Menggambar / coret-coret", tag: "Visual Sketch", pts: 25 },
        { label: "Makan nasi goreng", tag: "Nasi Goreng", pts: 20 }
      ]
    },
    {
      id: "q3",
      q: "3. Tidur malammu biasanya berapa jam?",
      opts: [
        { label: "7–8 jam (cukup)", tag: "Istirahat Baik", pts: 30 },
        { label: "5–6 jam (sedang)", tag: "Istirahat Sedang", pts: 20 },
        { label: "Kurang dari 5 jam", tag: "Kurang Tidur", pts: 10 }
      ]
    },
    {
      id: "q4",
      q: "4. Gaya belajar yang paling kamu suka?",
      opts: [
        { label: "Langsung praktik", tag: "Praktik", pts: 25 },
        { label: "Lihat contoh visual", tag: "Visual", pts: 20 },
        { label: "Ringkasan poin", tag: "Ringkas", pts: 20 }
      ]
    }
  ],
  initialComments: [
    {
      name: "Raka",
      date: "Dec 12, 2026",
      text: "Layout dan transisinya smooth banget, vibes portofolionya kerasa hidup."
    },
    {
      name: "Nadia",
      date: "Dec 12, 2026",
      text: "Bagian pendidikan dan hobi-favoritnya rapi, gampang dicek."
    }
  ]
};

function mapsSearch(addr) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr || "")}`;
}

function mapsDir(addr) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr || "")}`;
}

function escHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

// ==========================================
// GAYA VISUAL ALA VIDEO (FLOATING PILL + TOPOGRAPHY + SMOOTH MOTION)
// ==========================================
function injectReferenceStyles() {
  if (document.getElementById("ref-video-style")) return;
  const style = document.createElement("style");
  style.id = "ref-video-style";
  style.textContent = `
    :root {
      --bg-topo: #f5f7fa;
      --card-white: #ffffff;
      --ink-dark: #111827;
      --ink-muted: #5b6475;
      --accent-blue: #1677ff;
      --line-light: #e5e9f0;
      --ease-out-smooth: cubic-bezier(0.22, 1, 0.36, 1);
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
      color: var(--ink-dark);
      background: var(--bg-topo);
      overflow-x: hidden;
    }

    .ref-container {
      width: 100%;
      max-width: 1120px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* FLOATING PILL NAVBAR + MASCOT PILL */
    .ref-nav-wrap {
      position: fixed;
      top: 16px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 90;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }

    .ref-mascot-pill {
      padding: 4px 12px;
      border-radius: 999px;
      background: #111827;
      color: #ffffff;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.14em;
      box-shadow: 0 6px 16px rgba(17, 24, 39, 0.25);
      transition: transform 0.35s var(--ease-out-smooth);
    }

    .ref-pill-nav {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(17, 24, 39, 0.09);
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
    }

    .ref-nav-link {
      text-decoration: none;
      color: #374151;
      font-size: 0.85rem;
      font-weight: 700;
      padding: 7px 15px;
      border-radius: 999px;
      transition: background 0.25s var(--ease-out-smooth), color 0.25s var(--ease-out-smooth);
    }

    .ref-nav-link.active,
    .ref-nav-link:hover {
      background: var(--accent-blue);
      color: #ffffff;
    }

    /* HERO FULL-BLEED */
    .ref-hero {
      position: relative;
      min-height: 76vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #ffffff;
      background:
        linear-gradient(180deg, rgba(11, 18, 32, 0.58) 0%, rgba(11, 18, 32, 0.76) 100%),
        url("assets/hero-bg.jpg") center / cover no-repeat,
        linear-gradient(135deg, #101827 0%, #1d2b45 55%, #0f172a 100%);
      padding: 110px 20px 64px;
    }

    .ref-hero-content {
      position: relative;
      z-index: 2;
      max-width: 780px;
      animation: heroRise 0.8s var(--ease-out-smooth);
    }

    @keyframes heroRise {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .ref-hero-kicker {
      display: inline-block;
      padding: 5px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.24);
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      margin-bottom: 14px;
    }

    .ref-hero-title {
      margin: 0 0 12px;
      font-size: clamp(2.1rem, 5.4vw, 3.8rem);
      font-weight: 900;
      letter-spacing: -0.02em;
      line-height: 1.08;
    }

    .ref-hero-sub {
      margin: 0 auto 22px;
      max-width: 640px;
      font-size: 1rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.88);
    }

    .ref-hero-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }

    /* AREA KONTEN TERANG BERPOLA KONTUR HALUS */
    .ref-light-stage {
      background-color: var(--bg-topo);
      background-image:
        radial-gradient(circle at 12% 18%, rgba(22, 119, 255, 0.06), transparent 36%),
        radial-gradient(circle at 88% 42%, rgba(17, 24, 39, 0.05), transparent 40%),
        repeating-radial-gradient(circle at 75% 15%, rgba(17, 24, 39, 0.025) 0 1px, transparent 1px 28px);
      padding-bottom: 48px;
    }

    .ref-section {
      padding: 52px 0 16px;
    }

    .ref-center-head {
      text-align: center;
      max-width: 680px;
      margin: 0 auto 28px;
    }

    .ref-h2 {
      margin: 0 0 8px;
      font-size: clamp(1.7rem, 3.4vw, 2.3rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--ink-dark);
    }

    .ref-lead {
      margin: 0;
      font-size: 0.96rem;
      line-height: 1.6;
      color: var(--ink-muted);
    }

    /* BANNER PROFIL */
    .ref-profile-banner {
      display: grid;
      grid-template-columns: 140px minmax(0, 1fr);
      gap: 22px;
      align-items: center;
      background: var(--card-white);
      border: 1px solid var(--line-light);
      border-radius: 22px;
      padding: 22px;
      box-shadow: 0 14px 34px rgba(15, 23, 42, 0.06);
      margin-bottom: 22px;
    }

    @media (max-width: 640px) {
      .ref-profile-banner {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .ref-avatar-box {
        margin: 0 auto;
      }
      .ref-row-btns {
        justify-content: center;
      }
    }

    .ref-avatar-box {
      width: 136px;
      height: 136px;
      border-radius: 20px;
      overflow: hidden;
      background: #eef2f7;
      border: 2px solid #dbe3ef;
      cursor: pointer;
      transition: transform 0.28s var(--ease-out-smooth);
    }

    .ref-avatar-box:hover {
      transform: scale(1.04);
    }

    .ref-avatar-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .ref-img-fallback {
      width: 100%;
      height: 100%;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 8px;
      font-size: 0.74rem;
      color: var(--ink-muted);
      gap: 3px;
    }

    .ref-pill-tag {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(22, 119, 255, 0.1);
      color: var(--accent-blue);
      font-size: 0.72rem;
      font-weight: 800;
      margin-bottom: 6px;
    }

    .ref-h3 {
      margin: 0 0 6px;
      font-size: 1.12rem;
      font-weight: 800;
      color: var(--ink-dark);
    }

    .ref-text {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.55;
      color: var(--ink-muted);
    }

    .ref-muted-sm {
      font-size: 0.8rem;
      color: var(--ink-muted);
    }

    /* 2 KOLOM (EDUCATION + HIGHLIGHTS) */
    .ref-two-col {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
      gap: 20px;
    }

    .ref-card-panel {
      background: var(--card-white);
      border: 1px solid var(--line-light);
      border-radius: 22px;
      padding: 20px;
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.05);
    }

    .ref-panel-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 14px;
    }

    .ref-mini-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .ref-chip {
      appearance: none;
      border: 1px solid var(--line-light);
      background: #f8fafc;
      color: #4b5563;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s var(--ease-out-smooth);
    }

    .ref-chip.active,
    .ref-chip:hover {
      background: var(--accent-blue);
      border-color: var(--accent-blue);
      color: #fff;
    }

    .ref-timeline-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .ref-item-row {
      display: grid;
      grid-template-columns: 74px minmax(0, 1fr);
      gap: 12px;
      align-items: center;
      padding: 12px;
      border-radius: 16px;
      border: 1px solid #edf0f5;
      background: #fafbfd;
      transition: transform 0.24s var(--ease-out-smooth), border-color 0.24s var(--ease-out-smooth), box-shadow 0.24s var(--ease-out-smooth);
    }

    .ref-item-row:hover {
      transform: translateY(-2px);
      border-color: rgba(22, 119, 255, 0.35);
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
    }

    .ref-thumb {
      width: 74px;
      height: 74px;
      border-radius: 12px;
      overflow: hidden;
      background: #e9eef5;
      cursor: pointer;
    }

    .ref-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* FOLDER TABS ALA PORTFOLIO VIDEO */
    .ref-folder-tabs {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
    }

    .ref-folder-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 16px 16px 8px 8px;
      border: 1px solid var(--line-light);
      background: #ffffff;
      color: #374151;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(15, 23, 42, 0.05);
      transition: all 0.22s var(--ease-out-smooth);
    }

    .ref-folder-btn.active {
      background: var(--accent-blue);
      border-color: var(--accent-blue);
      color: #ffffff;
      transform: translateY(-2px);
    }

    .ref-folder-btn small {
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.12);
      font-size: 0.74rem;
    }

    .ref-pf-panel {
      display: none;
      animation: panelSlide 0.32s var(--ease-out-smooth);
    }

    .ref-pf-panel.active {
      display: block;
    }

    @keyframes panelSlide {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .ref-grid-3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(275px, 1fr));
      gap: 18px;
    }

    .ref-grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
      gap: 18px;
    }

    .ref-gallery-card {
      background: var(--card-white);
      border: 1px solid var(--line-light);
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
      display: flex;
      flex-direction: column;
      transition: transform 0.26s var(--ease-out-smooth), box-shadow 0.26s var(--ease-out-smooth);
    }

    .ref-gallery-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 18px 36px rgba(15, 23, 42, 0.1);
    }

    .ref-gallery-media {
      width: 100%;
      height: 190px;
      background: #eef2f7;
      border-bottom: 1px solid var(--line-light);
      overflow: hidden;
      cursor: pointer;
    }

    .ref-gallery-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.38s var(--ease-out-smooth);
    }

    .ref-gallery-card:hover .ref-gallery-media img {
      transform: scale(1.04);
    }

    .ref-gallery-body {
      padding: 16px 18px 18px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      flex: 1;
    }

    /* FORM & OUTPUT */
    .ref-form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 10px;
      margin-bottom: 12px;
    }

    .ref-stack-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .ref-label {
      display: block;
      font-size: 0.8rem;
      font-weight: 700;
      color: #374151;
      margin-bottom: 5px;
    }

    .ref-input {
      width: 100%;
      padding: 9px 12px;
      border-radius: 12px;
      border: 1px solid #d5dde8;
      background: #f9fafb;
      color: var(--ink-dark);
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s ease, background 0.2s ease;
    }

    .ref-input:focus {
      border-color: var(--accent-blue);
      background: #ffffff;
    }

    .ref-textarea {
      min-height: 86px;
      resize: vertical;
    }

    .ref-out-box {
      padding: 12px 14px;
      border-radius: 14px;
      background: #f4f7fb;
      border: 1px solid #e2e8f0;
      font-size: 0.88rem;
      line-height: 1.5;
    }

    .ref-quiz-q {
      padding: 12px;
      border-radius: 14px;
      border: 1px solid #edf0f5;
      background: #fafbfd;
      margin-bottom: 10px;
    }

    .ref-quiz-opts {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .ref-opt {
      appearance: none;
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid #d5dde8;
      background: #ffffff;
      color: #374151;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s ease;
    }

    .ref-opt.active {
      background: var(--accent-blue);
      border-color: var(--accent-blue);
      color: #ffffff;
    }

    /* KOMENTAR */
    .ref-comments-wrap {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid var(--line-light);
    }

    .ref-comments-head {
      margin-bottom: 10px;
      font-size: 0.9rem;
    }

    .ref-comment-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 280px;
      overflow-y: auto;
    }

    .ref-comment-item {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      padding: 10px 12px;
      border-radius: 14px;
      background: #f8fafc;
      border: 1px solid #edf0f5;
    }

    .ref-comment-avatar {
      width: 36px;
      height: 36px;
      border-radius: 999px;
      object-fit: cover;
      background: #dbeafe;
      color: #1d4ed8;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.82rem;
      flex-shrink: 0;
    }

    /* TOMBOL */
    .ref-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 11px;
      font-size: 0.84rem;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid transparent;
      transition: transform 0.2s var(--ease-out-smooth), background 0.2s ease, opacity 0.2s ease;
    }

    .ref-btn:hover {
      transform: translateY(-1px);
    }

    .ref-btn-solid {
      background: var(--accent-blue);
      color: #ffffff;
    }

    .ref-btn-ghost {
      background: rgba(255, 255, 255, 0.14);
      border-color: rgba(255, 255, 255, 0.35);
      color: #ffffff;
    }

    .ref-btn-dark {
      background: var(--ink-dark);
      color: #ffffff;
    }

    .ref-btn-outline {
      background: #ffffff;
      border-color: #d5dde8;
      color: var(--ink-dark);
    }

    .ref-btn-maps {
      background: #16a34a;
      color: #ffffff;
    }

    .ref-row-btns {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .ref-status-note {
      font-size: 0.84rem;
      font-weight: 600;
      color: #15803d;
    }

    /* REVEAL */
    .ref-reveal {
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 0.65s var(--ease-out-smooth), transform 0.65s var(--ease-out-smooth);
    }

    .ref-reveal.shown {
      opacity: 1;
      transform: translateY(0);
    }

    /* FOOTER */
    .ref-footer {
      background: #ffffff;
      border-top: 1px solid var(--line-light);
      padding: 20px 0;
      font-size: 0.86rem;
      color: var(--ink-muted);
    }

    .ref-footer-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
    }

    /* MODAL */
    .ref-modal {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(15, 23, 42, 0.68);
      backdrop-filter: blur(6px);
    }

    .ref-modal.open {
      display: flex;
      animation: panelSlide 0.24s var(--ease-out-smooth);
    }

    .ref-modal-box {
      width: 100%;
      max-width: 640px;
      background: #ffffff;
      border-radius: 22px;
      padding: 20px;
      box-shadow: 0 24px 60px rgba(15, 23, 42, 0.3);
    }

    .ref-modal-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .ref-modal-img {
      width: 100%;
      max-height: 52vh;
      object-fit: contain;
      border-radius: 14px;
      background: #f3f5f9;
      margin-bottom: 10px;
      display: block;
    }

    .ref-modal-sub {
      margin: 0 0 6px;
      font-size: 0.84rem;
      color: var(--accent-blue);
      font-weight: 600;
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// RENDER KOMPONEN HALAMAN
// ==========================================
const refModal = document.getElementById("ref-modal");

function openRefModal({ badge, image, title, sub = "", desc = "", extraHtml = "" }) {
  if (!refModal) return;
  const b = document.getElementById("ref-modal-badge");
  const img = document.getElementById("ref-modal-img");
  const t = document.getElementById("ref-modal-title");
  const s = document.getElementById("ref-modal-sub");
  const d = document.getElementById("ref-modal-desc");
  const ex = document.getElementById("ref-modal-extra");

  if (b) b.textContent = badge || "Detail";
  if (img) {
    img.src = image || "";
    img.alt = title || "";
  }
  if (t) t.textContent = title || "";
  if (s) {
    s.textContent = sub;
    s.style.display = sub ? "block" : "none";
  }
  if (d) d.textContent = desc;
  if (ex) ex.innerHTML = extraHtml;

  refModal.classList.add("open");
  refModal.setAttribute("aria-hidden", "false");
}

function closeRefModal() {
  if (!refModal) return;
  refModal.classList.remove("open");
  refModal.setAttribute("aria-hidden", "true");
}

function renderRefEducation(filter = "all") {
  const wrap = document.getElementById("ref-edu-list");
  if (!wrap) return;
  const list = filter === "all"
    ? PORTFOLIO_DATA.education
    : PORTFOLIO_DATA.education.filter((x) => x.level === filter);

  wrap.innerHTML = list
    .map(
      (item) => `
      <div class="ref-item-row">
        <div class="ref-thumb" data-open-edu="${escHtml(item.id)}" title="Klik untuk detail">
          <img
            src="${escHtml(item.image)}"
            alt="${escHtml(item.title)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="ref-img-fallback"><span>${escHtml(item.level.toUpperCase())}</span></div>
        </div>
        <div style="min-width:0;">
          <div class="ref-muted-sm" style="font-weight:700;color:#1677ff;">${escHtml(item.badge)}</div>
          <div style="font-weight:800;font-size:0.98rem;">${escHtml(item.title)}</div>
          <div class="ref-muted-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(item.address)}</div>
          <div class="ref-row-btns">
            <button type="button" class="ref-chip" data-open-edu="${escHtml(item.id)}">Detail</button>
            <a class="ref-btn ref-btn-maps" style="padding:4px 10px;font-size:0.76rem;" href="${mapsSearch(item.address)}" target="_blank" rel="noopener noreferrer">📍 Google Maps</a>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-open-edu]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = PORTFOLIO_DATA.education.find((d) => d.id === el.dataset.openEdu);
      if (!target) return;
      openRefModal({
        badge: target.badge,
        image: target.image,
        title: target.title,
        sub: target.address,
        desc: target.note,
        extraHtml: `
          <a class="ref-btn ref-btn-maps" href="${mapsSearch(target.address)}" target="_blank" rel="noopener noreferrer">📍 Buka di Google Maps</a>
          <a class="ref-btn ref-btn-outline" href="${mapsDir(target.address)}" target="_blank" rel="noopener noreferrer">🧭 Petunjuk Arah</a>
        `
      });
    });
  });
}

function renderRefHighlightsAndGallery() {
  const hlWrap = document.getElementById("ref-highlights-list");
  const galGrid = document.getElementById("ref-hobbies-grid");

  if (hlWrap) {
    hlWrap.innerHTML = PORTFOLIO_DATA.highlights
      .map(
        (h) => `
        <div class="ref-item-row" style="cursor:pointer;" data-open-hl="${escHtml(h.id)}">
          <div class="ref-thumb">
            <img
              src="${escHtml(h.image)}"
              alt="${escHtml(h.title)}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="ref-img-fallback"><span>ASSET</span></div>
          </div>
          <div>
            <div class="ref-muted-sm" style="font-weight:700;color:#111827;">${escHtml(h.tag)}</div>
            <div style="font-weight:800;font-size:0.98rem;">${escHtml(h.title)}</div>
            <div class="ref-muted-sm">${escHtml(h.note)}</div>
          </div>
        </div>
      `
      )
      .join("");
  }

  if (galGrid) {
    galGrid.innerHTML = PORTFOLIO_DATA.highlights
      .map(
        (h) => `
        <article class="ref-gallery-card">
          <div class="ref-gallery-media" data-open-hl="${escHtml(h.id)}">
            <img
              src="${escHtml(h.image)}"
              alt="${escHtml(h.title)}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="ref-img-fallback">
              <strong>${escHtml(h.title)}</strong>
              <span>Taruh foto di <code>${escHtml(h.image)}</code></span>
            </div>
          </div>
          <div class="ref-gallery-body">
            <span class="ref-pill-tag">${escHtml(h.tag)}</span>
            <h3 class="ref-h3">${escHtml(h.title)}</h3>
            <p class="ref-text" style="flex:1;">${escHtml(h.note)}</p>
            <div class="ref-row-btns">
              <button type="button" class="ref-btn ref-btn-outline" data-open-hl="${escHtml(h.id)}">Lihat Gambar</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  document.querySelectorAll("[data-open-hl]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const found = PORTFOLIO_DATA.highlights.find((x) => x.id === el.dataset.openHl);
      if (found) {
        openRefModal({
          badge: found.tag,
          image: found.image,
          title: found.title,
          desc: found.note
        });
      }
    });
  });
}

function initRefTools() {
  // Folder tabs
  document.querySelectorAll(".ref-folder-btn[data-pf-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.pfTab;
      document.querySelectorAll(".ref-folder-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".ref-pf-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`pf-panel-${t}`)?.classList.add("active");
    });
  });

  // BMI
  const hEl = document.getElementById("ref-bmi-h");
  const wEl = document.getElementById("ref-bmi-w");
  const bmiOut = document.getElementById("ref-bmi-out");

  function calcRefBmi() {
    const h = Math.max(100, Math.min(240, Number(hEl?.value) || 170));
    const w = Math.max(25, Math.min(250, Number(wEl?.value) || 62));
    const m = h / 100;
    const bmi = (w / (m * m)).toFixed(1);
    const ideal = ((h - 100) * 0.9).toFixed(1);
    let status = "Normal / Ideal";
    if (Number(bmi) < 18.5) status = "Kurang Berat";
    else if (Number(bmi) >= 25) status = "Berat Berlebih";
    if (bmiOut) {
      bmiOut.innerHTML = `<strong>BMI: ${bmi} (${status})</strong><br/>Perkiraan berat badan ideal (Broca): ±${ideal} kg.`;
    }
  }
  hEl?.addEventListener("input", calcRefBmi);
  wEl?.addEventListener("input", calcRefBmi);
  calcRefBmi();

  // BPM
  const ageEl = document.getElementById("ref-bpm-age");
  const actEl = document.getElementById("ref-bpm-act");
  const bpmOut = document.getElementById("ref-bpm-out");
  let taps = [];

  function calcRefBpm() {
    const age = Math.max(10, Math.min(100, Number(ageEl?.value) || 19));
    const maxHr = 220 - age;
    const act = actEl?.value || "rest";
    let zoneText = "Istirahat: 60 – 100 BPM";
    if (act === "light") zoneText = `Ringan: ${Math.round(maxHr * 0.5)} – ${Math.round(maxHr * 0.6)} BPM`;
    else if (act === "moderate") zoneText = `Sedang: ${Math.round(maxHr * 0.6)} – ${Math.round(maxHr * 0.7)} BPM`;
    else if (act === "vigorous") zoneText = `Intens: ${Math.round(maxHr * 0.7)} – ${Math.round(maxHr * 0.85)} BPM`;

    let tapText = `Ketukan: ${taps.length}x (ketuk 2x+ untuk hitung BPM)`;
    if (taps.length >= 2) {
      const diffs = [];
      for (let i = 1; i < taps.length; i++) diffs.push(taps[i] - taps[i - 1]);
      const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length;
      const bpm = Math.round(60000 / Math.max(250, avg));
      tapText = `Ketukan: ${taps.length}x • Rata-rata: <strong>${bpm} BPM</strong>`;
    }
    if (bpmOut) bpmOut.innerHTML = `<strong>${zoneText}</strong> (Est. Maks: ${maxHr} BPM)<br/>${tapText}`;
  }

  ageEl?.addEventListener("input", calcRefBpm);
  actEl?.addEventListener("change", calcRefBpm);
  document.getElementById("ref-tap-btn")?.addEventListener("click", () => {
    const now = performance.now();
    if (taps.length && now - taps[taps.length - 1] > 3500) taps = [];
    taps.push(now);
    if (taps.length > 12) taps.shift();
    calcRefBpm();
  });
  document.getElementById("ref-tap-reset")?.addEventListener("click", () => {
    taps = [];
    calcRefBpm();
  });
  calcRefBpm();

  // Quiz
  const qWrap = document.getElementById("ref-quiz-list");
  const picked = {};
  if (qWrap) {
    qWrap.innerHTML = PORTFOLIO_DATA.quiz
      .map(
        (item) => `
        <div class="ref-quiz-q">
          <div style="font-weight:700;font-size:0.9rem;">${escHtml(item.q)}</div>
          <div class="ref-quiz-opts">
            ${item.opts
              .map(
                (o, i) => `
              <button type="button" class="ref-opt" data-qid="${escHtml(item.id)}" data-idx="${i}">${escHtml(o.label)}</button>
            `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    qWrap.querySelectorAll(".ref-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const idx = Number(btn.dataset.idx);
        const qObj = PORTFOLIO_DATA.quiz.find((x) => x.id === qid);
        if (!qObj || !qObj.opts[idx]) return;
        picked[qid] = qObj.opts[idx];
        qWrap.querySelectorAll(`.ref-opt[data-qid="${qid}"]`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  document.getElementById("ref-quiz-submit")?.addEventListener("click", () => {
    const list = Object.values(picked);
    const out = document.getElementById("ref-quiz-out");
    if (!out) return;
    out.style.display = "block";
    if (list.length < PORTFOLIO_DATA.quiz.length) {
      out.innerHTML = `Jawab semua pertanyaan dulu (${list.length}/${PORTFOLIO_DATA.quiz.length}).`;
      return;
    }
    const pts = list.reduce((a, b) => a + b.pts, 0);
    const tags = list.map((x) => x.tag).join(" • ");
    out.innerHTML = `<strong>Skor: ${pts}/${PORTFOLIO_DATA.quiz.length * 30} Poin</strong><br/>Profil: ${escHtml(tags)}`;
  });

  document.getElementById("ref-quiz-reset")?.addEventListener("click", () => {
    Object.keys(picked).forEach((k) => delete picked[k]);
    qWrap?.querySelectorAll(".ref-opt").forEach((b) => b.classList.remove("active"));
    const out = document.getElementById("ref-quiz-out");
    if (out) out.style.display = "none";
  });

  // Form pesan & komentar
  document.getElementById("ref-msg-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const st = document.getElementById("msg-status");
    if (st) st.textContent = "Pesan tercatat! Terima kasih sudah menghubungi.";
    e.target.reset();
  });

  const comments = [...PORTFOLIO_DATA.initialComments];
  const cList = document.getElementById("ref-comment-list");
  const cCount = document.getElementById("ref-comment-count");

  function drawComments() {
    if (cCount) cCount.textContent = String(comments.length);
    if (!cList) return;
    cList.innerHTML = comments
      .map((c) => {
        const init = (c.name || "?").trim().charAt(0).toUpperCase();
        const avatarHtml = c.photoUrl
          ? `<img class="ref-comment-avatar" src="${escHtml(c.photoUrl)}" alt="${escHtml(c.name)}" />`
          : `<span class="ref-comment-avatar">${escHtml(init)}</span>`;
        return `
          <div class="ref-comment-item">
            ${avatarHtml}
            <div style="min-width:0;flex:1;">
              <div style="display:flex;justify-content:space-between;gap:8px;font-size:0.84rem;">
                <strong>${escHtml(c.name)}</strong>
                <span class="ref-muted-sm">${escHtml(c.date)}</span>
              </div>
              <p class="ref-text" style="margin-top:3px;">${escHtml(c.text)}</p>
            </div>
          </div>
        `;
      })
      .join("");
  }

  document.getElementById("ref-comment-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("cmt-name");
    const bodyInput = document.getElementById("cmt-body");
    const fileInput = document.getElementById("cmt-photo");
    const nameVal = (nameInput?.value || "").trim();
    const bodyVal = (bodyInput?.value || "").trim();
    if (!nameVal || !bodyVal) return;

    const addItem = (photoUrl = "") => {
      comments.unshift({
        name: nameVal,
        date: "Baru saja",
        text: bodyVal,
        photoUrl
      });
      drawComments();
      e.target.reset();
    };

    const file = fileInput?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => addItem(String(reader.result || ""));
      reader.readAsDataURL(file);
    } else {
      addItem("");
    }
  });

  drawComments();
}

function initRefScrollAndNav() {
  const reveals = Array.from(document.querySelectorAll(".ref-reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("shown");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    reveals.forEach((el) => {
      io.observe(el);
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add("shown");
    });
  } else {
    reveals.forEach((el) => el.classList.add("shown"));
  }

  const navLinks = Array.from(document.querySelectorAll(".ref-nav-link[data-nav]"));
  const mascot = document.getElementById("ref-mascot");

  window.addEventListener(
    "scroll",
    () => {
      let current = "home";
      ["home", "about", "portfolio", "contact"].forEach((id) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        const top = sec.getBoundingClientRect().top;
        if (top <= 180) current = id;
      });

      navLinks.forEach((a) => {
        a.classList.toggle("active", a.dataset.nav === current);
      });
      if (mascot) {
        const labels = { home: "••", about: "^ ^", portfolio: "◈ ◈", contact: "✉" };
        mascot.textContent = labels[current] || "••";
      }
    },
    { passive: true }
  );
}

(function startReferencePortfolio() {
  injectReferenceStyles();
  renderRefEducation("all");
  renderRefHighlightsAndGallery();
  initRefTools();
  initRefScrollAndNav();

  document.querySelectorAll("[data-edu-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("[data-edu-filter]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderRefEducation(chip.dataset.eduFilter || "all");
    });
  });

  const openAvatar = () => {
    openRefModal({
      badge: "FOTO PROFIL",
      image: PORTFOLIO_DATA.profile.avatar,
      title: PORTFOLIO_DATA.profile.name,
      sub: PORTFOLIO_DATA.profile.role,
      desc: `Taruh foto profilmu di ${PORTFOLIO_DATA.profile.avatar} agar tampil di sini.`
    });
  };
  document.getElementById("ref-avatar-trigger")?.addEventListener("click", openAvatar);
  document.getElementById("ref-btn-avatar-view")?.addEventListener("click", openAvatar);

  document.getElementById("ref-modal-close")?.addEventListener("click", closeRefModal);
  refModal?.addEventListener("click", (e) => {
    if (e.target === refModal) closeRefModal();
  });
})();