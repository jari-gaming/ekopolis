# EkoPolis — Laboratorium Interaktif Ekonomi & Kebijakan Publik

**EkoPolis** adalah aplikasi web edukatif berbasis sisi klien (*client-side*) yang menggabungkan lima modul simulasi ekonomi dan kebijakan publik ke dalam satu ekosistem data terhubung. Tanpa *backend* maupun database eksternal, seluruh interaksi pengguna di satu modul tersimpan otomatis melalui `localStorage` dan menjadi konteks maupun modal awal bagi simulasi di modul berikutnya—membawa pengguna dari skala dompet pribadi, konteks daerah, hingga pengambilan keputusan makroekonomi negara.

---

## Fitur Utama & Ekosistem Terhubung

| Modul | Halaman | Fokus & Cakupan | Koneksi Data (`EkoState`) |
| :--- | :--- | :--- | :--- |
| **Dashboard & Rapor** | `index.html` | Ringkasan progres 5 modul, tombol navigasi langkah pintar, serta **Rapor Kebijakan Terpadu** (*Executive Policy Brief*). | Membaca seluruh state lintas modul; mendukung **Salin Ringkasan**, **Ekspor JSON**, dan **Cetak / Simpan PDF**. |
| **1. Kompas Kebijakan** | `compass.html` | **20 studi kasus** ekonomi-politik (subsidi, pajak progresif, otonomi daerah, pajak karbon, AI/pekerja *gig*, hilirisasi, hingga keamanan siber) dengan pemetaan kuadran `<canvas>`. | Menyimpan profil arketipe dan koordinat sumbu **X** (*Intervensi vs Pasar Bebas*) serta **Y** (*Desentralisasi vs Sentralisasi*) untuk diuji konsistensinya di Modul 4. |
| **2. Peta Indikator Regional** | `heatmap.html` | Peta kartogram koroplet `<svg>` **29 provinsi Nusantara** dengan 4 filter indikator (*UMP, Inflasi, Pengangguran, Pertumbuhan*) serta komparasi langsung 2 provinsi. | Menyimpan **Wilayah Domisili** (UMP & laju inflasi daerah) sebagai acuan otomatis pada Modul 3. |
| **3. Kalkulator Fiskal Pribadi** | `calculator.html` | Simulasi progresif **PPh 21 (UU HPP)**, **9 status PTKP**, perubahan PPN, harga BBM/energi + efek rambatan pangan, sensitivitas bunga KPR, **8 preset kebijakan**, dan riwayat 4 skenario tersimpan. | Otomatis menarik acuan UMP dan inflasi wilayah dari Modul 2, lalu menyimpan dampak arus kas bulanan ke Dashboard. |
| **4. Simulator Menteri Keuangan (APBN)** | `apbn.html` | Pengelolaan belanja negara dari pendapatan Rp3.300 T (PDB Rp24.000 T) pada **8 sektor strategis**, **8 preset postur APBN**, validasi amanat UU (Pendidikan min. 20%, Kesehatan min. 10%, TKD min. 15%, Defisit maks. -3,0% PDB), dan grafik donat **Chart.js**. | Mengukur tingkat keselarasan anggaran terhadap profil Modul 1 dan menghasilkan **4 skor ketahanan makro** sebagai modal awal Modul 5. |
| **5. Game Simulasi Krisis Ekonomi** | `crisis.html` | Permainan strategi pohon keputusan (*decision tree*) selama **12 Kuartal (3 Tahun)** berisi **24 skenario bercabang** dan **3 jalur *ending*** (Ekonomi Hijau, Jangkar Fiskal, Pemulihan Inklusif) lengkap dengan *hover preview* dampak dan log keputusan. | Mewarisi 4 skor makro (*Cadangan Devisa, Kepercayaan Investor, Daya Beli Rakyat, Stabilitas Kurs*) dari Modul 4 dan mencatat rekor ketahanan ke Dashboard. |

---

## Sorotan Antarmuka & Pengalaman Pengguna (UI/UX)

- **Arsitektur Multi-Page Modular:** Setiap modul memiliki halaman HTML dan skrip terpisah dengan *navbar* serta *footer* terpusat melalui `js/layout.js`.
- **Mode Gelap & Mode Terang (*Dark/Light Glass*):** Pergantian tema halus berbasis CSS Custom Properties dengan skrip anti-kedip (*anti-flicker*) lintas halaman. Seluruh visualisasi (`<canvas>`, `<svg>`, dan **Chart.js**) ikut menyesuaikan warna secara otomatis.
- **Responsif Penuh (*Mobile-First Friendly*):** Dilengkapi *sticky hamburger drawer navbar* dengan titik indikator progres modul, *slider* kustom, kontainer peta SVG geser horizontal, dan posisi legenda Chart.js adaptif.
- **Mode Cetak Bersih (`@media print`):** Rapor kebijakan di Dashboard dapat langsung dicetak atau disimpan sebagai PDF dengan tata letak terang dan rapi.

