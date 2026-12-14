// data/crisis-cards.js — Pohon Keputusan Krisis Ekonomi (12 Kuartal / 3 Tahun, 24 Skenario Bercabang)

const CRISIS_DATA = {
  totalQuarters: 12,
  startCardId: "q1_fed_shock",

  collapseReasons: {
    cadanganDevisa: {
      shortStatus: "Kolaps (Devisa Habis)",
      title: "Cadangan Devisa Mengering",
      desc: "Negara kehilangan kemampuan membiayai impor pangan, energi, dan pembayaran utang luar negeri jatuh tempo. Otoritas terpaksa meminta bantuan darurat lembaga internasional dengan syarat pengetatan ketat."
    },
    kepercayaanInvestor: {
      shortStatus: "Kolaps (Gagal Bayar)",
      title: "Pelarian Modal & Krisis Utang",
      desc: "Imbal hasil obligasi negara melonjak tajam akibat runtuhnya kepercayaan pasar. Lelang surat utang gagal terserap dan investasi domestik maupun asing terhenti total."
    },
    dayaBeli: {
      shortStatus: "Kolaps (Krisis Sosial)",
      title: "Daya Beli Runtuh & Gejolak Sosial",
      desc: "Lonjakan biaya hidup memicu kontraksi konsumsi rumah tangga dan gelombang protes luas di berbagai daerah. Roda ekonomi riil dan UMKM lumpuh."
    },
    stabilitasKurs: {
      shortStatus: "Kolaps (Hiperinflasi)",
      title: "Krisis Nilai Tukar Akut",
      desc: "Depresiasi mata uang tak terkendali membuat harga barang impor dan bahan baku industri meledak dalam hitungan pekan, memicu spiral hiperinflasi."
    }
  },

  cards: {
    // === TAHUN 1 (Q1–Q4) ===
    q1_fed_shock: {
      category: "Guncangan Global • T1 Q1",
      title: "Bank Sentral Global Kerek Suku Bunga Agresif",
      story: "Lonjakan suku bunga global memicu arus keluar modal dari negara berkembang. Nilai tukar domestik melemah 7% dalam dua pekan, membuat pelaku industri manufaktur panik.",
      advisor: "Menahan kurs pakai devisa melindungi kredit domestik, tetapi menguras kas valas. Menaikkan suku bunga menenangkan pasar namun menekan cicilan warga.",
      optionA: {
        label: "Intervensi Langsung Pakai Cadangan Devisa",
        desc: "Jual dolar di pasar spot untuk meredam gejolak kurs tanpa menaikkan bunga kredit domestik.",
        effects: { cadanganDevisa: -14, kepercayaanInvestor: 4, dayaBeli: 4, stabilitasKurs: 12 },
        consequence: "Kurs sementara terkendali berkat intervensi valas, namun pasar mulai menyoroti menipisnya cadangan devisa.",
        nextId: "q2_reserve_drain"
      },
      optionB: {
        label: "Naikkan Suku Bunga Acuan +100 bps",
        desc: "Tarik minat investor global dengan imbal hasil tinggi meski cicilan KPR dan kredit UMKM ikut naik.",
        effects: { cadanganDevisa: 6, kepercayaanInvestor: 12, dayaBeli: -12, stabilitasKurs: 10 },
        consequence: "Investor asing kembali masuk ke surat utang, tetapi sektor properti dan kredit usaha langsung mengerem.",
        nextId: "q2_credit_crunch"
      }
    },

    q2_reserve_drain: {
      category: "Tekanan Valas • T1 Q2",
      title: "Spekulan Menguji Ketahanan Cadangan Devisa",
      story: "Mengetahui devisa terkuras di kuartal lalu, pelaku pasar global berspekulasi mata uang akan kembali jatuh. Importir bahan baku mulai menimbun dolar lebih awal.",
      advisor: "Kontrol devisa ekspor memulihkan cadangan dengan cepat, tetapi sering dinilai kurang ramah oleh investor portofolio.",
      optionA: {
        label: "Wajibkan Devisa Hasil Ekspor Parkir di Dalam Negeri",
        desc: "Aturan ketat agar eksportir SDA menyimpan 50% devisa di bank domestik selama 6 bulan.",
        effects: { cadanganDevisa: 16, kepercayaanInvestor: -10, dayaBeli: 0, stabilitasKurs: 8 },
        consequence: "Pasokan dolar di perbankan domestik menguat signifikan, walau sebagian investor mengeluhkan pembatasan arus modal.",
        nextId: "q3_food_el_nino"
      },
      optionB: {
        label: "Terbitkan Obligasi Valas & Buka Insentif Ekspor",
        desc: "Tambah pasokan dolar lewat penerbitan surat utang global yang ramah pasar.",
        effects: { cadanganDevisa: 10, kepercayaanInvestor: 8, dayaBeli: -4, stabilitasKurs: -8 },
        consequence: "Sentimen pasar tetap terjaga, tetapi beban bunga utang luar negeri dan volatilitas kurs masih membayangi.",
        nextId: "q3_oil_spike"
      }
    },

    q2_credit_crunch: {
      category: "Sektor Riil • T1 Q2",
      title: "Kredit UMKM & Manufaktur Melambat Tajam",
      story: "Dampak kenaikan suku bunga kuartal lalu mulai terasa: kredit macet UMKM meningkat dan beberapa pabrik tekstil mengurangi jam kerja buruh.",
      advisor: "Relaksasi fiskal membantu pekerja dan UMKM bertahan, tetapi akan menambah tekanan terhadap persepsi disiplin fiskal.",
      optionA: {
        label: "Kucurkan Subsidi Bunga UMKM & Insentif PPh",
        desc: "Tahan gelombang PHK dengan menanggung sebagian bunga kredit produktif dari kas negara.",
        effects: { cadanganDevisa: -6, kepercayaanInvestor: -8, dayaBeli: 14, stabilitasKurs: -4 },
        consequence: "Daya beli kelas pekerja tertolong dan UMKM kembali bergerak, namun analis pasar mencemaskan pelebaran defisit.",
        nextId: "q3_food_el_nino"
      },
      optionB: {
        label: "Pertahankan Kebijakan Ketat demi Stabilitas Makro",
        desc: "Biarkan efisiensi pasar menyaring perusahaan tidak sehat sambil fokus menjaga inflasi rendah.",
        effects: { cadanganDevisa: 6, kepercayaanInvestor: 10, dayaBeli: -12, stabilitasKurs: 6 },
        consequence: "Stabilitas makro dipuji lembaga keuangan internasional, sementara konsumsi rumah tangga melemah.",
        nextId: "q3_oil_spike"
      }
    },

    q3_food_el_nino: {
      category: "Krisis Pangan • T1 Q3",
      title: "Kemarau Panjang Memukul Panen Beras Nasional",
      story: "El Nino menunda masa panen di lumbung padi utama. Harga beras dan bumbu dapur naik 18% dalam sebulan, menggerus kantong rumah tangga berpenghasilan rendah.",
      advisor: "Impor cepat menurunkan harga di pasar, tetapi menghabiskan devisa dan memicu protes dari kelompok petani lokal.",
      optionA: {
        label: "Buka Keran Impor Beras Cepat & Operasi Pasar",
        desc: "Datangkan pasokan pangan segera untuk memukul balik harga ritel sebelum inflasi meluas.",
        effects: { cadanganDevisa: -12, kepercayaanInvestor: 4, dayaBeli: 12, stabilitasKurs: -6 },
        consequence: "Harga beras mulai melandai di kota-kota besar, tetapi serapan impor membebani neraca perdagangan.",
        nextId: "q4_import_backlash"
      },
      optionB: {
        label: "Salurkan Bansos Tunai & Prioritaskan Serapan Lokal",
        desc: "Hindari impor besar-besaran; lindungi keluarga rentan dengan bantuan tunai langsung.",
        effects: { cadanganDevisa: 4, kepercayaanInvestor: -10, dayaBeli: 6, stabilitasKurs: -4 },
        consequence: "Petani lokal mendukung kebijakan ini, tetapi belanja bansos tambahan memperketat ruang APBN.",
        nextId: "q4_subsidy_pressure"
      }
    },

    q3_oil_spike: {
      category: "Krisis Energi • T1 Q3",
      title: "Konflik Geopolitik: Minyak Dunia Tembus $115/Barel",
      story: "Gangguan jalur pelayaran global melambungkan harga minyak mentah. Biaya impor BBM bersubsidi melonjak hampir dua kali lipat dari asumsi APBN.",
      advisor: "Menahan harga BBM menjaga inflasi tetap jinak, tetapi menguras devisa dan kepercayaan pasar obligasi dengan cepat.",
      optionA: {
        label: "Tahan Harga BBM & Tambah Kompensasi Energi",
        desc: "Negara menanggung seluruh selisih kenaikan harga minyak agar ongkos logistik tidak melonjak.",
        effects: { cadanganDevisa: -14, kepercayaanInvestor: -12, dayaBeli: 14, stabilitasKurs: -6 },
        consequence: "Masyarakat lega harga BBM tidak naik, namun pembengkakan subsidi energi langsung memicu alarm pasar keuangan.",
        nextId: "q4_subsidy_pressure"
      },
      optionB: {
        label: "Sesuaikan Harga BBM + Alihkan ke BLT Energi",
        desc: "Naikkan harga BBM sebesar 20% untuk menghemat fiskal, dibarengi kompensasi tunai terbatas.",
        effects: { cadanganDevisa: 12, kepercayaanInvestor: 12, dayaBeli: -14, stabilitasKurs: 6 },
        consequence: "Ruang fiskal terselamatkan dan pasar merespons positif, tetapi tarif angkutan dan harga pangan ikut terkerek.",
        nextId: "q4_import_backlash"
      }
    },

    q4_subsidy_pressure: {
      category: "Tekanan APBN • T1 Q4",
      title: "Defisit Akhir Tahun Mendekati Garis Merah",
      story: "Beban subsidi dan bansos sepanjang tahun pertama mendorong proyeksi defisit mendekati batas maksimal undang-undang. Pasar obligasi menuntut kejelasan pembiayaan.",
      advisor: "Memangkas belanja kementerian menunjukkan disiplin kuat, sedangkan menaikkan pajak konsumsi memberi penerimaan instan namun menekan daya beli.",
      optionA: {
        label: "Pemangkasan Belanja Birokrasi & Tunda Proyek Non-Prioritas",
        desc: "Efisiensi ketat pada perjalanan dinas dan proyek mercusuar tanpa menaikkan tarif pajak baru.",
        effects: { cadanganDevisa: 8, kepercayaanInvestor: 14, dayaBeli: -4, stabilitasKurs: 8 },
        consequence: "Disiplin anggaran memulihkan kredibilitas fiskal di mata investor, walau proyek konstruksi daerah melambat.",
        nextId: "q5_bond_selloff"
      },
      optionB: {
        label: "Naikkan Tarif PPN & Pajak Barang Mewah",
        desc: "Kejar target penerimaan negara secara cepat untuk menutup lubang anggaran subsidi.",
        effects: { cadanganDevisa: 10, kepercayaanInvestor: 6, dayaBeli: -14, stabilitasKurs: 4 },
        consequence: "Kas negara tertolong di akhir tahun, tetapi kelompok kelas menengah mengeluhkan menyusutnya daya beli.",
        nextId: "q5_social_unrest"
      }
    },

    q4_import_backlash: {
      category: "Politik Ekonomi • T1 Q4",
      title: "Aksi Protes Petani & Pelaku Industri Domestik",
      story: "Kombinasi biaya logistik dan serbuan barang impor memicu unjuk rasa asosiasi petani serta serikat pekerja di beberapa pusat industri utama.",
      advisor: "Proteksi tarif meredakan gejolak dalam negeri, tetapi bisa memicu retaliasi dagang dan kekhawatiran investor global.",
      optionA: {
        label: "Terapkan Tarif Pengaman Impor & Kuota Proteksi",
        desc: "Lindungi produsen lokal dan tenangkan publik dengan membatasi masuknya produk asing kompetitor.",
        effects: { cadanganDevisa: 6, kepercayaanInvestor: -12, dayaBeli: 10, stabilitasKurs: -4 },
        consequence: "Tekanan politik mereda dan pabrik lokal bernapas lega, namun mitra dagang mengancam meninjau ulang kesepakatan ekspor.",
        nextId: "q5_bond_selloff"
      },
      optionB: {
        label: "Buka Dialog Tripartit & Beri Insentif Produktivitas",
        desc: "Hindari proteksionisme; bantu industri lokal lewat keringanan listrik pabrik dan pelatihan vokasi.",
        effects: { cadanganDevisa: -8, kepercayaanInvestor: 10, dayaBeli: 6, stabilitasKurs: 4 },
        consequence: "Iklim perdagangan bebas tetap dihormati pasar, walau sebagian serikat pekerja menilai solusi ini terlalu lambat.",
        nextId: "q5_social_unrest"
      }
    },

    // === TAHUN 2 (Q5–Q8) ===
    q5_bond_selloff: {
      category: "Pasar Modal • T2 Q1",
      title: "Lembaga Pemeringkat Tempatkan Outlook Utang ke Negatif",
      story: "Ketidakpastian global membuat lembaga rating mempertimbangkan penurunan peringkat kredit negara. Investor asing mulai melepas obligasi pemerintah secara bertahap.",
      advisor: "Transparansi fiskal menenangkan pasar jangka menengah, sementara intervensi bank sentral memberi efek cepat tapi berisiko pada kurs.",
      optionA: {
        label: "Umumkan Peta Jalan Konsolidasi Fiskal & Reformasi BUMN",
        desc: "Sampaikan komitmen penurunan defisit bertahap dan audit terbuka proyek strategis.",
        effects: { cadanganDevisa: 4, kepercayaanInvestor: 14, dayaBeli: -6, stabilitasKurs: 8 },
        consequence: "Lembaga rating menahan penurunan peringkat; arus keluar dana asing mulai melambat.",
        nextId: "q6_export_slump"
      },
      optionB: {
        label: "Aktifkan Pembelian Obligasi oleh Bank Sentral",
        desc: "Redam lonjakan bunga utang dengan menyerap obligasi yang dilepas pasar secara domestik.",
        effects: { cadanganDevisa: 6, kepercayaanInvestor: -10, dayaBeli: 8, stabilitasKurs: -12 },
        consequence: "Biaya utang jangka pendek terkendali, namun kekhawatiran atas independensi moneter menekan nilai tukar.",
        nextId: "q6_bank_liquidity"
      }
    },

    q5_social_unrest: {
      category: "Ketenagakerjaan • T2 Q1",
      title: "Gelombang Tuntutan Kenaikan Upah Minimum 15%",
      story: "Tekanan biaya hidup tahun lalu mendorong aliansi buruh menuntut lonjakan UMP secara nasional. Asosiasi pengusaha memperingatkan potensi relokasi pabrik bila disetujui penuh.",
      advisor: "Menyetujui tuntutan penuh mengerek konsumsi jangka pendek tetapi menekan investasi manufaktur; formula moderat mencari jalan tengah.",
      optionA: {
        label: "Tetapkan Kenaikan Moderat + Subsidi Transportasi Pekerja",
        desc: "Naikkan UMP sesuai inflasi + pertumbuhan, lalu bantu buruh lewat tarif angkutan umum murah.",
        effects: { cadanganDevisa: -6, kepercayaanInvestor: 8, dayaBeli: 8, stabilitasKurs: 4 },
        consequence: "Kompromi berjalan cukup mulus: gelombang mogok berhasil dicegah tanpa memicu hengkangnya pabrik besar.",
        nextId: "q6_export_slump"
      },
      optionB: {
        label: "Kabulkan Tuntutan Kenaikan Upah Tinggi",
        desc: "Prioritaskan pemulihan daya beli pekerja secara langsung agar konsumsi domestik melesat.",
        effects: { cadanganDevisa: -4, kepercayaanInvestor: -14, dayaBeli: 16, stabilitasKurs: -6 },
        consequence: "Penjualan ritel langsung bergairah, tetapi beberapa investor manufaktur padat karya menunda ekspansi.",
        nextId: "q6_bank_liquidity"
      }
    },

    q6_export_slump: {
      category: "Perdagangan • T2 Q2",
      title: "Permintaan Ekspor Komoditas Utama Merosot",
      story: "Perlambatan ekonomi mitra dagang utama membuat harga batu bara, sawit, dan nikel turun 25%. Surplus neraca dagang menyusut drastis.",
      advisor: "Diversifikasi pasar menyelamatkan arus devisa segera, sedangkan hilirisasi domestik memperkuat struktur industri meski butuh modal awal.",
      optionA: {
        label: "Pangkas Bea Keluar & Percepat Perjanjian Dagang Baru",
        desc: "Jaga volume ekspor tetap kompetitif ke pasar alternatif di Asia Selatan dan Timur Tengah.",
        effects: { cadanganDevisa: 12, kepercayaanInvestor: 8, dayaBeli: -4, stabilitasKurs: 8 },
        consequence: "Volume ekspor pulih lebih cepat dari perkiraan, membantu menopang cadangan devisa negara.",
        nextId: "q7_carbon_tariff"
      },
      optionB: {
        label: "Dorong Belanja Domestik & Proyek Hilirisasi Lokal",
        desc: "Kurangi ketergantungan ekspor mentah dengan menyalurkan pembiayaan ke pabrik pengolahan dalam negeri.",
        effects: { cadanganDevisa: -10, kepercayaanInvestor: 6, dayaBeli: 10, stabilitasKurs: -6 },
        consequence: "Lapangan kerja sektor pengolahan tumbuh, meski devisa masih tertekan selama masa konstruksi pabrik.",
        nextId: "q7_cyber_banking"
      }
    },

    q6_bank_liquidity: {
      category: "Sektor Keuangan • T2 Q2",
      title: "Likuiditas Bank Menengah Mulai Mengetat",
      story: "Rasio kredit bermasalah yang naik membuat dua bank menengah kesulitan memenuhi likuiditas harian. Rumor di media sosial mulai memicu antrean penarikan dana nasabah.",
      advisor: "Penjaminan cepat mencegah kepanikan sistemik (bank run), sedangkan merger paksa menjaga kas negara meski sempat mengguncang kepercayaan.",
      optionA: {
        label: "Suntik Fasilitas Likuiditas Darurat & Jamin Penuh Simpanan",
        desc: "Redam kepanikan nasabah seketika dengan dukungan likuiditas terukur dari otoritas keuangan.",
        effects: { cadanganDevisa: -10, kepercayaanInvestor: 10, dayaBeli: 8, stabilitasKurs: -4 },
        consequence: "Kepanikan nasabah mereda dalam 48 jam dan sistem pembayaran nasional tetap berjalan normal.",
        nextId: "q7_cyber_banking"
      },
      optionB: {
        label: "Lakukan Merger Paksa ke Bank Besar Tanpa Dana Talangan",
        desc: "Lindungi kas negara dengan mewajibkan konsolidasi perbankan tanpa bantuan fiskal langsung.",
        effects: { cadanganDevisa: 8, kepercayaanInvestor: -8, dayaBeli: -6, stabilitasKurs: 6 },
        consequence: "Anggaran negara aman dari dana talangan, namun kepercayaan deposan sempat terguncang selama transisi.",
        nextId: "q7_carbon_tariff"
      }
    },

    q7_carbon_tariff: {
      category: "Ekonomi Hijau • T2 Q3",
      title: "Blok Dagang Global Berlakukan Pajak Karbon Impor (CBAM)",
      story: "Produk baja, aluminium, dan nikel ekspor yang masih memakai listrik batu bara kini dikenai pungutan karbon tinggi di pasar Eropa dan mitra maju lainnya.",
      advisor: "Akselerasi energi terbarukan membutuhkan biaya fiskal besar di awal, namun membuka akses modal hijau dan menyelamatkan daya saing ekspor.",
      optionA: {
        label: "Terbitkan Green Bond & Insentif Energi Terbarukan Industri",
        desc: "Biayai transisi listrik hijau di kawasan industri ekspor agar lolos bebas tarif karbon global.",
        effects: { cadanganDevisa: -8, kepercayaanInvestor: 14, dayaBeli: -2, stabilitasKurs: 8 },
        consequence: "Investor ESG global menyambut positif; kontrak ekspor manufaktur hijau kembali aman.",
        nextId: "q8_ai_layoffs"
      },
      optionB: {
        label: "Gugat ke WTO & Alihkan Ekspor ke Pasar Non-Karbon",
        desc: "Hindari beban biaya transisi mendadak dengan mempertahankan pasokan energi murah domestik.",
        effects: { cadanganDevisa: 8, kepercayaanInvestor: -10, dayaBeli: 6, stabilitasKurs: -6 },
        consequence: "Biaya listrik pabrik tetap terjangkau, tetapi akses pembiayaan hijau internasional makin menyempit.",
        nextId: "q8_property_bubble"
      }
    },

    q7_cyber_banking: {
      category: "Keamanan Siber • T2 Q3",
      title: "Serangan Ransomware Lumpuhkan Sistem Pembayaran & Pajak",
      story: "Kelompok peretas lintas negara menyerang pusat data kliring perbankan dan portal perpajakan nasional. Transaksi ritel terganggu 36 jam dan sentimen pasar langsung memerah.",
      advisor: "Transparansi penuh dan investasi pemulihan siber menjaga kredibilitas jangka panjang, walau memicu kegelisahan jangka pendek.",
      optionA: {
        label: "Audit Terbuka, Aktifkan Backup Nasional & Dana Darurat Siber",
        desc: "Pulihkan layanan lewat sistem cadangan terisolasi dan undang auditor independen agar publik percaya.",
        effects: { cadanganDevisa: -10, kepercayaanInvestor: 10, dayaBeli: 4, stabilitasKurs: 6 },
        consequence: "Sistem pulih dalam dua hari dengan standar enkripsi baru; pasar memuji keterbukaan otoritas.",
        nextId: "q8_property_bubble"
      },
      optionB: {
        label: "Batasi Sementara Transaksi Digital & Tutup Informasi Teknis",
        desc: "Alihkan transaksi ke kanal manual sementara waktu guna mencegah kepanikan massal.",
        effects: { cadanganDevisa: 4, kepercayaanInvestor: -12, dayaBeli: -10, stabilitasKurs: -6 },
        consequence: "Rumor liar justru menyebar di media sosial, memukul omzet UMKM digital dan saham perbankan.",
        nextId: "q8_ai_layoffs"
      }
    },

    q8_ai_layoffs: {
      category: "Disrupsi Teknologi • T2 Q4",
      title: "Gelombang Otomasi AI Picu Efisiensi Karyawan Korporasi",
      story: "Adopsi kecerdasan buatan dan robotika di sektor jasa keuangan, ritel, serta pabrik memicu pengurangan puluhan ribu tenaga kerja administratif perkotaan.",
      advisor: "Program pelatihan ulang (reskilling) menjaga produktivitas masa depan, sementara moratorium otomasi bisa menghambat daya saing investasi.",
      optionA: {
        label: "Luncurkan Dana Reskilling AI & Insentif Penciptaan Kerja Baru",
        desc: "Berikan voucher pelatihan teknologi dan pengurangan pajak bagi perusahaan yang melatih ulang pekerjanya.",
        effects: { cadanganDevisa: -6, kepercayaanInvestor: 10, dayaBeli: 8, stabilitasKurs: 4 },
        consequence: "Produktivitas nasional naik dan sebagian pekerja berhasil berpindah ke sektor ekonomi digital baru.",
        nextId: "q9_soe_debt"
      },
      optionB: {
        label: "Kenakan Pajak Otomasi untuk Membiayai Tunjangan Pengangguran",
        desc: "Pungut kontribusi khusus dari perusahaan berbasis otomasi penuh demi melindungi penghasilan warga.",
        effects: { cadanganDevisa: 4, kepercayaanInvestor: -12, dayaBeli: 12, stabilitasKurs: -4 },
        consequence: "Gejolak pekerja mereda cepat, tetapi beberapa perusahaan teknologi menunda ekspansi pusat R&D.",
        nextId: "q9_supply_chokepoint"
      }
    },

    q8_property_bubble: {
      category: "Sektor Properti • T2 Q4",
      title: "Pengembang Properti Besar Gagal Bayar Obligasi",
      story: "Suku bunga tinggi yang bertahan lama membuat penjualan hunian anjlok. Dua grup properti raksasa gagal membayar kupon utang, mengancam kontraktor dan bank penyalur KPR.",
      advisor: "Menyelamatkan proyek rumah rakyat melindungi konsumen dan buruh bangunan, sedangkan restrukturisasi murni mencegah beban fiskal.",
      optionA: {
        label: "Fasilitasi Restrukturisasi Utang & Bebaskan PPN Rumah Pertama",
        desc: "Dorong permintaan hunian kelas menengah lewat pembebasan pajak tanpa menalangi pemilik perusahaan.",
        effects: { cadanganDevisa: -4, kepercayaanInvestor: 8, dayaBeli: 10, stabilitasKurs: 4 },
        consequence: "Penjualan rumah kelas menengah kembali bergerak, mengurangi risiko kredit macet sistemik di perbankan.",
        nextId: "q9_supply_chokepoint"
      },
      optionB: {
        label: "Biarkan Mekanisme Pailit Berjalan Tanpa Intervensi Fiskal",
        desc: "Tegakkan disiplin pasar agar tidak ada preseden dana talangan untuk korporasi swasta.",
        effects: { cadanganDevisa: 8, kepercayaanInvestor: 6, dayaBeli: -12, stabilitasKurs: 6 },
        consequence: "Kas negara terlindungi, namun ribuan pekerja konstruksi kehilangan pekerjaan dan sentimen konsumen turun.",
        nextId: "q9_soe_debt"
      }
    },

    // === TAHUN 3 (Q9–Q12) ===
    q9_soe_debt: {
      category: "Keuangan Publik • T3 Q1",
      title: "Jatuh Tempo Utang BUMN Karya & Infrastruktur",
      story: "Sejumlah BUMN infrastruktur menghadapi tumpukan utang jatuh tempo akibat proyek berjangka panjang yang belum menghasilkan arus kas penuh.",
      advisor: "Penyertaan modal negara langsung cepat menutup kewajiban tetapi membebani APBN; daur ulang aset mengundang modal swasta dan meringankan utang.",
      optionA: {
        label: "Daur Ulang Aset (Asset Recycling) lewat Sovereign Wealth Fund",
        desc: "Buka kepemilikan sebagian tol dan pelabuhan matang ke investor global untuk melunasi utang BUMN.",
        effects: { cadanganDevisa: 12, kepercayaanInvestor: 14, dayaBeli: -4, stabilitasKurs: 8 },
        consequence: "Arus modal masuk memperkuat devisa dan neraca BUMN kembali sehat tanpa menambah utang negara.",
        nextId: "q10_capital_flight"
      },
      optionB: {
        label: "Suntik Penyertaan Modal Negara (PMN) & Perpanjang Tenor",
        desc: "Pertahankan 100% kepemilikan negara dengan menalangi kewajiban jangka pendek dari kas APBN.",
        effects: { cadanganDevisa: -10, kepercayaanInvestor: -8, dayaBeli: 6, stabilitasKurs: -6 },
        consequence: "Proyek publik terus berjalan tanpa jeda, namun beban fiskal negara di awal tahun ketiga makin ketat.",
        nextId: "q10_inflation_wave"
      }
    },

    q9_supply_chokepoint: {
      category: "Logistik Global • T3 Q1",
      title: "Gangguan Jalur Pelayaran Dunia Naikkan Ongkos Kontainer 3x",
      story: "Ketegangan maritim global memaksa kapal kargo memutar rute. Biaya kontainer ekspor-impor melonjak tajam dan memicu kelangkaan komponen industri.",
      advisor: "Integrasi pelabuhan dan efisiensi kepabeanan memotong biaya domestik secara struktural, sementara subsidi angkut bersifat sementara.",
      optionA: {
        label: "Digitalisasi Kepabeanan 24 Jam & Insentif Pelayaran Domestik",
        desc: "Pangkas waktu bongkar muat pelabuhan dan perkuat armada kargo lokal untuk menekan biaya logistik.",
        effects: { cadanganDevisa: 6, kepercayaanInvestor: 10, dayaBeli: 4, stabilitasKurs: 6 },
        consequence: "Efisiensi pelabuhan memangkas waktu tunggu kapal hingga 40%, meredam lonjakan biaya impor.",
        nextId: "q10_inflation_wave"
      },
      optionB: {
        label: "Subsidi Biaya Kargo Pangan & Bahan Baku Vital",
        desc: "Tanggung sebagian lonjakan biaya angkut laut agar harga barang di pasar domestik tidak melompat.",
        effects: { cadanganDevisa: -12, kepercayaanInvestor: -4, dayaBeli: 12, stabilitasKurs: -4 },
        consequence: "Harga barang kebutuhan di luar Jawa berhasil dijaga stabil, meski menguras cadangan kas.",
        nextId: "q10_capital_flight"
      }
    },

    q10_capital_flight: {
      category: "Ujian Pasar • T3 Q2",
      title: "Volatilitas Indeks Saham & Tekanan Kurs Lanjutan",
      story: "Kabar perlambatan ekonomi negara mitra utama kembali memicu aksi jual di bursa saham regional. Nilai tukar kembali menguji batas psikologis pasar.",
      advisor: "Jaring pengaman finansial lintas bank sentral memberi sinyal kekuatan tanpa harus memboroskan devisa secara langsung.",
      optionA: {
        label: "Aktifkan Fasilitas Swap Valas Bilateral & Transaksi Mata Uang Lokal",
        desc: "Perkuat bantalan kurs lewat perjanjian pertukaran mata uang dengan bank sentral mitra Asia.",
        effects: { cadanganDevisa: 12, kepercayaanInvestor: 10, dayaBeli: -2, stabilitasKurs: 12 },
        consequence: "Spekulan mundur melihat cadangan penyangga yang kokoh; ketergantungan pada satu mata uang menurun.",
        nextId: "q11_climate_disaster"
      },
      optionB: {
        label: "Beri Insentif Pajak Dividen bagi Investor Jangka Panjang",
        desc: "Tahan dana di dalam negeri dengan pemotongan pajak bagi dana yang diinvestasikan ulang di sektor riil.",
        effects: { cadanganDevisa: -6, kepercayaanInvestor: 12, dayaBeli: 4, stabilitasKurs: 6 },
        consequence: "Investor institusi domestik menyerap saham yang dilepas asing, menstabilkan indeks bursa.",
        nextId: "q11_election_spending"
      }
    },

    q10_inflation_wave: {
      category: "Stabilitas Harga • T3 Q2",
      title: "Inflasi Inti Merembet ke Transportasi, Sewa & Jasa",
      story: "Kenaikan biaya produksi dan logistik selama berbulan-bulan akhirnya merembet ke tarif transportasi, sewa hunian, dan layanan harian masyarakat perkotaan.",
      advisor: "Membenahi distribusi antarpulau melindungi konsumen secara langsung, sementara pengetatan likuiditas menjinakkan ekspektasi inflasi jangka panjang.",
      optionA: {
        label: "Subsidi Logistik Antarpulau & Operasi Pasar Murah Serentak",
        desc: "Tekan disparitas harga antarprovinsi lewat dukungan distribusi pangan dari sentra produksi.",
        effects: { cadanganDevisa: -8, kepercayaanInvestor: 2, dayaBeli: 14, stabilitasKurs: 4 },
        consequence: "Harga kebutuhan pokok di kawasan timur turun signifikan, mengembalikan optimisme konsumen.",
        nextId: "q11_election_spending"
      },
      optionB: {
        label: "Perketat Likuiditas & Fokus Capai Target Inflasi Rendah",
        desc: "Tarik kelebihan uang beredar untuk menjinakkan ekspektasi inflasi secara permanen.",
        effects: { cadanganDevisa: 8, kepercayaanInvestor: 10, dayaBeli: -10, stabilitasKurs: 12 },
        consequence: "Inflasi berhasil ditekan kembali ke rentang target, meski pertumbuhan ritel sedikit tertahan.",
        nextId: "q11_climate_disaster"
      }
    },

    q11_climate_disaster: {
      category: "Bencana Iklim • T3 Q3",
      title: "Banjir Rob & Cuaca Ekstrem Rusak Pelabuhan & Lahan Pangan",
      story: "Cuaca ekstrem melumpuhkan jalur distribusi pesisir utara dan merusak ratusan ribu hektare sawah menjelang akhir tahun ketiga. Kebutuhan rekonstruksi mendesak.",
      advisor: "Pembiayaan infrastruktur adaptif iklim memakan anggaran tetapi menurunkan risiko kerugian berulang di masa depan.",
      optionA: {
        label: "Aktifkan Dana Tanggap Iklim & Bangun Infrastruktur Pesisir Tangguh",
        desc: "Gabungkan cadangan darurat dan hibah iklim global untuk membangun tanggul serta irigasi modern.",
        effects: { cadanganDevisa: -8, kepercayaanInvestor: 10, dayaBeli: 8, stabilitasKurs: 6 },
        consequence: "Jalur logistik cepat pulih dan negara mendapat apresiasi atas ketahanan iklim jangka panjang.",
        nextId: "q12_green_transition"
      },
      optionB: {
        label: "Realokasi Belanja Kementerian demi Menjaga Defisit Nol Tambahan",
        desc: "Biayai perbaikan darurat murni dari pemotongan pos kementerian tanpa menambah penerbitan utang.",
        effects: { cadanganDevisa: 8, kepercayaanInvestor: 12, dayaBeli: -8, stabilitasKurs: 8 },
        consequence: "Disiplin fiskal luar biasa diapresiasi pasar obligasi, walau rehabilitasi beberapa daerah berjalan bertahap.",
        nextId: "q12_fiscal_anchor"
      }
    },

    q11_election_spending: {
      category: "Ekonomi Politik • T3 Q3",
      title: "Tekanan Politik Tahun Transisi: Tuntutan Belanja Populis",
      story: "Memasuki masa transisi politik nasional, berbagai koalisi parlemen mendesak pelonggaran batas defisit untuk mendanai program populis berskala masif.",
      advisor: "Menjaga independensi fiskal sangat krusial bagi kredibilitas negara, namun kompromi program produktif dapat menjaga stabilitas sosial.",
      optionA: {
        label: "Pertahankan Batas Defisit UU & Tolak Belanja Tanpa Sumber Pajak",
        desc: "Berdiri teguh pada aturan disiplin fiskal meski menghadapi tekanan politik keras di parlemen.",
        effects: { cadanganDevisa: 8, kepercayaanInvestor: 14, dayaBeli: -8, stabilitasKurs: 10 },
        consequence: "Rupiah menguat tajam dan lembaga pemeringkat menaikkan outlook kredit menjadi positif.",
        nextId: "q12_fiscal_anchor"
      },
      optionB: {
        label: "Kompromi Program Padat Karya Produktif & Bantuan Pendidikan",
        desc: "Arahkan anggaran ke program yang menyentuh masyarakat langsung namun tetap bernilai investasi SDM.",
        effects: { cadanganDevisa: -8, kepercayaanInvestor: 2, dayaBeli: 14, stabilitasKurs: -2 },
        consequence: "Stabilisasi sosial terjaga dan daya beli melonjak, dengan pengawasan ketat pasar atas batas defisit.",
        nextId: "q12_inclusive_pact"
      }
    },

    // === 3 JALUR PENUTUP BERBEDA (Q12) ===
    q12_green_transition: {
      category: "Babak Akhir • T3 Q4 (Jalur Ekonomi Hijau)",
      title: "Deklarasi Peta Jalan Ekonomi Hijau & Industri Rendah Karbon",
      story: "Badai global tiga tahun mulai reda. Dunia kini menanti keputusan penutupmu dalam memanfaatkan momentum transisi energi dan industri berkelanjutan.",
      advisor: "Cek indikator mana yang paling rendah saat ini sebelum memilih strategi penutup tiga tahun kepemimpinanmu!",
      optionA: {
        label: "Buka Bursa Karbon Regional & Insentif Investasi Industri Hijau",
        desc: "Jadikan negara sebagai pusat perdagangan karbon dan manufaktur baterai bersih kawasan.",
        effects: { cadanganDevisa: 12, kepercayaanInvestor: 14, dayaBeli: -2, stabilitasKurs: 10 },
        consequence: "Ekonomi menutup tahun ketiga dengan arus investasi hijau rekor tertinggi dan fondasi devisa kokoh.",
        nextId: null
      },
      optionB: {
        label: "Fokus Subsidi Energi Bersih Rakyat & Lapangan Kerja Hijau Daerah",
        desc: "Pastikan manfaat transisi energi langsung dinikmati rumah tangga lewat panel surya murah dan vokasi lokal.",
        effects: { cadanganDevisa: -4, kepercayaanInvestor: 6, dayaBeli: 16, stabilitasKurs: 4 },
        consequence: "Transisi hijau berjalan inklusif, menekan tagihan listrik warga sekaligus menjaga pertumbuhan merata.",
        nextId: null
      }
    },

    q12_fiscal_anchor: {
      category: "Babak Akhir • T3 Q4 (Jalur Jangkar Fiskal)",
      title: "Reformasi Pajak Digital & Kredibilitas Makro Jangka Panjang",
      story: "Disiplin anggaran selama tiga tahun membawamu ke garis finis. Kini saatnya menetapkan arsitektur fiskal lima tahun ke depan di hadapan publik dan pasar global.",
      advisor: "Perhatikan indikator terlemahmu—pastikan tidak ada satu pun pilar yang jatuh ke 0 di langkah terakhir!",
      optionA: {
        label: "Sahkan UU Transparansi Fiskal Digital & Dana Abadi Cadangan",
        desc: "Kunci kredibilitas jangka panjang dengan sistem audit APBN terbuka dan tabungan penyangga krisis.",
        effects: { cadanganDevisa: 12, kepercayaanInvestor: 14, dayaBeli: -4, stabilitasKurs: 12 },
        consequence: "Peringkat kredit negara naik kelas, menurunkan biaya utang dan memperkuat stabilitas mata uang.",
        nextId: null
      },
      optionB: {
        label: "Salurkan Dividen Stabilitas ke Pemotongan Pajak Kelas Menengah",
        desc: "Kembalikan hasil penghematan fiskal dalam bentuk keringanan pajak konsumsi dan kredit usaha.",
        effects: { cadanganDevisa: -6, kepercayaanInvestor: 6, dayaBeli: 16, stabilitasKurs: 4 },
        consequence: "Kepercayaan konsumen melonjak tinggi, menutup tiga tahun krisis dengan pemulihan sektor riil solid.",
        nextId: null
      }
    },

    q12_inclusive_pact: {
      category: "Babak Akhir • T3 Q4 (Jalur Pemulihan Inklusif)",
      title: "Pakta Nasional Produktivitas UMKM & Pemerataan Wilayah",
      story: "Stabilitas sosial berhasil dipertahankan melewati badai tiga tahun. Keputusan terakhir ini akan menentukan apakah pemulihan konsumsi mampu diimbangi fondasi makro yang sehat.",
      advisor: "Ini langkah penentu di Kuartal 12. Seimbangkan sisi pasar/devisa dan daya beli agar skor akhir optimal!",
      optionA: {
        label: "Integrasikan UMKM ke Rantai Ekspor Global & Reformasi Perizinan",
        desc: "Dorong usaha kecil naik kelas menjadi eksportir untuk mendongkrak devisa sekaligus pendapatan warga.",
        effects: { cadanganDevisa: 12, kepercayaanInvestor: 12, dayaBeli: 6, stabilitasKurs: 8 },
        consequence: "Basis ekspor non-komoditas tumbuh pesat, menyatukan pertumbuhan inklusif dengan ketahanan valas.",
        nextId: null
      },
      optionB: {
        label: "Perluas Jaminan Pendidikan Vokasi & Jaring Pengaman Sosial Semesta",
        desc: "Kukuhkan investasi modal manusia dan perlindungan keluarga rentan sebagai prioritas utama negara.",
        effects: { cadanganDevisa: -6, kepercayaanInvestor: 4, dayaBeli: 16, stabilitasKurs: 2 },
        consequence: "Tingkat kemiskinan ekstrem menurun tajam dan kohesi sosial nasional menguat di akhir tahun ketiga.",
        nextId: null
      }
    }
  }
};