// Prototipe HTML/CSS/JS murni. Semua data di sini bersifat dummy.

const seedNews = [
  {
    id: '1',
    judul: 'Pendaftaran Anggota Baru Ikatan Alumni Tekbang Dibuka',
    penulis: 'Panitia Ikatan Alumni',
    publishedAt: '2026-11-20T09:00:00',
    ringkasan: 'Pendaftaran terbuka tanpa biaya bagi lulusan dan mahasiswa tingkat akhir Tekbang.',
    konten: [
      'Ikatan Alumni Pendidikan Teknik Bangunan UPI Bandung membuka pendaftaran anggota baru bagi seluruh lulusan, mahasiswa tingkat akhir, dan tenaga pengajar Tekbang.',
      'Kepesertaan terbuka tanpa biaya pendaftaran. Setiap anggota mendapatkan akses direktori alumni, informasi lowongan dan proyek, serta undangan kegiatan komunitas.',
      'Cara mendaftar: buat akun dengan email aktif, lengkapi profil pada halaman Profil Saya, lalu tunggu verifikasi dari pengurus. Status verifikasi akan tampil pada beranda.',
    ],
  },
  {
    id: '2',
    judul: 'Gelar Reuni Akbar 2026: Menyatukan Generasi Tekbang',
    penulis: 'Dr. Ir. H. Suparman, MT',
    publishedAt: '2026-11-15T10:30:00',
    ringkasan: 'Reuni akbar diselenggarakan 12 Desember 2026 di Aula Utama FTB UPI Bandung.',
    konten: [
      'Reuni Akbar 2026 rencananya diselenggarakan pada 12 Desember 2026 di Aula Utama FTB UPI Bandung. Kegiatan ini menjadi titik temu alumni dari berbagai angkatan.',
      'Rangkaian acara meliputi sambutan ketua, sesi berbagi karier, pameran karya alumni, serta makan siang bersama. Panitia juga menyiapkan sesi dokumentasi angkatan.',
      'Alumni yang berminat dapat mendaftar melalui menu Agenda. Kuota terbatas, sehingga disarankan untuk melakukan RSVP lebih awal.',
    ],
  },
  {
    id: '3',
    judul: 'Program Mentoring Karier untuk Alumni Muda',
    penulis: 'Tim Pengurus',
    publishedAt: '2026-11-05T08:00:00',
    ringkasan: 'Pendampingan dua bulan untuk portofolio, wawancara, dan konsultasi jalur karier.',
    konten: [
      'Ikatan Alumni meluncurkan program mentoring karier yang memasangkan alumni muda dengan praktisi di bidang arsitektur, konstruksi, dan perencanaan wilayah.',
      'Setiap peserta akan mendapatkan pendampingan selama dua bulan, meliputi penyusunan portofolio, simulasi wawancara, dan konsultasi jalur karier.',
      'Pendaftaran dibuka melalui formulir yang akan dibagikan pada kanal resmi komunitas. Peserta terpilih akan dihubungi oleh panitia.',
    ],
  },
];

const seedEvents = [
  {
    id: '1',
    judul: 'Reuni Akbar Alumni Tekbang 2026',
    lokasi: 'Aula Utama FTB UPI Bandung',
    tanggalMulai: '2026-12-12T09:00:00',
    tanggalSelesai: '2026-12-12T15:00:00',
    kuota: 150,
    deskripsi: [
      'Kumpul besar alumni Tekbang dari berbagai angkatan. Acara dimulai dengan sambutan ketua, dilanjutkan sesi berbagi karier, pameran karya alumni, dan makan siang bersama.',
      'Peserta dimohon hadir 15 menit lebih awal untuk proses pendaftaran ulang. Dokumentasi angkatan akan diambil setelah sesi pertama.',
    ],
  },
  {
    id: '2',
    judul: 'Workshop Portofolio & Karier Arsitektur',
    lokasi: 'Studio Desain Tekbang, Bandung',
    tanggalMulai: '2026-12-19T13:00:00',
    tanggalSelesai: '2026-12-19T16:30:00',
    kuota: 40,
    deskripsi: [
      'Workshop praktis untuk menyusun portofolio arsitektur yang rapi dan relevan dengan kebutuhan industri. Pembahasan meliputi struktur cerita desain, pemilihan proyek, dan teknik presentasi.',
      'Peserta disarankan membawa laptop dan dua contoh proyek terbaik untuk mendapatkan masukan langsung dari narasumber.',
    ],
  },
  {
    id: '3',
    judul: 'Gathering Angkatan 2010–2015',
    lokasi: 'Kopi Tekbang, Bandung',
    tanggalMulai: '2027-01-09T18:00:00',
    tanggalSelesai: '2027-01-09T21:00:00',
    kuota: 60,
    deskripsi: [
      'Pertemuan santai alumni angkatan 2010 sampai 2015. Tidak ada acara formal; hanya ngopi, berkenalan kembali, dan bertukar cerita tentang perkembangan karier masing-masing.',
      'Peserta boleh membawa teman angkatan lain agar suasana makin ramai.',
    ],
  },
];

const seedAnnouncements = [
  {
    id: '1',
    posisi: 'Drafter Arsitektur',
    perusahaan: 'PT Ruang Karya',
    lokasi: 'Bandung',
    jenis: 'Full-time',
    gaji: 'Rp 6–8 juta / bulan',
    penulis: 'Pengurus Ikatan Alumni',
    source: 'pengurus',
    kontak: 'pengurus@tekbang.test',
    postedAt: '2026-11-24T10:00:00',
    deskripsi: [
      'PT Ruang Karya membuka lowongan Drafter Arsitektur untuk proyek perumahan di Bandung. Kandidat ideal memiliki pengalaman minimal satu tahun dengan AutoCAD dan SketchUp.',
      'Lamaran dikirimkan melalui email pengurus dengan subjek “Drafter Arsitektur – Nama Anda”. Pengurus akan meneruskan ke HRD perusahaan.',
    ],
  },
  {
    id: '2',
    posisi: 'Site Engineer',
    perusahaan: 'PT Bangun Nusantara',
    lokasi: 'Surabaya',
    jenis: 'Kontrak',
    gaji: 'Rp 7–9 juta / bulan',
    penulis: 'Siti Nurhaliza',
    source: 'anggota',
    kontak: 'siti@tekbang.test',
    postedAt: '2026-11-22T14:30:00',
    deskripsi: [
      'Anggota alumni menyampaikan lowongan Site Engineer untuk proyek infrastruktur di Surabaya. Penempatan dimulai Januari 2027 selama 12 bulan.',
      'Persyaratan: S1 Teknik Bangunan, paham gambar kerja, dan bersedia ditempatkan di lokasi proyek. Hubungi penulis untuk informasi pendaftaran.',
    ],
  },
  {
    id: '3',
    posisi: 'Asisten Perencanaan Wilayah',
    perusahaan: 'Bappeda Kota Bandung',
    lokasi: 'Bandung',
    jenis: 'Magang',
    gaji: 'Uang saku Rp 2,5 juta / bulan',
    penulis: 'Dr. Ir. H. Suparman, MT',
    source: 'pengurus',
    kontak: 'pengurus@tekbang.test',
    postedAt: '2026-11-18T08:15:00',
    deskripsi: [
      'Program magang selama tiga bulan untuk membantu tim perencanaan wilayah dalam pengolahan data spasial dan penyusunan dokumen perencanaan.',
      'Diperioritaskan mahasiswa tingkat akhir atau alumni muda Tekbang yang familiar dengan GIS. Surat rekomendasi dari pengurus dapat diminta melalui email kontak.',
    ],
  },
  {
    id: '4',
    posisi: 'Desainer Interior Freelance',
    perusahaan: 'Studio Ruang',
    lokasi: 'Bandung',
    jenis: 'Freelance',
    gaji: 'Rp 4–6 juta / proyek',
    penulis: 'Rizky Mahendra',
    source: 'anggota',
    kontak: 'rizky@tekbang.test',
    postedAt: '2026-11-12T11:00:00',
    deskripsi: [
      'Studio Ruang mencari desainer interior freelance untuk proyek renovasi ruang kerja. Tugas meliputi skema desain, pemilihan material, dan pendampingan eksekusi.',
      'Portofolio wajib dikirimkan. Kandidat dapat berdiskusi langsung dengan penulis lowongan yang juga alumni Tekbang.',
    ],
  },
  {
    id: '5',
    posisi: 'Project Manager Konstruksi',
    perusahaan: 'PT Adhi Tekbang',
    lokasi: 'Tangerang',
    jenis: 'Full-time',
    gaji: 'Rp 12–15 juta / bulan',
    penulis: 'Fajar Ramadhan',
    source: 'anggota',
    kontak: 'fajar@tekbang.test',
    postedAt: '2026-11-06T09:45:00',
    deskripsi: [
      'Lowongan Project Manager untuk proyek gedung perkantoran di Tangerang. Minimum pengalaman lima tahun dalam manajemen konstruksi dan pengendalian kontrak.',
      'Kandidat diharapkan memiliki kemampuan koordinasi tim, administrasi proyek, dan pemahaman keselamatan kerja. Hubungi penulis untuk alur pendaftaran internal.',
    ],
  },
];

