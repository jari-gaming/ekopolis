# LAPORAN KEMAJUAN MINGGUAN PROYEK

**Periode Pelaporan:** Minggu Ke-5 | **Status Kesehatan Proyek:** 🟢 On-Track

---

## 1. INFORMASI UMUM PROYEK

* **Nama Proyek:** EkoPolis — Laboratorium Interaktif Ekonomi & Kebijakan Publik
* **Periode Pelaporan:** 09 Des 2026 – 15 Des 2026
* **Total Durasi:** 1 Minggu
* **Minggu Berjalan:** Minggu ke-5 dari 6 Minggu
* **Tanggal Dokumen Diterbitkan:** 15 Des 2026
* **Project Manager:** Muhammad Yasin
* **Repository Git URL:** `https://github.com/[username-github]/EkoPolis` *(isi dengan tautan repositori GitHub proyek)*

---

## 2. RINGKASAN

Pada periode Minggu ke-5, tim berhasil menyelesaikan implementasi penuh seluruh 5 modul inti aplikasi web **EkoPolis** sekaligus melakukan migrasi arsitektur dari *Single-Page* menjadi **Multi-Page Modular** (7 halaman HTML terhubung) yang terintegrasi melalui pengelola state terpusat `EkoState` berbasis `localStorage`. Setiap interaksi pengguna dari skala individu, regional, hingga kebijakan makro kini saling terhubung secara otomatis tanpa memerlukan *backend* maupun database eksternal.

Selain penyelesaian fitur inti, tim juga telah memperluas cakupan dataset simulasi secara signifikan (20 studi kasus kebijakan, 29 provinsi Nusantara, 9 status PTKP, 8 sektor belanja APBN, serta 24 skenario krisis bercabang selama 12 kuartal), menambahkan halaman **Beranda (*Landing Page*)**, menerapkan **Mode Gelap & Terang**, memperbaiki responsivitas menyeluruh pada perangkat *mobile*, serta mengganti seluruh *popup* bawaan browser dan ikon emoji dengan komponen *Custom Glass Modal* (`EkoModal`) dan ikon vektor **Inline SVG**. Status proyek berjalan sesuai rencana (*On-Track*) dan siap memasuki tahap pengujian akhir serta *deployment* pada minggu ke-6.

---

## 3. PENCAPAIAN KUNCI

Luaran dan pekerjaan yang telah diselesaikan pada periode ini meliputi:

* **Arsitektur Multi-Page & Manajemen State Terpusat:** Pemisahan aplikasi menjadi 7 halaman HTML (`index.html`, `dashboard.html`, `compass.html`, `heatmap.html`, `calculator.html`, `apbn.html`, `crisis.html`) dengan komponen navigasi, *footer*, tema, notifikasi *toast*, dan modal konfirmasi terpusat pada `js/layout.js` serta sinkronisasi data lintas halaman melalui `js/state.js`.
* **Halaman Beranda (*Landing Page*) & Dashboard Rapor Terpadu:** Pembangunan halaman depan interaktif dengan pratinjau status sesi *live* dan alur 5 modul, serta halaman **Dashboard** yang merangkum progres ekosistem ke dalam **Rapor Kebijakan Terpadu** lengkap dengan fitur **Salin Ringkasan**, **Unduh JSON**, dan **Cetak / Simpan PDF** (`@media print`).
* **Implementasi & Ekspansi 5 Modul Simulasi Ekonomi-Politik:**
  1. *Kompas Kebijakan:* 20 studi kasus ekonomi-politik (subsidi, pajak progresif, otonomi daerah, pajak karbon, AI/pekerja *gig*, hilirisasi, keamanan siber) dengan pemetaan grafik kuadran `<canvas>`.
  2. *Peta Indikator Regional:* Peta koroplet `<svg>` mencakup 29 provinsi Nusantara dengan 4 filter indikator (*UMP, Inflasi, Pengangguran, Pertumbuhan*), perbandingan 2 provinsi, dan penetapan wilayah domisili.
  3. *Kalkulator Fiskal Pribadi:* Perhitungan PPh 21 progresif (UU HPP) dengan 9 status PTKP, simulasi PPN, harga energi/BBM, sensitivitas bunga KPR, 8 skenario preset, dan riwayat 4 simulasi lokal yang tersinkron otomatis dengan UMP & inflasi wilayah terpilih.
  4. *Simulator Menteri Keuangan (APBN):* Pengaturan 8 sektor belanja negara (termasuk Digitalisasi/AI/UMKM & Ekonomi Hijau), 8 preset postur anggaran, validasi batas defisit UU maksimal -3,0% PDB, grafik donat **Chart.js**, evaluasi keselarasan terhadap Kompas Kebijakan, serta konversi ke 4 skor modal awal krisis.
  5. *Game Simulasi Krisis Ekonomi:* Permainan *decision tree* selama 12 Kuartal (3 Tahun) berisi 24 kartu skenario bercabang dan 3 jalur *ending* berbeda yang mewarisi 4 indikator makro langsung dari hasil APBN.