---

## Teknologi yang Digunakan

- **HTML5** (Semantik, Canvas API, Inline SVG)
- **CSS3** (Custom Properties, Glassmorphism, CSS Grid & Flexbox, Media Queries & Print Styling)
- **Vanilla JavaScript (ES6+)** (Modular IIFE State Management, Custom Events, DOM Manipulation)
- **Chart.js** (Visualisasi proporsi belanja APBN via CDN)
- **Web Storage API (`localStorage`)** (Persistensi state lintas halaman tanpa database)

---

## Struktur Folder

```text
EkoPolis/
├── index.html              # Dashboard Utama & Rapor Kebijakan Terpadu
├── compass.html            # Modul 1: Kompas Kebijakan & Kecocokan Isu
├── heatmap.html            # Modul 2: Peta Indikator Ekonomi Regional
├── calculator.html         # Modul 3: Kalkulator Dampak Kebijakan Fiskal
├── apbn.html               # Modul 4: Simulator Menteri Keuangan (APBN)
├── crisis.html             # Modul 5: Game Simulasi Krisis Ekonomi
├── .gitignore
├── README.md
├── css/
│   ├── style.css           # Token tema gelap/terang, layout global, navbar, footer & print
│   └── components.css      # Styling komponen khusus 5 modul & custom controls
├── data/
│   ├── apbn-config.js      # Konfigurasi 8 sektor APBN & 8 preset postur fiskal
│   ├── compass-data.js     # 20 studi kasus kebijakan & 5 profil arketipe
│   ├── crisis-cards.js     # 24 skenario krisis bercabang (12 kuartal, 3 ending)
│   ├── regions-data.js     # Dataset 29 provinsi Nusantara & koordinat SVG
│   └── tax-rules.js        # Lapisan PPh 21, 9 PTKP, & 8 skenario fiskal
└── js/
    ├── state.js            # Pengelola global localStorage (EkoState)
    ├── layout.js           # Komponen navbar global, drawer mobile, tema, footer & toast
    ├── dashboard.js        # Sinkronisasi progres, CTA pintar, & ekspor/cetak rapor
    ├── compass.js          # Mesin kuis & visualisasi koordinat <canvas>
    ├── heatmap.js          # Peta koroplet SVG & fitur bandingkan 2 daerah
    ├── calculator.js       # Mesin hitung PPh 21, PPN, energi, bunga & riwayat lokal
    ├── apbn-simulator.js   # Logika slider APBN, validasi UU, Chart.js & cek ideologi
    └── crisis-game.js      # State machine permainan krisis & debrief akhir
```

---

## Cara Menjalankan Secara Lokal

Karena seluruh aset berjalan murni di sisi klien tanpa proses *build*, proyek ini dapat langsung dijalankan dengan dua cara:

1. **Langsung di Browser:**
   - Clone atau unduh repositori ini:
     ```bash
     git clone https://github.com/<username-kamu>/EkoPolis.git
     cd EkoPolis
     ```
   - Buka file `index.html` langsung di browser modern (Chrome, Edge, Firefox, atau Safari).

2. **Menggunakan Live Server (Direkomendasikan untuk Pengembangan):**
   - Buka folder `EkoPolis` di **Visual Studio Code**.
   - Klik kanan `index.html` lalu pilih **Open with Live Server**.

*(Catatan: Koneksi internet hanya dibutuhkan untuk memuat pustaka **Chart.js** via CDN pada halaman `apbn.html`.)*

---

## Deploy ke GitHub Pages

1. Unggah seluruh isi folder `EkoPolis` ke repositori GitHub.
2. Masuk ke tab **Settings** $\rightarrow$ **Pages** pada repositori.
3. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu beberapa saat hingga tautan publik (`https://<username>.github.io/EkoPolis/`) aktif.

---

## Catatan & Penyangkalan

Seluruh angka indikator regional, parameter perpajakan, postur APBN, serta skenario krisis di dalam **EkoPolis** merupakan **model simulasi edukatif** untuk membantu memahami keterkaitan kebijakan ekonomi dan politik secara interaktif, bukan kalkulator pajak resmi maupun rekomendasi finansial.