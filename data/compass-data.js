// data/compass-data.js — 20 Studi Kasus Ekonomi-Politik & 5 Arketipe Mendalam

const COMPASS_DATA = {
  questions: [
    {
      id: 1,
      category: "Subsidi & Energi",
      text: "Subsidi BBM dan listrik sebaiknya dialihkan sepenuhnya ke mekanisme pasar, sementara pemerintah hanya memberi bantuan tunai langsung ke kelompok rentan.",
      context: "Mengukur preferensi antara kontrol harga oleh negara vs efisiensi harga pasar.",
      axis: "x",
      direction: 1
    },
    {
      id: 2,
      category: "Perpajakan Progresif",
      text: "Tarif pajak penghasilan dan pajak kekayaan bagi kelompok 1% terkaya perlu dinaikkan signifikan untuk membiayai jaminan kesehatan dan pendidikan tinggi gratis.",
      context: "Redistribusi pendapatan melalui instrumen fiskal progresif.",
      axis: "x",
      direction: -1
    },
    {
      id: 3,
      category: "Otonomi Daerah",
      text: "Pemerintah daerah harus memiliki wewenang penuh menentukan upah minimum (UMP) dan tarif pajak daerah tanpa terikat formula baku dari pemerintah pusat.",
      context: "Kemandirian kebijakan fiskal dan ketenagakerjaan daerah.",
      axis: "y",
      direction: -1
    },
    {
      id: 4,
      category: "Peran BUMN",
      text: "Sektor strategis seperti energi, pangan, pelabuhan, dan transportasi publik harus tetap dikuasai mayoritas oleh BUMN meskipun swasta mampu beroperasi lebih efisien.",
      context: "Kepemilikan aset strategis negara vs privatisasi kompetitif.",
      axis: "x",
      direction: -1
    },
    {
      id: 5,
      category: "Tata Kelola Infrastruktur",
      text: "Proyek infrastruktur berskala besar lebih efektif bila direncanakan dan dieksekusi terpusat oleh pemerintah nasional agar standar konektivitasnya seragam.",
      context: "Sentralisasi perencanaan strategis vs inisiatif pembangunan lokal.",
      axis: "y",
      direction: 1
    },
    {
      id: 6,
      category: "Perdagangan Internasional",
      text: "Hambatan tarif dan kuota impor bahan pangan sebaiknya dikurangi agar harga kebutuhan pokok konsumen lebih murah dan pasar lebih kompetitif.",
      context: "Perdagangan bebas konsumen vs proteksionisme produsen domestik.",
      axis: "x",
      direction: 1
    },
    {
      id: 7,
      category: "Bagi Hasil Sumber Daya Alam",
      text: "Mayoritas royalti tambang, migas, dan kehutanan seharusnya dikelola langsung oleh provinsi penghasil, bukan dikumpulkan dulu di kas pemerintah pusat.",
      context: "Perimbangan keuangan pusat dan daerah penghasil SDA.",
      axis: "y",
      direction: -1
    },
    {
      id: 8,
      category: "Regulasi Bisnis & Investasi",
      text: "Deregulasi izin usaha dan fleksibilitas kontrak kerja lebih penting untuk menarik investasi dan membuka lapangan kerja dibandingkan aturan ketenagakerjaan yang ketat.",
      context: "Fleksibilitas pasar tenaga kerja vs perlindungan pekerja formal.",
      axis: "x",
      direction: 1
    },
    {
      id: 9,
      category: "Pendidikan & Kurikulum",
      text: "Kurikulum pendidikan, standar guru, dan evaluasi kelulusan nasional perlu diseragamkan dari pusat untuk mencegah ketimpangan kualitas antarwilayah.",
      context: "Standarisasi nasional vs otonomi kurikulum berbasis potensi daerah.",
      axis: "y",
      direction: 1
    },
    {
      id: 10,
      category: "Stabilitas Harga Pangan",
      text: "Ketika inflasi pangan melonjak, negara wajib menetapkan Harga Eceran Tertinggi (HET) secara ketat dan menindak tegas pedagang yang menjual di atas patokan.",
      context: "Intervensi langsung pada harga pasar ritel vs mekanisme pasokan-permintaan.",
      axis: "x",
      direction: -1
    },
    {
      id: 11,
      category: "Anggaran Desa & Kota",
      text: "Dana transfer daerah dan dana desa sebaiknya bersifat fleksibel sesuai musyawarah warga setempat daripada dibatasi petunjuk teknis kementerian pusat.",
      context: "Diskresi belanja publik di tingkat akar rumput.",
      axis: "y",
      direction: -1
    },
    {
      id: 12,
      category: "Komando Penanganan Krisis",
      text: "Saat terjadi krisis ekonomi atau bencana lintas wilayah, kewenangan anggaran dan kebijakan daerah harus segera ditarik ke komando tunggal pusat.",
      context: "Kecepatan komando tunggal vs koordinasi otonom antarprovinsi.",
      axis: "y",
      direction: 1
    },
    {
      id: 13,
      category: "Pajak Karbon & Iklim",
      text: "Negara perlu mengenakan pajak karbon tinggi pada industri batu bara dan manufaktur beremisi besar meskipun berisiko menaikkan harga produk jangka pendek.",
      context: "Intervensi korektif terhadap eksternalitas lingkungan vs beban biaya industri.",
      axis: "x",
      direction: -1
    },
    {
      id: 14,
      category: "Otomasi AI & Pekerja Gig",
      text: "Perusahaan teknologi dan platform digital (ojol/kurir) sebaiknya bebas menentukan skema kemitraan dan tarif tanpa kewajiban status karyawan tetap dari negara.",
      context: "Inovasi ekonomi digital bebas vs regulasi jaminan sosial pekerja gig.",
      axis: "x",
      direction: 1
    },
    {
      id: 15,
      category: "Kedaulatan Data & Pajak Digital",
      text: "Pengelolaan pusat data publik, pajak platform digital asing, dan standar keamanan siber nasional harus dikendalikan oleh satu badan pusat yang kuat.",
      context: "Tata kelola infrastruktur digital terpusat vs desentralisasi sistem daerah.",
      axis: "y",
      direction: 1
    },
    {
      id: 16,
      category: "Hilirisasi & Larangan Ekspor",
      text: "Pemerintah berhak melarang ekspor bahan mentah tambang guna memaksa industri pengolahan dibangun di dalam negeri meskipun memicu sengketa dagang internasional.",
      context: "Kebijakan industri aktif oleh negara vs keterbukaan pasar komoditas global.",
      axis: "x",
      direction: -1
    },
    {
      id: 17,
      category: "Perbankan & Aset Digital",
      text: "Inovasi aset kripto, fintech, dan layanan keuangan swasta seharusnya dibiarkan berkembang dengan regulasi seminimal mungkin agar akses modal makin cepat.",
      context: "Kebebasan inovasi finansial vs pengawasan ketat otoritas moneter.",
      axis: "x",
      direction: 1
    },
    {
      id: 18,
      category: "Tata Ruang & Perumahan",
      text: "Izin tata ruang, zonasi kawasan industri, dan kebijakan perumahan rakyat harus diputuskan sepenuhnya oleh pemerintah kota/kabupaten tanpa bisa dibatalkan pusat.",
      context: "Kedaulatan tata ruang lokal vs proyek strategis nasional.",
      axis: "y",
      direction: -1
    },
    {
      id: 19,
      category: "Sistem Kesehatan Nasional",
      text: "Pengadaan obat, alokasi dokter spesialis, dan manajemen rumah sakit rujukan lebih baik diatur terpusat agar daerah terpencil tidak kalah bersaing anggaran.",
      context: "Pemerataan layanan kesehatan terpusat vs manajemen daerah mandiri.",
      axis: "y",
      direction: 1
    },
    {
      id: 20,
      category: "Perizinan & Insentif Daerah",
      text: "Setiap provinsi sebaiknya diizinkan bersaing menawarkan tarif pajak lokal dan insentif bisnis sendiri untuk menarik investor tanpa batas seragam dari pusat.",
      context: "Kompetisi fiskal antardaerah (federalisme fiskal) vs harmonisasi nasional.",
      axis: "y",
      direction: -1
    }
  ],

  archetypes: {
    pragmatis: {
      name: "Pragmatis Seimbang",
      desc: "Kamu memandang ekonomi secara kontekstual—mendukung efisiensi pasar dan inovasi teknologi saat kondisi stabil, namun siap menggunakan intervensi negara untuk mengoreksi ketimpangan atau krisis iklim. Pembagian wewenang pusat-daerah dinilai murni dari efektivitas eksekusi.",
      traits: [
        "Cenderung menjaga defisit APBN di batas aman UU (-2% hingga -2,5% PDB) tanpa memangkas layanan dasar secara ekstrem.",
        "Cocok dengan bauran kebijakan hibrida: insentif pajak produktif + jaring pengaman sosial tepat sasaran.",
        "Fleksibel beradaptasi di Game Krisis karena tidak kaku pada satu doktrin moneter maupun fiskal.",
        "Tantangan utama: perlu ketegasan prioritas saat menghadapi dilema anggaran yang memaksa pilihan tajam."
      ]
    },
    kesejahteraanTerpusat: {
      name: "Negara Kesejahteraan Terpusat",
      desc: "Kamu meyakini pemerintah pusat harus menjadi motor utama pemerataan, industrialisasi strategis, dan perlindungan sosial melalui BUMN kuat, pajak progresif, pajak karbon, serta standar pelayanan publik nasional yang seragam.",
      traits: [
        "Pada Simulator APBN, konsistensimu tertinggi jika memprioritaskan pendidikan, kesehatan, subsidi, dan transisi energi hijau.",
        "Sangat kuat menjaga Daya Beli Rakyat dan kohesi sosial saat guncangan harga pangan atau energi terjadi.",
        "Rentan terhadap pelebaran defisit fiskal dan kehati-hatian investor jika belanja sosial tidak diiringi reformasi penerimaan pajak.",
        "Cocok menguji skenario 'Fokus Jaring Pengaman Sosial' di Modul 4."
      ]
    },
    ekonomiKerakyatan: {
      name: "Komunitarian Otonom",
      desc: "Kamu mendorong perlindungan sosial, proteksi UMKM, dan koreksi pasar yang kuat, namun dijalankan secara desentralisasi agar kebijakan fiskal, tata ruang, dan sumber daya alam langsung menjawab aspirasi warga daerah.",
      traits: [
        "Mendukung penguatan Transfer Daerah & Dana Desa, koperasi lokal, dan perimbangan royalti SDA yang adil.",
        "Pada Simulator APBN, alokasi besar pada TKD serta Digitalisasi UMKM akan selaras tinggi dengan profilmu.",
        "Melindungi ekonomi akar rumput saat krisis, meski koordinasi lintas provinsi bisa lebih lambat di masa darurat.",
        "Cocok menguji skenario 'Desentralisasi & Kemandirian Daerah' di Modul 4."
      ]
    },
    teknokratPasar: {
      name: "Teknokrat Pasar Terkendali",
      desc: "Kamu mengutamakan efisiensi mekanisme pasar, keterbukaan perdagangan, dan disiplin fiskal ketat yang dikawal regulasi makro, keamanan siber, dan perencanaan infrastruktur strategis dari pemerintah pusat.",
      traits: [
        "Di Simulator APBN, fokus pada infrastruktur produktif, efisiensi subsidi, dan defisit rendah melesatkan Kepercayaan Investor serta Stabilitas Kurs.",
        "Memberi modal cadangan devisa yang tangguh sebelum memasuki badai krisis 12 kuartal di Modul 5.",
        "Perlu mengantisipasi gejolak daya beli pekerja dan kelas menengah ketika subsidi energi dipangkas.",
        "Cocok menguji skenario 'Akselerasi Infrastruktur & Pasar' atau 'Surplus & Penghematan Ketat'."
      ]
    },
    liberalOtonom: {
      name: "Liberal Desentralis",
      desc: "Kamu meyakini pertumbuhan ekonomi tercepat lahir dari kompetisi pasar terbuka, deregulasi bisnis digital, pajak kompetitif, dan kebebasan tiap provinsi berinovasi menarik investasi tanpa intervensi pusat yang berlebihan.",
      traits: [
        "Cenderung mendorong pajak rendah, fleksibilitas tenaga kerja, inovasi fintech, dan kompetisi fiskal antarwilayah.",
        "Sangat disukai investor global dan cepat mendorong pertumbuhan sektor jasa maupun teknologi.",
        "Rentan terhadap pelebaran kesenjangan antarprovinsi dan tekanan sosial ketika inflasi pangan/energi melonjak.",
        "Pada Game Krisis, perhatikan selalu indikator Daya Beli Rakyat agar tidak turun ke zona merah."
      ]
    }
  }
};