* **Penyempurnaan UI/UX, Responsivitas & Mode Gelap/Terang:** Implementasi tema *Dark/Light Glass* anti-kedip lintas halaman, *sticky hamburger drawer navbar* dengan indikator progres untuk layar *mobile*, perbaikan *grid blowout* pada kontainer Peta SVG, *custom range slider*, *Custom Glass Modal* (`EkoModal`), serta standardisasi seluruh ikon antarmuka menggunakan vektor **Inline SVG**.
* **Persiapan Repositori GitHub:** Penyusunan berkas konfigurasi `.gitignore` dan dokumentasi proyek lengkap `README.md`.

---

## 4. MONITORING PROGRES & BEBAN KERJA ANGGOTA TIM

| Peran & Penanggung Jawab | Fokus Tugas Utama | Progres | Bukti / Luaran Kerja | Status |
| :--- | :--- | :---: | :--- | :--- |
| **Project Manager (PM)**<br>Muhammad Yasin | Koordinasi arsitektur multi-page, integrasi alur data `EkoState`, monitoring *timeline*, penyusunan dokumentasi repositori & laporan kemajuan | **90%** | `README.md`, `.gitignore`, Struktur Proyek v2.0 & Laporan Mingguan ke-5 | Dalam Penyelesaian |
| **UI/UX Designer**<br>nurhafizah8788@gmail.com | Sistem desain *Dark/Light Glass*, tata letak *Landing Page*, komponen *Custom Modal* & *slider*, migrasi ikon ke Inline SVG, serta audit responsivitas *mobile* | **95%** | `css/style.css`, `css/components.css`, `css/home.css`, & Audit Breakpoint Mobile | Selesai (Tahap QA) |
| **Front-End Developer 1**<br>Rezki Suci | Implementasi *Landing Page*, Dashboard Rapor Terpadu (ekspor JSON/PDF), komponen *navbar/footer* global, serta Modul 1 (Kompas `<canvas>`) & Modul 2 (Peta SVG 29 Provinsi) | **90%** | `index.html`, `dashboard.html`, `compass.html`, `heatmap.html`, `js/layout.js`, `js/home.js`, `js/dashboard.js`, `js/compass.js`, `js/heatmap.js` | Selesai (Tahap QA) |
| **Front-End Developer 2**<br>irsyahasanah05@gmail.com | Implementasi Modul 3 (Kalkulator Fiskal PPh 21/PPN), Modul 4 (Simulator APBN 8 sektor + integrasi **Chart.js** adaptif tema/mobile), dan ekspansi dataset regional/pajak/APBN | **90%** | `calculator.html`, `apbn.html`, `js/calculator.js`, `js/apbn-simulator.js`, `data/tax-rules.js`, `data/apbn-config.js`, `data/regions-data.js` | Selesai (Tahap QA) |
| **Front-End Developer 3**<br>`[Nama Front-End Dev 3]` | Implementasi Modul 5 (Game Krisis 12 Kuartal / 24 skenario), mesin `EkoState`, helper `EkoModal` & `EkoToast`, serta sinkronisasi *custom event* lintas modul | **90%** | `crisis.html`, `js/crisis-game.js`, `js/state.js`, `data/crisis-cards.js`, `data/compass-data.js` | Selesai (Tahap QA) |

---

## 5. MANAJEMEN RISIKO, KENDALA & MITIGASI

