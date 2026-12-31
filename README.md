# SkillTree — Web (Slicing Figma)

Platform pembelajaran interaktif berbasis skill tree/roadmap, dibuat ulang dari nol
dengan **HTML, CSS, dan JavaScript murni** — tanpa framework, tanpa Tailwind CDN,
dan tanpa build step. Ini adalah kelanjutan tugas UI/UX semester 3: dari laporan
analisis, sitemap, task flow, user flow, dan prototype Figma menjadi web yang bisa dibuka.

## Cara Menjalankan

Pilih salah satu:

1. **Live Server (VS Code)** — klik kanan `index.html` → *Open with Live Server*.
2. **Python** — dari folder ini jalankan:

   ```bash
   python3 -m http.server 8000
   ```

   lalu buka <http://localhost:8000> di browser.
3. Membuka `index.html` langsung (klik dua kali) juga bisa, tetapi cara 1–2
   disarankan agar perilaku tautan dan `localStorage` sama seperti di server.

Tidak ada yang perlu diinstal. Satu-satunya koneksi internet yang dipakai adalah
Google Fonts (Orbitron + Inter); tanpa internet pun web tetap tampil dengan font cadangan.

## Struktur File

```text
skilltree-web/
├── index.html            # Landing (Home Sebelum Login)
├── login.html            # Login — "SYSTEM ACCESS"
├── register.html         # Register
├── dashboard.html        # Dashboard (Home Setelah Login)
├── explore.html          # Explore: search, filter, trending, projects, challenges
├── roadmap.html          # Roadmap: kategori, skill path, pohon skill
├── detail-skill.html     # Detail Skill React: node klik-able + panel detail + modul
├── learning-module.html  # Learning Module: lesson, resources, practice, complete
├── community.html        # Community: feed, search, create post, like/comment/save
├── account.html          # Account: profil, statistik, achievement, badge, settings
├── about.html            # About: misi, learning journey, values, creator
├── css/
│   └── style.css         # Design system: token warna/font, komponen, responsif
├── js/
│   ├── data.js           # Data dummy: roadmap, node skill, modul, komunitas, dll.
│   └── main.js           # Interaksi + state localStorage (progress, XP, like, profil)
└── README.md
```

## Pemetaan Halaman ke Sitemap

| Halaman | Isi (sesuai sitemap) |
|---|---|
| `index.html` | Hero, Popular Skill Path, Features, Your Learning Status, Study Tips, FAQ, CTA, Footer |
| `login.html` / `register.html` | Authentication, panel visual brand, tautan silang, Forgot Password |
| `dashboard.html` | Header sapaan, Learning Status (XP/streak/progress/daily goal), Continue Learning, Recommended Learning, Study Tips, Notifications |
| `explore.html` | Search, Filter Chips, Popular Skills, Trending, Recommended, Projects, Challenges |
| `roadmap.html` | Skill Categories, Skill Paths, Skill Tree + Skill Nodes, Prerequisites, Roadmap Progress |
| `detail-skill.html` | Skill Information, deskripsi, Difficulty & Estimated Time, Prerequisites, Skill Tree/Nodes, Learning Modules, Lessons & Resources, Challenge, Skill Progress, Start/Continue Learning |
| `learning-module.html` | Lesson, Learning Resources, Practice/Challenge, Complete Module, Update Progress |
| `community.html` | Community Feed, Discussion, Search Discussion, Trending Topics, Your Community, Top Contributors, Upcoming Events, Study Buddy, Create Post, Comment/Like/Save |
| `account.html` | Profile, Edit Profile, Learning Progress, Learning Statistics, Achievement, XP & Streak, Badges, Settings |
| `about.html` | About SkillTree, Our Mission, Learning Journey, Features, Our Values, Call To Action |

Alur utama mengikuti task flow & user flow:
Landing → Register/Login → Dashboard → Explore/Roadmap → Detail Skill →
Learning Module → Complete Module → Update Progress/XP → Continue Learning →
Community (bila butuh bantuan) → Account.

## Pemetaan Kebutuhan Fungsional (FR-01 s.d. FR-17)

| ID | Kebutuhan | Di mana |
|---|---|---|
| FR-01 | Registrasi akun | `register.html` (validasi + simpan nama/email) |
| FR-02 | Login akun | `login.html` (validasi → dashboard) |
| FR-03 | Ringkasan belajar | `dashboard.html` (widget XP, streak, progress, daily goal) |
| FR-04 | Menemukan roadmap/resource | `explore.html` (search + filter kategori) |
| FR-05 | Memilih roadmap/skill path | `roadmap.html`, `explore.html` |
| FR-06 | Detail skill | `detail-skill.html` |
| FR-07 | Prerequisite dan node | Pohon skill di `roadmap.html` & `detail-skill.html` (node bisa diklik) |
| FR-08 | Mengakses materi/modul | `learning-module.html` |
| FR-09 | Menyelesaikan modul/challenge | Tombol *Complete Module* (+XP, progress naik) |
| FR-10 | Memantau progress | Dashboard, progress node, `account.html` |
| FR-11 | XP/achievement/streak | Dashboard & Account |
| FR-12 | Continue Learning | Dashboard (modul berikutnya yang belum selesai) |
| FR-13 | Rekomendasi | Explore (Popular Recommendations) & Dashboard |
| FR-14 | Interaksi komunitas | `community.html` (post, like, comment, save) |
| FR-15 | Search/filter konten | Explore & Community |
| FR-16 | Mengelola profil | `account.html` (Edit Profile + Settings) |
| FR-17 | Informasi produk | `about.html` |

