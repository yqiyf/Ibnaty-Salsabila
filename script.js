/* =========================================================
   SCRIPT.JS — UNIVERSITY OF OXFORD (STUDENT CONCEPT)
   Menangani: Login Simulasi, Dark Mode, Jendela SVG,
   Statistik Berjalan, Program Studi & Filter, News Carousel,
   Modal Detail, Formulir Pendaftaran & Kontak, Back to Top.
   ========================================================= */

// Helper singkat memilih elemen berdasarkan ID (sesuai tutorial dosen)
const $ = (id) => document.getElementById(id);

// =========================================================
// 1. DATA PROGRAM STUDI (7 Wajib + 2 Tambahan Oxford = 9 Kartu)
// =========================================================
const programs = [
  {
    kategori: 'tek',
    labelKategori: 'Technology & Engineering',
    nama: 'Computer Science',
    gelar: 'BSc (Hons)',
    durasi: '3 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    deskripsi: 'Mempelajari teori komputasi, algoritma, kecerdasan buatan, dan rekayasa sistem perangkat lunak.',
    modul: ['Algorithms & Data Structures', 'Machine Learning Foundations', 'Operating Systems', 'Computer Security'],
    prospek: 'Software Engineer, AI Researcher, Systems Architect, Data Scientist'
  },
  {
    kategori: 'tek',
    labelKategori: 'Technology & Engineering',
    nama: 'Information Systems',
    gelar: 'BSc (Hons) — Konsep',
    durasi: '3 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    deskripsi: 'Menghubungkan strategi bisnis organisasi dengan desain basis data, analitik, dan teknologi informasi.',
    modul: ['Database Management', 'Enterprise Systems Analysis', 'Web & Digital Architecture', 'Business Intelligence'],
    prospek: 'System Analyst, IT Consultant, Product Manager, Data Analyst'
  },
  {
    kategori: 'tek',
    labelKategori: 'Technology & Engineering',
    nama: 'Engineering',
    gelar: 'MEng',
    durasi: '4 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    deskripsi: 'Menggabungkan prinsip fisika, matematika terapan, dan desain rekayasa untuk inovasi energi serta infrastruktur.',
    modul: ['Thermodynamics & Energy', 'Control & Robotics', 'Structural Mechanics', 'Biomedical Engineering'],
    prospek: 'Design Engineer, Robotics Specialist, Energy Consultant, R&D Lead'
  },
  {
    kategori: 'bis',
    labelKategori: 'Business & Economics',
    nama: 'Business Management',
    gelar: 'BA (Hons)',
    durasi: '3 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    deskripsi: 'Mempersiapkan pemimpin organisasi melalui studi strategi, keuangan perusahaan, pemasaran, dan tata kelola.',
    modul: ['Strategic Management', 'Corporate Finance', 'Organizational Behaviour', 'Digital Entrepreneurship'],
    prospek: 'Management Consultant, Business Strategist, Brand Manager, Founder'
  },
  {
    kategori: 'bis',
    labelKategori: 'Business & Economics',
    nama: 'Economics',
    gelar: 'BA (Hons)',
    durasi: '3 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    deskripsi: 'Menganalisis pasar global, kebijakan moneter, ekonometrika, dan pengambilan keputusan berbasis data.',
    modul: ['Microeconomics & Game Theory', 'Macroeconomics', 'Quantitative Econometrics', 'Public Policy Analysis'],
    prospek: 'Economist, Investment Analyst, Policy Advisor, Central Bank Officer'
  },
  {
    kategori: 'hum',
    labelKategori: 'Law & Humanities',
    nama: 'Law',
    gelar: 'BA Jurisprudence',
    durasi: '3 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7h14"/><path d="M2 15h6l-3-8-3 8z"/><path d="M16 15h6l-3-8-3 8z"/><line x1="7" y1="21" x2="17" y2="21"/></svg>',
    deskripsi: 'Mengasah penalaran hukum, konstitusi, kontrak, serta isu hak asasi manusia dalam perspektif internasional.',
    modul: ['Constitutional Law', 'Contract & Tort Law', 'Criminal Law', 'International Law'],
    prospek: 'Barrister, Solicitor, Corporate Legal Counsel, Diplomat'
  },
  {
    kategori: 'med',
    labelKategori: 'Medical Sciences',
    nama: 'Medicine',
    gelar: 'BM BCh',
    durasi: '6 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    deskripsi: 'Pendidikan kedokteran berbasis sains dan praktik klinis untuk menjawab tantangan kesehatan global.',
    modul: ['Human Anatomy & Physiology', 'Immunology & Pathology', 'Clinical Diagnostics', 'Public Health Research'],
    prospek: 'Physician, Clinical Researcher, Public Health Specialist, Surgeon'
  },
  {
    kategori: 'hum',
    labelKategori: 'Law & Humanities',
    nama: 'Philosophy, Politics & Economics',
    gelar: 'BA (Hons)',
    durasi: '3 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>',
    deskripsi: 'Program multidisiplin klasik yang mengintegrasikan etika filosofis, sistem politik, dan analisis ekonomi.',
    modul: ['Moral Philosophy', 'Comparative Politics', 'Economic Theory', 'International Relations'],
    prospek: 'Policy Leader, Journalist, Civil Servant, International Consultant'
  },
  {
    kategori: 'hum',
    labelKategori: 'Law & Humanities',
    nama: 'Literature & Modern History',
    gelar: 'BA (Hons)',
    durasi: '3 Tahun',
    ikon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    deskripsi: 'Menelaah arsip sejarah dunia, karya sastra lintas zaman, dan perkembangan budaya global modern.',
    modul: ['World History 1500–Present', 'Literary Criticism', 'Cultural Studies', 'Historiography & Research'],
    prospek: 'Editor, Academic Researcher, Museum Curator, Communications Specialist'
  }
];

