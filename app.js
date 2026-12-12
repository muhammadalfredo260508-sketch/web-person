// ==========================================
// DATA PROFIL UTAMA ALFREDO
// ==========================================
const ALFREDO_PROFILE = {
  name: "Muhammad Alfredo",
  role: "Mahasiswa S1 Informatika • Web & Visual Enthusiast",
  motto: "Membangun portofolio yang berkarakter, hidup, dan fungsional.",
  hobbies: [
    {
      id: "modif-motor",
      badge: "HOBI • NGABERS & MODIF MOTOR",
      title: "Ngabers & Modifikasi Motor",
      image: "assets/hobby-motor.jpg",
      note: "Menikmati suasana ngabers serta detail rombakan tampilan motor, kaki-kaki, dan gaya modifikasi yang bersih."
    },
    {
      id: "menggambar",
      badge: "HOBI • MENGGAMBAR",
      title: "Menggambar & Visual Sketch",
      image: "assets/hobby-gambar.jpg",
      note: "Menuangkan ide, karakter, dan konsep visual ke dalam bentuk gambar dan sketsa."
    }
  ],
  favoriteFood: {
    id: "nasi-goreng",
    badge: "MAKANAN FAVORIT",
    title: "Nasi Goreng",
    image: "assets/nasi-goreng.jpg",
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
    badge: "SMA • LULUSAN 2024",
    title: "SMA Perguruan Rakyat 1 Jakarta",
    period: "Lulusan 2024",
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
    question: "2. Gaya istirahat / recharge favorit setelah aktivitas padat?",
    options: [
      { label: "Ngabers / jalan santai menikmati suasana", tag: "Road & Vibe", points: 25 },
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
// TEMA CLASSIC GLADIATOR + ANIMASI OPEN & UI MEWAH
// ==========================================
function injectGladiatorLuxuryStyles() {
  if (document.getElementById("gladiator-luxury-style")) return;
  const style = document.createElement("style");
  style.id = "gladiator-luxury-style";
  style.textContent = `
    :root {
      --glad-bg: #0c0907;
      --glad-surface: rgba(24, 18, 14, 0.94);
      --glad-surface-2: rgba(35, 26, 20, 0.96);
      --glad-gold: #e2b84b;
      --glad-gold-bright: #ffe08a;
      --glad-gold-line: rgba(226, 184, 75, 0.34);
      --glad-crimson: #9e2424;
      --glad-emerald: #2b8a5b;
      --glad-text: #f8f1e6;
      --glad-muted: #cbbba6;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body.glad-body {
      margin: 0;
      font-family: "Georgia", "Times New Roman", serif;
      color: var(--glad-text);
      background:
        radial-gradient(ellipse at 50% -8%, rgba(226, 184, 75, 0.16), transparent 52%),
        radial-gradient(circle at 85% 20%, rgba(158, 36, 36, 0.12), transparent 40%),
        linear-gradient(180deg, #0b0806 0%, #140f0c 48%, #090705 100%);
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* ANIMASI GERBANG / TIRAI PEMBUKA HALAMAN (OPEN CURTAIN) */
    .glad-curtain-overlay {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: grid;
      grid-template-columns: 1fr 1fr;
      pointer-events: none;
    }

    .glad-curtain-panel {
      background: linear-gradient(180deg, #17110d 0%, #0d0907 100%);
      border-bottom: 2px solid var(--glad-gold);
      transition: transform 0.95s cubic-bezier(0.77, 0, 0.175, 1);
      position: relative;
    }

    .glad-curtain-panel.left {
      border-right: 1px solid rgba(226, 184, 75, 0.45);
    }

    .glad-curtain-panel.right {
      border-left: 1px solid rgba(226, 184, 75, 0.45);
    }

    .glad-curtain-emblem {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) scale(1);
      z-index: 10001;
      padding: 14px 26px;
      border-radius: 999px;
      border: 1.5px solid var(--glad-gold);
      background: rgba(18, 13, 10, 0.96);
      color: var(--glad-gold-bright);
      letter-spacing: 0.18em;
      font-size: 0.85rem;
      font-weight: 700;
      box-shadow: 0 0 36px rgba(226, 184, 75, 0.28);
      pointer-events: none;
      transition: opacity 0.45s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }

    body.glad-opened .glad-curtain-panel.left {
      transform: translateX(-100%);
    }

    body.glad-opened .glad-curtain-panel.right {
      transform: translateX(100%);
    }

    body.glad-opened .glad-curtain-emblem {
      opacity: 0;
      transform: translate(-50%, -50%) scale(1.18);
    }

    .glad-container {
      width: 100%;
      max-width: 1160px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* HEADER / TOPBAR */
    .glad-topbar {
      position: sticky;
      top: 0;
      z-index: 80;
      background: rgba(12, 9, 7, 0.88);
      backdrop-filter: blur(12px);
      border-bottom: 1.5px solid var(--glad-gold-line);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
    }

    .glad-topbar-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 13px 0;
    }

    .glad-brand {
      display: inline-flex;
      align-items: center;
      gap: 11px;
      text-decoration: none;
      color: var(--glad-text);
      font-weight: 700;
      letter-spacing: 0.1em;
      font-size: 1rem;
    }

    .glad-shield {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: 1.5px solid var(--glad-gold);
      background: linear-gradient(145deg, rgba(158, 36, 36, 0.45), rgba(226, 184, 75, 0.18));
      color: var(--glad-gold-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      box-shadow: 0 0 18px rgba(226, 184, 75, 0.2);
    }

    .glad-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
    }

    .glad-nav a {
      position: relative;
      color: var(--glad-muted);
      text-decoration: none;
      font-size: 0.88rem;
      padding: 6px 10px;
      border-radius: 8px;
      transition: color 0.22s ease, background 0.22s ease;
    }

    .glad-nav a:hover {
      color: var(--glad-gold-bright);
      background: rgba(226, 184, 75, 0.1);
    }

    /* HERO PROFIL + HOBI & MAKANAN FAVORIT */
    .glad-hero {
      padding: 36px 0 18px;
    }

    .glad-hero-card {
      position: relative;
      border-radius: 22px;
      border: 1.5px solid var(--glad-gold-line);
      background:
        linear-gradient(135deg, rgba(226, 184, 75, 0.08), transparent 42%),
        linear-gradient(170deg, rgba(29, 22, 17, 0.96), rgba(15, 11, 9, 0.98));
      padding: 30px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 232, 163, 0.15);
      overflow: hidden;
    }

    .glad-hero-card::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(115deg, transparent 35%, rgba(255, 224, 138, 0.07) 50%, transparent 65%);
      transform: translateX(-100%);
      animation: gladShineSweep 5.5s ease-in-out infinite;
      pointer-events: none;
    }

    @keyframes gladShineSweep {
      0%, 70% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }

    .glad-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 13px;
      border-radius: 999px;
      border: 1px solid rgba(226, 184, 75, 0.45);
      background: rgba(226, 184, 75, 0.12);
      color: var(--glad-gold-bright);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      margin-bottom: 12px;
    }

    .glad-hero-title {
      margin: 0 0 10px;
      font-size: clamp(1.9rem, 4.2vw, 2.9rem);
      line-height: 1.14;
      color: #fff9ee;
    }

    .glad-hero-desc {
      margin: 0 0 22px;
      max-width: 760px;
      color: var(--glad-muted);
      font-size: 1rem;
      line-height: 1.65;
    }

    .glad-highlight-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
      gap: 14px;
    }

    .glad-highlight-box {
      padding: 16px 18px;
      border-radius: 16px;
      border: 1.5px solid rgba(226, 184, 75, 0.3);
      background: rgba(14, 10, 8, 0.88);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
    }

    .glad-highlight-box:hover {
      transform: translateY(-4px);
      border-color: var(--glad-gold);
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.45);
    }

    .glad-highlight-kicker {
      display: block;
      font-size: 0.73rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--glad-gold);
      margin-bottom: 6px;
    }

    .glad-highlight-name {
      margin: 0 0 5px;
      font-size: 1.08rem;
      font-weight: 700;
      color: #fff6e6;
    }

    .glad-highlight-text {
      margin: 0;
      font-size: 0.87rem;
      color: var(--glad-muted);
      line-height: 1.48;
    }

    /* SECTION WRAPPER */
    .glad-section {
      padding: 30px 0;
    }

    .glad-section-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
      padding-bottom: 12px;
      border-bottom: 1.5px solid rgba(226, 184, 75, 0.28);
    }

    .glad-section-title {
      margin: 0;
      font-size: 1.48rem;
      color: #fff7e8;
    }

    .glad-section-sub {
      margin: 4px 0 0;
      font-size: 0.9rem;
      color: var(--glad-muted);
    }

    /* KARTU GALERI HOBI & MAKANAN FAVORIT */
    .glad-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 18px;
    }

    .glad-card {
      border-radius: 18px;
      border: 1.5px solid rgba(226, 184, 75, 0.32);
      background: var(--glad-surface);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.38);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, box-shadow 0.28s ease;
    }

    .glad-card:hover {
      transform: translateY(-6px);
      border-color: var(--glad-gold-bright);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.52), 0 0 24px rgba(226, 184, 75, 0.14);
    }

    .glad-card-photo {
      width: 100%;
      height: 205px;
      background: var(--glad-surface-2);
      border-bottom: 1px solid rgba(226, 184, 75, 0.25);
      overflow: hidden;
      cursor: pointer;
      position: relative;
    }

    .glad-card-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glad-card:hover .glad-card-photo img {
      transform: scale(1.06);
    }

    .glad-photo-empty {
      width: 100%;
      height: 100%;
      display: none;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 16px;
      font-size: 0.85rem;
      color: var(--glad-muted);
    }

    .glad-card-content {
      padding: 16px 18px 18px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }

    .glad-pill {
      display: inline-block;
      width: fit-content;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(226, 184, 75, 0.4);
      background: rgba(226, 184, 75, 0.12);
      color: var(--glad-gold-bright);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.06em;
    }

    .glad-card-heading {
      margin: 0;
      font-size: 1.12rem;
      color: #fff9ee;
    }

    .glad-card-desc {
      margin: 0;
      font-size: 0.9rem;
      color: var(--glad-muted);
      line-height: 1.5;
      flex: 1;
    }

    /* FITUR KESEHATAN & KUESIONER */
    .glad-tools-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 16px;
    }

    .glad-tab-btn {
      appearance: none;
      border: 1.5px solid rgba(226, 184, 75, 0.32);
      background: var(--glad-surface);
      color: var(--glad-muted);
      padding: 10px 16px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 0.88rem;
      cursor: pointer;
      transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glad-tab-btn:hover {
      transform: translateY(-2px);
      border-color: var(--glad-gold);
      color: #fff6e5;
    }

    .glad-tab-btn.active {
      background: linear-gradient(135deg, #e2b84b, #b58722);
      border-color: var(--glad-gold-bright);
      color: #150f09;
      box-shadow: 0 8px 22px rgba(226, 184, 75, 0.3);
    }

    .glad-tool-panel {
      display: none;
      border-radius: 20px;
      border: 1.5px solid var(--glad-gold-line);
      background: var(--glad-surface);
      padding: 22px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.45);
      animation: gladPanelOpen 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glad-tool-panel.active {
      display: block;
    }

    @keyframes gladPanelOpen {
      from { opacity: 0; transform: translateY(10px) scale(0.99); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .glad-form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
      margin-bottom: 16px;
    }

    .glad-field label {
      display: block;
      font-size: 0.82rem;
      font-weight: 700;
      color: var(--glad-gold);
      margin-bottom: 6px;
      letter-spacing: 0.04em;
    }

    .glad-input, .glad-select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 11px;
      border: 1.5px solid rgba(226, 184, 75, 0.32);
      background: #110c09;
      color: var(--glad-text);
      font-size: 0.92rem;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .glad-input:focus, .glad-select:focus {
      border-color: var(--glad-gold-bright);
      box-shadow: 0 0 0 3px rgba(226, 184, 75, 0.16);
    }

    .glad-result-box {
      margin-top: 16px;
      padding: 16px 18px;
      border-radius: 16px;
      border: 1.5px solid rgba(226, 184, 75, 0.36);
      background: rgba(15, 11, 8, 0.92);
    }

    .glad-meter-track {
      width: 100%;
      height: 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(226, 184, 75, 0.25);
      overflow: hidden;
      margin: 10px 0 8px;
    }

    .glad-meter-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, #4ade80, #e2b84b, #f87171);
      transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glad-bpm-pulse {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 2px solid var(--glad-gold);
      background: rgba(158, 36, 36, 0.28);
      font-size: 1.5rem;
      transition: transform 0.14s ease;
    }

    .glad-bpm-pulse.beat {
      transform: scale(1.18);
    }

    .glad-quiz-card {
      padding: 15px 16px;
      border-radius: 14px;
      border: 1px solid rgba(226, 184, 75, 0.25);
      background: rgba(15, 11, 8, 0.86);
      margin-bottom: 12px;
    }

    .glad-quiz-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 8px;
      margin-top: 10px;
    }

    .glad-option-btn {
      appearance: none;
      text-align: left;
      padding: 10px 12px;
      border-radius: 11px;
      border: 1.2px solid rgba(226, 184, 75, 0.26);
      background: rgba(31, 23, 17, 0.9);
      color: var(--glad-text);
      font-size: 0.86rem;
      cursor: pointer;
      transition: all 0.18s ease;
    }

    .glad-option-btn:hover {
      border-color: var(--glad-gold);
      background: rgba(226, 184, 75, 0.12);
    }

    .glad-option-btn.selected {
      background: linear-gradient(135deg, rgba(226, 184, 75, 0.28), rgba(158, 36, 36, 0.28));
      border-color: var(--glad-gold-bright);
      color: #fff9ee;
      font-weight: 700;
    }

    /* TOMBOL & FILTER */
    .glad-filter-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }

    .glad-filter-chip {
      appearance: none;
      border: 1.2px solid rgba(226, 184, 75, 0.34);
      background: var(--glad-surface);
      color: var(--glad-muted);
      padding: 7px 14px;
      border-radius: 999px;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .glad-filter-chip.active,
    .glad-filter-chip:hover {
      background: var(--glad-gold);
      border-color: var(--glad-gold-bright);
      color: #150f09;
    }

    .glad-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 9px 14px;
      border-radius: 11px;
      border: 1.2px solid rgba(226, 184, 75, 0.45);
      background: rgba(226, 184, 75, 0.14);
      color: #fff7e6;
      font-size: 0.85rem;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, border-color 0.2s ease;
    }

    .glad-btn:hover {
      transform: translateY(-2px);
      background: rgba(226, 184, 75, 0.26);
      border-color: var(--glad-gold-bright);
    }

    .glad-btn-primary {
      background: linear-gradient(135deg, #e2b84b, #b78823);
      border-color: var(--glad-gold-bright);
      color: #161009;
    }

    .glad-btn-primary:hover {
      background: linear-gradient(135deg, #ecc55d, #c6942a);
    }

    .glad-btn-maps {
      background: linear-gradient(135deg, #2b8a5b, #1d5e3e);
      border-color: rgba(134, 239, 172, 0.4);
      color: #ffffff;
    }

    .glad-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }

    /* SCROLL REVEAL */
    .glad-reveal {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glad-reveal.shown {
      opacity: 1;
      transform: translateY(0);
    }

    /* MODAL */
    .glad-modal {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(7, 5, 4, 0.85);
      backdrop-filter: blur(6px);
    }

    .glad-modal.open {
      display: flex;
      animation: gladModalOpen 0.26s cubic-bezier(0.22, 1, 0.36, 1);
    }

    @keyframes gladModalOpen {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }

    .glad-modal-card {
      width: 100%;
      max-width: 700px;
      border-radius: 20px;
      border: 1.5px solid var(--glad-gold);
      background: #17120e;
      padding: 20px;
      color: var(--glad-text);
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7);
    }

    .glad-modal-img {
      width: 100%;
      max-height: 56vh;
      object-fit: contain;
      border-radius: 12px;
      background: #0c0907;
      border: 1px solid rgba(226, 184, 75, 0.26);
      margin-bottom: 12px;
      display: block;
    }

    .glad-footer {
      margin-top: 32px;
      padding: 22px 0 34px;
      border-top: 1px solid rgba(226, 184, 75, 0.25);
      text-align: center;
      color: var(--glad-muted);
      font-size: 0.86rem;
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// RENDER HALAMAN PORTOFOLIO GLADIATOR LENGKAP
// ==========================================
function buildGladiatorPortfolio() {
  injectGladiatorLuxuryStyles();
  document.body.classList.add("glad-body");

  const personalCards = [...ALFREDO_PROFILE.hobbies, ALFREDO_PROFILE.favoriteFood];

  document.body.innerHTML = `
    <!-- ANIMASI TIRAI PEMBUKA HALAMAN -->
    <div class="glad-curtain-overlay" aria-hidden="true">
      <div class="glad-curtain-panel left"></div>
      <div class="glad-curtain-panel right"></div>
    </div>
    <div class="glad-curtain-emblem" aria-hidden="true">ALFREDO • GLADIUS</div>

    <header class="glad-topbar">
      <div class="glad-container glad-topbar-inner">
        <a href="#profil" class="glad-brand">
          <span class="glad-shield">IX</span>
          <span>ALFREDO.PORTFOLIO</span>
        </a>
        <nav class="glad-nav" aria-label="Navigasi Utama">
          <a href="#profil">Profil</a>
          <a href="#hobi-favorit">Hobi &amp; Favorit</a>
          <a href="#fitur-interaktif">Kesehatan &amp; Kuesioner</a>
          <a href="#pendidikan">Pendidikan &amp; Maps</a>
        </nav>
      </div>
    </header>

    <main class="glad-container">
      <!-- HERO PROFIL + HOBI & MAKANAN FAVORIT DI HALAMAN UTAMA -->
      <section id="profil" class="glad-hero glad-reveal">
        <div class="glad-hero-card">
          <span class="glad-tag">⚔️ Classic Gladiator Edition • Personal Site</span>
          <h1 class="glad-hero-title">${escapeHtml(ALFREDO_PROFILE.name)}</h1>
          <p class="glad-hero-desc">
            ${escapeHtml(ALFREDO_PROFILE.role)} — ${escapeHtml(ALFREDO_PROFILE.motto)}
          </p>

          <div class="glad-highlight-grid">
            <div class="glad-highlight-box">
              <span class="glad-highlight-kicker">🏍️ HOBI • NGABERS &amp; MODIF MOTOR</span>
              <p class="glad-highlight-name">Ngabers &amp; Modifikasi Motor</p>
              <p class="glad-highlight-text">Menyukai suasana ngabers serta rombakan dan detail tampilan motor.</p>
            </div>
            <div class="glad-highlight-box">
              <span class="glad-highlight-kicker">🎨 HOBI • MENGGAMBAR</span>
              <p class="glad-highlight-name">Menggambar &amp; Visual Sketch</p>
              <p class="glad-highlight-text">Senang menuangkan ide, karakter, dan konsep visual ke dalam gambar.</p>
            </div>
            <div class="glad-highlight-box">
              <span class="glad-highlight-kicker">🍛 MAKANAN FAVORIT</span>
              <p class="glad-highlight-name">${escapeHtml(ALFREDO_PROFILE.favoriteFood.title)}</p>
              <p class="glad-highlight-text">${escapeHtml(ALFREDO_PROFILE.favoriteFood.note)}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- BAGIAN DETAIL HOBI & MAKANAN FAVORIT -->
      <section id="hobi-favorit" class="glad-section glad-reveal">
        <div class="glad-section-header">
          <div>
            <h2 class="glad-section-title">Hobi &amp; Makanan Favorit Alfredo</h2>
            <p class="glad-section-sub">Klik gambar atau tombol detail untuk membuka preview dengan animasi halus.</p>
          </div>
        </div>
        <div id="glad-personal-grid" class="glad-cards-grid"></div>
      </section>

      <!-- FITUR INTERAKTIF: IDEAL TB/BB, DETAK JANTUNG, & KUESIONER -->
      <section id="fitur-interaktif" class="glad-section glad-reveal">
        <div class="glad-section-header">
          <div>
            <h2 class="glad-section-title">Pusat Cek Kesehatan &amp; Kuesioner</h2>
            <p class="glad-section-sub">Fitur tambahan untuk cek berat badan ideal, detak jantung (BPM), dan kuesioner umum.</p>
          </div>
        </div>

        <div class="glad-tools-tabs" role="tablist" aria-label="Pilih Fitur">
          <button type="button" class="glad-tab-btn active" data-tool="bmi">⚖️ Cek Ideal TB &amp; BB</button>
          <button type="button" class="glad-tab-btn" data-tool="bpm">💓 Detak Jantung (BPM)</button>
          <button type="button" class="glad-tab-btn" data-tool="quiz">📝 Kuesioner Umum</button>
        </div>

        <!-- FITUR 1: CEK IDEAL TINGGI & BERAT BADAN -->
        <div id="tool-bmi" class="glad-tool-panel active">
          <h3 style="margin:0 0 6px;color:#fff8eb;">Kalkulator Tinggi Badan, Berat Badan Ideal &amp; BMI</h3>
          <p class="glad-section-sub" style="margin-bottom:14px;">
            Masukkan tinggi badan (cm) dan berat badan (kg) untuk melihat perkiraan berat badan ideal dan posisi BMI.
          </p>
          <div class="glad-form-grid">
            <div class="glad-field">
              <label for="bmi-height">Tinggi Badan (cm)</label>
              <input type="number" id="bmi-height" class="glad-input" min="100" max="240" value="170" />
            </div>
            <div class="glad-field">
              <label for="bmi-weight">Berat Badan (kg)</label>
              <input type="number" id="bmi-weight" class="glad-input" min="25" max="250" value="62" />
            </div>
            <div class="glad-field">
              <label for="bmi-gender">Gender (Rumus Broca)</label>
              <select id="bmi-gender" class="glad-select">
                <option value="male">Laki-laki</option>
                <option value="female">Perempuan</option>
              </select>
            </div>
          </div>
          <button type="button" id="btn-calc-bmi" class="glad-btn glad-btn-primary">⚖️ Hitung Ideal Sekarang</button>

          <div id="bmi-result" class="glad-result-box">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;">
              <div>
                <div style="font-size:0.8rem;color:#d4af37;font-weight:700;">HASIL ANALISIS</div>
                <div id="bmi-summary-text" style="font-size:1.05rem;font-weight:700;margin-top:3px;">-</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:0.8rem;color:#cbbba6;">Skor BMI</div>
                <div id="bmi-score-text" style="font-size:1.25rem;font-weight:700;color:#ffe08a;">-</div>
              </div>
            </div>
            <div class="glad-meter-track">
              <div id="bmi-meter-fill" class="glad-meter-fill"></div>
            </div>
            <div id="bmi-detail-text" style="font-size:0.88rem;color:#cbbba6;line-height:1.5;"></div>
          </div>
        </div>

        <!-- FITUR 2: DETAK JANTUNG (BPM) & ZONA AKTIVITAS -->
        <div id="tool-bpm" class="glad-tool-panel">
          <h3 style="margin:0 0 6px;color:#fff8eb;">Cek Detak Jantung (BPM) &amp; Zona Latihan</h3>
          <p class="glad-section-sub" style="margin-bottom:14px;">
            Hitung estimasi zona detak jantung berdasarkan usia &amp; aktivitas, atau tekan tombol <strong>Ketuk Denyut</strong> mengikuti detak nadimu.
          </p>
          <div class="glad-form-grid">
            <div class="glad-field">
              <label for="bpm-age">Usia (Tahun)</label>
              <input type="number" id="bpm-age" class="glad-input" min="10" max="100" value="19" />
            </div>
            <div class="glad-field">
              <label for="bpm-activity">Kondisi Saat Ini</label>
              <select id="bpm-activity" class="glad-select">
                <option value="rest">Istirahat / Santai</option>
                <option value="light">Aktivitas Ringan / Jalan</option>
                <option value="moderate">Olahraga Sedang</option>
                <option value="vigorous">Latihan Intens / Berat</option>
              </select>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
            <button type="button" id="btn-calc-bpm-zone" class="glad-btn glad-btn-primary">💓 Hitung Zona BPM</button>
            <button type="button" id="btn-tap-bpm" class="glad-btn">👆 Ketuk Denyut (Tap BPM)</button>
            <button type="button" id="btn-reset-tap-bpm" class="glad-btn">Reset Ketukan</button>
            <div id="bpm-heart-icon" class="glad-bpm-pulse" aria-hidden="true">❤️</div>
          </div>

          <div id="bpm-result" class="glad-result-box">
            <div id="bpm-zone-headline" style="font-size:1.05rem;font-weight:700;color:#ffe08a;">-</div>
            <p id="bpm-zone-desc" style="margin:6px 0 0;font-size:0.89rem;color:#cbbba6;line-height:1.5;"></p>
            <p id="bpm-tap-readout" style="margin:8px 0 0;font-size:0.88rem;color:#f8f1e6;">
              Ketukan manual: <strong>0</strong> ketukan • Rata-rata: <strong>-</strong> BPM
            </p>
          </div>
        </div>

        <!-- FITUR 3: KUESIONER / PERTANYAAN UMUM -->
        <div id="tool-quiz" class="glad-tool-panel">
          <h3 style="margin:0 0 6px;color:#fff8eb;">Kuesioner Pertanyaan Umum</h3>
          <p class="glad-section-sub" style="margin-bottom:14px;">
            Jawab pertanyaan umum di bawah untuk melihat ringkasan gaya keseharian dan fokus aktivitasmu.
          </p>
          <div id="glad-quiz-list"></div>
          <div class="glad-actions">
            <button type="button" id="btn-submit-quiz" class="glad-btn glad-btn-primary">📜 Lihat Hasil Kuesioner</button>
            <button type="button" id="btn-reset-quiz" class="glad-btn">Reset Jawaban</button>
          </div>
          <div id="quiz-result-box" class="glad-result-box" style="display:none;">
            <div id="quiz-result-title" style="font-size:1.06rem;font-weight:700;color:#ffe08a;"></div>
            <p id="quiz-result-desc" style="margin:6px 0 0;font-size:0.89rem;color:#cbbba6;line-height:1.5;"></p>
          </div>
        </div>
      </section>

      <!-- RIWAYAT PENDIDIKAN + GOOGLE MAPS -->
      <section id="pendidikan" class="glad-section glad-reveal">
        <div class="glad-section-header">
          <div>
            <h2 class="glad-section-title">Riwayat Pendidikan &amp; Google Maps</h2>
            <p class="glad-section-sub">Filter jenjang pendidikan dan buka lokasi langsung di Google Maps.</p>
          </div>
        </div>

        <div class="glad-filter-row" role="tablist" aria-label="Filter Jenjang Pendidikan">
          <button type="button" class="glad-filter-chip active" data-edu-filter="all">Semua</button>
          <button type="button" class="glad-filter-chip" data-edu-filter="kuliah">Kuliah</button>
          <button type="button" class="glad-filter-chip" data-edu-filter="sma">SMA</button>
          <button type="button" class="glad-filter-chip" data-edu-filter="smp">SMP</button>
          <button type="button" class="glad-filter-chip" data-edu-filter="sd">SD</button>
        </div>

        <div id="glad-edu-grid" class="glad-cards-grid"></div>
      </section>
    </main>

    <footer class="glad-footer">
      <div class="glad-container">
        ${escapeHtml(ALFREDO_PROFILE.name)} • Portofolio Personal • Tema Classic Gladiator
      </div>
    </footer>

    <!-- MODAL DETAIL & LIGHTBOX GAMBAR -->
    <div id="glad-modal" class="glad-modal" aria-hidden="true">
      <div class="glad-modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <span id="glad-modal-badge" class="glad-pill">Detail</span>
          <button type="button" id="glad-modal-close" class="glad-btn">✕ Tutup</button>
        </div>
        <img id="glad-modal-img" class="glad-modal-img" src="" alt="" />
        <h3 id="glad-modal-title" style="margin:0 0 6px;font-size:1.2rem;color:#fff9ee;"></h3>
        <p id="glad-modal-sub" style="margin:0 0 8px;font-size:0.86rem;color:#e2b84b;"></p>
        <p id="glad-modal-desc" style="margin:0;font-size:0.92rem;color:#d6c6b2;line-height:1.55;"></p>
        <div id="glad-modal-extra" class="glad-actions"></div>
      </div>
    </div>
  `;

  // Jalankan animasi pembuka tirai (open) sesaat setelah render
  requestAnimationFrame(() => {
    setTimeout(() => {
      document.body.classList.add("glad-opened");
    }, 180);
  });

  // Navigasi tab fitur (BMI / Detak Jantung / Kuesioner)
  document.querySelectorAll(".glad-tab-btn[data-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tool;
      if (!target) return;
      document.querySelectorAll(".glad-tab-btn[data-tool]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".glad-tool-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tool-${target}`)?.classList.add("active");
    });
  });

  // Render kartu hobi & makanan favorit
  const personalGrid = document.getElementById("glad-personal-grid");
  if (personalGrid) {
    personalGrid.innerHTML = personalCards
      .map(
        (item) => `
        <article class="glad-card" data-personal-id="${escapeHtml(item.id)}">
          <div class="glad-card-photo" title="Klik untuk melihat gambar besar">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(item.title)}"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="glad-photo-empty">
              <div>
                <strong>${escapeHtml(item.title)}</strong><br/>
                <span>Taruh foto di <code>${escapeHtml(item.image)}</code></span>
              </div>
            </div>
          </div>
          <div class="glad-card-content">
            <span class="glad-pill">${escapeHtml(item.badge)}</span>
            <h3 class="glad-card-heading">${escapeHtml(item.title)}</h3>
            <p class="glad-card-desc">${escapeHtml(item.note)}</p>
            <div class="glad-actions">
              <button type="button" class="glad-btn" data-open-personal="${escapeHtml(item.id)}">
                Buka Detail
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    personalGrid.querySelectorAll("[data-personal-id]").forEach((card) => {
      const found = personalCards.find((it) => it.id === card.dataset.personalId);
      if (!found) return;
      const openAction = () => {
        openModalBox({
          badge: found.badge,
          image: found.image,
          title: found.title,
          desc: found.note
        });
      };
      card.querySelector(".glad-card-photo")?.addEventListener("click", openAction);
      card.querySelector("[data-open-personal]")?.addEventListener("click", openAction);
    });
  }

  // Render pendidikan + Google Maps
  renderEducationList("all");
  document.querySelectorAll("[data-edu-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("[data-edu-filter]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderEducationList(chip.dataset.eduFilter || "all");
    });
  });

  // Inisialisasi fitur BMI, Detak Jantung, Kuesioner, dan Scroll Reveal
  initBmiCalculator();
  initHeartRateTool();
  initQuestionnaireTool();
  initRevealObserver();
}

// ==========================================
// MODAL DETAIL & LIGHTBOX
// ==========================================
const gladModal = document.getElementById("glad-modal");

function openModalBox({ badge, image, title, sub = "", desc = "", extraHtml = "" }) {
  if (!gladModal) return;
  const badgeEl = document.getElementById("glad-modal-badge");
  const imgEl = document.getElementById("glad-modal-img");
  const titleEl = document.getElementById("glad-modal-title");
  const subEl = document.getElementById("glad-modal-sub");
  const descEl = document.getElementById("glad-modal-desc");
  const extraEl = document.getElementById("glad-modal-extra");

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

  gladModal.classList.add("open");
  gladModal.setAttribute("aria-hidden", "false");
}

function closeModalBox() {
  if (!gladModal) return;
  gladModal.classList.remove("open");
  gladModal.setAttribute("aria-hidden", "true");
}

document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "glad-modal-close") closeModalBox();
  if (e.target && e.target.id === "glad-modal") closeModalBox();
});

// ==========================================
// RENDER PENDIDIKAN & GOOGLE MAPS
// ==========================================
function renderEducationList(filter = "all") {
  const eduGrid = document.getElementById("glad-edu-grid");
  if (!eduGrid) return;

  const list = filter === "all"
    ? EDUCATION_DATA
    : EDUCATION_DATA.filter((item) => item.level === filter);

  eduGrid.innerHTML = list
    .map(
      (item) => `
      <article class="glad-card">
        <div class="glad-card-photo" title="Klik untuk detail">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="glad-photo-empty">
            <div>
              <strong>${escapeHtml(item.title)}</strong><br/>
              <span>${escapeHtml(item.period)}</span>
            </div>
          </div>
        </div>
        <div class="glad-card-content">
          <span class="glad-pill">${escapeHtml(item.badge)} • ${escapeHtml(item.period)}</span>
          <h3 class="glad-card-heading">${escapeHtml(item.title)}</h3>
          <p class="glad-card-desc">${escapeHtml(item.address)}</p>
          <div class="glad-actions">
            <button type="button" class="glad-btn" data-edu-modal="${escapeHtml(item.id)}">
              Detail &amp; Salin
            </button>
            <a
              class="glad-btn glad-btn-maps"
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

  eduGrid.querySelectorAll("[data-edu-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = EDUCATION_DATA.find((d) => d.id === btn.dataset.eduModal);
      if (!target) return;
      openModalBox({
        badge: `${target.badge} • ${target.period}`,
        image: target.image,
        title: target.title,
        sub: target.address,
        desc: target.note,
        extraHtml: `
          <button type="button" class="glad-btn" id="glad-copy-address-btn">📋 Salin Alamat</button>
          <a
            class="glad-btn glad-btn-maps"
            href="${getGoogleMapsSearchUrl(target.address)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            📍 Buka di Google Maps
          </a>
          <a
            class="glad-btn"
            href="${getGoogleMapsDirectionsUrl(target.address)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            🧭 Petunjuk Arah
          </a>
          <span id="glad-copy-msg" style="font-size:0.84rem;color:#ffe08a;align-self:center;"></span>
        `
      });

      document.getElementById("glad-copy-address-btn")?.addEventListener("click", async () => {
        const msgEl = document.getElementById("glad-copy-msg");
        try {
          await navigator.clipboard.writeText(target.address);
          if (msgEl) msgEl.textContent = "Alamat tersalin!";
        } catch {
          if (msgEl) msgEl.textContent = "Gagal menyalin.";
        }
      });
    });
  });
}