const CONTENT_KEY = 'tekbang-dummy-content';
const ANNOUNCEMENTS_KEY = 'tekbang-dummy-announcements';
const PROFILE_KEY = 'tekbang-dummy-profiles';
const cloneData = (value) => JSON.parse(JSON.stringify(value));

function loadDummyContent() {
  const fresh = { news: cloneData(seedNews), events: cloneData(seedEvents) };
  try {
    const saved = JSON.parse(window.localStorage.getItem(CONTENT_KEY) || 'null');
    if (saved && Array.isArray(saved.news) && Array.isArray(saved.events)) {
      return {
        news: saved.news.length ? saved.news : fresh.news,
        events: saved.events.length ? saved.events : fresh.events,
      };
    }
  } catch (_) {
    // Data rusak diabaikan; pakai data awal.
  }
  return fresh;
}

let { news, events } = loadDummyContent();
let announcements = loadAnnouncements();

function loadAnnouncements() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(ANNOUNCEMENTS_KEY) || 'null');
    if (saved && Array.isArray(saved) && saved.length) return saved;
  } catch (_) {
    // Data rusak diabaikan; pakai data awal.
  }
  return cloneData(seedAnnouncements);
}

function saveAnnouncements() {
  window.localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(announcements));
}

function saveDummyContent() {
  window.localStorage.setItem(CONTENT_KEY, JSON.stringify({ news, events }));
}

function resetDummyContent() {
  news = cloneData(seedNews);
  events = cloneData(seedEvents);
  announcements = cloneData(seedAnnouncements);
  saveDummyContent();
  saveAnnouncements();
}

function getStoredProfiles() {
  try {
    return JSON.parse(window.localStorage.getItem(PROFILE_KEY) || '{}') || {};
  } catch (_) {
    return {};
  }
}

function defaultProfile(email) {
  const lower = String(email || '').toLowerCase();
  const user = users.find((entry) => entry.email.toLowerCase() === lower);
  const member = alumni.find((entry) => entry.email.toLowerCase() === lower);
  return {
    email,
    nama: user?.nama || member?.nama || 'Alumni',
    angkatan: user?.angkatan || member?.angkatan || '-',
    role: user?.role || 'member',
    pekerjaan: member?.pekerjaan || 'Belum diisi',
    lokasi: member?.lokasi || 'Belum diisi',
    telepon: '',
    bio: 'Alumni Pendidikan Teknik Bangunan UPI Bandung.',
    photoUrl: '',
    verified: true,
  };
}

function getProfile() {
  const session = getSession();
  if (!session) return null;
  return getStoredProfiles()[session.email] || defaultProfile(session.email);
}

function saveProfile(profile) {
  const stored = getStoredProfiles();
  stored[profile.email] = profile;
  window.localStorage.setItem(PROFILE_KEY, JSON.stringify(stored));

  const session = getSession();
  if (session && session.email === profile.email) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify({
      email: session.email,
      nama: profile.nama,
      angkatan: profile.angkatan,
      role: session.role,
    }));
  }
}

function buildAlumniView() {
  const stored = getStoredProfiles();
  return alumni.map((member) => ({ ...member, ...(stored[member.email] || {}) }));
}

