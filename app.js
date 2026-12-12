// ==========================================
// DATA RIWAYAT PENDIDIKAN (GUNAKAN FOTO ANDA)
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
    note: "Menempuh pendidikan S1 Informatika dengan fokus pengembangan web modern, algoritma, dan aplikasi interaktif."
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
// DATA AWAL HALAMAN HOBBY (GAMBAR, LOKOMOTIF, MOTOR ROMBAK)
// ==========================================
const HOBBY_STORAGE_KEY = "alfredo_hobby_gallery_v1";

const DEFAULT_HOBBY_ITEMS = [
  {
    id: "h-gambar-1",
    category: "gambar",
    categoryLabel: "🎨 Hobby • Hasil Gambar",
    title: "Karya Ilustrasi & Digital Sketch",
    tag: "Hasil Gambar",
    image: "assets/hobby-gambar.jpg",
    note: "Ruang pajang hasil gambar dan sketsa. Klik 'Ganti Foto' untuk memasang gambar terbaru."
  },
  {
    id: "h-lokomotif-1",
    category: "lokomotif",
    categoryLabel: "🚂 Hobby • Lokomotif",
    title: "Lokomotif & Perkeretaapian",
    tag: "Lokomotif",
    image: "assets/hobby-lokomotif.jpg",
    note: "Dokumentasi lokomotif, stasiun, dan detail teknis rangkaian kereta api."
  },
  {
    id: "h-motor-1",
    category: "motor",
    categoryLabel: "🏍️ Hobby • Motor Rombak",
    title: "Custom / Motor Rombak Build",
    tag: "Motor Rombak",
    image: "assets/hobby-motor-rombak.jpg",
    note: "Catatan & foto konsep rombakan bodi, kaki-kaki, dan detail modifikasi motor."
  }
];

// ==========================================
// OPSIONAL: KONEKSI SUPABASE ONLINE LEADERBOARD
// ==========================================
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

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
// EFEK SUARA KOTO SEDERHANA (AMAN & REUSABLE)
// ==========================================
let soundEnabled = true;
let sharedAudioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playKotoTone(freq = 587.33, duration = 0.16) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Abaikan jika browser memblokir audio
  }
}

const btnSound = document.getElementById("btn-sound");
if (btnSound) {
  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    btnSound.textContent = soundEnabled ? "♪ Suara: ON" : "♪ Suara: OFF";
    if (soundEnabled) playKotoTone(659.25);
  });
}

// ==========================================
// ANIMASI KELOPAK SAKURA DI CANVAS (SMOOTH)
// ==========================================
(function initSakura() {
  const canvas = document.getElementById("sakura-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let petals = [];
  let lastTs = performance.now();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createPetals() {
    const count = Math.min(36, Math.floor(window.innerWidth / 40));
    petals = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 4 + Math.random() * 5,
      vx: -0.6 - Math.random() * 0.8,
      vy: 0.75 + Math.random() * 1.15,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 2.2
    }));
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const p of petals) {
      p.x += (p.vx + Math.sin(p.y * 0.015) * 0.45) * dt * 60;
      p.y += p.vy * dt * 60;
      p.angle += p.spin * dt;
      if (p.y > window.innerHeight + 14) {
        p.y = -14;
        p.x = Math.random() * window.innerWidth;
      }
      if (p.x < -14) p.x = window.innerWidth + 14;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = "rgba(255, 158, 198, 0.55)";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }

  resize();
  createPetals();
  requestAnimationFrame(tick);
  window.addEventListener("resize", () => {
    resize();
    createPetals();
  });
})();

// ==========================================
// SCROLL REVEAL & INTERAKSI STATISTIK
// ==========================================
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.05 }
  );
  document.querySelectorAll(".reveal").forEach((el) => {
    observer.observe(el);
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add("visible");
    }
  });
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

const statDetail = document.getElementById("stat-detail");
document.querySelectorAll(".stat-card").forEach((card) => {
  card.addEventListener("click", () => {
    playKotoTone(523.25);
    document.querySelectorAll(".stat-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    if (statDetail && card.dataset.info) statDetail.textContent = card.dataset.info;
  });
});

// ==========================================
// MODAL PROFIL MEISHI
// ==========================================
const profileModal = document.getElementById("profile-modal");
function openProfileModal() {
  if (!profileModal) return;
  playKotoTone(783.99);
  profileModal.classList.add("open");
  profileModal.setAttribute("aria-hidden", "false");
}
function closeProfileModal() {
  if (!profileModal) return;
  profileModal.classList.remove("open");
  profileModal.setAttribute("aria-hidden", "true");
}

document.getElementById("btn-open-profile")?.addEventListener("click", openProfileModal);
document.getElementById("btn-modal-id")?.addEventListener("click", openProfileModal);
const profileCardTrigger = document.getElementById("open-profile-from-card");
profileCardTrigger?.addEventListener("click", openProfileModal);
profileCardTrigger?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openProfileModal();
  }
});

profileModal?.querySelectorAll("[data-close-modal='true']").forEach((el) => {
  el.addEventListener("click", closeProfileModal);
});

// ==========================================
// RENDER & FILTER RIWAYAT PENDIDIKAN + MAPS
// ==========================================
const eduGrid = document.getElementById("edu-grid");
const eduModal = document.getElementById("edu-modal");
const eduModalImg = document.getElementById("edu-modal-img");
const eduModalPeriod = document.getElementById("edu-modal-period");
const eduModalTitle = document.getElementById("edu-modal-title");
const eduModalAddress = document.getElementById("edu-modal-address");
const eduModalNote = document.getElementById("edu-modal-note");
const copyFeedback = document.getElementById("copy-feedback");
let activeAddressToCopy = "";

function renderEducation(filter = "all") {
  if (!eduGrid) return;
  const list = filter === "all"
    ? EDUCATION_DATA
    : EDUCATION_DATA.filter((item) => item.level === filter);

  eduGrid.innerHTML = list
    .map(
      (item) => `
      <article class="edu-card">
        <div class="edu-thumb">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
        </div>
        <div class="edu-body">
          <span class="edu-year">${escapeHtml(item.badge)} • ${escapeHtml(item.period)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p class="edu-addr">${escapeHtml(item.address)}</p>
          <div class="edu-actions">
            <button class="btn-secondary sm" type="button" data-edu-id="${escapeHtml(item.id)}">
              Detail &amp; Salin Alamat
            </button>
            <a
              class="btn-maps-link"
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

  eduGrid.querySelectorAll("[data-edu-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = EDUCATION_DATA.find((d) => d.id === btn.dataset.eduId);
      if (!target || !eduModal) return;
      playKotoTone(587.33);
      activeAddressToCopy = target.address;
      if (copyFeedback) copyFeedback.textContent = "";
      if (eduModalImg) {
        eduModalImg.src = target.image;
        eduModalImg.alt = target.title;
      }
      if (eduModalPeriod) eduModalPeriod.textContent = `${target.badge} (${target.period})`;
      if (eduModalTitle) eduModalTitle.textContent = target.title;
      if (eduModalAddress) eduModalAddress.textContent = target.address;
      if (eduModalNote) eduModalNote.textContent = target.note;

      let modalMapsWrap = eduModal.querySelector(".edu-modal-maps-actions");
      if (!modalMapsWrap) {
        modalMapsWrap = document.createElement("div");
        modalMapsWrap.className = "edu-modal-maps-actions edu-actions";
        const anchorTarget = eduModalAddress?.parentElement || eduModal.querySelector(".modal-body") || eduModal;
        anchorTarget.appendChild(modalMapsWrap);
      }
      modalMapsWrap.innerHTML = `
        <a
          class="btn-maps-link"
          href="${getGoogleMapsSearchUrl(target.address)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          📍 Buka di Google Maps
        </a>
        <a
          class="btn-maps-link secondary-map"
          href="${getGoogleMapsDirectionsUrl(target.address)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          🧭 Petunjuk Arah
        </a>
      `;

      eduModal.classList.add("open");
      eduModal.setAttribute("aria-hidden", "false");
    });
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    playKotoTone(493.88);
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderEducation(btn.dataset.filter || "all");
  });
});

function closeEduModal() {
  if (!eduModal) return;
  eduModal.classList.remove("open");
  eduModal.setAttribute("aria-hidden", "true");
}

eduModal?.querySelectorAll("[data-close-edu='true']").forEach((el) => {
  el.addEventListener("click", closeEduModal);
});

document.getElementById("btn-copy-address")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(activeAddressToCopy);
    if (copyFeedback) copyFeedback.textContent = "Alamat berhasil disalin!";
  } catch {
    if (copyFeedback) copyFeedback.textContent = "Gagal menyalin otomatis.";
  }
});

renderEducation("all");

// ==========================================
// LEADERBOARD (LOCAL STORAGE + OPSIONAL SUPABASE)
// ==========================================
const STORAGE_KEY = "alfredo_dojo_scores_v3";
const GAME_LABELS = {
  sakura: "Sakura Slash (Poin)",
  reflex: "Daruma Reflex (Poin Kecepatan)",
  memory: "Kanji Code Match (Poin)",
  torii: "Torii Catch (Poin)",
  shinobi: "Shinobi Sequence (Poin)"
};

const DEFAULT_SCORES = {
  sakura: [
    { name: "AlfredoSan", score: 140 },
    { name: "Kenji_JP", score: 95 },
    { name: "RikaChan", score: 70 }
  ],
  reflex: [
    { name: "AlfredoSan", score: 420 },
    { name: "TakumiDev", score: 360 },
    { name: "Sora_99", score: 290 }
  ],
  memory: [
    { name: "AlfredoSan", score: 130 },
    { name: "HanaCode", score: 100 },
    { name: "Yuta_08", score: 80 }
  ],
  torii: [
    { name: "AlfredoSan", score: 160 },
    { name: "Kenji_JP", score: 120 },
    { name: "RikaChan", score: 85 }
  ],
  shinobi: [
    { name: "AlfredoSan", score: 150 },
    { name: "TakumiDev", score: 110 },
    { name: "Sora_99", score: 75 }
  ]
};

let currentGame = "sakura";
let lbList = document.getElementById("leaderboard-list");
let lbGameLabel = document.getElementById("lb-game-label");
let personalBestEl = document.getElementById("personal-best");
let playerNameInput = document.getElementById("player-name");
let lbStatus = document.getElementById("lb-status");

function cloneDefaultScores() {
  return {
    sakura: [...DEFAULT_SCORES.sakura],
    reflex: [...DEFAULT_SCORES.reflex],
    memory: [...DEFAULT_SCORES.memory],
    torii: [...DEFAULT_SCORES.torii],
    shinobi: [...DEFAULT_SCORES.shinobi]
  };
}

function loadLocalScores() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaultScores();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return cloneDefaultScores();
    const base = cloneDefaultScores();
    Object.keys(base).forEach((k) => {
      if (Array.isArray(parsed[k])) base[k] = parsed[k];
    });
    return base;
  } catch {
    return cloneDefaultScores();
  }
}

let scoresStore = loadLocalScores();

function saveLocalScores() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scoresStore));
  } catch {
    // Abaikan jika storage penuh atau diblokir
  }
}

async function fetchLeaderboard(game) {
  if (!lbList) return;
  if (lbGameLabel) lbGameLabel.textContent = `Game: ${GAME_LABELS[game] || game}`;
  let rows = [...(scoresStore[game] || [])];

  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/leaderboard?game=eq.${encodeURIComponent(game)}&select=player_name,score&order=score.desc&limit=8`,
        {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`
          }
        }
      );
      if (res.ok) {
        const remote = await res.json();
        if (Array.isArray(remote)) {
          rows = remote.map((r) => ({ name: r.player_name, score: Number(r.score) || 0 }));
          if (lbStatus) lbStatus.textContent = "● ONLINE SYNC ACTIVE";
        }
      }
    } catch {
      if (lbStatus) lbStatus.textContent = "● LOCAL FALLBACK";
    }
  }

  rows.sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
  const top = rows.slice(0, 8);
  const currentPlayer = ((playerNameInput && playerNameInput.value) || "Player").trim();
  const mine = top.find((r) => String(r.name).toLowerCase() === currentPlayer.toLowerCase());
  if (personalBestEl) personalBestEl.textContent = mine ? Number(mine.score) || 0 : 0;

  lbList.innerHTML = top
    .map(
      (r, idx) => `
      <li class="dojo-lb-item">
        <span>#${idx + 1} <strong>${escapeHtml(String(r.name || "Player"))}</strong></span>
        <span>${Number(r.score) || 0} pts</span>
      </li>
    `
    )
    .join("");
}

async function submitScore(game, score) {
  const numericScore = Number(score) || 0;
  if (numericScore <= 0) return;
  const name = ((playerNameInput && playerNameInput.value) || "Player").trim() || "Player";
  scoresStore[game] = scoresStore[game] || [];
  scoresStore[game].push({ name, score: numericScore });
  scoresStore[game].sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
  scoresStore[game] = scoresStore[game].slice(0, 15);
  saveLocalScores();

  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/leaderboard`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({ game, player_name: name, score: numericScore })
      });
    } catch {
      // Abaikan jika offline; skor lokal tetap tersimpan
    }
  }

  await fetchLeaderboard(game);
}