// =========================================================
// 2. DATA BERITA KAMPUS (SIMULASI)
// =========================================================
const newsData = [
  {
    kategori: 'Research',
    tanggal: '12 Desember 2026',
    judul: 'Kolaborasi Riset AI untuk Solusi Kesehatan Berkelanjutan',
    ringkasan: 'Tim lintas fakultas mengembangkan model analisis data medis guna membantu deteksi dini penyakit secara cepat.',
    isi: 'Mahasiswa dan peneliti dari divisi Mathematical, Physical & Life Sciences berkolaborasi dengan Medical Sciences dalam proyek simulasi kecerdasan buatan untuk menganalisis pola diagnostik secara efisien. Inisiatif ini menekankan transparansi algoritma, keamanan privasi data pasien, dan dampak sosial positif di berbagai negara.',
    bg: 'linear-gradient(135deg, #001c3d 0%, #0d4382 100%)'
  },
  {
    kategori: 'Campus Life',
    tanggal: '04 Desember 2026',
    judul: 'Peluncuran Ruang Kolaborasi Digital di Perpustakaan',
    ringkasan: 'Fasilitas baca modern kini dilengkapi ruang diskusi interaktif dan akses katalog jurnal daring.',
    isi: 'Untuk mendukung kebutuhan mahasiswa era digital, ruang belajar baru memadukan nuansa arsitektur klasik dengan perangkat kolaborasi modern. Mahasiswa dapat mengakses simulasi basis data akademik, memesan ruang diskusi kelompok, serta mengikuti lokakarya penulisan ilmiah setiap minggu.',
    bg: 'linear-gradient(135deg, #4b3818 0%, #9b7733 100%)'
  },
  {
    kategori: 'Scholarship',
    tanggal: '25 November 2026',
    judul: 'Program Beasiswa Talenta Global Dibuka (Simulasi)',
    ringkasan: 'Dukungan pendanaan penuh tersedia bagi calon mahasiswa berprestasi dari berbagai negara berkembang.',
    isi: 'Portal simulasi beasiswa ini memberikan gambaran jalur pendaftaran bantuan biaya studi untuk jenjang sarjana maupun pascasarjana. Penilaian menekankan capaian akademik, kepemimpinan di komunitas, serta rencana kontribusi nyata setelah lulus.',
    bg: 'linear-gradient(135deg, #07392e 0%, #0f766e 100%)'
  }
];

// Variabel status global sederhana
let selectedProgramName = programs[0].nama;
let currentUser = null;
const STORAGE_THEME_KEY = 'oxfordThemeMode';
const STORAGE_USER_KEY = 'oxfordRememberedUser';
const SESSION_USER_KEY = 'oxfordSessionUser';