function processPhoto(file, done, fail) {
  if (!file || !String(file.type || '').startsWith('image/')) {
    return fail('Pilih file gambar.');
  }

  const reader = new FileReader();
  reader.onerror = () => fail('Gambar gagal dibaca.');
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => fail('Format gambar tidak didukung.');
    image.onload = () => {
      const side = Math.min(image.width, image.height);
      const size = Math.min(512, side);
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      canvas.getContext('2d').drawImage(
        image,
        (image.width - side) / 2,
        (image.height - side) / 2,
        side,
        side,
        0,
        0,
        size,
        size,
      );

      const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
      if (dataUrl.length > 900000) {
        return fail('Foto terlalu besar setelah dikompresi. Coba gambar lain.');
      }
      done(dataUrl);
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function nextId(list) {
  return String(list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1);
}

function toLocalInput(value) {
  let date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) date = new Date();
  const pad = (number) => String(number).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

const splitParagraphs = (value) =>
  String(value || '')
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

const alumni = [
  {
    id: 'a1',
    nama: 'Dr. Ir. H. Suparman, MT',
    angkatan: '2005',
    pekerjaan: 'Dosen & Konsultan Perencanaan',
    lokasi: 'Bandung',
    email: 'pengurus@tekbang.test',
    verified: true,
    minat: ['Perencanaan Wilayah', 'Mentoring'],
  },
  {
    id: 'a2',
    nama: 'Andi Pratama',
    angkatan: '2015',
    pekerjaan: 'Arsitek di PT Ruang Karya',
    lokasi: 'Jakarta',
    email: 'andi@tekbang.test',
    verified: true,
    minat: ['Arsitektur', 'Portofolio'],
  },
  {
    id: 'a3',
    nama: 'Siti Nurhaliza',
    angkatan: '2012',
    pekerjaan: 'Site Engineer PT Bangun Nusantara',
    lokasi: 'Surabaya',
    email: 'siti@tekbang.test',
    verified: true,
    minat: ['Konstruksi', 'QA/QC'],
  },
  {
    id: 'a4',
    nama: 'Rizky Mahendra',
    angkatan: '2018',
    pekerjaan: 'Freelance Desainer Interior',
    lokasi: 'Bandung',
    email: 'rizky@tekbang.test',
    verified: true,
    minat: ['Interior', 'UMKM'],
  },
  {
    id: 'a5',
    nama: 'Nadia Putri',
    angkatan: '2020',
    pekerjaan: 'Associate Urban Planner',
    lokasi: 'Yogyakarta',
    email: 'nadia@tekbang.test',
    verified: false,
    minat: ['Perencanaan Kota', 'GIS'],
  },
  {
    id: 'a6',
    nama: 'Fajar Ramadhan',
    angkatan: '2009',
    pekerjaan: 'Project Manager PT Adhi Tekbang',
    lokasi: 'Tangerang',
    email: 'fajar@tekbang.test',
    verified: true,
    minat: ['Manajemen Proyek', 'Kontrak'],
  },
];

const app = document.getElementById('app');
const sessionEl = document.getElementById('session');
const SESSION_KEY = 'tekbang-dummy-session';

const users = [
  {
    email: 'pengurus@tekbang.test',
    password: 'Alumni123!',
    nama: 'Dr. Ir. H. Suparman, MT',
    angkatan: '2005',
    role: 'admin',
  },
  {
    email: 'andi@tekbang.test',
    password: 'Alumni123!',
    nama: 'Andi Pratama',
    angkatan: '2015',
    role: 'member',
  },
  {
    email: 'siti@tekbang.test',
    password: 'Alumni123!',
    nama: 'Siti Nurhaliza',
    angkatan: '2012',
    role: 'member',
  },
];

function getSession() {
  try {
    return JSON.parse(window.localStorage.getItem(SESSION_KEY) || 'null');
  } catch (_) {
    return null;
  }
}

function setSession(user) {
  const payload = {
    email: user.email,
    nama: user.nama,
    angkatan: user.angkatan,
    role: user.role,
  };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
}

function clearSession() {
  window.localStorage.removeItem(SESSION_KEY);
}

function renderSession() {
  const session = getSession();
  const profileTab = document.querySelector('#tabs a[href="#/profile"]');
  if (profileTab) profileTab.hidden = !session;

  if (!session) {
    sessionEl.innerHTML = '<a href="#/login">Masuk</a>';
    return;
  }
  const photo = getStoredProfiles()[session.email]?.photoUrl;
  const avatar = photo
    ? `<img src="${escapeHtml(photo)}" alt="">`
    : escapeHtml(initials(session.nama));

  sessionEl.innerHTML = `
    <a class="user-chip" href="#/profile" title="Lihat profil">
      <span class="session-avatar">${avatar}</span>
      <span>${escapeHtml(session.nama)}</span>
    </a>
    ${session.role === 'admin' ? '<a href="#/admin">Panel pengurus</a>' : ''}
    <button type="button" data-logout>Keluar</button>
  `;
}

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

const fmtDate = (iso) =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(new Date(iso));

const fmtDateTime = (iso) =>
  new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(new Date(iso));

const monthShort = (iso) =>
  new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(new Date(iso)).replace('.', '');

function initials(name) {
  const ignored = new Set(['dr', 'dr.', 'ir', 'ir.', 'h', 'h.', 'prof', 'prof.']);
  const words = String(name)
    .replace(/,/g, '')
    .split(/\s+/)
    .filter((word) => word && !ignored.has(word.toLowerCase()));
  return words.slice(-2).map((word) => word[0]).join('').toUpperCase();
}

function newsRow(item) {
  return `
    <a class="row" href="#/news/${escapeHtml(item.id)}">
      <div class="row-icon">📄</div>
      <div class="row-main">
        <strong>${escapeHtml(item.judul)}</strong>
        <small><span class="tag">Berita</span>${fmtDate(item.publishedAt)} · ${escapeHtml(item.penulis)}</small>
      </div>
      <span class="chevron">›</span>
    </a>`;
}

function eventRow(item) {
  const date = new Date(item.tanggalMulai);
  return `
    <a class="row" href="#/events/${escapeHtml(item.id)}">
      <div class="date-box">
        <b>${date.getDate()}</b>
        <small>${monthShort(item.tanggalMulai)}</small>
      </div>
      <div class="row-main">
        <strong>${escapeHtml(item.judul)}</strong>
        <small><span class="tag">Agenda</span>${fmtDateTime(item.tanggalMulai)} · ${escapeHtml(item.lokasi)}</small>
      </div>
      <span class="chevron">›</span>
    </a>`;
}

function eventCard(item) {
  const date = new Date(item.tanggalMulai);
  return `
    <a class="event-card" href="#/events/${escapeHtml(item.id)}">
      <div class="event-card-top">
        <div class="event-card-date">
          <b>${date.getDate()}</b>
          <span>${monthShort(item.tanggalMulai)}</span>
        </div>
        <span class="event-card-label">Agenda</span>
      </div>
      <div class="event-card-body">
        <strong>${escapeHtml(item.judul)}</strong>
        <p>${escapeHtml(item.deskripsi[0] || '-')}</p>
        <div class="event-card-meta">
          <span>📍 ${escapeHtml(item.lokasi)}</span>
          <span>🕘 ${fmtDateTime(item.tanggalMulai)}</span>
          <span>👥 ${item.kuota} peserta</span>
        </div>
      </div>
    </a>`;
}

function newsFeature(item) {
  return `
    <a class="feature-card" href="#/news/${escapeHtml(item.id)}">
      <div class="feature-thumb"><span>📄</span><small>FPTI · TEKBANG</small></div>
      <div class="feature-body">
        <span class="tag">Berita</span>
        <strong>${escapeHtml(item.judul)}</strong>
        <p>${escapeHtml(item.ringkasan)}</p>
        <small>${fmtDate(item.publishedAt)} · ${escapeHtml(item.penulis)}</small>
      </div>
    </a>`;
}

function newsMini(item) {
  return `
    <a class="mini-item" href="#/news/${escapeHtml(item.id)}">
      <div class="mini-thumb">📄</div>
      <div class="mini-body">
        <span class="tag">Berita</span>
        <strong>${escapeHtml(item.judul)}</strong>
        <small>${fmtDate(item.publishedAt)} · ${escapeHtml(item.penulis)}</small>
      </div>
    </a>`;
}

function newsCard(item) {
  return `
    <a class="news-card" href="#/news/${escapeHtml(item.id)}">
      <div class="news-card-thumb"><span>📄</span><small>FPTI · TEKBANG</small></div>
      <div class="news-card-body">
        <span class="tag">Berita</span>
        <strong>${escapeHtml(item.judul)}</strong>
        <p>${escapeHtml(item.ringkasan)}</p>
        <small>${fmtDate(item.publishedAt)} · ${escapeHtml(item.penulis)}</small>
      </div>
    </a>`;
}

function memberCard(member) {
  const photo = getStoredProfiles()[member.email]?.photoUrl;
  const avatar = photo
    ? `<img src="${escapeHtml(photo)}" alt="Foto ${escapeHtml(member.nama)}">`
    : escapeHtml(initials(member.nama));
  return `
    <article class="member-card">
      <div class="member-top">
        <div class="member-avatar">${avatar}</div>
        <div class="member-identity">
          <strong>${escapeHtml(member.nama)}</strong>
          <small>Angkatan ${escapeHtml(member.angkatan)}</small>
        </div>
        ${member.verified ? '<span class="verified">✓ Terverifikasi</span>' : '<span class="unverified">Menunggu verifikasi</span>'}
      </div>
      <p class="member-job">${escapeHtml(member.pekerjaan)}</p>
      <div class="member-meta">
        <span>📍 ${escapeHtml(member.lokasi)}</span>
        <span>✉️ <a href="mailto:${escapeHtml(member.email)}">${escapeHtml(member.email)}</a></span>
      </div>
      <div class="member-interests">${member.minat.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
    </article>`;
}

function renderHome() {
  const session = getSession();
  const nama = session?.nama || 'Alumni';
  const angkatan = session?.angkatan || '-';
  const keterangan = session
    ? `Angkatan ${angkatan} · Terverifikasi`
    : 'Belum masuk · Silakan klik Masuk';

  const featured = news[0]
    ? newsFeature(news[0])
    : '<div class="card placeholder">Belum ada berita.</div>';
  const minis = news.slice(1, 4).map(newsMini).join('')
    || '<div class="mini-empty">Belum ada berita lain.</div>';
  const upcoming = events.length
    ? events.slice(0, 3).map(eventCard).join('')
    : '<div class="card placeholder">Belum ada agenda.</div>';

  app.innerHTML = `
    <section class="hero">
      <div class="hero-info">
        <div class="hero-welcome">Selamat<br>Datang!</div>
        <div class="hero-sub">di Ikatan Alumni Pendidikan Teknik Bangunan</div>
        <div class="hero-small">Universitas Pendidikan Indonesia</div>
        <div class="hero-user">
          Halo, ${escapeHtml(nama)}<br>
          <span>${escapeHtml(keterangan)}</span>
        </div>
        <a class="explore" href="#/news">Explore ›</a>
      </div>
      <div class="hero-banner" role="img" aria-label="Banner FPTI UPI">
        <span class="hero-banner-label">FPTI UPI</span>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>Berita</h2>
        <a href="#/news">Lihat semua</a>
      </div>
      <div class="news-grid">
        ${featured}
        <div class="mini-list">${minis}</div>
      </div>
      <div class="all-news"><a href="#/news">Lihat Semua Berita</a></div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>Agenda mendatang</h2>
        <a href="#/events">Lihat semua</a>
      </div>
      <div class="events-grid">${upcoming}</div>
    </section>
  `;
}

function renderNewsList() {
  app.innerHTML = `
    <div class="section-head"><h1>Berita &amp; Pengumuman</h1></div>
    <p class="hint">Konten contoh untuk pratinjau tampilan.</p>
    <div class="news-cards">${
      news.length ? news.map(newsCard).join('') : '<div class="card placeholder">Belum ada berita.</div>'
    }</div>
  `;
}

function renderNewsDetail(id) {
  const item = news.find((entry) => entry.id === id);
  if (!item) return renderPlaceholder('Berita tidak ditemukan.');
  app.innerHTML = `
    <a class="back" href="#/news">← Kembali ke daftar berita</a>
    <article class="detail">
      <span class="pill">Berita</span>
      <h1>${escapeHtml(item.judul)}</h1>
      <p class="meta">${fmtDateTime(item.publishedAt)} · ${escapeHtml(item.penulis)}</p>
      <div class="body">${item.konten.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
    </article>
  `;
}

function renderEventsList() {
  app.innerHTML = `
    <div class="section-head"><h1>Agenda Kegiatan</h1></div>
    <p class="hint">Konten contoh untuk pratinjau tampilan.</p>
    <div class="events-grid">${
      events.length ? events.map(eventCard).join('') : '<div class="card placeholder">Belum ada agenda.</div>'
    }</div>
  `;
}

function renderEventDetail(id) {
  const item = events.find((entry) => entry.id === id);
  if (!item) return renderPlaceholder('Agenda tidak ditemukan.');
  const tanggal = new Date(item.tanggalMulai);
  app.innerHTML = `
    <a class="back" href="#/events">← Kembali ke daftar agenda</a>
    <article class="event-detail">
      <div class="event-detail-hero">
        <div class="event-date-big">
          <b>${tanggal.getDate()}</b>
          <span>${monthShort(item.tanggalMulai)} ${tanggal.getFullYear()}</span>
        </div>
        <div>
          <span class="pill light">Agenda</span>
          <h1>${escapeHtml(item.judul)}</h1>
          <p>Data dummy · RSVP hanya simulasi</p>
        </div>
      </div>
      <div class="event-detail-body">
        <div class="info-grid">
          <div class="info"><span>Mulai</span><strong>${fmtDateTime(item.tanggalMulai)}</strong></div>
          <div class="info"><span>Selesai</span><strong>${fmtDateTime(item.tanggalSelesai)}</strong></div>
          <div class="info"><span>Lokasi</span><strong>${escapeHtml(item.lokasi)}</strong></div>
          <div class="info"><span>Kuota</span><strong>${item.kuota} peserta</strong></div>
        </div>
        <div class="body">${item.deskripsi.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>
        <button class="primary" type="button" data-rsvp>Daftar / RSVP (dummy)</button>
      </div>
    </article>
  `;
}

function applyMemberFilter() {
  const searchEl = document.getElementById('member-search');
  const angkatanEl = document.getElementById('member-angkatan');
  const gridEl = document.getElementById('members-grid');
  const countEl = document.getElementById('member-count');
  if (!searchEl || !angkatanEl || !gridEl || !countEl) return;

  const query = searchEl.value.trim().toLowerCase();
  const angkatan = angkatanEl.value;
  const view = buildAlumniView();
  const filtered = view.filter((member) => {
    const haystack = `${member.nama} ${member.angkatan} ${member.pekerjaan} ${member.lokasi}`.toLowerCase();
    return (!query || haystack.includes(query)) && (!angkatan || member.angkatan === angkatan);
  });

  gridEl.innerHTML = filtered.length
    ? filtered.map(memberCard).join('')
    : '<div class="card placeholder">Tidak ada alumni yang cocok.</div>';
  countEl.textContent = `${filtered.length} dari ${view.length} alumni`;
}

function renderMembers() {
  const angkatanOptions = [...new Set(buildAlumniView().map((member) => member.angkatan))]
    .sort()
    .map((year) => `<option value="${escapeHtml(year)}">${escapeHtml(year)}</option>`)
    .join('');

  app.innerHTML = `
    <div class="section-head"><h1>Direktori Alumni</h1></div>
    <p class="hint">Data dummy untuk melihat alur pencarian alumni. Klik email untuk membuka aplikasi surel.</p>
    <div class="toolbar">
      <input id="member-search" type="search" placeholder="Cari nama, angkatan, pekerjaan, atau lokasi..." aria-label="Cari alumni">
      <select id="member-angkatan" aria-label="Filter angkatan">
        <option value="">Semua angkatan</option>
        ${angkatanOptions}
      </select>
    </div>
    <p class="result-count" id="member-count"></p>
    <div class="members-grid" id="members-grid"></div>
  `;

  document.getElementById('member-search').addEventListener('input', applyMemberFilter);
  document.getElementById('member-angkatan').addEventListener('change', applyMemberFilter);
  applyMemberFilter();
}

function setProfilePhoto(dataUrl) {
  const input = document.getElementById('photoUrl');
  const img = document.getElementById('profile-photo');
  const initialsEl = document.getElementById('profile-initials');
  if (!input || !img || !initialsEl) return;

  input.value = dataUrl;
  if (dataUrl) {
    img.src = dataUrl;
    img.hidden = false;
    initialsEl.hidden = true;
  } else {
    img.removeAttribute('src');
    img.hidden = true;
    initialsEl.hidden = false;
  }
}

function renderProfile() {
  const session = getSession();
  if (!session) return renderLogin('Masuk untuk melihat profil Anda.');

  const profile = getProfile();
  const photoHtml = `
    <img id="profile-photo" src="${profile.photoUrl ? escapeHtml(profile.photoUrl) : ''}" alt="Foto profil" ${profile.photoUrl ? '' : 'hidden'}>
    <span id="profile-initials" ${profile.photoUrl ? 'hidden' : ''}>${escapeHtml(initials(profile.nama))}</span>
  `;

  app.innerHTML = `
    <div class="section-head"><h1>Profil Saya</h1></div>
    <p class="hint">Data dan foto disimpan di browser ini. Foto dipotong kotak dan dikompresi ke maksimal 512×512 JPEG.</p>

    <section class="profile-card">
      <div class="profile-hero">
        <div class="avatar-large">${photoHtml}</div>
        <div class="profile-identity">
          <span class="pill light">Profil Alumni</span>
          <h2 id="profile-display-name">${escapeHtml(profile.nama)}</h2>
          <p>Angkatan <span id="profile-display-angkatan">${escapeHtml(profile.angkatan)}</span> · ${escapeHtml(profile.email)}</p>
          <p class="profile-role">${profile.role === 'admin' ? 'Pengurus Ikatan Alumni' : 'Anggota Ikatan Alumni'}</p>
        </div>
        ${profile.verified ? '<span class="verified">✓ Terverifikasi</span>' : '<span class="unverified">Menunggu verifikasi</span>'}
      </div>
      <div class="profile-photo-bar">
        <label class="btn-small" for="foto">Ganti foto</label>
        <input id="foto" type="file" accept="image/*" hidden>
        <button type="button" class="btn-small ghost" data-remove-photo>Hapus foto</button>
        <span class="photo-error" id="photo-error"></span>
      </div>
    </section>

    <div class="profile-grid">
      <section class="card profile-info">
        <div class="section-head"><h2>Ringkasan</h2></div>
        <div class="profile-info-row"><span>Pekerjaan</span><strong id="info-pekerjaan">${escapeHtml(profile.pekerjaan || '-')}</strong></div>
        <div class="profile-info-row"><span>Lokasi</span><strong id="info-lokasi">${escapeHtml(profile.lokasi || '-')}</strong></div>
        <div class="profile-info-row"><span>Telepon</span><strong id="info-telepon">${escapeHtml(profile.telepon || '-')}</strong></div>
        <div class="profile-info-row"><span>Email</span><strong>${escapeHtml(profile.email)}</strong></div>
        <div class="profile-bio" id="info-bio">${escapeHtml(profile.bio || '-')}</div>
      </section>

      <section class="card form-card profile-form">
        <span class="pill">Edit profil</span>
        <h1>Ubah data diri</h1>
        <p class="meta">Perubahan akan tampil juga di header dan direktori alumni.</p>
        <form id="profile-form">
          <input type="hidden" id="photoUrl" name="photoUrl" value="${escapeHtml(profile.photoUrl)}">
          <div class="field">
            <label for="nama">Nama lengkap</label>
            <input id="nama" name="nama" value="${escapeHtml(profile.nama)}" required>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="angkatan">Angkatan</label>
              <input id="angkatan" name="angkatan" value="${escapeHtml(profile.angkatan)}">
            </div>
            <div class="field">
              <label for="telepon">Telepon</label>
              <input id="telepon" name="telepon" value="${escapeHtml(profile.telepon || '')}" placeholder="08xxxxxxxxxx">
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="pekerjaan">Pekerjaan</label>
              <input id="pekerjaan" name="pekerjaan" value="${escapeHtml(profile.pekerjaan || '')}">
            </div>
            <div class="field">
              <label for="lokasi">Lokasi</label>
              <input id="lokasi" name="lokasi" value="${escapeHtml(profile.lokasi || '')}">
            </div>
          </div>
          <div class="field">
            <label for="bio">Bio singkat</label>
            <textarea id="bio" name="bio" rows="4">${escapeHtml(profile.bio || '')}</textarea>
          </div>
          <p class="success" id="profile-success"></p>
          <div class="form-actions">
            <button class="primary" type="submit">Simpan profil</button>
          </div>
        </form>
      </section>
    </div>
  `;

  const photoInput = document.getElementById('foto');
  const errorEl = document.getElementById('photo-error');

  photoInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    errorEl.textContent = 'Memproses gambar...';
    processPhoto(
      file,
      (dataUrl) => {
        setProfilePhoto(dataUrl);
        errorEl.textContent = 'Foto siap disimpan. Klik Simpan profil.';
      },
      (message) => {
        errorEl.textContent = message;
        photoInput.value = '';
      },
    );
  });

  document.querySelector('[data-remove-photo]').addEventListener('click', () => {
    setProfilePhoto('');
    errorEl.textContent = 'Foto dihapus. Klik Simpan profil untuk menyimpan perubahan.';
  });
}

