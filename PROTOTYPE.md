# Prototipe HTML/CSS/JS

Ini adalah awal paling sederhana: tanpa Flutter, tanpa Firebase, tanpa build step. Semua berita, agenda, dan lowongan adalah data dummy di `app.js`.

## Menjalankan

File prototipe (`index.html`, `styles.css`, `app.js`) ada di **root repository** supaya bisa langsung dipublish ke GitHub Pages dengan URL pendek.

Dari root project:

```powershell
python -m http.server 8081 --bind 127.0.0.1
```

Lalu buka:

```text
http://localhost:8081/#/home
```

## Publish ke GitHub Pages

1. Push repository ke GitHub.
2. Buka **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch**, branch `main`, folder `/(root)`, lalu Save.
4. Buka:

```text
https://15srocates-cmd.github.io/alumni-tekbang/#/home
```

Hash routing (`#/...`) membuat semua halaman tetap bisa dibuka langsung tanpa aturan rewrite.

## Halaman

- `#/home` — beranda dengan kartu berita unggulan + daftar kecil, dan grid agenda ala FPTI
- `#/news` — grid kartu berita
- `#/news/1` — detail berita
- `#/events` — grid kartu agenda
- `#/events/1` — detail agenda dengan header merah, kotak tanggal besar, dan RSVP dummy
- `#/announcements` — daftar lowongan dari pengurus dan anggota
- `#/announcements/1` — detail lowongan + kontak
- `#/announcements/new` — pasang lowongan (harus masuk)
- `#/login` — login dummy
- `#/members` — direktori alumni dummy dengan pencarian dan filter angkatan
- `#/about` — halaman Tentang dengan sub tab Selayang Pandang
- `#/about/adart` — sub tab AD/ART
- `#/about/pengurus` — sub tab Pengurus
- `#/admin` — panel pengurus dummy (hanya untuk role admin)
- `#/admin/news`, `#/admin/events` — kelola berita/agenda
- `#/admin/news/new`, `#/admin/events/new` — tambah konten
- `#/admin/news/1/edit`, `#/admin/events/1/edit` — ubah konten
- `#/profile` — profil dummy dengan edit data dan unggah foto

## Akun dummy

Password untuk semua akun: `Alumni123!`

| Email | Role |
| --- | --- |
| `pengurus@tekbang.test` | admin |
| `andi@tekbang.test` | member |
| `siti@tekbang.test` | member |

Session disimpan di `localStorage` dengan kunci `tekbang-dummy-session`. Klik **Keluar** untuk menghapusnya. Tab **Profil** pada navigasi hanya muncul setelah login.

## Direktori alumni

Halaman `#/members` berisi 6 alumni dummy. Kolom pencarian mencari nama, angkatan, pekerjaan, dan lokasi. Dropdown **Semua angkatan** menyaring berdasarkan angkatan. Jumlah hasil ditampilkan di atas grid.

## Profil

Halaman `#/profile` hanya untuk user yang sudah masuk.

- Data awal diambil dari akun dummy dan direktori alumni.
- Form bisa mengubah nama, angkatan, telepon, pekerjaan, lokasi, dan bio.
- Foto dipilih lewat tombol **Ganti foto**, dipotong kotak, diubah ke JPEG kualitas 70 dengan sisi maksimal 512 px, lalu disimpan sebagai data URI.
- Jika data URI lebih dari 900.000 karakter, foto ditolak.
- Tombol **Hapus foto** menghapus foto dari form; klik **Simpan profil** untuk menyimpan.
- Nama/avatar di header dapat diklik untuk membuka profil kapan saja selama masih login.
- Perubahan nama/angkatan langsung tampil di header dan beranda; perubahan profil juga tampil di direktori alumni.

Profil disimpan per email di `localStorage` dengan kunci `tekbang-dummy-profiles`.

## Pengumuman & lowongan

Tab **Pengumuman** menampilkan lowongan dari dua sumber:

- **Pengurus** — dibagikan oleh pengurus ikatan alumni.
- **Anggota** — dibagikan oleh alumni, misalnya lowongan di tempat mereka bekerja.

Fitur halaman:

- Pencarian posisi, perusahaan, lokasi, jenis, atau penulis.
- Filter sumber: semua / pengurus / anggota.
- Detail lowongan berisi gaji, kontak email, dan deskripsi lengkap.
- Tombol **Ajukan lamaran** hanya simulasi.
- User yang sudah masuk bisa memasang lowongan; sumber otomatis mengikuti role: admin → `pengurus`, anggota → `anggota`.

Lowongan disimpan di `localStorage` dengan kunci `tekbang-dummy-announcements`.

## Tentang

Tab **Tentang** memiliki tiga sub tab:

- **Selayang Pandang** — gambaran organisasi, visi, misi, nilai, dan sejarah singkat.
- **AD/ART** — ringkasan Anggaran Dasar dan Anggaran Rumah Tangga dalam pasal yang bisa dibuka.
- **Pengurus** — susunan pengurus dummy beserta peran, angkatan, fokus tugas, dan email.

Seluruh teks di halaman ini adalah contoh konten untuk prototipe, bukan dokumen resmi.

## CRUD panel pengurus

Masuk sebagai `pengurus@tekbang.test`, lalu buka `#/admin`.

- Pilih **Berita** atau **Agenda**.
- Tombol **Tambah** membuka formulir.
- **Ubah** mengisi formulir dengan data yang sudah ada.
- **Hapus** meminta konfirmasi.
- **Reset data** di halaman panel mengembalikan berita, agenda, dan lowongan ke data awal.

Perubahan berita dan agenda disimpan di `localStorage` dengan kunci `tekbang-dummy-content`, sedangkan lowongan memakai `tekbang-dummy-announcements`. Keduanya tetap ada setelah halaman dimuat ulang. Tidak ada Firebase maupun server yang terlibat. Isi artikel/deskripsi memakai satu paragraf per baris.

## Selaras dengan situs FPTI

Tampilan mengikuti bahasa visual `https://fpti.upi.edu/`:

- Header putih dengan logo UPI/FPTI dan Dikti
- Akses oranye `#F47B20`, hover `#D94B1A`
- Hero merah `#BD3C2C` dengan banner fakultas
- Font `Urbanist`
- Kartu putih dengan bayangan halus dan focus/hover oranye

Logo dan banner dimuat langsung dari domain FPTI, jadi perlu koneksi internet. Jika gagal dimuat, tetap ada fallback berupa teks dan gradasi.

## Responsif (lebar dan kecil)

Isi setiap tab menyesuaikan lebar layar, dari desktop hingga HP:

- Kontainer isi tab memakai `width: 100%` tanpa `max-width`, jadi menempel rapat ke tepi kiri dan kanan jendela; padding memakai `clamp()` agar tetap ada ruang kecil di tepi. Form dan kartu login juga ikut penuh.
- Grid kartu memakai `minmax(min(100%, Npx), 1fr)`, jadi jumlah kolom menyesuaikan ruang dan tidak pernah memaksa scroll horizontal.
- Grid dua kolom (hero, berita unggulan, profil) memakai `minmax(0, ...)` agar teks panjang tidak melebarkan kolom.
- Breakpoint `860px` mengubah halaman menjadi satu kolom; breakpoint `520px` memperkecil padding, logo, judul, dan tombol untuk HP.
- Header dan toolbar bisa membungkus; tab navigasi dan sub tab tetap bisa digeser horizontal.
- Gambar dibatasi `max-width: 100%` dan teks panjang (email/tautan) dipotong dengan `overflow-wrap`.

## Catatan

Prototipe ini berdiri sendiri. Kode Flutter di folder `lib/` tidak diubah oleh halaman-halaman ini. Nanti, setelah alur dan tampilan dirasa pas, konten dummy ini bisa dipindahkan ke Flutter.