// =========================================================
// 3. UTILITAS TOAST NOTIFIKASI
// =========================================================
function showToast(title, message, dotColor = '#C5A059') {
  $('toastTitle').textContent = title;
  $('toastBody').textContent = message;
  $('toastDot').style.backgroundColor = dotColor;
  bootstrap.Toast.getOrCreateInstance($('toast'), { delay: 4000 }).show();
}

// =========================================================
// 4. DARK MODE & LIGHT MODE (TERSIMPAN DI LOCALSTORAGE)
// =========================================================
function applyTheme(mode) {
  document.documentElement.dataset.bsTheme = mode;
  localStorage.setItem(STORAGE_THEME_KEY, mode);
  const label = mode === 'dark' ? '☀️ Pagi' : '🌙 Malam';
  $('tombolTema').textContent = label;
  $('loginThemeBtn').textContent = label;
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY) || 'light';
  applyTheme(saved);
  $('tombolTema').addEventListener('click', () => {
    const next = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
  $('loginThemeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

// =========================================================
// 5. SIMULASI AUTENTIKASI (LOGIN, REMEMBER ME, LOGOUT)
// =========================================================
function updateAuthUI() {
  if (currentUser) {
    $('navLoginBtn').classList.add('d-none');
    $('navUserMenu').classList.remove('d-none');
    $('navUserName').textContent = currentUser;
  } else {
    $('navLoginBtn').classList.remove('d-none');
    $('navUserMenu').classList.add('d-none');
  }
}

function openMainSite() {
  $('loginPage').classList.add('d-none');
  $('mainSite').classList.remove('d-none');
  updateAuthUI();
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Pastikan carousel berjalan & animasi reveal terpicu
  bootstrap.Carousel.getOrCreateInstance($('geser')).cycle();
  initObservers();
}

function openLoginPage() {
  $('mainSite').classList.add('d-none');
  $('loginPage').classList.remove('d-none');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function initAuth() {
  // Cek apakah pengguna memilih Remember Me atau masih dalam sesi aktif
  const remembered = localStorage.getItem(STORAGE_USER_KEY);
  const activeSession = sessionStorage.getItem(SESSION_USER_KEY);
  if (remembered) {
    currentUser = remembered;
    openMainSite();
  } else if (activeSession) {
    currentUser = activeSession;
    openMainSite();
  }

  // Fitur Show / Hide Password
  $('togglePassword').addEventListener('click', () => {
    const passInput = $('loginPassword');
    const isHidden = passInput.type === 'password';
    passInput.type = isHidden ? 'text' : 'password';
    $('eyeIconOpen').classList.toggle('d-none', isHidden);
    $('eyeIconClosed').classList.toggle('d-none', !isHidden);
  });

  // Tombol bantu isi akun demo
  $('fillDemoBtn').addEventListener('click', () => {
    $('loginEmail').value = 'ibnaty@oxford-concept.ac.uk';
    $('loginPassword').value = 'oxford2026';
    $('loginError').classList.add('d-none');
  });

  // Tombol Jelajahi sebagai Tamu
  $('guestBtn').addEventListener('click', () => {
    currentUser = null;
    openMainSite();
    showToast('Mode Tamu', 'Anda menjelajahi portal sebagai tamu. Klik Login kapan saja di navbar.', '#60a5fa');
  });

  // Submit Formulir Login
  $('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const rawUser = $('loginEmail').value.trim();
    const password = $('loginPassword').value.trim();
    const remember = $('rememberMe').checked;
    const errorBox = $('loginError');

    if (!rawUser && !password) {
      errorBox.textContent = 'Email/username dan password wajib diisi terlebih dahulu.';
      errorBox.classList.remove('d-none');
      return;
    }
    if (!rawUser) {
      errorBox.textContent = 'Kolom email atau username belum diisi.';
      errorBox.classList.remove('d-none');
      $('loginEmail').focus();
      return;
    }
    if (!password) {
      errorBox.textContent = 'Kolom password belum diisi.';
      errorBox.classList.remove('d-none');
      $('loginPassword').focus();
      return;
    }
    if (password.length < 4) {
      errorBox.textContent = 'Password minimal terdiri dari 4 karakter.';
      errorBox.classList.remove('d-none');
      $('loginPassword').focus();
      return;
    }

    // Ambil nama singkat yang rapi dari email atau username
    const displayName = rawUser.includes('@') ? rawUser.split('@')[0] : rawUser;
    currentUser = displayName.charAt(0).toUpperCase() + displayName.slice(1);
    errorBox.classList.add('d-none');

    // Simpan sesi simulasi
    sessionStorage.setItem(SESSION_USER_KEY, currentUser);
    if (remember) {
      localStorage.setItem(STORAGE_USER_KEY, currentUser);
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }

    $('loginPassword').value = '';
    openMainSite();
    showToast('Login Berhasil', `Selamat datang, ${currentUser}! (Autentikasi simulasi)`, '#34d399');
  });

  // Tombol Logout
  $('logoutBtn').addEventListener('click', () => {
    currentUser = null;
    sessionStorage.removeItem(SESSION_USER_KEY);
    localStorage.removeItem(STORAGE_USER_KEY);
    updateAuthUI();
    openLoginPage();
    $('loginForm').reset();
    showToast('Logout Berhasil', 'Anda telah keluar dari simulasi portal.', '#C5A059');
  });

  // Tombol Login di Navbar & Footer
  $('navLoginBtn').addEventListener('click', openLoginPage);
  $('footerLoginLink').addEventListener('click', openLoginPage);
}

// =========================================================
// 6. JENDELA GEDUNG SVG, BINTANG MALAM & HITUNG MUNDUR
// =========================================================
function buildHeroScenery() {
  // Buat jendela arsitektural di dalam blok gedung SVG (adaptasi tutorial)
  let jendelaMarkup = '';
  const windowGroups = [
    [42, 242, 2, 1, 38, 0, 16, 22],      // Paviliun kiri
    [155, 205, 6, 2, 44, 32, 16, 22],    // Sayap kiri
    [505, 158, 6, 2, 35, 44, 16, 24],    // Drum tengah Radcliffe
    [765, 205, 6, 2, 44, 32, 16, 22],    // Sayap kanan
    [1092, 242, 2, 1, 38, 0, 16, 22]     // Paviliun kanan
  ];

  windowGroups.forEach(([startX, startY, cols, rows, gapX, gapY, w, h]) => {
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        jendelaMarkup += `<rect x="${startX + c * gapX}" y="${startY + r * gapY}" width="${w}" height="${h}" rx="${w / 2}"/>`;
      }
    }
  });
  $('jendela').innerHTML = jendelaMarkup;

  // Bintang kecil untuk suasana Dark Mode
  let starsMarkup = '';
  for (let i = 0; i < 40; i++) {
    const size = (i % 3) + 1.5;
    const left = (i * 29 + 7) % 98;
    const top = (i * 19 + 5) % 58;
    const delay = (i % 5) * 0.4;
    starsMarkup += `<span class="star-dot" style="width:${size}px;height:${size}px;left:${left}%;top:${top}%;animation-delay:${delay}s"></span>`;
  }
  $('starsLayer').innerHTML = starsMarkup;

  // Hitung mundur menuju 31 Maret 2027 (sesuai tutorial)
  const targetDate = new Date('2027-03-31T23:59:59').getTime();
  const sisaHari = Math.max(0, Math.ceil((targetDate - Date.now()) / 86400000));
  $('sisa').textContent = sisaHari;
  $('sisaAdmission').textContent = sisaHari;
}

// =========================================================
// 7. ANIMASI ANGKA STATISTIK & SCROLL REVEAL
// =========================================================
let observersInitialized = false;

function initObservers() {
  if (observersInitialized) return;
  observersInitialized = true;

  // Reveal fade-up saat elemen masuk ke layar
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Animasi angka berjalan (adaptasi tutorial dosen)
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      statObserver.unobserve(entry.target);

      const el = entry.target;
      const target = Number(el.dataset.n);
      const suffix = el.dataset.s || '';
      const startTime = performance.now();
      const duration = 1500;

      const animateNumber = (now) => {
        const progress = Math.max(0, Math.min((now - startTime) / duration, 1));
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = Math.round(target * eased).toLocaleString('id-ID') + suffix;
        if (progress < 1) {
          requestAnimationFrame(animateNumber);
        }
      };

      requestAnimationFrame(animateNumber);
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('[data-n]').forEach((el) => statObserver.observe(el));
}

// =========================================================
// 8. PROGRAM STUDI: RENDER KARTU, FILTER & MODAL DETAIL
// =========================================================
function renderPrograms(filterKategori) {
  const filtered = programs
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => filterKategori === 'semua' || item.kategori === filterKategori);

  $('kartu').innerHTML = filtered.map(({ item, idx }) => `
    <div class="col-md-6 col-lg-4">
      <article class="prodi-card h-100 p-4 d-flex flex-column justify-content-between" data-i="${idx}" role="button" tabindex="0" aria-label="Lihat detail ${item.nama}">
        <div>
          <div class="d-flex justify-content-between align-items-start mb-3">
            <span class="prodi-icon-box" aria-hidden="true">${item.ikon}</span>
            <span class="badge bg-secondary-subtle text-body-emphasis">${item.gelar}</span>
          </div>
          <h3 class="font-serif h4 fw-bold mb-2">${item.nama}</h3>
          <p class="small text-muted mb-3">${item.deskripsi}</p>
        </div>
        <div class="d-flex justify-content-between align-items-center pt-2 border-top">
          <small class="text-muted fw-semibold">${item.durasi}</small>
          <span class="small fw-bold text-oxford-accent">Learn More &rarr;</span>
        </div>
      </article>
    </div>
  `).join('');
}