function sourceLabel(source) {
  return source === 'pengurus' ? 'Pengurus' : 'Anggota';
}

function announcementCard(item) {
  const sourceClass = item.source === 'pengurus' ? 'pengurus' : 'anggota';
  return `
    <a class="announcement-card" href="#/announcements/${escapeHtml(item.id)}">
      <div class="announcement-card-top">
        <span class="source-badge ${sourceClass}">${sourceLabel(item.source)}</span>
        <small>${fmtDate(item.postedAt)}</small>
      </div>
      <div class="announcement-card-body">
        <strong>${escapeHtml(item.posisi)}</strong>
        <p>${escapeHtml(item.perusahaan)}</p>
        <div class="announcement-tags">
          <span class="tag">${escapeHtml(item.jenis)}</span>
          <span class="tag">${escapeHtml(item.lokasi)}</span>
        </div>
        <small class="announcement-salary">${escapeHtml(item.gaji)}</small>
        <small class="announcement-author">Dipasang oleh ${escapeHtml(item.penulis)}</small>
      </div>
    </a>`;
}

function applyAnnouncementFilter() {
  const searchEl = document.getElementById('announcement-search');
  const sourceEl = document.getElementById('announcement-source');
  const gridEl = document.getElementById('announcements-grid');
  const countEl = document.getElementById('announcement-count');
  if (!searchEl || !sourceEl || !gridEl || !countEl) return;

  const query = searchEl.value.trim().toLowerCase();
  const source = sourceEl.value;
  const filtered = announcements.filter((item) => {
    const haystack = `${item.posisi} ${item.perusahaan} ${item.lokasi} ${item.jenis} ${item.penulis}`.toLowerCase();
    return (!query || haystack.includes(query)) && (!source || item.source === source);
  });

  gridEl.innerHTML = filtered.length
    ? filtered.map(announcementCard).join('')
    : '<div class="card placeholder">Belum ada lowongan yang cocok.</div>';
  countEl.textContent = `${filtered.length} dari ${announcements.length} lowongan`;
}