// ==========================================
// FITUR 1: CEK IDEAL TINGGI & BERAT BADAN
// ==========================================
function initBmiCalculator() {
  const hInput = document.getElementById("bmi-height");
  const wInput = document.getElementById("bmi-weight");
  const gSelect = document.getElementById("bmi-gender");
  const btn = document.getElementById("btn-calc-bmi");

  function computeBmi() {
    const heightCm = Math.max(100, Math.min(240, Number(hInput?.value) || 170));
    const weightKg = Math.max(25, Math.min(250, Number(wInput?.value) || 62));
    const gender = gSelect?.value === "female" ? "female" : "male";

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    // Rumus Broca sederhana + rentang berat ideal sehat (BMI 18.5 - 24.9)
    const brocaIdeal = gender === "male"
      ? (heightCm - 100) * 0.9
      : (heightCm - 100) * 0.85;
    const minHealthyKg = (18.5 * heightM * heightM).toFixed(1);
    const maxHealthyKg = (24.9 * heightM * heightM).toFixed(1);

    let category = "Normal / Ideal";
    if (bmi < 18.5) category = "Kurang Berat Badan (Underweight)";
    else if (bmi >= 25 && bmi < 30) category = "Berlebih / Overweight";
    else if (bmi >= 30) category = "Obesitas";

    const pct = Math.max(6, Math.min(100, ((bmi - 14) / (36 - 14)) * 100));

    const summaryEl = document.getElementById("bmi-summary-text");
    const scoreEl = document.getElementById("bmi-score-text");
    const meterEl = document.getElementById("bmi-meter-fill");
    const detailEl = document.getElementById("bmi-detail-text");

    if (summaryEl) summaryEl.textContent = `${category} (TB ${heightCm} cm • BB ${weightKg} kg)`;
    if (scoreEl) scoreEl.textContent = bmi.toFixed(1);
    if (meterEl) meterEl.style.width = `${pct}%`;
    if (detailEl) {
      detailEl.textContent =
        `Estimasi berat badan ideal (Broca): ±${brocaIdeal.toFixed(1)} kg • Rentang berat badan sehat umum: ${minHealthyKg} – ${maxHealthyKg} kg. (Catatan: indikator umum, bukan diagnosis medis.)`;
    }
  }

  btn?.addEventListener("click", computeBmi);
  hInput?.addEventListener("input", computeBmi);
  wInput?.addEventListener("input", computeBmi);
  gSelect?.addEventListener("change", computeBmi);
  computeBmi();
}