function openProgramDetail(index) {
  const p = programs[index];
  if (!p) return;
  selectedProgramName = p.nama;

  $('infoCategory').textContent = p.labelKategori;
  $('namaProdi').textContent = p.nama;
  $('infoDegree').textContent = 'Gelar: ' + p.gelar;
  $('infoDuration').textContent = 'Durasi: ' + p.durasi;
  $('infoDesc').textContent = p.deskripsi;
  $('prospek').textContent = p.prospek + '.';
  $('infoModules').innerHTML = p.modul.map((m) => `<li>${m}</li>`).join('');

  bootstrap.Modal.getOrCreateInstance($('info')).show();
}

function initPrograms() {
  // Isi dropdown Program Studi di modal pendaftaran
  $('pilih').innerHTML = '<option value="">Pilih program studi...</option>' +
    programs.map((p) => `<option value="${p.nama}">${p.nama} (${p.gelar})</option>`).join('');

  // Tampilkan semua kartu saat awal dibuka
  renderPrograms('semua');

  // Filter kategori
  $('filter').addEventListener('click', (e) => {
    const tombol = e.target.closest('[data-f]');
    if (!tombol) return;
    [...$('filter').children].forEach((b) => b.classList.toggle('active', b === tombol));
    renderPrograms(tombol.dataset.f);
  });

  // Klik kartu program studi
  $('kartu').addEventListener('click', (e) => {
    const card = e.target.closest('[data-i]');
    if (!card) return;
    openProgramDetail(Number(card.dataset.i));
  });

  // Aksesibilitas: buka kartu dengan tombol Enter / Space
  $('kartu').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-i]');
    if (!card) return;
    e.preventDefault();
    openProgramDetail(Number(card.dataset.i));
  });

  // Pindah rapi dari modal Info ke modal Pendaftaran (menghindari backdrop menumpuk)
  $('btnApplyFromProgram').addEventListener('click', () => {
    const infoEl = $('info');
    const infoModal = bootstrap.Modal.getOrCreateInstance(infoEl);
    $('pilih').value = selectedProgramName;

    infoEl.addEventListener('hidden.bs.modal', function onHidden() {
      infoEl.removeEventListener('hidden.bs.modal', onHidden);
      bootstrap.Modal.getOrCreateInstance($('daftar')).show();
    });
    infoModal.hide();
  });
}