function renderAnnouncements() {
  const session = getSession();
  const submitHref = session ? '#/announcements/new' : '#/login';
  const submitText = session ? '+ Pasang lowongan' : 'Masuk untuk pasang lowongan';

  app.innerHTML = `
    <div class="section-head">
      <h1>Pengumuman &amp; Lowongan</h1>
      <a class="primary-link" href="${submitHref}">${submitText}</a>
    </div>
    <p class="hint">Lowongan dibagikan oleh pengurus dan anggota alumni. Klik kartu untuk melihat detail dan kontak.</p>
    <div class="toolbar">
      <input id="announcement-search" type="search" placeholder="Cari posisi, perusahaan, lokasi, atau penulis..." aria-label="Cari lowongan">
      <select id="announcement-source" aria-label="Filter sumber">
        <option value="">Semua sumber</option>
        <option value="pengurus">Pengurus</option>
        <option value="anggota">Anggota</option>
      </select>
    </div>
    <p class="result-count" id="announcement-count"></p>
    <div class="announcement-grid" id="announcements-grid"></div>
  `;

  document.getElementById('announcement-search').addEventListener('input', applyAnnouncementFilter);
  document.getElementById('announcement-source').addEventListener('change', applyAnnouncementFilter);
  applyAnnouncementFilter();
}

function renderAnnouncementDetail(id) {
  const item = announcements.find((entry) => entry.id === id);
  if (!item) return renderPlaceholder('Lowongan tidak ditemukan.');
  const sourceClass = item.source === 'pengurus' ? 'pengurus' : 'anggota';

  app.innerHTML = `
    <a class="back" href="#/announcements">← Kembali ke pengumuman</a>
    <article class="announcement-detail">
      <div class="announcement-detail-hero">
        <span class="source-badge ${sourceClass}">${sourceLabel(item.source)}</span>
        <h1>${escapeHtml(item.posisi)}</h1>
        <p>${escapeHtml(item.perusahaan)} · ${fmtDate(item.postedAt)}</p>
      </div>
      <div class="announcement-detail-body">
        <div class="info-grid">
          <div class="info"><span>Lokasi</span><strong>${escapeHtml(item.lokasi)}</strong></div>
          <div class="info"><span>Jenis</span><strong>${escapeHtml(item.jenis)}</strong></div>
          <div class="info"><span>Gaji / imbalan</span><strong>${escapeHtml(item.gaji)}</strong></div>
          <div class="info"><span>Sumber</span><strong>${sourceLabel(item.source)}</strong></div>
          <div class="info"><span>Dipasang oleh</span><strong>${escapeHtml(item.penulis)}</strong></div>
          <div class="info"><span>Kontak</span><strong><a href="mailto:${escapeHtml(item.kontak)}">${escapeHtml(item.kontak)}</a></strong></div>
        </div>
        <div class="body">${item.deskripsi.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>
        <button class="primary" type="button" data-apply>Ajukan lamaran (dummy)</button>
      </div>
    </article>
  `;
}

function renderAnnouncementForm() {
  const session = getSession();
  if (!session) return renderLogin('Masuk untuk memasang lowongan.');
  const source = session.role === 'admin' ? 'pengurus' : 'anggota';

  app.innerHTML = `
    <a class="back" href="#/announcements">← Kembali ke pengumuman</a>
    <section class="card form-card">
      <span class="pill">Pasang Lowongan</span>
      <h1>Pasang lowongan baru</h1>
      <p class="meta">Lowongan akan tampil sebagai berasal dari ${sourceLabel(source)} atas nama ${escapeHtml(session.nama)}.</p>
      <form id="announcement-form">
        <div class="field-row">
          <div class="field">
            <label for="posisi">Posisi</label>
            <input id="posisi" name="posisi" placeholder="Contoh: Drafter Arsitektur" required>
          </div>
          <div class="field">
            <label for="perusahaan">Perusahaan / instansi</label>
            <input id="perusahaan" name="perusahaan" placeholder="Nama perusahaan" required>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="lokasi">Lokasi</label>
            <input id="lokasi" name="lokasi" placeholder="Contoh: Bandung">
          </div>
          <div class="field">
            <label for="jenis">Jenis lowongan</label>
            <select id="jenis" name="jenis">
              <option value="Full-time">Full-time</option>
              <option value="Kontrak">Kontrak</option>
              <option value="Magang">Magang</option>
              <option value="Freelance">Freelance</option>
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="gaji">Gaji / imbalan</label>
            <input id="gaji" name="gaji" placeholder="Contoh: Rp 6–8 juta / bulan">
          </div>
          <div class="field">
            <label for="kontak">Kontak</label>
            <input id="kontak" name="kontak" type="email" value="${escapeHtml(session.email)}">
          </div>
        </div>
        <div class="field">
          <label for="deskripsi">Deskripsi</label>
          <textarea id="deskripsi" name="deskripsi" rows="6" placeholder="Paragraf pertama&#10;Paragraf kedua"></textarea>
        </div>
        <p class="error" id="announcement-error"></p>
        <div class="form-actions">
          <button class="primary" type="submit">Simpan lowongan</button>
          <a class="btn-small" href="#/announcements">Batal</a>
        </div>
      </form>
    </section>
  `;
}