// ==========================================
// FITUR 2: DETAK JANTUNG (BPM) & TAP DENYUT
// ==========================================
function initHeartRateTool() {
  const ageInput = document.getElementById("bpm-age");
  const actSelect = document.getElementById("bpm-activity");
  const calcBtn = document.getElementById("btn-calc-bpm-zone");
  const tapBtn = document.getElementById("btn-tap-bpm");
  const resetTapBtn = document.getElementById("btn-reset-tap-bpm");
  const heartEl = document.getElementById("bpm-heart-icon");

  let tapTimestamps = [];

  function calcZone() {
    const age = Math.max(10, Math.min(100, Number(ageInput?.value) || 19));
    const maxHr = 220 - age;
    const act = actSelect?.value || "rest";

    let label = "Zona Istirahat (Resting)";
    let low = 60;
    let high = 100;
    let note = "Detak jantung istirahat dewasa umumnya berada di kisaran 60–100 BPM.";

    if (act === "light") {
      label = "Zona Ringan (50%–60% HRmax)";
      low = Math.round(maxHr * 0.5);
      high = Math.round(maxHr * 0.6);
      note = "Cocok untuk pemanasan ringan dan aktivitas santai sehari-hari.";
    } else if (act === "moderate") {
      label = "Zona Sedang / Aerobik (60%–70% HRmax)";
      low = Math.round(maxHr * 0.6);
      high = Math.round(maxHr * 0.7);
      note = "Zona nyaman untuk menjaga daya tahan kardio secara konsisten.";
    } else if (act === "vigorous") {
      label = "Zona Intens / Keras (70%–85% HRmax)";
      low = Math.round(maxHr * 0.7);
      high = Math.round(maxHr * 0.85);
      note = "Latihan intensitas tinggi; pastikan pemanasan cukup dan hidrasi terjaga.";
    }

    const headlineEl = document.getElementById("bpm-zone-headline");
    const descEl = document.getElementById("bpm-zone-desc");
    if (headlineEl) headlineEl.textContent = `${label}: ${low} – ${high} BPM (Est. Maks: ${maxHr} BPM)`;
    if (descEl) descEl.textContent = `${note} (Informasi edukasi umum, bukan pengganti pemeriksaan medis.)`;
  }

  function updateTapReadout() {
    const readoutEl = document.getElementById("bpm-tap-readout");
    if (!readoutEl) return;
    if (tapTimestamps.length < 2) {
      readoutEl.innerHTML = `Ketukan manual: <strong>${tapTimestamps.length}</strong> ketukan • Rata-rata: <strong>-</strong> BPM (ketuk minimal 2x)`;
      return;
    }
    const intervals = [];
    for (let i = 1; i < tapTimestamps.length; i++) {
      intervals.push(tapTimestamps[i] - tapTimestamps[i - 1]);
    }
    const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    const bpm = Math.round(60000 / Math.max(250, avgMs));
    readoutEl.innerHTML = `Ketukan manual: <strong>${tapTimestamps.length}</strong> ketukan • Rata-rata: <strong>${bpm} BPM</strong>`;
  }

  calcBtn?.addEventListener("click", calcZone);
  ageInput?.addEventListener("input", calcZone);
  actSelect?.addEventListener("change", calcZone);

  tapBtn?.addEventListener("click", () => {
    const now = performance.now();
    // Reset jika jeda ketukan lebih dari 3.5 detik
    if (tapTimestamps.length && now - tapTimestamps[tapTimestamps.length - 1] > 3500) {
      tapTimestamps = [];
    }
    tapTimestamps.push(now);
    if (tapTimestamps.length > 12) tapTimestamps.shift();

    if (heartEl) {
      heartEl.classList.remove("beat");
      void heartEl.offsetWidth;
      heartEl.classList.add("beat");
    }
    updateTapReadout();
  });

  resetTapBtn?.addEventListener("click", () => {
    tapTimestamps = [];
    updateTapReadout();
  });

  calcZone();
  updateTapReadout();
}

