// ==========================================
// DATA PROFIL UTAMA ALFREDO
// ==========================================
const ALFREDO_PROFILE = {
  name: "Muhammad Alfredo",
  role: "Mahasiswa S1 Informatika • Web & Visual Enthusiast",
  motto: "Membangun karya web yang rapi, terstruktur, dan berkarakter.",
  hobbies: [
    {
      id: "modif-motor",
      badge: "HOBI • NGABERS & MODIF MOTOR",
      title: "Ngabers & Modifikasi Motor",
      image: "assets/hobby-motor.jpg",
      note: "Menyukai dunia ngabers, rombakan tampilan motor, detail kaki-kaki, dan gaya modifikasi yang bersih."
    },
    {
      id: "menggambar",
      badge: "HOBI • MENGGAMBAR",
      title: "Menggambar & Visual Sketch",
      image: "assets/hobby-gambar.jpg",
      note: "Senang menuangkan ide, karakter, dan konsep visual ke dalam bentuk gambar."
    }
  ],
  favoriteFood: {
    id: "nasi-goreng",
    badge: "MAKANAN FAVORIT",
    title: "Nasi Goreng",
    image: "assets/nasi-goreng.jpg",
    note: "Makanan favorit utama Alfredo—gurih, praktis, dan selalu cocok di berbagai suasana."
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
    note: "Menempuh pendidikan S1 Informatika dengan fokus pada pengembangan web, algoritma, dan antarmuka interaktif."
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
// TEMA CLASSIC GLADIATOR (CSS + ANIMASI HALUS)
// ==========================================
function injectGladiatorPortfolioStyles() {
  if (document.getElementById("gladiator-classic-style")) return;
  const style = document.createElement("style");
  style.id = "gladiator-classic-style";
  style.textContent = `
    :root {
      --glad-bg: #0f0c0a;
      --glad-surface: #181310;
      --glad-surface-2: #221b16;
      --glad-gold: #d4af37;
      --glad-gold-soft: rgba(212, 175, 55, 0.28);
      --glad-bronze: #8c5a2b;
      --glad-crimson: #8f2424;
      --glad-text: #f5efe6;
      --glad-muted: #c8baa6;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body.gladiator-body {
      margin: 0;
      font-family: "Georgia", "Times New Roman", serif;
      color: var(--glad-text);
      background:
        radial-gradient(circle at top center, rgba(212, 175, 55, 0.11), transparent 48%),
        linear-gradient(180deg, #0d0a08 0%, #15100d 50%, #0b0907 100%);
      min-height: 100vh;
    }

    .glad-container {
      width: 100%;
      max-width: 1120px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* TOPBAR CLASSIC GLADIATOR */
    .glad-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(15, 12, 10, 0.92);
      backdrop-filter: blur(10px);
      border-bottom: 1.5px solid var(--glad-gold-soft);
    }

    .glad-nav-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 14px 0;
    }

    .glad-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--glad-text);
      font-weight: 700;
      letter-spacing: 0.08em;
      font-size: 1.05rem;
    }

    .glad-crest {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      border-radius: 8px;
      border: 1.5px solid var(--glad-gold);
      background: linear-gradient(145deg, rgba(143, 36, 36, 0.35), rgba(212, 175, 55, 0.16));
      color: var(--glad-gold);
      font-weight: 700;
    }

    .glad-nav-links {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
    }

    .glad-nav-links a {
      color: var(--glad-muted);
      text-decoration: none;
      font-size: 0.92rem;
      letter-spacing: 0.04em;
      padding: 6px 2px;
      border-bottom: 1.5px solid transparent;
      transition: color 0.22s ease, border-color 0.22s ease;
    }

    .glad-nav-links a:hover {
      color: var(--glad-gold);
      border-bottom-color: var(--glad-gold);
    }

    /* HERO & PROFIL + HOBI + MAKANAN FAVORIT DI HALAMAN UTAMA */
    .glad-hero {
      padding: 44px 0 24px;
    }

    .glad-hero-panel {
      position: relative;
      border-radius: 18px;
      border: 1.5px solid var(--glad-gold-soft);
      background: linear-gradient(160deg, rgba(28, 22, 17, 0.96), rgba(16, 13, 10, 0.98));
      padding: 28px;
      box-shadow: 0 22px 50px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(212, 175, 55, 0.08);
    }

    .glad-eyebrow {
      display: inline-block;
      padding: 5px 12px;
      border-radius: 999px;
      border: 1px solid var(--glad-gold-soft);
      background: rgba(212, 175, 55, 0.1);
      color: var(--glad-gold);
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 12px;
    }

    .glad-title {
      margin: 0 0 10px;
      font-size: clamp(1.85rem, 4vw, 2.75rem);
      line-height: 1.15;
      color: #fff8eb;
      letter-spacing: 0.02em;
    }

    .glad-subtitle {
      margin: 0 0 22px;
      max-width: 720px;
      color: var(--glad-muted);
      font-size: 1rem;
      line-height: 1.65;
    }

    /* GRID PROFIL DEKAT HERO: HOBI (NGABERS/MODIF MOTOR & MENGGAMBAR) + MAKANAN FAVORIT (NASI GORENG) */
    .glad-profile-highlights {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 14px;
      margin-top: 10px;
    }

    .glad-highlight-card {
      padding: 16px 18px;
      border-radius: 14px;
      border: 1px solid rgba(212, 175, 55, 0.32);
      background: rgba(15, 11, 9, 0.85);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
    }

    .glad-highlight-card:hover {
      transform: translateY(-4px);
      border-color: var(--glad-gold);
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.42);
    }

    .glad-highlight-label {
      display: block;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--glad-gold);
      margin-bottom: 6px;
    }

    .glad-highlight-value {
      margin: 0 0 5px;
      font-size: 1.08rem;
      color: #fff7e8;
      font-weight: 700;
    }

    .glad-highlight-desc {
      margin: 0;
      font-size: 0.87rem;
      color: var(--glad-muted);
      line-height: 1.45;
    }

    /* SECTION UMUM */
    .glad-section {
      padding: 34px 0;
    }

    .glad-section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
      padding-bottom: 10px;
      border-bottom: 1px solid rgba(212, 175, 55, 0.26);
    }

    .glad-section-title {
      margin: 0;
      font-size: 1.45rem;
      color: #fff6e5;
      letter-spacing: 0.03em;
    }

    .glad-section-sub {
      margin: 4px 0 0;
      font-size: 0.9rem;
      color: var(--glad-muted);
    }

    /* KARTU HOBI & MAKANAN FAVORIT */
    .glad-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 18px;
    }

    .glad-card {
      border-radius: 16px;
      border: 1.5px solid rgba(212, 175, 55, 0.32);
      background: var(--glad-surface);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.26s ease, box-shadow 0.26s ease;
    }

    .glad-card:hover {
      transform: translateY(-5px);
      border-color: var(--glad-gold);
      box-shadow: 0 16px 34px rgba(0, 0, 0, 0.48);
    }

    .glad-card-media {
      position: relative;
      width: 100%;
      height: 200px;
      background: var(--glad-surface-2);
      border-bottom: 1px solid rgba(212, 175, 55, 0.24);
      overflow: hidden;
      cursor: pointer;
    }

    .glad-card-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glad-card:hover .glad-card-media img {
      transform: scale(1.05);
    }

    .glad-card-fallback {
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

    .glad-card-body {
      padding: 16px 18px 18px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }

    .glad-badge {
      display: inline-block;
      width: fit-content;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(212, 175, 55, 0.38);
      background: rgba(212, 175, 55, 0.12);
      color: var(--glad-gold);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.06em;
    }

    .glad-card-title {
      margin: 0;
      font-size: 1.12rem;
      color: #fff8eb;
    }

    .glad-card-text {
      margin: 0;
      font-size: 0.9rem;
      color: var(--glad-muted);
      line-height: 1.5;
      flex: 1;
    }

    /* FILTER & PENDIDIKAN + GOOGLE MAPS */
    .glad-filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }

    .glad-filter-btn {
      appearance: none;
      border: 1px solid rgba(212, 175, 55, 0.32);
      background: var(--glad-surface);
      color: var(--glad-muted);
      padding: 7px 14px;
      border-radius: 999px;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .glad-filter-btn.active,
    .glad-filter-btn:hover {
      background: var(--glad-gold);
      border-color: var(--glad-gold);
      color: #140f0b;
    }

    .glad-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 13px;
      border-radius: 10px;
      border: 1px solid rgba(212, 175, 55, 0.42);
      background: rgba(212, 175, 55, 0.14);
      color: #fff6e5;
      font-size: 0.84rem;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.18s ease, background 0.2s ease, border-color 0.2s ease;
    }

    .glad-btn:hover {
      transform: translateY(-1px);
      background: rgba(212, 175, 55, 0.26);
      border-color: var(--glad-gold);
    }

    .glad-btn-maps {
      background: linear-gradient(135deg, #277851, #1a5438);
      border-color: rgba(134, 239, 172, 0.38);
      color: #ffffff;
    }

    .glad-btn-maps:hover {
      background: linear-gradient(135deg, #2f8f61, #1f6644);
    }

    .glad-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }

    /* SCROLL REVEAL HALUS */
    .glad-reveal {
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .glad-reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* MODAL / LIGHTBOX */
    .glad-modal {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(7, 5, 4, 0.84);
      backdrop-filter: blur(5px);
    }

    .glad-modal.open {
      display: flex;
    }

    .glad-modal-box {
      width: 100%;
      max-width: 680px;
      border-radius: 18px;
      border: 1.5px solid var(--glad-gold);
      background: #17120f;
      padding: 20px;
      color: var(--glad-text);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
    }

    .glad-modal-img {
      width: 100%;
      max-height: 56vh;
      object-fit: contain;
      border-radius: 12px;
      background: #0d0a08;
      border: 1px solid rgba(212, 175, 55, 0.25);
      margin-bottom: 12px;
      display: block;
    }

    .glad-footer {
      margin-top: 28px;
      padding: 22px 0 32px;
      border-top: 1px solid rgba(212, 175, 55, 0.24);
      color: var(--glad-muted);
      font-size: 0.86rem;
      text-align: center;
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// RENDER HALAMAN PORTOFOLIO GLADIATOR (TANPA GAME)
// ==========================================
function ensureGladiatorPortfolioLayout() {
  injectGladiatorPortfolioStyles();
  document.body.classList.add("gladiator-body");

  // Hapus elemen/section game lama jika masih ada di DOM
  document.querySelectorAll("#dojo-games, [data-dojo-games], .games-section, .dojo-shell").forEach((el) => {
    el.remove();
  });

  // Jika struktur utama belum ada, bangun kerangka portofolio yang rapi
  if (!document.getElementById("gladiator-main-root")) {
    const root = document.createElement("div");
    root.id = "gladiator-main-root";
    root.innerHTML = `
      <header class="glad-header">
        <div class="glad-container glad-nav-inner">
          <a href="#profil" class="glad-brand">
            <span class="glad-crest">IX</span>
            <span>ALFREDO • PORTFOLIO</span>
          </a>
          <nav class="glad-nav-links" aria-label="Navigasi Utama">
            <a href="#profil">Profil</a>
            <a href="#hobi-favorit">Hobi &amp; Favorit</a>
            <a href="#pendidikan">Pendidikan &amp; Maps</a>
          </nav>
        </div>
      </header>

      <main class="glad-container">
        <!-- BAGIAN PROFIL + HOBI & MAKANAN FAVORIT DI HALAMAN UTAMA -->
        <section id="profil" class="glad-hero glad-reveal">
          <div class="glad-hero-panel">
            <span class="glad-eyebrow">Classic Gladiator Edition • Personal Portfolio</span>
            <h1 class="glad-title">${escapeHtml(ALFREDO_PROFILE.name)}</h1>
            <p class="glad-subtitle">
              ${escapeHtml(ALFREDO_PROFILE.role)} — ${escapeHtml(ALFREDO_PROFILE.motto)}
            </p>

            <div class="glad-profile-highlights">
              <div class="glad-highlight-card">
                <span class="glad-highlight-label">🏍️ HOBI • NGABERS &amp; MODIF MOTOR</span>
                <p class="glad-highlight-value">Ngabers &amp; Modifikasi Motor</p>
                <p class="glad-highlight-desc">Menikmati suasana ngabers serta detail rombakan dan tampilan motor.</p>
              </div>
              <div class="glad-highlight-card">
                <span class="glad-highlight-label">🎨 HOBI • MENGGAMBAR</span>
                <p class="glad-highlight-value">Menggambar &amp; Sketsa</p>
                <p class="glad-highlight-desc">Mengekspresikan ide dan imajinasi visual melalui gambar.</p>
              </div>
              <div class="glad-highlight-card">
                <span class="glad-highlight-label">🍛 MAKANAN FAVORIT</span>
                <p class="glad-highlight-value">${escapeHtml(ALFREDO_PROFILE.favoriteFood.title)}</p>
                <p class="glad-highlight-desc">${escapeHtml(ALFREDO_PROFILE.favoriteFood.note)}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- BAGIAN DETAIL HOBI & MAKANAN FAVORIT -->
        <section id="hobi-favorit" class="glad-section glad-reveal">
          <div class="glad-section-head">
            <div>
              <h2 class="glad-section-title">Hobi &amp; Makanan Favorit</h2>
              <p class="glad-section-sub">Hal-hal personal yang menggambarkan keseharian dan kesukaan Alfredo.</p>
            </div>
          </div>
          <div id="alfredo-personal-grid" class="glad-cards-grid"></div>
        </section>

        <!-- BAGIAN RIWAYAT PENDIDIKAN + GOOGLE MAPS -->
        <section id="pendidikan" class="glad-section glad-reveal">
          <div class="glad-section-head">
            <div>
              <h2 class="glad-section-title">Riwayat Pendidikan &amp; Lokasi Maps</h2>
              <p class="glad-section-sub">Filter jenjang pendidikan dan buka lokasi langsung di Google Maps.</p>
            </div>
          </div>

          <div class="glad-filter-bar" role="tablist" aria-label="Filter Pendidikan">
            <button type="button" class="glad-filter-btn active" data-edu-filter="all">Semua</button>
            <button type="button" class="glad-filter-btn" data-edu-filter="kuliah">Kuliah</button>
            <button type="button" class="glad-filter-btn" data-edu-filter="sma">SMA</button>
            <button type="button" class="glad-filter-btn" data-edu-filter="smp">SMP</button>
            <button type="button" class="glad-filter-btn" data-edu-filter="sd">SD</button>
          </div>

          <div id="glad-edu-grid" class="glad-cards-grid"></div>
        </section>
      </main>

      <footer class="glad-footer">
        <div class="glad-container">
          ${escapeHtml(ALFREDO_PROFILE.name)} • Portofolio Personal • Tema Classic Gladiator
        </div>
      </footer>

      <!-- MODAL DETAIL / PREVIEW -->
      <div id="glad-detail-modal" class="glad-modal" aria-hidden="true">
        <div class="glad-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
            <span id="glad-modal-badge" class="glad-badge">Detail</span>
            <button type="button" id="glad-modal-close" class="glad-btn">✕ Tutup</button>
          </div>
          <img id="glad-modal-img" class="glad-modal-img" src="" alt="" />
          <h3 id="glad-modal-title" style="margin:0 0 6px;font-size:1.2rem;color:#fff8eb;"></h3>
          <p id="glad-modal-sub" style="margin:0 0 8px;font-size:0.86rem;color:#d4af37;"></p>
          <p id="glad-modal-desc" style="margin:0;font-size:0.92rem;color:#e6d9c5;line-height:1.55;"></p>
          <div id="glad-modal-extra" class="glad-actions"></div>
        </div>
      </div>
    `;

    document.body.innerHTML = "";
    document.body.appendChild(root);
  }
}

ensureGladiatorPortfolioLayout();

// ==========================================
// MODAL DETAIL & PREVIEW GAMBAR
// ==========================================
const gladModal = document.getElementById("glad-detail-modal");
const gladModalBadge = document.getElementById("glad-modal-badge");
const gladModalImg = document.getElementById("glad-modal-img");
const gladModalTitle = document.getElementById("glad-modal-title");
const gladModalSub = document.getElementById("glad-modal-sub");
const gladModalDesc = document.getElementById("glad-modal-desc");
const gladModalExtra = document.getElementById("glad-modal-extra");

function openGladModal({ badge, image, title, sub, desc, extraHtml = "" }) {
  if (!gladModal) return;
  if (gladModalBadge) gladModalBadge.textContent = badge || "Detail";
  if (gladModalImg) {
    gladModalImg.src = image || "";
    gladModalImg.alt = title || "";
  }
  if (gladModalTitle) gladModalTitle.textContent = title || "";
  if (gladModalSub) {
    gladModalSub.textContent = sub || "";
    gladModalSub.style.display = sub ? "block" : "none";
  }
  if (gladModalDesc) gladModalDesc.textContent = desc || "";
  if (gladModalExtra) gladModalExtra.innerHTML = extraHtml;
  gladModal.classList.add("open");
  gladModal.setAttribute("aria-hidden", "false");
}

function closeGladModal() {
  if (!gladModal) return;
  gladModal.classList.remove("open");
  gladModal.setAttribute("aria-hidden", "true");
}

document.getElementById("glad-modal-close")?.addEventListener("click", closeGladModal);
gladModal?.addEventListener("click", (e) => {
  if (e.target === gladModal) closeGladModal();
});

// ==========================================
// RENDER HOBI & MAKANAN FAVORIT
// ==========================================
const personalGrid = document.getElementById("alfredo-personal-grid");
const personalItems = [...ALFREDO_PROFILE.hobbies, ALFREDO_PROFILE.favoriteFood];

function renderPersonalCards() {
  if (!personalGrid) return;
  personalGrid.innerHTML = personalItems
    .map(
      (item) => `
      <article class="glad-card" data-personal-id="${escapeHtml(item.id)}">
        <div class="glad-card-media" title="Klik untuk memperbesar gambar">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="glad-card-fallback">
            <div>
              <strong>${escapeHtml(item.title)}</strong><br/>
              <span>Taruh gambar di <code>${escapeHtml(item.image)}</code></span>
            </div>
          </div>
        </div>
        <div class="glad-card-body">
          <span class="glad-badge">${escapeHtml(item.badge)}</span>
          <h3 class="glad-card-title">${escapeHtml(item.title)}</h3>
          <p class="glad-card-text">${escapeHtml(item.note)}</p>
          <div class="glad-actions">
            <button type="button" class="glad-btn" data-open-personal="${escapeHtml(item.id)}">
              Lihat Detail
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  personalGrid.querySelectorAll("[data-personal-id]").forEach((card) => {
    const found = personalItems.find((it) => it.id === card.dataset.personalId);
    if (!found) return;
    card.querySelector(".glad-card-media")?.addEventListener("click", () => {
      openGladModal({
        badge: found.badge,
        image: found.image,
        title: found.title,
        desc: found.note
      });
    });
    card.querySelector("[data-open-personal]")?.addEventListener("click", () => {
      openGladModal({
        badge: found.badge,
        image: found.image,
        title: found.title,
        desc: found.note
      });
    });
  });
}

renderPersonalCards();

// ==========================================
// RENDER & FILTER RIWAYAT PENDIDIKAN + GOOGLE MAPS
// ==========================================
const eduGrid = document.getElementById("glad-edu-grid");

function renderEducationCards(filter = "all") {
  if (!eduGrid) return;
  const list = filter === "all"
    ? EDUCATION_DATA
    : EDUCATION_DATA.filter((item) => item.level === filter);

  eduGrid.innerHTML = list
    .map(
      (item) => `
      <article class="glad-card">
        <div class="glad-card-media" title="Klik untuk melihat detail">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="glad-card-fallback">
            <div>
              <strong>${escapeHtml(item.title)}</strong><br/>
              <span>${escapeHtml(item.period)}</span>
            </div>
          </div>
        </div>
        <div class="glad-card-body">
          <span class="glad-badge">${escapeHtml(item.badge)} • ${escapeHtml(item.period)}</span>
          <h3 class="glad-card-title">${escapeHtml(item.title)}</h3>
          <p class="glad-card-text">${escapeHtml(item.address)}</p>
          <div class="glad-actions">
            <button type="button" class="glad-btn" data-edu-detail="${escapeHtml(item.id)}">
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

  eduGrid.querySelectorAll("[data-edu-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = EDUCATION_DATA.find((d) => d.id === btn.dataset.eduDetail);
      if (!target) return;
      openGladModal({
        badge: `${target.badge} • ${target.period}`,
        image: target.image,
        title: target.title,
        sub: target.address,
        desc: target.note,
        extraHtml: `
          <button type="button" class="glad-btn" id="glad-copy-addr-btn">📋 Salin Alamat</button>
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
          <span id="glad-copy-status" style="font-size:0.84rem;color:#d4af37;align-self:center;"></span>
        `
      });

      document.getElementById("glad-copy-addr-btn")?.addEventListener("click", async () => {
        const statusEl = document.getElementById("glad-copy-status");
        try {
          await navigator.clipboard.writeText(target.address);
          if (statusEl) statusEl.textContent = "Alamat tersalin!";
        } catch {
          if (statusEl) statusEl.textContent = "Gagal menyalin.";
        }
      });
    });
  });
}

document.querySelectorAll("[data-edu-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-edu-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderEducationCards(btn.dataset.eduFilter || "all");
  });
});

renderEducationCards("all");

// ==========================================
// SCROLL REVEAL OBSERVER
// ==========================================
(function initGladReveal() {
  const els = Array.from(document.querySelectorAll(".glad-reveal"));
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  els.forEach((el) => {
    io.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
      el.classList.add("is-visible");
    }
  });
})();