## Design System (Mengikuti Figma Asli)

> **Catatan penting:** font dan warna di web ini mengikuti **file Figma asli**,
> yang berbeda dari laporan PDF. Laporan menyebut Plus Jakarta Sans dan primary
> `#4F7CFF`, tetapi inspeksi Figma menemukan **Orbitron + Inter** dan primary
> **`#2563EB`**. Yang dipakai di sini adalah versi Figma.

- **Font display — Orbitron Bold** (`--font-display`): logo SKILLTREE, menu navbar,
  judul halaman (H1), sub-judul section, judul card, tombol, dan angka
  statistik/XP/streak. Skala Figma: H1 72/90, H2 48, H3 40, H4 32, H5 24, H6 20,
  Button 16, Button Small 14 — di web dibuat responsif dengan `clamp()`.
- **Font body — Inter** (`--font-body`): paragraf, deskripsi card, form, dan metadata.
  Skala Figma: Body Large 18/28, Body 16/24, Body Small 14/20, Caption 12/16.
- **Warna primary (biru):** 50 `#F5F8FF`, 100 `#EAF2FF`, 200 `#CFE2FF`, 300 `#A9CBFF`,
  400 `#6EA6FF`, 500 `#2563EB`, 600 `#1D4ED8`, 700 `#012FCB` (label 700 perkiraan).
- **Warna secondary (ungu):** 50 `#F7F3FF`, 100 `#EFE7FF`, 200 `#DFD0FF`, 300 `#C8ADFF`,
  400 `#A67CFF`, 500 `#7C3AED`, 600 `#6D28D9`, 700 `#5B21B6`.
- **Neutral:** 50 `#F8FAFC` sampai 900 `#0F172A`.
- **Semantic:** success `#16A34A`, warning `#F59E0B`, error `#DC2626`, info `#0EA5E9`.
- Gradien biru → ungu pada panel auth, hero, dan CTA; navbar putih tipis;
  button primary biru bentuk pill; button auth gelap; chip pill biru/ungu muda;
  input rounded; footer navy multi-kolom; card putih radius besar dengan shadow lembut.
- Halaman setelah login memakai **top-bar gamified** dari Figma:
  `BACK TO HOME · NODE STATUS: ACTIVE · PLAYER LV 12 · 1248 XP`.
- Lebar desain desktop Figma ±1440px; web ini responsif untuk desktop, tablet,
  dan mobile (menu hamburger di layar kecil).

Semua token ada sebagai CSS variables di bagian atas `css/style.css` (`:root`),
jadi mengganti tema cukup mengubah nilai di sana.

## Catatan Perbedaan dengan Figma

- Di Figma **tidak ada frame Dashboard dan Learning Module terpisah**: dashboard
  menyatu sebagai *Home Setelah Login* dan materi ada di *Detail Skill*.
  Di web ini `dashboard.html` dan `learning-module.html` tetap dipertahankan
  sebagai turunan fungsional (sesuai sitemap & laporan), dengan isi yang
  diselaraskan ke frame Figma tersebut.
- Nama pengguna di Figma adalah **“Daffanz”**; di web ini dipakai **Erlangga**
  karena pemilik tugas. Seed gamifikasi mengikuti Figma: Level 12, 1248 XP,
  streak 15 hari, Frontend Roadmap 78%.
- Detail Skill di Figma punya varian HTML/CSS/JS/React/Next.js; di web ini
  node-node tersebut tampil dalam satu pohon skill dan panel detailnya berubah
  saat node diklik, dengan React sebagai skill yang sedang dipelajari
  (sesuai skenario usability testing di laporan).

## Data Dummy & localStorage

- Semua konten contoh ada di `js/data.js` — silakan edit untuk mengganti roadmap,
  modul, atau postingan komunitas.
- State pengguna disimpan di `localStorage` dengan kunci `skilltree-state-v1`:
  XP, streak, modul selesai, like/save postingan, komentar, postingan baru,
  profil, dan pengaturan. Jadi progress yang kamu buat tidak hilang saat refresh.
- Login/register bersifat dummy (tanpa backend): form hanya memvalidasi format
  lalu masuk ke dashboard. Tombol Google/Facebook, Forgot Password, resource
  eksternal, dan study buddy juga dummy dan memberi notifikasi toast.
- Untuk mengembalikan data ke awal: tombol **Reset Data Lokal** di `account.html`,
  atau hapus kunci `skilltree-state-v1` dari DevTools → Application → Local Storage.

## Mengembangkan Lebih Lanjut

- Ganti data dummy di `js/data.js` dengan data dari API (struktur objeknya sama).
- Tambah halaman baru: salin salah satu file HTML, pertahankan navbar/footer,
  lalu tambahkan tautannya di menu.
- Komponen reusable (`.btn`, `.card`, `.chip`, `.badge`, `.progress`, `.node`, dll.)
  didefinisikan sekali di `css/style.css` dan dipakai di semua halaman.

## Struktur folder (revisi)

Struktur paket ini mengikuti folder project di laptop: file HTML berada di
`html/`, CSS di `css/`, dan JavaScript di `js/`. Karena itu setiap halaman
memuat `../css/style.css`, `../js/data.js`, dan `../js/main.js`.
Jalankan Live Server dari folder root `skilltree`, lalu buka `html/index.html`
(atau `index.html` di root yang mengarah ke sana). Jangan memindahkan file
HTML keluar dari folder `html/` tanpa menyesuaikan path tersebut, karena
CSS dan JavaScript tidak akan termuat dan halaman tampil tanpa styling.