// ==========================================
// FITUR 3: KUESIONER PERTANYAAN UMUM
// ==========================================
function initQuestionnaireTool() {
  const quizList = document.getElementById("glad-quiz-list");
  const submitBtn = document.getElementById("btn-submit-quiz");
  const resetBtn = document.getElementById("btn-reset-quiz");
  const resultBox = document.getElementById("quiz-result-box");
  const resultTitle = document.getElementById("quiz-result-title");
  const resultDesc = document.getElementById("quiz-result-desc");

  if (!quizList) return;
  const answers = {};

  quizList.innerHTML = QUESTIONNAIRE_ITEMS.map(
    (q) => `
      <div class="glad-quiz-card" data-qid="${escapeHtml(q.id)}">
        <div style="font-weight:700;color:#fff8eb;font-size:0.95rem;">${escapeHtml(q.question)}</div>
        <div class="glad-quiz-options">
          ${q.options
            .map(
              (opt, idx) => `
            <button
              type="button"
              class="glad-option-btn"
              data-qid="${escapeHtml(q.id)}"
              data-opt-idx="${idx}"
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

  quizList.querySelectorAll(".glad-option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qid = btn.dataset.qid;
      const optIdx = Number(btn.dataset.optIdx);
      const qObj = QUESTIONNAIRE_ITEMS.find((item) => item.id === qid);
      if (!qObj || !qObj.options[optIdx]) return;

      answers[qid] = qObj.options[optIdx];
      quizList.querySelectorAll(`.glad-option-btn[data-qid="${qid}"]`).forEach((b) => {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
    });
  });

  submitBtn?.addEventListener("click", () => {
    const picked = Object.values(answers);
    if (picked.length < QUESTIONNAIRE_ITEMS.length) {
      if (resultBox) resultBox.style.display = "block";
      if (resultTitle) resultTitle.textContent = "Lengkapi Semua Pertanyaan Dulu";
      if (resultDesc) {
        resultDesc.textContent = `Baru ${picked.length} dari ${QUESTIONNAIRE_ITEMS.length} pertanyaan yang dipilih.`;
      }
      return;
    }

    const totalPts = picked.reduce((acc, item) => acc + item.points, 0);
    const maxPts = QUESTIONNAIRE_ITEMS.length * 30;
    const tags = picked.map((item) => item.tag).join(" • ");

    let moodSummary = "Ritme Keseharian Seimbang";
    if (totalPts >= 95) moodSummary = "Ritme & Energi Sangat Terjaga";
    else if (totalPts < 70) moodSummary = "Perlu Perbaiki Waktu Istirahat & Ritme";

    if (resultBox) resultBox.style.display = "block";
    if (resultTitle) resultTitle.textContent = `${moodSummary} (${totalPts}/${maxPts} Poin)`;
    if (resultDesc) resultDesc.textContent = `Karakter jawabanmu: ${tags}.`;
  });

  resetBtn?.addEventListener("click", () => {
    Object.keys(answers).forEach((k) => delete answers[k]);
    quizList.querySelectorAll(".glad-option-btn").forEach((b) => b.classList.remove("selected"));
    if (resultBox) resultBox.style.display = "none";
  });
}

// ==========================================
// ANIMASI REVEAL SAAT SCROLL
// ==========================================
function initRevealObserver() {
  const targets = Array.from(document.querySelectorAll(".glad-reveal"));
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("shown"));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );

  targets.forEach((el) => {
    obs.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      el.classList.add("shown");
    }
  });
}

buildGladiatorPortfolio();