function renderAboutOverview() {
  const misi = [
    'Menghubungkan alumni Tekbang lintas angkatan melalui direktori, kegiatan, dan kanal komunikasi.',
    'Mendukung pengembangan karier alumni lewat mentoring, lowongan, dan workshop.',
    'Menjaga hubungan dengan Program Studi Pendidikan Teknik Bangunan dan FPTI UPI.',
    'Mendorong kontribusi alumni pada kegiatan kampus, riset, dan pembangunan komunitas.',
  ];
  const nilai = [
    { ikon: '🤝', nama: 'Kebersamaan', detail: 'Saling mendukung lintas angkatan.' },
    { ikon: '🎓', nama: 'Keprofesionalan', detail: 'Menjaga integritas dan kompetensi.' },
    { ikon: '💡', nama: 'Inovasi', detail: 'Terbuka pada ide dan kolaborasi baru.' },
    { ikon: '🌱', nama: 'Kontribusi', detail: 'Memberi manfaat bagi kampus dan masyarakat.' },
  ];

  return `
    <section class="card about-hero">
      <span class="pill">Selayang Pandang</span>
      <h2>Ikatan Alumni Pendidikan Teknik Bangunan UPI Bandung</h2>
      <p>
        Ikatan Alumni Tekbang adalah wadah komunikasi, kolaborasi, dan pengembangan karier bagi lulusan,
        mahasiswa tingkat akhir, serta tenaga pengajar Pendidikan Teknik Bangunan UPI Bandung.
        Organisasi ini menjadi jembatan antara alumni dan Program Studi di lingkungan FPTI UPI.
      </p>
      <p>
        Melalui aplikasi ini, anggota dapat mengikuti berita dan agenda, mencari rekan alumni,
        memperbarui profil, serta mengakses informasi lowongan yang dibagikan pengurus maupun anggota.
      </p>
    </section>

    <div class="about-stats">
      <div class="stat"><b>${alumni.length}</b><span>Alumni dalam direktori</span></div>
      <div class="stat"><b>${news.length}</b><span>Berita terbit</span></div>
      <div class="stat"><b>${announcements.length}</b><span>Lowongan aktif</span></div>
    </div>

    <div class="about-columns">
      <section class="card about-block">
        <h3>Visi</h3>
        <p>Menjadi komunitas alumni Tekbang yang aktif, solid, dan berkontribusi bagi kemajuan pendidikan teknik bangunan di Indonesia.</p>
      </section>
      <section class="card about-block">
        <h3>Misi</h3>
        <ol>${misi.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>
      </section>
    </div>

    <section class="card about-block">
      <h3>Nilai organisasi</h3>
      <div class="value-grid">
        ${nilai.map((item) => `
          <div class="value-item">
            <span>${item.ikon}</span>
            <strong>${escapeHtml(item.nama)}</strong>
            <small>${escapeHtml(item.detail)}</small>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="card about-block">
      <h3>Sejarah singkat</h3>
      <div class="timeline">
        <div class="timeline-item"><b>Awal</b><span>Alumni Tekbang mulai berkomunikasi lewat grup dan pertemuan angkatan.</span></div>
        <div class="timeline-item"><b>Pembentukan</b><span>Ikatan Alumni dibentuk untuk menyatukan alumni lintas angkatan.</span></div>
        <div class="timeline-item"><b>Kini</b><span>Kegiatan diperluas ke mentoring, lowongan, dan kolaborasi dengan FPTI UPI.</span></div>
      </div>
    </section>
  `;
}

function renderAboutAdart() {
  const ad = [
    { pasal: 'Pasal 1', judul: 'Nama', isi: 'Organisasi ini bernama Ikatan Alumni Pendidikan Teknik Bangunan UPI Bandung, disingkat Ikatan Alumni Tekbang.' },
    { pasal: 'Pasal 2', judul: 'Tujuan', isi: 'Mengembangkan solidaritas, komunikasi, dan kontribusi alumni bagi program studi, fakultas, dan masyarakat.' },
    { pasal: 'Pasal 3', judul: 'Keanggotaan', isi: 'Anggota terdiri dari lulusan, mahasiswa tingkat akhir, dan tenaga pengajar Tekbang yang mendaftar serta terverifikasi.' },
    { pasal: 'Pasal 4', judul: 'Organisasi', isi: 'Organisasi dipimpin oleh pengurus yang terdiri dari ketua, wakil ketua, sekretaris, bendahara, dan koordinator bidang.' },
    { pasal: 'Pasal 5', judul: 'Kegiatan', isi: 'Kegiatan meliputi reuni, mentoring, publikasi lowongan, workshop, dan kegiatan kolaboratif lainnya.' },
    { pasal: 'Pasal 6', judul: 'Keuangan', isi: 'Keuangan bersifat transparan dan dipertanggungjawabkan dalam rapat anggota secara berkala.' },
  ];
  const art = [
    { pasal: 'Pasal 1', judul: 'Pendaftaran', isi: 'Calon anggota mendaftar dengan email aktif, melengkapi profil, dan menunggu verifikasi pengurus.' },
    { pasal: 'Pasal 2', judul: 'Hak anggota', isi: 'Anggota berhak mengakses direktori, mengikuti kegiatan, memasang lowongan, dan memberikan masukan.' },
    { pasal: 'Pasal 3', judul: 'Kewajiban anggota', isi: 'Anggota wajib menjaga nama baik organisasi dan menggunakan data dengan bertanggung jawab.' },
    { pasal: 'Pasal 4', judul: 'Rapat', isi: 'Rapat anggota diselenggarakan minimal satu kali setahun; rapat pengurus dapat diadakan sesuai kebutuhan.' },
    { pasal: 'Pasal 5', judul: 'Kode etik', isi: 'Setiap anggota menghindari diskriminasi, hoaks, dan pemanfaatan komunitas untuk kepentingan pribadi yang merugikan.' },
  ];

  const doc = (title, label, items) => `
    <section class="card doc-card">
      <div class="section-head">
        <h3>${title}</h3>
        <span class="pill">${label}</span>
      </div>
      <p class="meta">Ringkasan untuk prototipe. Klik pasal untuk membaca isinya.</p>
      ${items.map((item) => `
        <details>
          <summary>${escapeHtml(item.pasal)} — ${escapeHtml(item.judul)}</summary>
          <p>${escapeHtml(item.isi)}</p>
        </details>
      `).join('')}
    </section>
  `;

  return `
    <p class="hint">Ringkasan Anggaran Dasar dan Anggaran Rumah Tangga. Bukan dokumen resmi.</p>
    <div class="about-docs">
      ${doc('Anggaran Dasar', 'AD', ad)}
      ${doc('Anggaran Rumah Tangga', 'ART', art)}
    </div>
  `;
}

function renderAboutPengurus() {
  const board = [
    { nama: 'Dr. Ir. H. Suparman, MT', role: 'Ketua', angkatan: '2005', fokus: 'Koordinasi umum dan hubungan dengan FPTI UPI', email: 'pengurus@tekbang.test' },
    { nama: 'Fajar Ramadhan', role: 'Wakil Ketua', angkatan: '2009', fokus: 'Program kegiatan dan kerja sama eksternal', email: 'fajar@tekbang.test' },
    { nama: 'Siti Nurhaliza', role: 'Sekretaris', angkatan: '2012', fokus: 'Administrasi anggota dan dokumentasi kegiatan', email: 'siti@tekbang.test' },
    { nama: 'Rizky Mahendra', role: 'Bendahara', angkatan: '2018', fokus: 'Keuangan dan transparansi kegiatan', email: 'rizky@tekbang.test' },
    { nama: 'Andi Pratama', role: 'Koordinator Keanggotaan', angkatan: '2015', fokus: 'Verifikasi anggota dan direktori alumni', email: 'andi@tekbang.test' },
    { nama: 'Nadia Putri', role: 'Koordinator Karier', angkatan: '2020', fokus: 'Mentoring, lowongan, dan pengembangan portofolio', email: 'nadia@tekbang.test' },
  ];

  return `
    <div class="section-head">
      <h2>Susunan Pengurus</h2>
      <span class="tag">Periode 2026–2028</span>
    </div>
    <p class="hint">Data pengurus bersifat dummy untuk keperluan prototipe.</p>
    <div class="board-grid">
      ${board.map((person) => `
        <article class="board-card">
          <div class="board-avatar">${escapeHtml(initials(person.nama))}</div>
          <span class="tag">${escapeHtml(person.role)}</span>
          <strong>${escapeHtml(person.nama)}</strong>
          <small>Angkatan ${escapeHtml(person.angkatan)}</small>
          <p>${escapeHtml(person.fokus)}</p>
          <a href="mailto:${escapeHtml(person.email)}">${escapeHtml(person.email)}</a>
        </article>
      `).join('')}
    </div>
  `;
}

function renderAbout(route) {
  const sub = ['adart', 'pengurus'].includes(route.id) ? route.id : 'overview';
  const tabs = [
    { key: 'overview', label: 'Selayang Pandang', href: '#/about' },
    { key: 'adart', label: 'AD/ART', href: '#/about/adart' },
    { key: 'pengurus', label: 'Pengurus', href: '#/about/pengurus' },
  ];

  app.innerHTML = `
    <div class="section-head"><h1>Tentang Ikatan Alumni</h1></div>
    <p class="hint">Informasi organisasi dan struktur pengurus. Konten di halaman ini adalah contoh untuk prototipe.</p>
    <nav class="subtabs" aria-label="Sub halaman tentang">
      ${tabs.map((tab) => `<a href="${tab.href}" class="${sub === tab.key ? 'active' : ''}">${tab.label}</a>`).join('')}
    </nav>
    <section class="about-panel">
      ${sub === 'adart' ? renderAboutAdart() : sub === 'pengurus' ? renderAboutPengurus() : renderAboutOverview()}
    </section>
  `;
}

function renderPlaceholder(message) {
  app.innerHTML = `
    <div class="card placeholder">
      <strong>${escapeHtml(message)}</strong>
      <p>Halaman ini menyusul.</p>
      <a class="back" href="#/home">Kembali ke beranda</a>
    </div>
  `;
}

function renderLogin(message = '') {
  app.innerHTML = `
    <section class="card login-card">
      <span class="pill">Masuk</span>
      <h1>Masuk ke Ikatan Alumni</h1>
      <p>Gunakan akun dummy di bawah ini untuk mencoba.</p>
      <form id="login-form" novalidate>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" name="email" type="email" autocomplete="username" placeholder="nama@tekbang.test">
        </div>
        <div class="field">
          <label for="password">Kata sandi</label>
          <input id="password" name="password" type="password" autocomplete="current-password" placeholder="Kata sandi">
        </div>
        <p class="error" id="login-error">${escapeHtml(message)}</p>
        <button class="primary" type="submit">Masuk</button>
      </form>
      <div class="demo">
        <strong>Akun contoh — password: Alumni123!</strong>
        <button type="button" class="demo-account" data-demo="pengurus@tekbang.test">Admin</button>
        <button type="button" class="demo-account" data-demo="andi@tekbang.test">Anggota</button>
        <button type="button" class="demo-account" data-demo="siti@tekbang.test">Anggota 2</button>
      </div>
    </section>
  `;
}

function renderAdminOverview() {
  app.innerHTML = `
    <div class="section-head"><h1>Panel Pengurus</h1></div>
    <p class="hint">Perubahan berita, agenda, dan lowongan hanya disimpan di browser ini melalui localStorage.</p>
    <div class="stat-grid">
      <div class="stat"><b>1</b><span>Anggota menunggu verifikasi</span></div>
      <div class="stat"><b>${news.length}</b><span>Berita terbit</span></div>
      <div class="stat"><b>${events.length}</b><span>Agenda terbit</span></div>
      <div class="stat"><b>${announcements.length}</b><span>Lowongan aktif</span></div>
      <div class="stat"><b>${alumni.length}</b><span>Alumni terdaftar</span></div>
    </div>
    <section class="section">
      <div class="section-head"><h2>Kelola konten</h2></div>
      <div class="admin-menu">
        <a class="admin-tile" href="#/admin/news">
          <span class="admin-tile-icon">📄</span>
          <strong>Berita</strong>
          <small>Tambah, ubah, dan hapus berita</small>
        </a>
        <a class="admin-tile" href="#/admin/events">
          <span class="admin-tile-icon">📅</span>
          <strong>Agenda</strong>
          <small>Tambah, ubah, dan hapus agenda</small>
        </a>
        <a class="admin-tile" href="#/announcements">
          <span class="admin-tile-icon">💼</span>
          <strong>Pengumuman</strong>
          <small>Lihat lowongan dari pengurus dan anggota</small>
        </a>
      </div>
    </section>
    <section class="section">
      <div class="section-head"><h2>Data dummy</h2></div>
      <div class="card admin-row">
        <div class="row-main">
          <strong>Kembalikan ke data awal</strong>
          <small>Menghapus semua perubahan berita, agenda, dan lowongan di browser ini.</small>
        </div>
        <button type="button" class="btn-small ghost" data-reset-content>Reset data</button>
      </div>
    </section>
  `;
}

function renderContentList(type) {
  const isNews = type === 'news';
  const label = isNews ? 'Berita' : 'Agenda';
  const items = isNews ? news : events;

  app.innerHTML = `
    <a class="back" href="#/admin">← Kembali ke panel</a>
    <div class="section-head">
      <h1>Kelola ${label}</h1>
      <a class="primary-link" href="#/admin/${type}/new">+ Tambah ${label}</a>
    </div>
    <p class="hint">Perubahan tersimpan di localStorage browser ini. Tidak ada server yang terlibat.</p>
    <div class="card admin-list">${
      items.length
        ? items.map((item) => {
          const meta = isNews
            ? `${fmtDate(item.publishedAt)} · ${escapeHtml(item.penulis)}`
            : `${fmtDateTime(item.tanggalMulai)} · ${escapeHtml(item.lokasi)}`;
          return `
            <div class="admin-row">
              <div class="row-main">
                <strong>${escapeHtml(item.judul)}</strong>
                <small>${meta}</small>
              </div>
              <div class="admin-actions">
                <a class="btn-small" href="#/admin/${type}/${escapeHtml(item.id)}/edit">Ubah</a>
                <button type="button" class="btn-small danger" data-delete="${type}" data-id="${escapeHtml(item.id)}">Hapus</button>
              </div>
            </div>`;
        }).join('')
        : '<div class="placeholder">Belum ada data.</div>'
    }</div>
  `;
}

function renderNewsForm(item = null) {
  const isEdit = Boolean(item);
  app.innerHTML = `
    <a class="back" href="#/admin/news">← Kembali ke daftar berita</a>
    <section class="card form-card">
      <span class="pill">${isEdit ? 'Ubah' : 'Tambah'} Berita</span>
      <h1>${isEdit ? 'Ubah' : 'Tambah'} berita</h1>
      <p class="meta">Isi artikel: satu paragraf per baris.</p>
      <form id="content-form" data-type="news" data-id="${isEdit ? escapeHtml(item.id) : ''}">
        <div class="field">
          <label for="judul">Judul</label>
          <input id="judul" name="judul" value="${escapeHtml(item?.judul || '')}" placeholder="Judul berita" required>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="penulis">Penulis</label>
            <input id="penulis" name="penulis" value="${escapeHtml(item?.penulis || 'Panitia Ikatan Alumni')}" placeholder="Nama penulis">
          </div>
          <div class="field">
            <label for="publishedAt">Tanggal terbit</label>
            <input id="publishedAt" name="publishedAt" type="datetime-local" value="${escapeHtml(toLocalInput(item?.publishedAt))}">
          </div>
        </div>
        <div class="field">
          <label for="ringkasan">Ringkasan</label>
          <input id="ringkasan" name="ringkasan" value="${escapeHtml(item?.ringkasan || '')}" placeholder="Ringkasan singkat untuk kartu berita">
        </div>
        <div class="field">
          <label for="konten">Isi artikel</label>
          <textarea id="konten" name="konten" rows="7" placeholder="Paragraf pertama&#10;Paragraf kedua">${escapeHtml((item?.konten || []).join('\n'))}</textarea>
        </div>
        <p class="error" id="form-error"></p>
        <div class="form-actions">
          <button class="primary" type="submit">Simpan berita</button>
          <a class="btn-small" href="#/admin/news">Batal</a>
        </div>
      </form>
    </section>
  `;
}

function renderEventForm(item = null) {
  const isEdit = Boolean(item);
  app.innerHTML = `
    <a class="back" href="#/admin/events">← Kembali ke daftar agenda</a>
    <section class="card form-card">
      <span class="pill">${isEdit ? 'Ubah' : 'Tambah'} Agenda</span>
      <h1>${isEdit ? 'Ubah' : 'Tambah'} agenda</h1>
      <p class="meta">Deskripsi: satu paragraf per baris.</p>
      <form id="content-form" data-type="events" data-id="${isEdit ? escapeHtml(item.id) : ''}">
        <div class="field">
          <label for="judul">Judul</label>
          <input id="judul" name="judul" value="${escapeHtml(item?.judul || '')}" placeholder="Nama kegiatan" required>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="tanggalMulai">Mulai</label>
            <input id="tanggalMulai" name="tanggalMulai" type="datetime-local" value="${escapeHtml(toLocalInput(item?.tanggalMulai))}">
          </div>
          <div class="field">
            <label for="tanggalSelesai">Selesai</label>
            <input id="tanggalSelesai" name="tanggalSelesai" type="datetime-local" value="${escapeHtml(toLocalInput(item?.tanggalSelesai))}">
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="lokasi">Lokasi</label>
            <input id="lokasi" name="lokasi" value="${escapeHtml(item?.lokasi || '')}" placeholder="Tempat kegiatan">
          </div>
          <div class="field">
            <label for="kuota">Kuota peserta</label>
            <input id="kuota" name="kuota" type="number" min="0" value="${escapeHtml(item?.kuota ?? 50)}">
          </div>
        </div>
        <div class="field">
          <label for="deskripsi">Deskripsi</label>
          <textarea id="deskripsi" name="deskripsi" rows="6" placeholder="Paragraf pertama&#10;Paragraf kedua">${escapeHtml((item?.deskripsi || []).join('\n'))}</textarea>
        </div>
        <p class="error" id="form-error"></p>
        <div class="form-actions">
          <button class="primary" type="submit">Simpan agenda</button>
          <a class="btn-small" href="#/admin/events">Batal</a>
        </div>
      </form>
    </section>
  `;
}

function renderAdmin(route) {
  const session = getSession();
  if (!session) return renderLogin('Masuk sebagai pengurus untuk membuka halaman ini.');
  if (session.role !== 'admin') {
    return renderPlaceholder('Halaman pengurus hanya untuk admin.');
  }

  const type = route.id;
  if (type === 'news' || type === 'events') {
    if (route.action === 'new') {
      return type === 'news' ? renderNewsForm() : renderEventForm();
    }
    if (route.extra === 'edit' && route.action) {
      const list = type === 'news' ? news : events;
      const item = list.find((entry) => entry.id === route.action);
      if (!item) return renderPlaceholder('Data tidak ditemukan.');
      return type === 'news' ? renderNewsForm(item) : renderEventForm(item);
    }
    return renderContentList(type);
  }

  return renderAdminOverview();
}

function parseRoute() {
  const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  return {
    page: parts[0] || 'home',
    id: parts[1],
    action: parts[2],
    extra: parts[3],
  };
}

function setActive(page) {
  document.querySelectorAll('#tabs a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#/${page}`);
  });
}

