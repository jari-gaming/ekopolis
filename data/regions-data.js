// data/regions-data.js — Dataset Indikator Ekonomi Regional (29 Provinsi Nusantara)

const REGIONS_DATA = [
  // === SUMATRA (8 Provinsi) ===
  {
    id: "ID-AC", short: "ACEH", nama: "Aceh", pulau: "Sumatra",
    x: 14, y: 32,
    ump: 3685616, inflasi: 2.4, pengangguran: 5.7, pertumbuhan: 4.5,
    komoditas: "Kopi Gayo, Pertanian Padi, Perikanan & Migas",
    deskripsi: "Ekonomi ditopang sektor pertanian dan dana otonomi khusus dengan laju inflasi yang relatif terkendali."
  },
  {
    id: "ID-SU", short: "SUMUT", nama: "Sumatera Utara", pulau: "Sumatra",
    x: 46, y: 84,
    ump: 2992559, inflasi: 2.9, pengangguran: 5.6, pertumbuhan: 5.0,
    komoditas: "Kelapa Sawit, Karet, Perdagangan & Pelabuhan Belawan",
    deskripsi: "Pusat ekonomi utama Sumatra bagian utara dengan kontribusi besar dari perkebunan dan industri pengolahan."
  },
  {
    id: "ID-KR", short: "KEPRI", nama: "Kepulauan Riau", pulau: "Sumatra",
    x: 130, y: 84,
    ump: 3623654, inflasi: 2.6, pengangguran: 6.4, pertumbuhan: 5.3,
    komoditas: "Elektronik Ekspor, Galangan Kapal, Data Center & Pariwisata",
    deskripsi: "Kawasan perdagangan bebas Batam-Bintan berorientasi ekspor manufaktur teknologi dan pusat data regional."
  },
  {
    id: "ID-SB", short: "SUMBAR", nama: "Sumatera Barat", pulau: "Sumatra",
    x: 14, y: 136,
    ump: 2994193, inflasi: 2.8, pengangguran: 5.8, pertumbuhan: 4.7,
    komoditas: "Pertanian Pangan, UMKM Kuliner, Perdagangan & Pariwisata",
    deskripsi: "Didominasi sektor perdagangan, pertanian hortikultura, dan jaringan UMKM serta jasa logistik pesisir barat."
  },
  {
    id: "ID-RI", short: "RIAU", nama: "Riau", pulau: "Sumatra",
    x: 98, y: 136,
    ump: 3508776, inflasi: 2.7, pengangguran: 3.9, pertumbuhan: 4.2,
    komoditas: "Minyak & Gas, Kelapa Sawit, Pulp & Kertas",
    deskripsi: "Wilayah kaya sumber daya alam dengan tingkat pengangguran terbuka yang rendah di kawasan Sumatra."
  },
  {
    id: "ID-JA", short: "JAMBI", nama: "Jambi", pulau: "Sumatra",
    x: 182, y: 136,
    ump: 3234535, inflasi: 2.5, pengangguran: 4.4, pertumbuhan: 4.6,
    komoditas: "Kelapa Sawit, Karet, Batu Bara & Kayu Manis Kerinci",
    deskripsi: "Ekonomi berbasis komoditas perkebunan rakyat dan pertambangan dengan biaya hidup relatif moderat."
  },
  {
    id: "ID-SS", short: "SUMSEL", nama: "Sumatera Selatan", pulau: "Sumatra",
    x: 98, y: 188,
    ump: 3681571, inflasi: 2.6, pengangguran: 3.9, pertumbuhan: 5.1,
    komoditas: "Batu Bara, Karet, Sawit, Pupuk & Energi",
    deskripsi: "Lumbung energi dan industri petrokimia nasional di bagian selatan Sumatra dengan pertumbuhan stabil."
  },
  {
    id: "ID-LA", short: "LAMPUNG", nama: "Lampung", pulau: "Sumatra",
    x: 182, y: 188,
    ump: 2893070, inflasi: 2.9, pengangguran: 4.1, pertumbuhan: 4.8,
    komoditas: "Kopi Robusta, Singkong, Agroindustri Nanas & Logistik Selat Sunda",
    deskripsi: "Pintu gerbang logistik Sumatra-Jawa yang kuat pada agroindustri pengolahan dan ketahanan pangan."
  },

  // === JAWA (6 Provinsi) ===
  {
    id: "ID-BT", short: "BANTEN", nama: "Banten", pulau: "Jawa",
    x: 14, y: 270,
    ump: 2905119, inflasi: 2.5, pengangguran: 6.7, pertumbuhan: 4.9,
    komoditas: "Industri Baja, Petrokimia, Logistik Bandara & Manufaktur",
    deskripsi: "Koridor industri berat barat Pulau Jawa dengan arus barang internasional tinggi namun tantangan serapan kerja."
  },
  {
    id: "ID-JK", short: "DKI", nama: "DKI Jakarta", pulau: "Jawa",
    x: 98, y: 270,
    ump: 5396761, inflasi: 2.2, pengangguran: 6.2, pertumbuhan: 4.9,
    komoditas: "Jasa Keuangan, Perdagangan, Ekonomi Digital & Korporasi",
    deskripsi: "Pusat keuangan nasional dengan UMP tertinggi dan perputaran sektor jasa serta pasar modal terbesar."
  },
  {
    id: "ID-JB", short: "JABAR", nama: "Jawa Barat", pulau: "Jawa",
    x: 182, y: 270,
    ump: 2191232, inflasi: 2.5, pengangguran: 6.8, pertumbuhan: 5.0,
    komoditas: "Manufaktur Otomotif, Elektronik, Tekstil & Industri Kreatif",
    deskripsi: "Basis industri manufaktur terbesar nasional; UMP rendah karena disparitas upah kabupaten/kota industri."
  },
  {
    id: "ID-JT", short: "JATENG", nama: "Jawa Tengah", pulau: "Jawa",
    x: 266, y: 270,
    ump: 2169349, inflasi: 2.3, pengangguran: 4.8, pertumbuhan: 5.0,
    komoditas: "Industri Padat Karya, Pertanian, Furnitur & Kawasan Industri",
    deskripsi: "Daya tarik utama relokasi pabrik padat karya berkat biaya tenaga kerja kompetitif dan inflasi rendah."
  },
  {
    id: "ID-YO", short: "DIY", nama: "DI Yogyakarta", pulau: "Jawa",
    x: 350, y: 270,
    ump: 2264080, inflasi: 2.4, pengangguran: 3.5, pertumbuhan: 5.1,
    komoditas: "Pendidikan Tinggi, Pariwisata Budaya, Teknologi & Ekonomi Kreatif",
    deskripsi: "Ekonomi jasa pendidikan dan pariwisata dengan pengangguran rendah, tetapi disparitas upah terhadap harga hunian cukup terasa."
  },
  {
    id: "ID-JI", short: "JATIM", nama: "Jawa Timur", pulau: "Jawa",
    x: 434, y: 270,
    ump: 2305985, inflasi: 2.4, pengangguran: 4.2, pertumbuhan: 5.1,
    komoditas: "Industri Makanan-Minuman, Logistik Laut & Agroindustri",
    deskripsi: "Gerbang logistik utama menuju Kawasan Timur Indonesia dengan struktur manufaktur dan perdagangan kuat."
  },

  // === BALI & NUSA TENGGARA (3 Provinsi) ===
  {
    id: "ID-BA", short: "BALI", nama: "Bali", pulau: "Bali & Nusra",
    x: 534, y: 270,
    ump: 2996561, inflasi: 3.1, pengangguran: 1.9, pertumbuhan: 5.5,
    komoditas: "Pariwisata Internasional, Ekonomi Kreatif, Perhotelan & Kerajinan",
    deskripsi: "Tingkat pengangguran terendah nasional yang didorong tingginya perputaran sektor pariwisata global."
  },
  {
    id: "ID-NB", short: "NTB", nama: "Nusa Tenggara Barat", pulau: "Bali & Nusra",
    x: 618, y: 270,
    ump: 2602931, inflasi: 3.0, pengangguran: 2.8, pertumbuhan: 5.4,
    komoditas: "Pertambangan Tembaga-Emas, Pariwisata Mandalika & Jagung",
    deskripsi: "Kombinasi ekspor konsentrat mineral dan pariwisata olahraga dengan tingkat penyerapan tenaga kerja tinggi."
  },
  {
    id: "ID-NT", short: "NTT", nama: "Nusa Tenggara Timur", pulau: "Bali & Nusra",
    x: 702, y: 270,
    ump: 2328969, inflasi: 3.3, pengangguran: 3.1, pertumbuhan: 3.8,
    komoditas: "Peternakan, Pariwisata Labuan Bajo, Garam & Energi Surya",
    deskripsi: "Potensi besar ekowisata, energi terbarukan, dan peternakan, namun masih menghadapi tantangan biaya logistik antarpulau."
  },

  // === KALIMANTAN (4 Provinsi) ===
  {
    id: "ID-KB", short: "KALBAR", nama: "Kalimantan Barat", pulau: "Kalimantan",
    x: 290, y: 96,
    ump: 2878286, inflasi: 2.6, pengangguran: 4.9, pertumbuhan: 4.8,
    komoditas: "Hilirisasi Bauksit, Kelapa Sawit & Perdagangan Lintas Batas",
    deskripsi: "Penggerak utama hilirisasi bauksit serta perdagangan perbatasan darat di bagian barat Kalimantan."
  },
  {
    id: "ID-KI", short: "KALTIM", nama: "Kalimantan Timur", pulau: "Kalimantan",
    x: 374, y: 96,
    ump: 3579313, inflasi: 2.8, pengangguran: 5.1, pertumbuhan: 6.2,
    komoditas: "Batu Bara, Migas, Konstruksi & Petrokimia",
    deskripsi: "Pertumbuhan ekonomi tinggi yang dipicu aktivitas pertambangan, energi, dan pembangunan infrastruktur wilayah."
  },
  {
    id: "ID-KT", short: "KALTENG", nama: "Kalimantan Tengah", pulau: "Kalimantan",
    x: 290, y: 148,
    ump: 3473621, inflasi: 2.7, pengangguran: 4.0, pertumbuhan: 4.7,
    komoditas: "Kelapa Sawit, Batu Bara, Kehutanan & Ketahanan Pangan",
    deskripsi: "Provinsi agraris-ekstraktif dengan pengangguran terkendali dan potensi pengembangan ekonomi karbon hutan."
  },
  {
    id: "ID-KS", short: "KALSEL", nama: "Kalimantan Selatan", pulau: "Kalimantan",
    x: 374, y: 148,
    ump: 3496195, inflasi: 2.8, pengangguran: 4.2, pertumbuhan: 4.9,
    komoditas: "Batu Bara, Perkebunan Sawit, Logistik Sungai & Perdagangan",
    deskripsi: "Simpul logistik selatan Kalimantan yang tengah mendorong diversifikasi dari tambang ke industri pengolahan."
  },

  // === SULAWESI (4 Provinsi) ===
  {
    id: "ID-ST", short: "SULTENG", nama: "Sulawesi Tengah", pulau: "Sulawesi",
    x: 486, y: 78,
    ump: 2915000, inflasi: 3.1, pengangguran: 3.1, pertumbuhan: 9.8,
    komoditas: "Smelter Nikel, Gas Alam, Kakao & Logistik Industri",
    deskripsi: "Salah satu provinsi dengan laju pertumbuhan ekonomi tertinggi nasional berkat masifnya hilirisasi nikel."
  },
  {
    id: "ID-SA", short: "SULUT", nama: "Sulawesi Utara", pulau: "Sulawesi",
    x: 570, y: 78,
    ump: 3775425, inflasi: 3.0, pengangguran: 5.9, pertumbuhan: 5.4,
    komoditas: "Perikanan Laut, Kelapa, Pariwisata & Pelabuhan Bitung",
    deskripsi: "Simpul ekspor perikanan dan gerbang perdagangan Pasifik dengan UMP tertinggi di Pulau Sulawesi."
  },
  {
    id: "ID-SN", short: "SULSEL", nama: "Sulawesi Selatan", pulau: "Sulawesi",
    x: 486, y: 130,
    ump: 3657527, inflasi: 2.8, pengangguran: 4.3, pertumbuhan: 5.1,
    komoditas: "Pertanian Padi, Kakao, Rumput Laut, Nikel & Jasa Logistik",
    deskripsi: "Hub perdagangan, logistik, dan pendidikan utama Kawasan Timur Indonesia dengan basis pangan serta komoditas unggulan."
  },
  {
    id: "ID-SG", short: "SULTRA", nama: "Sulawesi Tenggara", pulau: "Sulawesi",
    x: 570, y: 130,
    ump: 3073551, inflasi: 2.9, pengangguran: 3.2, pertumbuhan: 5.5,
    komoditas: "Nikel, Aspal Buton, Perikanan Tangkap & Pariwisata Wakatobi",
    deskripsi: "Basis cadangan nikel dan aspal nasional dengan serapan tenaga kerja sektor tambang dan kelautan yang kuat."
  },

  // === MALUKU & PAPUA (4 Provinsi) ===
  {
    id: "ID-MU", short: "MALUT", nama: "Maluku Utara", pulau: "Maluku & Papua",
    x: 680, y: 144,
    ump: 3408000, inflasi: 3.3, pengangguran: 4.1, pertumbuhan: 12.4,
    komoditas: "Hilirisasi Nikel Baterai EV, Rempah Pala & Perikanan",
    deskripsi: "Pusat pertumbuhan tercepat nasional yang digerakkan ekosistem industri baterai kendaraan listrik dan smelter."
  },
  {
    id: "ID-PB", short: "PAPBAR", nama: "Papua Barat", pulau: "Maluku & Papua",
    x: 764, y: 144,
    ump: 3615000, inflasi: 3.4, pengangguran: 4.2, pertumbuhan: 5.1,
    komoditas: "Gas Alam Cair (LNG), Ekowisata Raja Ampat & Perikanan",
    deskripsi: "Ditopang industri energi LNG dan pariwisata bahari kelas dunia dengan indeks kemahalan logistik cukup tinggi."
  },
  {
    id: "ID-MA", short: "MALUKU", nama: "Maluku", pulau: "Maluku & Papua",
    x: 680, y: 196,
    ump: 3141700, inflasi: 3.5, pengangguran: 6.0, pertumbuhan: 5.2,
    komoditas: "Perikanan Tangkap, Rempah (Cengkih & Pala) & Kelautan",
    deskripsi: "Wilayah kepulauan kaya sumber daya laut; harga kebutuhan pokok sensitif terhadap kelancaran distribusi tol laut."
  },
  {
    id: "ID-PA", short: "PAPUA", nama: "Papua", pulau: "Maluku & Papua",
    x: 764, y: 196,
    ump: 4285850, inflasi: 3.9, pengangguran: 6.4, pertumbuhan: 5.6,
    komoditas: "Pertambangan, Jasa Konstruksi, Sagu & Perikanan",
    deskripsi: "UMP tinggi menyesuaikan indeks kemahalan geografis dan biaya distribusi logistik wilayah timur Indonesia."
  }
];