// =========================================================
// 9. BERITA: CAROUSEL, KARTU & MODAL READ MORE
// =========================================================
function openNewsModal(index) {
  const n = newsData[index];
  if (!n) return;
  $('newsModalBanner').style.background = n.bg;
  $('newsModalCategory').textContent = n.kategori;
  $('newsModalTitle').textContent = n.judul;
  $('newsModalDate').textContent = n.tanggal;
  $('newsModalBody').textContent = n.isi;
  bootstrap.Modal.getOrCreateInstance($('newsModal')).show();
}

function initNews() {
  // Render isi Carousel Berita
  $('newsCarouselInner').innerHTML = newsData.map((n, i) => `
    <div class="carousel-item ${i === 0 ? 'active' : ''}">
      <div class="news-slide text-white" style="background: ${n.bg}">
        <span class="badge bg-gold text-navy align-self-start mb-2">${n.kategori}</span>
        <h3 class="font-serif h2 fw-bold mb-2">${n.judul}</h3>
        <p class="text-white-75 mb-3">${n.ringkasan}</p>
        <div>
          <button type="button" class="btn btn-gold btn-sm fw-bold px-3" data-news="${i}">Read More</button>
        </div>
      </div>
    </div>
  `).join('');

  // Render Kartu Berita di bawah slider
  $('newsGrid').innerHTML = newsData.map((n, i) => `
    <div class="col-md-4">
      <article class="news-card h-100 d-flex flex-column">
        <div class="news-card-banner text-white" style="background: ${n.bg}">
          <span class="badge bg-gold text-navy">${n.kategori}</span>
        </div>
        <div class="p-4 d-flex flex-column flex-grow-1">
          <small class="text-muted mb-1">${n.tanggal}</small>
          <h3 class="font-serif h5 fw-bold mb-2">${n.judul}</h3>
          <p class="small text-muted flex-grow-1">${n.ringkasan}</p>
          <button type="button" class="btn btn-outline-oxford btn-sm align-self-start mt-2" data-news="${i}">
            Read More &rarr;
          </button>
        </div>
      </article>
    </div>
  `).join('');

  // Event delegation tombol Read More
  $('news').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-news]');
    if (!btn) return;
    openNewsModal(Number(btn.dataset.news));
  });
}