| ID | Deskripsi Kendala | Dampak Proyek | Tingkat Risiko | Tindakan Mitigasi | PIC |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **K-01** | Tampilan *Single-Page* awal menjadi terlalu padat saat seluruh 5 modul dan fitur tema Gelap/Terang ditambahkan. | Berpotensi menurunkan keterbacaan kode HTML dan menyulitkan pengembangan UI/UX tiap halaman. | Sedang | Melakukan refaktor ke arsitektur *Multi-Page* (7 halaman HTML) dengan komponen *navbar*, *footer*, dan pengelola tema terpusat di `js/layout.js`. | PM & Front-End Dev 1 |
| **K-02** | Terjadi *CSS grid blowout* pada Peta SVG (`min-width: 580px`) dan penumpukan menu *navbar* pada layar *mobile* (`< 640px`). | Elemen teks di halaman Peta Regional terpotong di sisi kanan dan *header* memakan terlalu banyak tinggi layar. | Sedang | Menambahkan `min-width: 0` pada seluruh kontainer *grid*, membuat gulir horizontal khusus area peta SVG, serta menerapkan *sticky hamburger drawer* pada *navbar*. | PM & UI/UX Designer |
| **K-03** | Penggunaan dialog bawaan browser (`confirm`/`alert`) dan emoji bawaan OS membuat tampilan kurang seragam antarperangkat. | Kualitas visual UI/UX terlihat seperti bawaan browser dan tidak selaras dengan gaya *glassmorphism*. | Rendah | Membangun komponen *Custom Glass Modal* (`EkoModal`) dan mengganti seluruh emoji antarmuka dengan vektor **Inline SVG** bergaya Lucide. | UI/UX Designer & Front-End Dev 3 |
| **K-04** | Grafik donat pada Modul 4 bergantung pada CDN **Chart.js** sehingga tidak muncul jika dibuka dalam kondisi tanpa internet. | Grafik tidak ter-render pada pengujian *offline* murni, meski perhitungan angka dan *slider* tetap bekerja. | Rendah | Menambahkan pengecekan aman (`typeof Chart !== "undefined"`) di `js/apbn-simulator.js` agar aplikasi tidak *error*, serta mencantumkan catatan CDN di `README.md`. | PM & Front-End Dev 2 |

---

## 6. RENCANA KERJA MINGGU BERIKUTNYA

Fokus utama pada periode berikutnya (**Minggu ke-6 / Finalisasi**) adalah melakukan pengujian menyeluruh (*Quality Assurance*), publikasi kode ke GitHub, *deployment* aplikasi ke **GitHub Pages**, serta penyusunan materi presentasi akhir.

Rencana pekerjaan setiap anggota tim:

* **Project Manager (Muhammad Yasin):** Memimpin sesi evaluasi akhir proyek, melakukan verifikasi kelengkapan repositori GitHub (`push` akhir & aktivasi GitHub Pages), memfinalisasi dokumen laporan akhir, dan menyusun alur presentasi serta demo proyek.
* **UI/UX Designer (nurhafizah8788@gmail.com):** Melakukan *Visual Quality Assurance* menyeluruh pada Mode Gelap, Mode Terang, dan mode cetak PDF (`@media print`), serta mengambil tangkapan layar (*screenshot*) berkualitas tinggi untuk ditambahkan ke `README.md` dan *slide* presentasi.
* **Front-End Developer 1 (Rezki Suci):** Melakukan pengujian lintas browser (Chrome, Edge, Firefox) pada halaman Beranda, Dashboard, Kompas, dan Peta Regional serta memastikan tidak ada tautan rusak setelah *deploy* di GitHub Pages.
* **Front-End Developer 2 (irsyahasanah05@gmail.com):** Melakukan verifikasi akurasi perhitungan PPh 21, PPN, rasio UMP, batas defisit APBN -3% PDB, serta responsivitas grafik Chart.js pada berbagai ukuran layar ponsel.
* **Front-End Developer 3 (`[Nama Front-End Dev 3]`):** Melakukan pengujian jalur bercabang 12 kuartal Game Krisis (skenario menang & kolaps), menguji fungsi reset data via `EkoModal`, serta memastikan persistensi `localStorage` bebas *bug*.

**Target luaran minggu berikutnya** adalah aplikasi web **EkoPolis** aktif diakses publik melalui **GitHub Pages**, bebas dari *bug* fungsional maupun responsivitas, terdokumentasi utuh di GitHub, dan siap dipresentasikan.

---

## 7. PANDUAN ROADMAP TUGAS 6 MINGGU (REFERENSI TIM)