// ==========================================
// INJEKSI CSS BERSIH (GARIS TEGAS + SMOOTH ANIM)
// ==========================================
function injectDojoStyles() {
  if (document.getElementById("alfredo-dojo-ui-style")) return;
  const style = document.createElement("style");
  style.id = "alfredo-dojo-ui-style";
  style.textContent = `
    .edu-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-top: 10px;
    }
    .btn-maps-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 10px;
      font-size: 0.85rem;
      font-weight: 600;
      text-decoration: none;
      color: #fff;
      background: linear-gradient(135deg, #2b8a57, #1f6b43);
      border: 1px solid rgba(134, 239, 172, 0.35);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease;
    }
    .btn-maps-link:hover {
      transform: translateY(-1px);
      filter: brightness(1.08);
    }
    .btn-maps-link.secondary-map {
      background: rgba(38, 28, 46, 0.95);
      color: #ffd6e7;
      border-color: rgba(255, 158, 198, 0.35);
    }

    .dojo-shell, .dojo-shell * {
      box-sizing: border-box;
    }
    .dojo-shell {
      width: 100%;
      max-width: 1140px;
      margin: 20px auto;
      padding: 20px;
      border-radius: 22px;
      background: rgba(22, 15, 25, 0.94);
      border: 1.5px solid rgba(255, 145, 190, 0.35);
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      color: #f9eff5;
    }
    .dojo-page-switch {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 14px;
      margin-bottom: 16px;
      border-bottom: 1px solid rgba(255, 158, 198, 0.22);
    }
    .dojo-page-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .dojo-page-btn {
      appearance: none;
      border: 1.5px solid rgba(255, 158, 198, 0.32);
      background: rgba(36, 24, 41, 0.92);
      color: #ffe4f0;
      padding: 10px 18px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 0.92rem;
      cursor: pointer;
      transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .dojo-page-btn.active {
      background: linear-gradient(135deg, #ff74a8, #df457f);
      border-color: #ffb8d4;
      color: #fff;
      box-shadow: 0 8px 22px rgba(255, 116, 168, 0.35);
    }
    .dojo-view {
      display: none;
      animation: dojoFadeIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .dojo-view.active {
      display: block;
    }
    @keyframes dojoFadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .dojo-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 16px;
    }
    .dojo-tab-btn {
      appearance: none;
      border: 1.5px solid rgba(255, 158, 198, 0.28);
      background: rgba(36, 25, 40, 0.92);
      color: #f6dfea;
      padding: 10px 16px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.9rem;
      cursor: pointer;
      transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, border-color 0.2s ease;
    }
    .dojo-tab-btn:hover {
      transform: translateY(-2px);
      border-color: rgba(255, 158, 198, 0.7);
    }
    .dojo-tab-btn.active {
      background: linear-gradient(135deg, #ff6fa5, #de437e);
      color: #fff;
      border-color: #ffc2da;
      box-shadow: 0 8px 20px rgba(255, 111, 165, 0.35);
    }

    .dojo-grid-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.7fr) minmax(275px, 1fr);
      gap: 18px;
      align-items: start;
    }
    @media (max-width: 880px) {
      .dojo-grid-layout {
        grid-template-columns: 1fr;
      }
    }

    .dojo-game-panel {
      display: none;
      background: rgba(18, 12, 21, 0.95);
      border: 1.5px solid rgba(255, 158, 198, 0.28);
      border-radius: 18px;
      padding: 16px;
      animation: dojoFadeIn 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .dojo-game-panel.active {
      display: block;
    }

    .dojo-hud {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: rgba(33, 23, 37, 0.95);
      border: 1.5px solid rgba(255, 158, 198, 0.24);
      padding: 12px 16px;
      border-radius: 14px;
      margin-bottom: 12px;
    }
    .dojo-stats-inline {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      font-size: 0.92rem;
    }
    .dojo-controls-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .dojo-start-btn, .dojo-sub-btn, .dojo-chip-btn {
      appearance: none;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), filter 0.16s ease, background 0.18s ease;
    }
    .dojo-start-btn {
      border: 1px solid #ffb5d2;
      background: linear-gradient(135deg, #ff79ac, #df457f);
      color: #fff;
      padding: 9px 18px;
      border-radius: 999px;
      box-shadow: 0 6px 16px rgba(255, 111, 165, 0.32);
    }
    .dojo-start-btn:hover {
      transform: translateY(-1px);
      filter: brightness(1.06);
    }
    .dojo-sub-btn {
      border: 1.5px solid rgba(255, 158, 198, 0.32);
      background: rgba(44, 30, 50, 0.92);
      color: #ffe2ee;
      padding: 8px 13px;
      border-radius: 999px;
      font-size: 0.84rem;
    }
    .dojo-sub-btn:hover {
      border-color: rgba(255, 158, 198, 0.72);
      transform: translateY(-1px);
    }
    .dojo-chip-group {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-bottom: 10px;
    }
    .dojo-chip-btn {
      border: 1.2px solid rgba(255, 158, 198, 0.25);
      background: rgba(31, 21, 35, 0.9);
      color: #e9d4df;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 0.8rem;
    }
    .dojo-chip-btn.active {
      background: rgba(255, 121, 172, 0.24);
      border-color: #ff8ab8;
      color: #fff;
    }
    .dojo-desc {
      margin: 0 0 12px;
      font-size: 0.9rem;
      color: #dcc7d4;
      line-height: 1.45;
    }

    .dojo-arena {
      position: relative;
      width: 100%;
      height: 325px;
      border-radius: 16px;
      border: 1.5px solid rgba(255, 158, 198, 0.34);
      background:
        linear-gradient(rgba(255, 158, 198, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 158, 198, 0.05) 1px, transparent 1px),
        radial-gradient(circle at top, rgba(255, 122, 173, 0.14), rgba(15, 10, 18, 0.97));
      background-size: 28px 28px, 28px 28px, 100% 100%;
      overflow: hidden;
      user-select: none;
      touch-action: none;
    }
    .target-item {
      position: absolute;
      transform: translate(-50%, -50%) scale(1);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 210, 228, 0.45);
      background: rgba(46, 30, 53, 0.92);
      color: #fff;
      font-size: 1.45rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.4);
      transition: transform 0.14s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
    }
    .target-item:hover {
      transform: translate(-50%, -50%) scale(1.08);
    }
    .target-item:active {
      transform: translate(-50%, -50%) scale(0.84);
    }
    .dojo-floating-pop {
      position: absolute;
      transform: translate(-50%, -50%);
      font-weight: 800;
      font-size: 0.92rem;
      pointer-events: none;
      animation: dojoPopUp 0.65s ease-out forwards;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
    }
    @keyframes dojoPopUp {
      0% { opacity: 1; transform: translate(-50%, -50%) scale(0.9); }
      100% { opacity: 0; transform: translate(-50%, -115%) scale(1.12); }
    }

    .daruma-pad {
      width: 100%;
      height: 255px;
      border-radius: 16px;
      border: 2px solid rgba(255, 158, 198, 0.35);
      background: linear-gradient(145deg, #2d1b32, #18101c);
      color: #ffeaf3;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 1.15rem;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.14s ease, transform 0.14s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.14s ease, box-shadow 0.18s ease;
      user-select: none;
    }
    .daruma-pad:active {
      transform: scale(0.985);
    }
    .daruma-pad.ready {
      background: linear-gradient(145deg, #ffd166, #f4a226);
      color: #1f1306;
      border-color: #fff6c4;
      box-shadow: 0 0 32px rgba(255, 209, 102, 0.48);
    }

    .memory-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }
    @media (max-width: 520px) {
      .memory-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
    .memory-card {
      height: 78px;
      border-radius: 14px;
      border: 1.5px solid rgba(255, 158, 198, 0.3);
      background: rgba(36, 24, 41, 0.94);
      color: #ff9ec6;
      font-size: 1.35rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, border-color 0.2s ease;
    }
    .memory-card:hover:not(.matched) {
      transform: translateY(-2px);
      border-color: rgba(255, 158, 198, 0.65);
    }
    .memory-card.revealed {
      transform: scale(1.03);
      background: rgba(255, 121, 172, 0.24);
      border-color: #ff92be;
      color: #fff;
    }
    .memory-card.matched {
      background: rgba(74, 222, 128, 0.22);
      border-color: #4ade80;
      color: #dcfce7;
    }

    .torii-basket {
      position: absolute;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      padding: 8px 18px;
      border-radius: 999px;
      border: 1.5px solid #ffd5b8;
      background: linear-gradient(135deg, #ff5e62, #ff9966);
      color: #fff;
      font-weight: 700;
      font-size: 0.94rem;
      box-shadow: 0 8px 20px rgba(255, 94, 98, 0.42);
      pointer-events: none;
      transition: left 0.08s linear;
    }
    .torii-touch-bar {
      display: flex;
      gap: 10px;
      margin-top: 10px;
    }
    .torii-move-btn {
      flex: 1;
      padding: 10px;
      border-radius: 12px;
      border: 1.5px solid rgba(255, 158, 198, 0.3);
      background: rgba(36, 25, 42, 0.94);
      color: #ffe5f0;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.14s ease, border-color 0.16s ease;
    }
    .torii-move-btn:active {
      transform: scale(0.97);
      border-color: #ff8ab8;
    }

    .shinobi-pad-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin-top: 10px;
    }
    .shinobi-btn {
      height: 94px;
      border-radius: 14px;
      border: 1.5px solid rgba(255, 158, 198, 0.3);
      background: rgba(35, 23, 40, 0.94);
      color: #fff;
      font-size: 1.15rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), background 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
    }
    .shinobi-btn:hover {
      border-color: rgba(255, 158, 198, 0.65);
    }
    .shinobi-btn:active {
      transform: scale(0.97);
    }
    .shinobi-btn.flash {
      background: linear-gradient(135deg, #ff79ac, #ffd166);
      border-color: #fff5ba;
      color: #1a101d;
      transform: scale(1.02);
      box-shadow: 0 0 24px rgba(255, 158, 198, 0.6);
    }

    .dojo-lb-card {
      background: rgba(18, 12, 21, 0.95);
      border: 1.5px solid rgba(255, 158, 198, 0.28);
      border-radius: 18px;
      padding: 16px;
    }
    .dojo-lb-list {
      list-style: none;
      padding: 0;
      margin: 12px 0 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .dojo-lb-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1px solid rgba(255, 158, 198, 0.16);
      background: rgba(35, 24, 40, 0.88);
      font-size: 0.9rem;
    }
    .dojo-player-input {
      width: 100%;
      margin-top: 8px;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1.5px solid rgba(255, 158, 198, 0.3);
      background: rgba(31, 21, 36, 0.96);
      color: #fff;
      font-size: 0.9rem;
    }

    /* HALAMAN HOBBY */
    .hobby-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 16px;
    }
    .hobby-filter-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .hobby-slot-builder {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      padding: 16px;
      border-radius: 16px;
      border: 1.5px solid rgba(255, 158, 198, 0.3);
      background: rgba(29, 20, 34, 0.92);
      margin-bottom: 18px;
    }
    .hobby-field label {
      display: block;
      font-size: 0.8rem;
      color: #f3c8dc;
      margin-bottom: 5px;
      font-weight: 600;
    }
    .hobby-input, .hobby-select {
      width: 100%;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1.5px solid rgba(255, 158, 198, 0.28);
      background: rgba(17, 11, 20, 0.95);
      color: #fff;
      font-size: 0.88rem;
    }
    .hobby-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(275px, 1fr));
      gap: 16px;
    }
    .hobby-card {
      border-radius: 18px;
      border: 1.5px solid rgba(255, 158, 198, 0.3);
      background: rgba(20, 14, 24, 0.95);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .hobby-card:hover {
      transform: translateY(-4px);
      border-color: rgba(255, 158, 198, 0.72);
      box-shadow: 0 14px 28px rgba(0, 0, 0, 0.42);
    }
    .hobby-img-slot {
      position: relative;
      width: 100%;
      height: 205px;
      border-bottom: 1.5px solid rgba(255, 158, 198, 0.25);
      background: radial-gradient(circle at center, rgba(255, 138, 184, 0.14), rgba(13, 9, 16, 0.98));
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: pointer;
    }
    .hobby-img-slot img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .hobby-card:hover .hobby-img-slot img {
      transform: scale(1.04);
    }
    .hobby-slot-placeholder {
      text-align: center;
      padding: 16px;
      color: #e8bfd3;
      font-size: 0.86rem;
    }
    .hobby-card-body {
      padding: 14px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }
    .hobby-badge {
      display: inline-block;
      width: fit-content;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 700;
      border: 1px solid rgba(255, 158, 198, 0.35);
      background: rgba(255, 121, 172, 0.16);
      color: #ffc5de;
    }
    .hobby-card-title {
      margin: 0;
      font-size: 1.05rem;
      color: #fff;
    }
    .hobby-card-note {
      margin: 0;
      font-size: 0.86rem;
      color: #d6c1ce;
      line-height: 1.45;
      flex: 1;
    }
    .hobby-card-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 158, 198, 0.14);
    }

    /* LIGHTBOX PREVIEW GAMBAR HOBBY */
    .hobby-lightbox {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(8, 5, 11, 0.84);
      backdrop-filter: blur(6px);
    }
    .hobby-lightbox.open {
      display: flex;
      animation: dojoFadeIn 0.2s ease;
    }
    .hobby-lightbox-box {
      width: 100%;
      max-width: 720px;
      border-radius: 20px;
      border: 1.5px solid rgba(255, 158, 198, 0.45);
      background: rgba(22, 15, 26, 0.98);
      padding: 16px;
      color: #fff;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
    }
    .hobby-lightbox-img {
      width: 100%;
      max-height: 62vh;
      object-fit: contain;
      border-radius: 14px;
      border: 1px solid rgba(255, 158, 198, 0.24);
      background: #0e0911;
      display: block;
      margin-bottom: 12px;
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// BUILD UI UTAMA: DOJO GAMES + HALAMAN HOBBY
// ==========================================
function buildDojoAndHobbyUI() {
  injectDojoStyles();

  let host =
    document.getElementById("dojo-games") ||
    document.querySelector("[data-dojo-games]") ||
    document.querySelector("#games .container") ||
    document.querySelector(".games-section");

  if (!host) {
    host = document.createElement("section");
    host.id = "dojo-games";
    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(host, footer);
    } else {
      document.body.appendChild(host);
    }
  }

  host.innerHTML = `
    <div class="dojo-shell">
      <div class="dojo-page-switch">
        <div class="dojo-page-buttons" role="tablist" aria-label="Navigasi Halaman">
          <button type="button" class="dojo-page-btn active" data-view="games">🎮 Dojo Mini-Games</button>
          <button type="button" class="dojo-page-btn" data-view="hobby">✨ Halaman Hobby (Gambar • Lokomotif • Motor Rombak)</button>
        </div>
        <span style="font-size:0.82rem;color:#e7c5d6;">UI &amp; Animasi Interaktif</span>
      </div>

      <!-- VIEW 1: DOJO MINI-GAMES -->
      <div id="view-games" class="dojo-view active">
        <div class="dojo-tabs" role="tablist" aria-label="Pilih Mini Game">
          <button type="button" class="dojo-tab-btn active" data-game="sakura">1. Sakura Slash</button>
          <button type="button" class="dojo-tab-btn" data-game="reflex">2. Daruma Reflex</button>
          <button type="button" class="dojo-tab-btn" data-game="memory">3. Kanji Code Match</button>
          <button type="button" class="dojo-tab-btn" data-game="torii">4. Torii Catch</button>
          <button type="button" class="dojo-tab-btn" data-game="shinobi">5. Shinobi Sequence</button>
        </div>

        <div class="dojo-grid-layout">
          <div>
            <!-- GAME 1: SAKURA SLASH -->
            <div id="game-sakura" class="dojo-game-panel active">
              <div class="dojo-hud">
                <div class="dojo-stats-inline">
                  <span>Skor: <strong id="sakura-score">0</strong></span>
                  <span>Waktu: <strong id="sakura-time">20</strong>s</span>
                  <span>Kombo: <strong id="sakura-combo">0x</strong></span>
                </div>
                <div class="dojo-controls-row">
                  <button type="button" id="btn-start-sakura" class="dojo-start-btn">Mulai</button>
                  <button type="button" id="btn-pause-sakura" class="dojo-sub-btn">Jeda</button>
                  <button type="button" id="btn-reset-sakura" class="dojo-sub-btn">Reset</button>
                </div>
              </div>
              <p class="dojo-desc">Klik kelopak Sakura (🌸 +10) dan bintang (★ +25) sebelum hilang. Hindari bom (💣 -15)! Kombo makin tinggi memberi bonus poin.</p>
              <div id="sakura-arena" class="dojo-arena"></div>
            </div>

            <!-- GAME 2: DARUMA REFLEX -->
            <div id="game-reflex" class="dojo-game-panel">
              <div class="dojo-hud">
                <div class="dojo-stats-inline">
                  <span>Ronde: <strong id="reflex-round">0/5</strong></span>
                  <span>Rata-rata: <strong id="reflex-avg">-</strong> ms</span>
                  <span>Tercepat: <strong id="reflex-best-ms">-</strong> ms</span>
                </div>
                <div class="dojo-controls-row">
                  <button type="button" id="btn-start-reflex" class="dojo-start-btn">Mulai</button>
                  <button type="button" id="btn-reset-reflex" class="dojo-sub-btn">Reset</button>
                </div>
              </div>
              <div class="dojo-chip-group" aria-label="Jumlah Ronde">
                <button type="button" class="dojo-chip-btn" data-reflex-rounds="3">3 Ronde</button>
                <button type="button" class="dojo-chip-btn active" data-reflex-rounds="5">5 Ronde</button>
                <button type="button" class="dojo-chip-btn" data-reflex-rounds="7">7 Ronde</button>
              </div>
              <p class="dojo-desc">Tunggu panel berubah menjadi warna EMAS, lalu klik secepat mungkin!</p>
              <button type="button" id="daruma-pad" class="daruma-pad">
                <span id="daruma-text">Klik "Mulai" untuk menguji refleks</span>
                <small id="daruma-sub" style="font-size:0.84rem;opacity:0.82;">Siap-siap tekan saat warna emas menyala</small>
              </button>
            </div>

            <!-- GAME 3: KANJI CODE MATCH -->
            <div id="game-memory" class="dojo-game-panel">
              <div class="dojo-hud">
                <div class="dojo-stats-inline">
                  <span>Pasangan: <strong id="memory-pairs">0/6</strong></span>
                  <span>Langkah: <strong id="memory-moves">0</strong></span>
                </div>
                <div class="dojo-controls-row">
                  <button type="button" id="btn-start-memory" class="dojo-start-btn">Acak Ulang</button>
                  <button type="button" id="btn-hint-memory" class="dojo-sub-btn">🔍 Intip (1x)</button>
                </div>
              </div>
              <p id="memory-status" class="dojo-desc">Cocokkan 6 pasang simbol Kanji &amp; Kode seefisien mungkin untuk skor tertinggi.</p>
              <div id="memory-grid" class="memory-grid"></div>
            </div>

            <!-- GAME 4: TORII CATCH -->
            <div id="game-torii" class="dojo-game-panel">
              <div class="dojo-hud">
                <div class="dojo-stats-inline">
                  <span>Skor: <strong id="torii-score">0</strong></span>
                  <span>Waktu: <strong id="torii-time">20</strong>s</span>
                </div>
                <div class="dojo-controls-row">
                  <button type="button" id="btn-start-torii" class="dojo-start-btn">Mulai</button>
                  <button type="button" id="btn-pause-torii" class="dojo-sub-btn">Jeda</button>
                  <button type="button" id="btn-reset-torii" class="dojo-sub-btn">Reset</button>
                </div>
              </div>
              <p class="dojo-desc">Gerakkan kursor/jari, tekan tombol kiri/kanan di bawah, atau pakai panah ← / → untuk menangkap Lampion (🏮 +15) &amp; Onigiri (🍙 +10), hindari Oni (👹 -15)!</p>
              <div id="torii-arena" class="dojo-arena">
                <div id="torii-basket" class="torii-basket">⛩️ Keranjang</div>
              </div>
              <div class="torii-touch-bar">
                <button type="button" id="btn-torii-left" class="torii-move-btn">⬅️ Geser Kiri</button>
                <button type="button" id="btn-torii-right" class="torii-move-btn">Geser Kanan ➡️</button>
              </div>
            </div>

            <!-- GAME 5: SHINOBI SEQUENCE -->
            <div id="game-shinobi" class="dojo-game-panel">
              <div class="dojo-hud">
                <div class="dojo-stats-inline">
                  <span>Skor: <strong id="shinobi-score">0</strong></span>
                  <span>Level: <strong id="shinobi-level">0</strong></span>
                </div>
                <div class="dojo-controls-row">
                  <button type="button" id="btn-start-shinobi" class="dojo-start-btn">Mulai</button>
                  <button type="button" id="btn-replay-shinobi" class="dojo-sub-btn">🔁 Ulangi Pola</button>
                </div>
              </div>
              <div class="dojo-chip-group" aria-label="Kecepatan Urutan">
                <button type="button" class="dojo-chip-btn" data-shinobi-speed="720">Santai</button>
                <button type="button" class="dojo-chip-btn active" data-shinobi-speed="540">Normal</button>
                <button type="button" class="dojo-chip-btn" data-shinobi-speed="370">Kilat</button>
              </div>
              <p id="shinobi-status" class="dojo-desc">Perhatikan urutan segel yang menyala, lalu ulangi dengan urutan yang sama!</p>
              <div id="shinobi-pad-grid" class="shinobi-pad-grid">
                <button type="button" class="shinobi-btn" data-pad="0">🔥 Hi (Api)</button>
                <button type="button" class="shinobi-btn" data-pad="1">💧 Mizu (Air)</button>
                <button type="button" class="shinobi-btn" data-pad="2">⚡ Kaminari (Petir)</button>
                <button type="button" class="shinobi-btn" data-pad="3">🍃 Kaze (Angin)</button>
              </div>
            </div>
          </div>

          <!-- SIDEBAR LEADERBOARD -->
          <aside class="dojo-lb-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong id="lb-game-label">Game: Sakura Slash (Poin)</strong>
              <span id="lb-status" style="font-size:0.75rem;color:#ff9ec6;">● LOCAL</span>
            </div>
            <div style="margin-top:8px;font-size:0.88rem;color:#e4d2dc;">
              Rekor Pribadi: <strong id="personal-best">0</strong> pts
            </div>
            <input
              type="text"
              id="player-name"
              class="dojo-player-input"
              placeholder="Nama pemain (opsional)"
              maxlength="20"
            />
            <ul id="leaderboard-list" class="dojo-lb-list"></ul>
          </aside>
        </div>
      </div>

      <!-- VIEW 2: HALAMAN HOBBY (GAMBAR / HASIL GAMBAR, LOKOMOTIF, MOTOR ROMBAK) -->
      <div id="view-hobby" class="dojo-view">
        <div class="hobby-toolbar">
          <div class="hobby-filter-row" role="tablist" aria-label="Filter Hobi">
            <button type="button" class="dojo-tab-btn active" data-hobby-filter="all">Semua Hobi</button>
            <button type="button" class="dojo-tab-btn" data-hobby-filter="gambar">🎨 Hobby • Hasil Gambar</button>
            <button type="button" class="dojo-tab-btn" data-hobby-filter="lokomotif">🚂 Hobby • Lokomotif</button>
            <button type="button" class="dojo-tab-btn" data-hobby-filter="motor">🏍️ Hobby • Motor Rombak</button>
          </div>
          <button type="button" id="btn-reset-hobby" class="dojo-sub-btn">Reset Galeri Awal</button>
        </div>

        <!-- PANEL RUANG TAMBAH / PASANG GAMBAR HOBBY -->
        <div class="hobby-slot-builder">
          <div class="hobby-field">
            <label for="hobby-cat-select">Kategori Hobi</label>
            <select id="hobby-cat-select" class="hobby-select">
              <option value="gambar">🎨 Hobby - Gambar / Hasil Gambar</option>
              <option value="lokomotif">🚂 Hobby - Lokomotif</option>
              <option value="motor">🏍️ Hobby - Motor Rombak</option>
            </select>
          </div>
          <div class="hobby-field">
            <label for="hobby-title-input">Judul / Nama Karya</label>
            <input type="text" id="hobby-title-input" class="hobby-input" placeholder="Contoh: Hasil Gambar Sketsa / Lokomotif CC206 / Vario Rombak" />
          </div>
          <div class="hobby-field">
            <label for="hobby-note-input">Catatan / Detail</label>
            <input type="text" id="hobby-note-input" class="hobby-input" placeholder="Tulis keterangan singkat..." />
          </div>
          <div class="hobby-field">
            <label for="hobby-file-input">Pilih File Gambar (atau Path assets/...)</label>
            <input type="file" id="hobby-file-input" class="hobby-input" accept="image/*" />
          </div>
          <div class="hobby-field" style="display:flex;align-items:flex-end;">
            <button type="button" id="btn-add-hobby-item" class="dojo-start-btn" style="width:100%;border-radius:12px;">
              + Tambah ke Ruang Hobi
            </button>
          </div>
        </div>

        <div id="hobby-grid" class="hobby-grid"></div>
      </div>
    </div>

    <!-- LIGHTBOX MODAL PREVIEW GAMBAR HOBBY -->
    <div id="hobby-lightbox" class="hobby-lightbox" aria-hidden="true">
      <div class="hobby-lightbox-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <span id="hobby-lb-badge" class="hobby-badge">Hobby</span>
          <button type="button" id="btn-close-hobby-lb" class="dojo-sub-btn">✕ Tutup</button>
        </div>
        <img id="hobby-lb-img" class="hobby-lightbox-img" src="" alt="Preview Hobby" />
        <h3 id="hobby-lb-title" style="margin:0 0 6px;font-size:1.15rem;"></h3>
        <p id="hobby-lb-note" style="margin:0;color:#dcc7d4;font-size:0.9rem;"></p>
      </div>
    </div>
  `;

  lbList = document.getElementById("leaderboard-list");
  lbGameLabel = document.getElementById("lb-game-label");
  personalBestEl = document.getElementById("personal-best");
  playerNameInput = document.getElementById("player-name");
  lbStatus = document.getElementById("lb-status");

  playerNameInput?.addEventListener("input", () => fetchLeaderboard(currentGame));

  // Switch Halaman (Dojo Games vs Halaman Hobby)
  document.querySelectorAll(".dojo-page-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.dataset.view;
      if (!targetView) return;
      playKotoTone(659.25, 0.12);
      document.querySelectorAll(".dojo-page-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".dojo-view").forEach((v) => v.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`view-${targetView}`)?.classList.add("active");
    });
  });

  // Switch Tab 5 Mini-Game
  document.querySelectorAll(".dojo-tab-btn[data-game]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextGame = tab.dataset.game;
      if (!nextGame) return;
      playKotoTone(587.33);
      document.querySelectorAll(".dojo-tab-btn[data-game]").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".dojo-game-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      currentGame = nextGame;
      document.getElementById(`game-${currentGame}`)?.classList.add("active");
      fetchLeaderboard(currentGame);
    });
  });
}

buildDojoAndHobbyUI();

// ==========================================
// LOGIKA HALAMAN HOBBY + SLOT GAMBAR
// ==========================================
const hobbyGrid = document.getElementById("hobby-grid");
const hobbyLightbox = document.getElementById("hobby-lightbox");
const hobbyLbImg = document.getElementById("hobby-lb-img");
const hobbyLbBadge = document.getElementById("hobby-lb-badge");
const hobbyLbTitle = document.getElementById("hobby-lb-title");
const hobbyLbNote = document.getElementById("hobby-lb-note");
let activeHobbyFilter = "all";
let pendingUploadDataUrl = "";
let replaceTargetHobbyId = null;

function getCategoryMeta(cat) {
  if (cat === "lokomotif") return { label: "🚂 Hobby • Lokomotif", tag: "Lokomotif" };
  if (cat === "motor") return { label: "🏍️ Hobby • Motor Rombak", tag: "Motor Rombak" };
  return { label: "🎨 Hobby • Hasil Gambar", tag: "Hasil Gambar" };
}

function loadHobbyItems() {
  try {
    const raw = localStorage.getItem(HOBBY_STORAGE_KEY);
    if (!raw) return [...DEFAULT_HOBBY_ITEMS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_HOBBY_ITEMS];
  } catch {
    return [...DEFAULT_HOBBY_ITEMS];
  }
}

let hobbyItems = loadHobbyItems();

function saveHobbyItems() {
  try {
    localStorage.setItem(HOBBY_STORAGE_KEY, JSON.stringify(hobbyItems));
  } catch {
    // Abaikan jika ukuran data melebihi batas localStorage
  }
}

function openHobbyLightbox(item) {
  if (!hobbyLightbox || !item) return;
  playKotoTone(783.99, 0.14);
  if (hobbyLbBadge) hobbyLbBadge.textContent = item.categoryLabel || getCategoryMeta(item.category).label;
  if (hobbyLbImg) {
    hobbyLbImg.src = item.image || "";
    hobbyLbImg.alt = item.title || "Hobby";
  }
  if (hobbyLbTitle) hobbyLbTitle.textContent = item.title || "";
  if (hobbyLbNote) hobbyLbNote.textContent = item.note || "";
  hobbyLightbox.classList.add("open");
  hobbyLightbox.setAttribute("aria-hidden", "false");
}

function closeHobbyLightbox() {
  if (!hobbyLightbox) return;
  hobbyLightbox.classList.remove("open");
  hobbyLightbox.setAttribute("aria-hidden", "true");
}

document.getElementById("btn-close-hobby-lb")?.addEventListener("click", closeHobbyLightbox);
hobbyLightbox?.addEventListener("click", (e) => {
  if (e.target === hobbyLightbox) closeHobbyLightbox();
});

const hiddenSlotFileInput = document.createElement("input");
hiddenSlotFileInput.type = "file";
hiddenSlotFileInput.accept = "image/*";
hiddenSlotFileInput.style.display = "none";
document.body.appendChild(hiddenSlotFileInput);

hiddenSlotFileInput.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file || !replaceTargetHobbyId) return;
  const reader = new FileReader();
  reader.onload = () => {
    const idx = hobbyItems.findIndex((it) => it.id === replaceTargetHobbyId);
    if (idx !== -1 && typeof reader.result === "string") {
      hobbyItems[idx].image = reader.result;
      saveHobbyItems();
      renderHobbyGallery();
      playKotoTone(659.25, 0.14);
    }
    replaceTargetHobbyId = null;
    hiddenSlotFileInput.value = "";
  };
  reader.readAsDataURL(file);
});

function renderHobbyGallery() {
  if (!hobbyGrid) return;
  const filtered = activeHobbyFilter === "all"
    ? hobbyItems
    : hobbyItems.filter((item) => item.category === activeHobbyFilter);

  hobbyGrid.innerHTML = filtered
    .map((item) => {
      const meta = getCategoryMeta(item.category);
      const hasImg = Boolean(item.image);
      return `
        <article class="hobby-card" data-hobby-id="${escapeHtml(item.id)}">
          <div class="hobby-img-slot" title="Klik untuk lihat preview besar">
            ${
              hasImg
                ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                   <div class="hobby-slot-placeholder" style="display:none;">
                     🖼️ <strong>Ruang Gambar (${escapeHtml(meta.tag)})</strong><br/>
                     Klik <em>Ganti Foto</em> untuk upload gambar dari perangkat.
                   </div>`
                : `<div class="hobby-slot-placeholder">
                     🖼️ <strong>Ruang Gambar (${escapeHtml(meta.tag)})</strong><br/>
                     Klik <em>Ganti Foto</em> untuk upload gambar dari perangkat.
                   </div>`
            }
          </div>
          <div class="hobby-card-body">
            <span class="hobby-badge">${escapeHtml(item.categoryLabel || meta.label)}</span>
            <h3 class="hobby-card-title">${escapeHtml(item.title)}</h3>
            <p class="hobby-card-note">${escapeHtml(item.note)}</p>
            <div class="hobby-card-actions">
              <button type="button" class="dojo-sub-btn" data-replace-hobby="${escapeHtml(item.id)}">📷 Ganti Foto</button>
              <button type="button" class="dojo-sub-btn" data-preview-hobby="${escapeHtml(item.id)}">🔍 Lihat</button>
              ${
                hobbyItems.length > 1
                  ? `<button type="button" class="dojo-sub-btn" data-delete-hobby="${escapeHtml(item.id)}">🗑️ Hapus</button>`
                  : ""
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  hobbyGrid.querySelectorAll(".hobby-img-slot").forEach((slot) => {
    slot.addEventListener("click", () => {
      const card = slot.closest("[data-hobby-id]");
      const item = hobbyItems.find((it) => it.id === card?.dataset.hobbyId);
      if (item) openHobbyLightbox(item);
    });
  });

  hobbyGrid.querySelectorAll("[data-replace-hobby]").forEach((btn) => {
    btn.addEventListener("click", () => {
      replaceTargetHobbyId = btn.dataset.replaceHobby || null;
      hiddenSlotFileInput.click();
    });
  });

  hobbyGrid.querySelectorAll("[data-preview-hobby]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = hobbyItems.find((it) => it.id === btn.dataset.previewHobby);
      if (item) openHobbyLightbox(item);
    });
  });

  hobbyGrid.querySelectorAll("[data-delete-hobby]").forEach((btn) => {
    btn.addEventListener("click", () => {
      hobbyItems = hobbyItems.filter((it) => it.id !== btn.dataset.deleteHobby);
      saveHobbyItems();
      renderHobbyGallery();
      playKotoTone(330, 0.12);
    });
  });
}

document.querySelectorAll("[data-hobby-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeHobbyFilter = btn.dataset.hobbyFilter || "all";
    document.querySelectorAll("[data-hobby-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    playKotoTone(523.25, 0.1);
    renderHobbyGallery();
  });
});

document.getElementById("hobby-file-input")?.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) {
    pendingUploadDataUrl = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    pendingUploadDataUrl = typeof reader.result === "string" ? reader.result : "";
  };
  reader.readAsDataURL(file);
});

document.getElementById("btn-add-hobby-item")?.addEventListener("click", () => {
  const catEl = document.getElementById("hobby-cat-select");
  const titleEl = document.getElementById("hobby-title-input");
  const noteEl = document.getElementById("hobby-note-input");
  const fileEl = document.getElementById("hobby-file-input");

  const cat = catEl?.value || "gambar";
  const meta = getCategoryMeta(cat);
  const title = (titleEl?.value || "").trim() || `${meta.tag} Baru`;
  const note = (noteEl?.value || "").trim() || `Koleksi ${meta.tag.toLowerCase()} tersimpan di ruang hobi.`;
  const defaultPath =
    cat === "lokomotif"
      ? "assets/hobby-lokomotif.jpg"
      : cat === "motor"
      ? "assets/hobby-motor-rombak.jpg"
      : "assets/hobby-gambar.jpg";

  hobbyItems.unshift({
    id: `h-${Date.now()}`,
    category: cat,
    categoryLabel: meta.label,
    title,
    tag: meta.tag,
    image: pendingUploadDataUrl || defaultPath,
    note
  });

  saveHobbyItems();
  renderHobbyGallery();
  playKotoTone(783.99, 0.15);

  if (titleEl) titleEl.value = "";
  if (noteEl) noteEl.value = "";
  if (fileEl) fileEl.value = "";
  pendingUploadDataUrl = "";
});

document.getElementById("btn-reset-hobby")?.addEventListener("click", () => {
  hobbyItems = [...DEFAULT_HOBBY_ITEMS];
  saveHobbyItems();
  renderHobbyGallery();
  playKotoTone(587.33, 0.14);
});

renderHobbyGallery();

// ==========================================
// GAME 1: SAKURA SLASH (SMOOTH + KOMBO + JEDA)
// ==========================================
const sakuraArena = document.getElementById("sakura-arena");
const sakuraScoreEl = document.getElementById("sakura-score");
const sakuraTimeEl = document.getElementById("sakura-time");
const sakuraComboEl = document.getElementById("sakura-combo");

let sakuraRafId = null;
let sakuraLastTs = 0;
let sakuraSpawnAcc = 0;
let sakuraSecondAcc = 0;
let sakuraTimeLeft = 20;
let sakuraScore = 0;
let sakuraCombo = 0;
let sakuraActive = false;
let sakuraPaused = false;

function spawnPop(arena, xPct, yPct, text, color) {
  if (!arena) return;
  const pop = document.createElement("div");
  pop.className = "dojo-floating-pop";
  pop.textContent = text;
  pop.style.left = `${xPct}%`;
  pop.style.top = `${yPct}%`;
  pop.style.color = color;
  arena.appendChild(pop);
  setTimeout(() => pop.remove(), 650);
}

function stopSakuraLoop() {
  if (sakuraRafId) cancelAnimationFrame(sakuraRafId);
  sakuraRafId = null;
}

function createSakuraTarget() {
  if (!sakuraArena || !sakuraActive || sakuraPaused) return;
  const el = document.createElement("button");
  el.type = "button";
  el.className = "target-item";
  const roll = Math.random();
  let symbol = "🌸";
  let pts = 10;
  let kind = "sakura";
  if (roll > 0.78) {
    symbol = "★";
    pts = 25;
    kind = "star";
  } else if (roll < 0.22) {
    symbol = "💣";
    pts = -15;
    kind = "bomb";
  }

  const xPct = 10 + Math.random() * 80;
  let yPct = 12 + Math.random() * 48;
  el.textContent = symbol;
  el.dataset.born = String(performance.now());
  el.style.left = `${xPct}%`;
  el.style.top = `${yPct}%`;

  el.addEventListener("click", () => {
    if (!sakuraActive || sakuraPaused) return;
    if (kind === "bomb") {
      sakuraCombo = 0;
      sakuraScore = Math.max(0, sakuraScore + pts);
      spawnPop(sakuraArena, xPct, yPct, `${pts}`, "#ff6b6b");
      playKotoTone(220, 0.14);
    } else {
      sakuraCombo += 1;
      const bonus = sakuraCombo >= 3 ? Math.min(15, (sakuraCombo - 2) * 3) : 0;
      const totalGain = pts + bonus;
      sakuraScore += totalGain;
      spawnPop(
        sakuraArena,
        xPct,
        yPct,
        bonus > 0 ? `+${totalGain} (${sakuraCombo}x)` : `+${totalGain}`,
        "#86efac"
      );
      playKotoTone(kind === "star" ? 880 : 783.99, 0.12);
    }
    if (sakuraScoreEl) sakuraScoreEl.textContent = String(sakuraScore);
    if (sakuraComboEl) sakuraComboEl.textContent = `${sakuraCombo}x`;
    el.remove();
  });

  sakuraArena.appendChild(el);
}

function sakuraFrame(now) {
  if (!sakuraActive) return;
  const dt = Math.min(0.05, (now - sakuraLastTs) / 1000);
  sakuraLastTs = now;

  if (!sakuraPaused) {
    sakuraSpawnAcc += dt;
    sakuraSecondAcc += dt;

    if (sakuraSpawnAcc >= 0.54) {
      sakuraSpawnAcc = 0;
      createSakuraTarget();
    }

    sakuraArena?.querySelectorAll(".target-item").forEach((item) => {
      const born = Number(item.dataset.born || now);
      const age = (now - born) / 1000;
      const curTop = parseFloat(item.style.top) || 20;
      item.style.top = `${curTop + dt * 15}%`;
      if (age >= 1.45 || parseFloat(item.style.top) > 92) {
        item.remove();
      }
    });

    if (sakuraSecondAcc >= 1) {
      sakuraSecondAcc -= 1;
      sakuraTimeLeft -= 1;
      if (sakuraTimeEl) sakuraTimeEl.textContent = String(Math.max(0, sakuraTimeLeft));
      if (sakuraTimeLeft <= 0) {
        sakuraActive = false;
        stopSakuraLoop();
        if (sakuraArena) {
          sakuraArena.innerHTML = `<div style="padding:36px 20px;text-align:center;">
            <div style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">Selesai! Skor akhir: ${sakuraScore}</div>
            <div style="font-size:0.9rem;color:#e3c9d7;">Kombo tertinggi sesi ini: ${sakuraCombo}x • Tekan "Mulai" untuk main lagi</div>
          </div>`;
        }
        submitScore("sakura", sakuraScore);
        return;
      }
    }
  }

  sakuraRafId = requestAnimationFrame(sakuraFrame);
}

document.getElementById("btn-start-sakura")?.addEventListener("click", () => {
  if (!sakuraArena) return;
  stopSakuraLoop();
  sakuraArena.innerHTML = "";
  sakuraScore = 0;
  sakuraCombo = 0;
  sakuraTimeLeft = 20;
  sakuraSpawnAcc = 0;
  sakuraSecondAcc = 0;
  sakuraActive = true;
  sakuraPaused = false;
  sakuraLastTs = performance.now();
  if (sakuraScoreEl) sakuraScoreEl.textContent = "0";
  if (sakuraTimeEl) sakuraTimeEl.textContent = "20";
  if (sakuraComboEl) sakuraComboEl.textContent = "0x";
  const pauseBtn = document.getElementById("btn-pause-sakura");
  if (pauseBtn) pauseBtn.textContent = "Jeda";
  playKotoTone(659.25, 0.14);
  createSakuraTarget();
  sakuraRafId = requestAnimationFrame(sakuraFrame);
});

document.getElementById("btn-pause-sakura")?.addEventListener("click", (e) => {
  if (!sakuraActive) return;
  sakuraPaused = !sakuraPaused;
  e.currentTarget.textContent = sakuraPaused ? "Lanjut" : "Jeda";
  if (!sakuraPaused) sakuraLastTs = performance.now();
  playKotoTone(523.25, 0.1);
});

document.getElementById("btn-reset-sakura")?.addEventListener("click", () => {
  sakuraActive = false;
  sakuraPaused = false;
  stopSakuraLoop();
  sakuraScore = 0;
  sakuraCombo = 0;
  sakuraTimeLeft = 20;
  if (sakuraScoreEl) sakuraScoreEl.textContent = "0";
  if (sakuraTimeEl) sakuraTimeEl.textContent = "20";
  if (sakuraComboEl) sakuraComboEl.textContent = "0x";
  if (sakuraArena) sakuraArena.innerHTML = "";
  const pauseBtn = document.getElementById("btn-pause-sakura");
  if (pauseBtn) pauseBtn.textContent = "Jeda";
  playKotoTone(440, 0.1);
});

// ==========================================
// GAME 2: DARUMA REFLEX (PILIH RONDE + BEST MS)
// ==========================================
const darumaPad = document.getElementById("daruma-pad");
const darumaText = document.getElementById("daruma-text");
const darumaSub = document.getElementById("daruma-sub");
const reflexRoundEl = document.getElementById("reflex-round");
const reflexAvgEl = document.getElementById("reflex-avg");
const reflexBestMsEl = document.getElementById("reflex-best-ms");

let reflexTotalRounds = 5;
let reflexActive = false;
let darumaReady = false;
let signalTime = 0;
let reflexRound = 0;
let times = [];
let waitTimeout = null;

function syncReflexHud() {
  if (reflexRoundEl) reflexRoundEl.textContent = `${reflexRound}/${reflexTotalRounds}`;
  if (reflexAvgEl) {
    reflexAvgEl.textContent = times.length
      ? String(Math.round(times.reduce((a, b) => a + b, 0) / times.length))
      : "-";
  }
  if (reflexBestMsEl) {
    reflexBestMsEl.textContent = times.length ? String(Math.min(...times)) : "-";
  }
}

document.querySelectorAll("[data-reflex-rounds]").forEach((chip) => {
  chip.addEventListener("click", () => {
    reflexTotalRounds = Number(chip.dataset.reflexRounds) || 5;
    document.querySelectorAll("[data-reflex-rounds]").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    clearTimeout(waitTimeout);
    reflexActive = false;
    darumaReady = false;
    reflexRound = 0;
    times = [];
    darumaPad?.classList.remove("ready");
    if (darumaText) darumaText.textContent = `Mode ${reflexTotalRounds} Ronde siap! Klik "Mulai"`;
    if (darumaSub) darumaSub.textContent = "Tunggu warna emas lalu klik secepatnya";
    syncReflexHud();
    playKotoTone(587.33, 0.1);
  });
});

function scheduleDarumaRound() {
  clearTimeout(waitTimeout);
  darumaReady = false;
  darumaPad?.classList.remove("ready");
  if (darumaText) darumaText.textContent = "Tunggu warna EMAS...";
  if (darumaSub) darumaSub.textContent = `Ronde ${reflexRound + 1} dari ${reflexTotalRounds}`;
  const delay = 850 + Math.random() * 1550;
  waitTimeout = setTimeout(() => {
    if (!reflexActive) return;
    darumaReady = true;
    signalTime = performance.now();
    darumaPad?.classList.add("ready");
    if (darumaText) darumaText.textContent = "KLIK SEKARANG! (金)";
    if (darumaSub) darumaSub.textContent = "Tekan sekarang juga!";
    playKotoTone(880, 0.1);
  }, delay);
}

document.getElementById("btn-start-reflex")?.addEventListener("click", () => {
  clearTimeout(waitTimeout);
  reflexActive = true;
  darumaReady = false;
  reflexRound = 0;
  times = [];
  syncReflexHud();
  playKotoTone(587.33, 0.12);
  scheduleDarumaRound();
});

document.getElementById("btn-reset-reflex")?.addEventListener("click", () => {
  clearTimeout(waitTimeout);
  reflexActive = false;
  darumaReady = false;
  reflexRound = 0;
  times = [];
  darumaPad?.classList.remove("ready");
  if (darumaText) darumaText.textContent = 'Klik "Mulai" untuk menguji refleks';
  if (darumaSub) darumaSub.textContent = "Siap-siap tekan saat warna emas menyala";
  syncReflexHud();
  playKotoTone(440, 0.1);
});

darumaPad?.addEventListener("click", async () => {
  if (!reflexActive) return;
  if (!darumaReady) {
    playKotoTone(220, 0.12);
    if (darumaText) darumaText.textContent = "Terlalu cepat! Mengulang ronde...";
    if (darumaSub) darumaSub.textContent = "Tunggu sampai panel berubah warna emas";
    scheduleDarumaRound();
    return;
  }
  darumaReady = false;
  darumaPad.classList.remove("ready");
  const ms = Math.max(1, Math.round(performance.now() - signalTime));
  times.push(ms);
  reflexRound += 1;
  syncReflexHud();
  playKotoTone(659.25, 0.12);

  if (reflexRound >= reflexTotalRounds) {
    reflexActive = false;
    clearTimeout(waitTimeout);
    const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
    if (darumaText) darumaText.textContent = `Selesai! Rata-rata ${avg} ms`;
    if (darumaSub) darumaSub.textContent = 'Klik "Mulai" untuk mencoba rekor baru';
    const score = Math.max(20, Math.round(60000 / Math.max(120, avg)));
    await submitScore("reflex", score);
  } else {
    scheduleDarumaRound();
  }
});

// ==========================================
// GAME 3: KANJI CODE MATCH (INTIP 1X + STATUS)
// ==========================================
const memoryGrid = document.getElementById("memory-grid");
const memoryPairsEl = document.getElementById("memory-pairs");
const memoryMovesEl = document.getElementById("memory-moves");
const memoryStatusEl = document.getElementById("memory-status");
const hintMemoryBtn = document.getElementById("btn-hint-memory");
const SYMBOLS = ["侍", "桜", "雷", "{ }", "</>", "AI"];
let flipped = [];
let matchedCount = 0;
let moves = 0;
let memoryLock = false;
let hintUsed = false;
let memoryResetTimeout = null;

function initMemoryGame() {
  if (!memoryGrid) return;
  clearTimeout(memoryResetTimeout);
  const deck = [...SYMBOLS, ...SYMBOLS].sort(() => Math.random() - 0.5);
  flipped = [];
  matchedCount = 0;
  moves = 0;
  memoryLock = false;
  hintUsed = false;
  if (hintMemoryBtn) {
    hintMemoryBtn.disabled = false;
    hintMemoryBtn.textContent = "🔍 Intip (1x)";
  }
  if (memoryPairsEl) memoryPairsEl.textContent = "0/6";
  if (memoryMovesEl) memoryMovesEl.textContent = "0";
  if (memoryStatusEl) {
    memoryStatusEl.textContent = "Cocokkan 6 pasang simbol Kanji & Kode seefisien mungkin untuk skor tertinggi.";
  }
  memoryGrid.innerHTML = "";

  deck.forEach((sym) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.textContent = "？";
    card.dataset.sym = sym;

    card.addEventListener("click", async () => {
      if (
        memoryLock ||
        card.classList.contains("revealed") ||
        card.classList.contains("matched") ||
        flipped.length >= 2
      ) return;

      card.classList.add("revealed");
      card.textContent = sym;
      flipped.push(card);
      playKotoTone(587.33, 0.1);

      if (flipped.length === 2) {
        memoryLock = true;
        moves += 1;
        if (memoryMovesEl) memoryMovesEl.textContent = String(moves);
        const [a, b] = flipped;
        if (a.dataset.sym === b.dataset.sym) {
          a.classList.add("matched");
          b.classList.add("matched");
          matchedCount += 1;
          if (memoryPairsEl) memoryPairsEl.textContent = `${matchedCount}/6`;
          flipped = [];
          memoryLock = false;

          if (matchedCount === SYMBOLS.length) {
            const score = Math.max(30, 240 - moves * 10);
            if (memoryStatusEl) {
              memoryStatusEl.textContent = `Mantap! Semua 6 pasangan cocok dalam ${moves} langkah (+${score} pts).`;
            }
            playKotoTone(880, 0.22);
            await submitScore("memory", score);
          }
        } else {
          memoryResetTimeout = setTimeout(() => {
            a.classList.remove("revealed");
            b.classList.remove("revealed");
            a.textContent = "？";
            b.textContent = "？";
            flipped = [];
            memoryLock = false;
          }, 520);
        }
      }
    });

    memoryGrid.appendChild(card);
  });
}

hintMemoryBtn?.addEventListener("click", () => {
  if (hintUsed || memoryLock || !memoryGrid) return;
  hintUsed = true;
  memoryLock = true;
  hintMemoryBtn.disabled = true;
  hintMemoryBtn.textContent = "🔍 Terpakai";
  playKotoTone(783.99, 0.14);

  const hiddenCards = Array.from(memoryGrid.querySelectorAll(".memory-card:not(.matched)"));
  hiddenCards.forEach((c) => {
    c.textContent = c.dataset.sym || "？";
    c.classList.add("revealed");
  });

  memoryResetTimeout = setTimeout(() => {
    hiddenCards.forEach((c) => {
      if (!c.classList.contains("matched")) {
        c.textContent = "？";
        c.classList.remove("revealed");
      }
    });
    flipped = [];
    memoryLock = false;
  }, 850);
});

document.getElementById("btn-start-memory")?.addEventListener("click", () => {
  playKotoTone(659.25, 0.12);
  initMemoryGame();
});

// ==========================================
// GAME 4: TORII CATCH (SMOOTH + KEYBOARD/TOMBOL)
// ==========================================
const toriiArena = document.getElementById("torii-arena");
const toriiBasket = document.getElementById("torii-basket");
const toriiScoreEl = document.getElementById("torii-score");
const toriiTimeEl = document.getElementById("torii-time");

let toriiRafId = null;
let toriiLastTs = 0;
let toriiSpawnAcc = 0;
let toriiSecondAcc = 0;
let toriiTimeLeft = 20;
let toriiActive = false;
let toriiPaused = false;
let toriiScore = 0;
let basketPercent = 50;
let toriiKeyDir = 0;
let toriiItems = [];

function setBasketPosition(pct) {
  basketPercent = Math.max(12, Math.min(88, pct));
  if (toriiBasket) {
    toriiBasket.style.left = `${basketPercent}%`;
  }
}

function updateBasketFromClientX(clientX) {
  if (!toriiArena) return;
  const rect = toriiArena.getBoundingClientRect();
  if (!rect.width) return;
  const pct = ((clientX - rect.left) / rect.width) * 100;
  setBasketPosition(pct);
}

toriiArena?.addEventListener("mousemove", (e) => {
  updateBasketFromClientX(e.clientX);
});

toriiArena?.addEventListener("touchmove", (e) => {
  if (e.touches && e.touches[0]) {
    updateBasketFromClientX(e.touches[0].clientX);
  }
}, { passive: true });

document.getElementById("btn-torii-left")?.addEventListener("click", () => {
  setBasketPosition(basketPercent - 12);
  playKotoTone(523.25, 0.08);
});

document.getElementById("btn-torii-right")?.addEventListener("click", () => {
  setBasketPosition(basketPercent + 12);
  playKotoTone(587.33, 0.08);
});

window.addEventListener("keydown", (e) => {
  if (!toriiActive || toriiPaused || currentGame !== "torii") return;
  if (e.key === "ArrowLeft") toriiKeyDir = -1;
  if (e.key === "ArrowRight") toriiKeyDir = 1;
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") toriiKeyDir = 0;
});

function clearToriiItems() {
  if (toriiRafId) cancelAnimationFrame(toriiRafId);
  toriiRafId = null;
  toriiItems.forEach((it) => it.el.remove());
  toriiItems = [];
}

function spawnToriiItem() {
  if (!toriiArena || !toriiActive || toriiPaused) return;
  const el = document.createElement("div");
  el.className = "torii-falling";
  const roll = Math.random();
  let icon = "🏮";
  let pts = 15;
  if (roll < 0.25) {
    icon = "👹";
    pts = -15;
  } else if (roll < 0.56) {
    icon = "🍙";
    pts = 10;
  }
  const xPct = 11 + Math.random() * 78;
  el.textContent = icon;
  el.style.position = "absolute";
  el.style.left = `${xPct}%`;
  el.style.top = "10px";
  el.style.transform = "translateX(-50%)";
  el.style.fontSize = "1.45rem";
  el.style.pointerEvents = "none";
  toriiArena.appendChild(el);
  toriiItems.push({ el, xPct, yPx: 10, pts });
}

function toriiFrame(now) {
  if (!toriiActive) return;
  const dt = Math.min(0.05, (now - toriiLastTs) / 1000);
  toriiLastTs = now;

  if (!toriiPaused) {
    if (toriiKeyDir !== 0) {
      setBasketPosition(basketPercent + toriiKeyDir * dt * 68);
    }

    toriiSpawnAcc += dt;
    toriiSecondAcc += dt;
    if (toriiSpawnAcc >= 0.62) {
      toriiSpawnAcc = 0;
      spawnToriiItem();
    }

    const arenaH = toriiArena?.clientHeight || 325;
    const nextItems = [];
    for (const it of toriiItems) {
      it.yPx += dt * 185;
      it.el.style.top = `${it.yPx}px`;

      if (it.yPx >= arenaH - 56 && it.yPx <= arenaH - 18) {
        if (Math.abs(it.xPct - basketPercent) <= 13.5) {
          toriiScore = Math.max(0, toriiScore + it.pts);
          if (toriiScoreEl) toriiScoreEl.textContent = String(toriiScore);
          spawnPop(
            toriiArena,
            it.xPct,
            Math.max(15, ((arenaH - 42) / arenaH) * 100),
            it.pts > 0 ? `+${it.pts}` : `${it.pts}`,
            it.pts > 0 ? "#86efac" : "#ff6b6b"
          );
          playKotoTone(it.pts > 0 ? 783.99 : 220, 0.1);
          it.el.remove();
          continue;
        }
      }

      if (it.yPx > arenaH + 18) {
        it.el.remove();
      } else {
        nextItems.push(it);
      }
    }
    toriiItems = nextItems;

    if (toriiSecondAcc >= 1) {
      toriiSecondAcc -= 1;
      toriiTimeLeft -= 1;
      if (toriiTimeEl) toriiTimeEl.textContent = String(Math.max(0, toriiTimeLeft));
      if (toriiTimeLeft <= 0) {
        toriiActive = false;
        clearToriiItems();
        submitScore("torii", toriiScore);
        return;
      }
    }
  }

  toriiRafId = requestAnimationFrame(toriiFrame);
}

document.getElementById("btn-start-torii")?.addEventListener("click", () => {
  if (!toriiArena) return;
  clearToriiItems();
  toriiScore = 0;
  toriiTimeLeft = 20;
  toriiSpawnAcc = 0;
  toriiSecondAcc = 0;
  toriiActive = true;
  toriiPaused = false;
  toriiLastTs = performance.now();
  setBasketPosition(50);
  if (toriiScoreEl) toriiScoreEl.textContent = "0";
  if (toriiTimeEl) toriiTimeEl.textContent = "20";
  const pauseBtn = document.getElementById("btn-pause-torii");
  if (pauseBtn) pauseBtn.textContent = "Jeda";
  playKotoTone(659.25, 0.14);
  spawnToriiItem();
  toriiRafId = requestAnimationFrame(toriiFrame);
});

document.getElementById("btn-pause-torii")?.addEventListener("click", (e) => {
  if (!toriiActive) return;
  toriiPaused = !toriiPaused;
  e.currentTarget.textContent = toriiPaused ? "Lanjut" : "Jeda";
  if (!toriiPaused) toriiLastTs = performance.now();
  playKotoTone(523.25, 0.1);
});

document.getElementById("btn-reset-torii")?.addEventListener("click", () => {
  toriiActive = false;
  toriiPaused = false;
  clearToriiItems();
  toriiScore = 0;
  toriiTimeLeft = 20;
  setBasketPosition(50);
  if (toriiScoreEl) toriiScoreEl.textContent = "0";
  if (toriiTimeEl) toriiTimeEl.textContent = "20";
  const pauseBtn = document.getElementById("btn-pause-torii");
  if (pauseBtn) pauseBtn.textContent = "Jeda";
  playKotoTone(440, 0.1);
});

// ==========================================
// GAME 5: SHINOBI SEQUENCE (KECEPATAN + ULANGI)
// ==========================================
const shinobiScoreEl = document.getElementById("shinobi-score");
const shinobiLevelEl = document.getElementById("shinobi-level");
const shinobiStatusEl = document.getElementById("shinobi-status");
const shinobiButtons = Array.from(document.querySelectorAll(".shinobi-btn"));

let shinobiSpeedMs = 540;
let shinobiSequence = [];
let shinobiPlayerStep = 0;
let shinobiScore = 0;
let shinobiShowing = false;
let shinobiPlaying = false;
let shinobiTimeouts = [];

function clearShinobiTimeouts() {
  shinobiTimeouts.forEach((id) => clearTimeout(id));
  shinobiTimeouts = [];
}

function flashShinobiPad(idx, freq = 659.25) {
  const btn = shinobiButtons[idx];
  if (!btn) return;
  btn.classList.add("flash");
  playKotoTone(freq, 0.16);
  const id = setTimeout(() => btn.classList.remove("flash"), Math.max(180, Math.round(shinobiSpeedMs * 0.48)));
  shinobiTimeouts.push(id);
}

function playShinobiSequence() {
  clearShinobiTimeouts();
  shinobiShowing = true;
  shinobiPlayerStep = 0;
  if (shinobiStatusEl) shinobiStatusEl.textContent = "Perhatikan urutan segel...";
  const freqs = [523.25, 587.33, 659.25, 783.99];

  shinobiSequence.forEach((padIdx, i) => {
    const t = setTimeout(() => {
      flashShinobiPad(padIdx, freqs[padIdx] || 659.25);
      if (i === shinobiSequence.length - 1) {
        const doneId = setTimeout(() => {
          shinobiShowing = false;
          if (shinobiStatusEl) shinobiStatusEl.textContent = "Giliranmu! Ulangi urutannya.";
        }, Math.round(shinobiSpeedMs * 0.62));
        shinobiTimeouts.push(doneId);
      }
    }, (i + 1) * shinobiSpeedMs);
    shinobiTimeouts.push(t);
  });
}

document.querySelectorAll("[data-shinobi-speed]").forEach((chip) => {
  chip.addEventListener("click", () => {
    shinobiSpeedMs = Number(chip.dataset.shinobiSpeed) || 540;
    document.querySelectorAll("[data-shinobi-speed]").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    playKotoTone(587.33, 0.1);
  });
});

document.getElementById("btn-replay-shinobi")?.addEventListener("click", () => {
  if (!shinobiPlaying || !shinobiSequence.length) return;
  playShinobiSequence();
});

function startShinobiRound() {
  shinobiSequence.push(Math.floor(Math.random() * 4));
  if (shinobiLevelEl) shinobiLevelEl.textContent = String(shinobiSequence.length);
  playShinobiSequence();
}

document.getElementById("btn-start-shinobi")?.addEventListener("click", () => {
  clearShinobiTimeouts();
  shinobiSequence = [];
  shinobiPlayerStep = 0;
  shinobiScore = 0;
  shinobiPlaying = true;
  if (shinobiScoreEl) shinobiScoreEl.textContent = "0";
  if (shinobiLevelEl) shinobiLevelEl.textContent = "0";
  startShinobiRound();
});

shinobiButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    if (!shinobiPlaying || shinobiShowing) return;
    const padIdx = Number(btn.dataset.pad);
    const freqs = [523.25, 587.33, 659.25, 783.99];
    flashShinobiPad(padIdx, freqs[padIdx] || 659.25);

    if (padIdx !== shinobiSequence[shinobiPlayerStep]) {
      shinobiPlaying = false;
      clearShinobiTimeouts();
      playKotoTone(196, 0.25);
      if (shinobiStatusEl) {
        shinobiStatusEl.textContent = `Salah urutan! Permainan selesai dengan skor ${shinobiScore}.`;
      }
      await submitScore("shinobi", shinobiScore);
      return;
    }

    shinobiPlayerStep += 1;
    if (shinobiPlayerStep >= shinobiSequence.length) {
      shinobiScore += shinobiSequence.length * 15;
      if (shinobiScoreEl) shinobiScoreEl.textContent = String(shinobiScore);
      const nextId = setTimeout(() => {
        if (shinobiPlaying) startShinobiRound();
      }, 450);
      shinobiTimeouts.push(nextId);
    }
  });
});

initMemoryGame();
fetchLeaderboard(currentGame);