function render() {
  const route = parseRoute();
  const { page, id } = route;
  renderSession();
  setActive(page);

  switch (page) {
    case 'home': renderHome(); break;
    case 'news': id ? renderNewsDetail(id) : renderNewsList(); break;
    case 'events': id ? renderEventDetail(id) : renderEventsList(); break;
    case 'announcements':
      id === 'new'
        ? renderAnnouncementForm()
        : (id ? renderAnnouncementDetail(id) : renderAnnouncements());
      break;
    case 'members': renderMembers(); break;
    case 'about': renderAbout(route); break;
    case 'profile': renderProfile(); break;
    case 'login': renderLogin(); break;
    case 'admin': renderAdmin(route); break;
    default: renderHome();
  }

  window.scrollTo(0, 0);
}

app.addEventListener('click', (event) => {
  const rsvp = event.target.closest('[data-rsvp]');
  if (rsvp) {
    rsvp.disabled = true;
    rsvp.textContent = 'Terdaftar (dummy)';
    window.alert('Pendaftaran ini hanya simulasi. Tidak ada data yang dikirim ke server.');
    return;
  }

  const apply = event.target.closest('[data-apply]');
  if (apply) {
    apply.disabled = true;
    apply.textContent = 'Lamaran terkirim (dummy)';
    window.alert('Pengajuan lamaran ini hanya simulasi. Tidak ada data yang dikirim ke server.');
  }
});

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-logout]')) {
    clearSession();
    window.location.hash = '#/home';
    render();
    return;
  }

  const demo = event.target.closest('[data-demo]');
  if (demo) {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    if (emailInput) emailInput.value = demo.dataset.demo;
    if (passwordInput) passwordInput.value = 'Alumni123!';
    document.getElementById('login-error').textContent = '';
    return;
  }

  const remove = event.target.closest('[data-delete]');
  if (remove) {
    const type = remove.dataset.delete;
    const id = remove.dataset.id;
    const list = type === 'news' ? news : events;
    const item = list.find((entry) => entry.id === id);
    if (!item) return;
    if (!window.confirm(`Hapus "${item.judul}"?`)) return;
    if (type === 'news') {
      news = news.filter((entry) => entry.id !== id);
    } else {
      events = events.filter((entry) => entry.id !== id);
    }
    saveDummyContent();
    render();
    return;
  }

  if (event.target.closest('[data-reset-content]')) {
    if (!window.confirm('Kembalikan berita, agenda, dan lowongan ke data awal?')) return;
    resetDummyContent();
    render();
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'login-form') {
    event.preventDefault();

    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('login-error');
    const user = users.find(
      (entry) => entry.email.toLowerCase() === email && entry.password === password,
    );

    if (!user) {
      errorEl.textContent = 'Email atau kata sandi salah. Coba akun contoh di bawah.';
      return;
    }

    setSession(user);
    window.location.hash = '#/home';
    return;
  }

  if (form.id === 'profile-form') {
    event.preventDefault();
    const current = getSession();
    if (!current) {
      renderLogin('Masuk untuk menyimpan profil Anda.');
      return;
    }

    const data = new FormData(form);
    const profile = {
      email: current.email,
      nama: String(data.get('nama') || '').trim() || current.nama,
      angkatan: String(data.get('angkatan') || '').trim() || '-',
      role: current.role,
      pekerjaan: String(data.get('pekerjaan') || '').trim(),
      lokasi: String(data.get('lokasi') || '').trim(),
      telepon: String(data.get('telepon') || '').trim(),
      bio: String(data.get('bio') || '').trim(),
      photoUrl: String(data.get('photoUrl') || ''),
      verified: getProfile()?.verified ?? true,
    };

    saveProfile(profile);
    render();
    const successEl = document.getElementById('profile-success');
    if (successEl) successEl.textContent = 'Profil tersimpan di browser ini.';
    return;
  }

  if (form.id === 'announcement-form') {
    event.preventDefault();
    const current = getSession();
    if (!current) {
      renderLogin('Masuk untuk memasang lowongan.');
      return;
    }

    const data = new FormData(form);
    const posisi = String(data.get('posisi') || '').trim();
    const perusahaan = String(data.get('perusahaan') || '').trim();
    const errorEl = document.getElementById('announcement-error');
    if (!posisi || !perusahaan) {
      errorEl.textContent = 'Posisi dan perusahaan wajib diisi.';
      return;
    }

    announcements.unshift({
      id: nextId(announcements),
      posisi,
      perusahaan,
      lokasi: String(data.get('lokasi') || '').trim() || '-',
      jenis: String(data.get('jenis') || 'Full-time'),
      gaji: String(data.get('gaji') || '').trim() || 'Belum disebutkan',
      penulis: current.nama,
      source: current.role === 'admin' ? 'pengurus' : 'anggota',
      kontak: String(data.get('kontak') || '').trim() || current.email,
      postedAt: toLocalInput(new Date()),
      deskripsi: splitParagraphs(data.get('deskripsi')),
    });
    saveAnnouncements();
    window.location.hash = '#/announcements';
    return;
  }

  if (form.id !== 'content-form') return;
  event.preventDefault();

  const type = form.dataset.type;
  const id = form.dataset.id;
  const errorEl = document.getElementById('form-error');
  const data = new FormData(form);
  const judul = String(data.get('judul') || '').trim();

  if (!judul) {
    errorEl.textContent = 'Judul wajib diisi.';
    return;
  }

  if (type === 'news') {
    const record = {
      id: id || nextId(news),
      judul,
      penulis: String(data.get('penulis') || '').trim() || 'Panitia Ikatan Alumni',
      publishedAt: String(data.get('publishedAt') || '').trim() || toLocalInput(new Date()),
      ringkasan: String(data.get('ringkasan') || '').trim(),
      konten: splitParagraphs(data.get('konten')),
    };

    if (id) {
      const index = news.findIndex((entry) => entry.id === id);
      if (index < 0) {
        errorEl.textContent = 'Berita tidak ditemukan.';
        return;
      }
      news[index] = record;
    } else {
      news.unshift(record);
    }

    saveDummyContent();
    window.location.hash = '#/admin/news';
    return;
  }

  if (type === 'events') {
    const tanggalMulai = String(data.get('tanggalMulai') || '').trim();
    const tanggalSelesai = String(data.get('tanggalSelesai') || '').trim();
    if (!tanggalMulai || !tanggalSelesai) {
      errorEl.textContent = 'Tanggal mulai dan selesai wajib diisi.';
      return;
    }

    const record = {
      id: id || nextId(events),
      judul,
      lokasi: String(data.get('lokasi') || '').trim() || '-',
      tanggalMulai,
      tanggalSelesai,
      kuota: Math.max(0, Number(data.get('kuota')) || 0),
      deskripsi: splitParagraphs(data.get('deskripsi')),
    };

    if (id) {
      const index = events.findIndex((entry) => entry.id === id);
      if (index < 0) {
        errorEl.textContent = 'Agenda tidak ditemukan.';
        return;
      }
      events[index] = record;
    } else {
      events.unshift(record);
    }

    saveDummyContent();
    window.location.hash = '#/admin/events';
  }
});

window.addEventListener('hashchange', render);
render();