// =========================================================
// 10. FORMULIR PENDAFTARAN & KONTAK (VALIDASI JAVASCRIPT)
// =========================================================
function initForms() {
  // Validasi Form Pendaftaran Mahasiswa
  $('formDaftar').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      showToast('Periksa Formulir', 'Mohon lengkapi semua kolom yang wajib diisi.', '#f87171');
      return;
    }

    const applicantName = $('nama').value.trim();
    const chosenProgram = $('pilih').value;

    bootstrap.Modal.getOrCreateInstance($('daftar')).hide();
    form.reset();
    form.classList.remove('was-validated');

    showToast(
      'Pendaftaran Berhasil (Simulasi)',
      `Terima kasih ${applicantName}! Pengajuan program ${chosenProgram} telah tervalidasi (belum dikirim ke server).`,
      '#34d399'
    );
  });

  // Validasi Form Kontak
  $('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const successAlert = $('contactSuccess');

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      successAlert.classList.add('d-none');
      showToast('Pesan Belum Lengkap', 'Pastikan nama, email, subjek, dan pesan sudah benar.', '#f87171');
      return;
    }

    const senderName = $('contactName').value.trim();
    form.reset();
    form.classList.remove('was-validated');
    successAlert.classList.remove('d-none');

    showToast(
      'Pesan Terkirim (Simulasi)',
      `Terima kasih ${senderName}, pesan Anda berhasil divalidasi.`,
      '#34d399'
    );
  });
}

// =========================================================
// 11. NAVBAR SCROLL, AUTO-CLOSE MOBILE & BACK TO TOP
// =========================================================
function initNavigationUI() {
  const navbar = $('mainNavbar');
  const backToTopBtn = $('backToTop');
  const sections = document.querySelectorAll('header[id], section[id]');
  const navLinks = document.querySelectorAll('#navbarMenu .nav-link:not(.dropdown-toggle)');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 40);
    backToTopBtn.classList.toggle('show', scrollY > 320);

    // Highlight menu aktif mengikuti posisi scroll
    let activeId = 'home';
    sections.forEach((sec) => {
      if (sec.id && scrollY >= sec.offsetTop - 120) {
        activeId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  });

  // Klik tombol Back to Top
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Tutup otomatis menu HP saat link navigasi diklik
  const navCollapseEl = $('navbarMenu');
  navCollapseEl.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item').forEach((item) => {
    item.addEventListener('click', () => {
      const collapseInstance = bootstrap.Collapse.getInstance(navCollapseEl);
      if (collapseInstance && navCollapseEl.classList.contains('show')) {
        collapseInstance.hide();
      }
    });
  });
}

// =========================================================
// 12. INISIALISASI SAAT HALAMAN SELESAI DIMUAT
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  buildHeroScenery();
  initPrograms();
  initNews();
  initForms();
  initNavigationUI();
  initAuth(); // Dijalankan terakhir agar observer & carousel siap
});