* **Minggu 1 – Inisiasi, Scope, dan Setup**
  * **PM:** Menentukan ruang lingkup ekosistem **EkoPolis**, alur integrasi 5 modul berbasis `localStorage`, *tech stack* (HTML5, CSS3, Vanilla JS, Chart.js), serta pembagian tugas tim.
  * **UI/UX:** Melakukan riset referensi desain *glassmorphism*, menyusun *moodboard*, palet warna *Dark/Light*, dan *user flow* lintas modul.
  * **Front-End:** Menyiapkan lingkungan pengembangan lokal, struktur folder proyek (`css/`, `data/`, `js/`), dan kerangka dasar pengelola state `EkoState`.
* **Minggu 2 – Desain Awal, Fondasi UI & Modul 1–2**
  * **PM:** Melakukan *review* arsitektur data lokal dan memantau progres implementasi modul pengumpul konteks pengguna.
  * **UI/UX:** Merancang antarmuka Dashboard, kuis Kompas Kebijakan, serta kartogram Peta Indikator Regional.
  * **Front-End:** Membangun fondasi navigasi, mesin kuis & `<canvas>` Modul 1 (Kompas), serta peta koroplet `<svg>` dan komparasi wilayah Modul 2 (Peta Regional).
* **Minggu 3 – Pengembangan Modul 3 & Migrasi Multi-Page**
  * **PM:** Mengoordinasikan transisi arsitektur dari *Single-Page* ke *Multi-Page* dan menyelaraskan standar tema Gelap/Terang.
  * **UI/UX:** Menyempurnakan *design system* berbasis CSS Custom Properties untuk Mode Gelap & Mode Terang.
  * **Front-End:** Membangun Modul 3 (Kalkulator Fiskal PPh 21/PPN yang terhubung ke data wilayah Modul 2) serta komponen *navbar* & *footer* global (`js/layout.js`).
* **Minggu 4 – Pengembangan Modul 4 (APBN) & Modul 5 (Game Krisis)**
  * **PM:** Memastikan keterhubungan rumus antar-modul (Kompas $\rightarrow$ APBN $\rightarrow$ Modal Awal Krisis) berjalan akurat.
  * **UI/UX:** Merancang tampilan *slider* sektor anggaran, visualisasi indikator makro, arena kartu keputusan krisis, dan panel rekam jejak keputusan.
  * **Front-End:** Mengimplementasikan Modul 4 (Simulator APBN + Chart.js + validasi UU) dan Modul 5 (Game Simulasi Krisis bercabang beserta debrief akhir).
* **Minggu 5 – Ekspansi Data, Landing Page, Polishing UI/UX & Responsivitas *(Minggu Berjalan)***
  * **PM:** Menyusun dokumentasi `.gitignore`, `README.md`, laporan kemajuan, dan mengawal perluasan skenario ekonomi-politik.
  * **UI/UX:** Merancang halaman Beranda (*Landing Page*), *Custom Glass Modal*, ikon vektor Inline SVG, dan perbaikan responsivitas penuh (*mobile drawer* & anti-*overflow*).
  * **Front-End:** Memperluas seluruh 5 dataset (20 kasus, 29 provinsi, 9 PTKP, 8 sektor APBN, 12 kuartal krisis), membangun Rapor Terpadu (PDF/JSON), serta menerapkan seluruh perbaikan UI/UX.
* **Minggu 6 – Debugging, QA, Deployment & Presentasi Akhir**
  * **PM:** Melakukan evaluasi akhir, memfinalisasi dokumentasi proyek, dan menyiapkan presentasi serta demo aplikasi.
  * **UI/UX:** Melakukan *Visual QA* lintas tema/perangkat dan menyiapkan aset *screenshot* untuk dokumentasi.
  * **Front-End:** Memperbaiki *bug* minor hasil pengujian, mengoptimalkan performa kode, dan melakukan *deployment* ke **GitHub Pages**.

---

## 8. LEMBAR PENGESAHAN LAPORAN

Laporan kemajuan proyek mingguan ini dibuat dengan sebenar-benarnya sebagai bukti transparansi dan akuntabilitas pengembangan sistem.

| Disusun Oleh: | Disetujui Oleh: |
| :--- | :--- |
| **Project Manager**<br><br><br><br>**Muhammad Yasin**<br>NIM/ID: `[Isi NIM/ID Kamu]` | **Dosen Pengampu / Pembimbing Proyek**<br><br><br><br>**Ahmad Muyassar Ibrahim**<br>NIDN/NIP: `0917089602` |