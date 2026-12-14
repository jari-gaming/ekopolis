// data/apbn-config.js — 8 Sektor Strategis APBN & 8 Preset Postur Fiskal

const APBN_CONFIG = {
  pendapatanNegara: 3300, // Triliun Rupiah
  pdbNasional: 24000,     // Triliun Rupiah
  batasDefisitUU: -3.0,   // Maksimal -3,0% PDB sesuai UU Keuangan Negara

  sectors: [
    {
      id: "pendidikan",
      nama: "Pendidikan & Riset",
      color: "#38bdf8",
      defaultVal: 760,
      min: 350,
      max: 1200,
      step: 10,
      mandatoryMinPct: 20, // Amanat konstitusi minimal 20% dari total belanja
      desc: "Beasiswa, gaji pendidik, riset universitas, vokasi, dan operasional sekolah."
    },
    {
      id: "kesehatan",
      nama: "Kesehatan & Perlindungan Sosial",
      color: "#34d399",
      defaultVal: 480,
      min: 200,
      max: 950,
      step: 10,
      mandatoryMinPct: 10,
      desc: "Jaminan kesehatan nasional, bantuan sosial keluarga rentan, dan rumah sakit daerah."
    },
    {
      id: "subsidi",
      nama: "Subsidi Energi & Pangan",
      color: "#fbbf24",
      defaultVal: 420,
      min: 100,
      max: 900,
      step: 10,
      mandatoryMinPct: 0,
      desc: "Kompensasi harga BBM, LPG, listrik rumah tangga, serta stabilisasi pupuk dan beras."
    },
    {
      id: "infrastruktur",
      nama: "Infrastruktur & Konektivitas",
      color: "#818cf8",
      defaultVal: 500,
      min: 150,
      max: 950,
      step: 10,
      mandatoryMinPct: 0,
      desc: "Pelabuhan, jalan logistik, tol laut, transportasi massal, dan irigasi pangan."
    },
    {
      id: "hankam",
      nama: "Pertahanan, Hukum & Keamanan Siber",
      color: "#fb7185",
      defaultVal: 360,
      min: 180,
      max: 750,
      step: 10,
      mandatoryMinPct: 0,
      desc: "Keamanan siber nasional, modernisasi pertahanan, penegakan hukum, dan layanan publik."
    },
    {
      id: "tkd",
      nama: "Transfer Daerah & Dana Desa",
      color: "#2dd4bf",
      defaultVal: 880,
      min: 450,
      max: 1400,
      step: 10,
      mandatoryMinPct: 15,
      desc: "Dana alokasi umum/khusus provinsi, kabupaten/kota, serta kemandirian ekonomi desa."
    },
    {
      id: "digitalUmkm",
      nama: "Digitalisasi, AI & Pemberdayaan UMKM",
      color: "#a78bfa",
      defaultVal: 200,
      min: 50,
      max: 600,
      step: 10,
      mandatoryMinPct: 0,
      desc: "Infrastruktur cloud/AI nasional, literasi digital, dan pembiayaan murah sektor UMKM."
    },
    {
      id: "ekonomiHijau",
      nama: "Transisi Energi & Ekonomi Hijau",
      color: "#4ade80",
      defaultVal: 180,
      min: 50,
      max: 600,
      step: 10,
      mandatoryMinPct: 0,
      desc: "Pembangkit energi terbarukan, mitigasi bencana iklim, dan dekarbonisasi industri ekspor."
    }
  ],

  presets: [
    {
      id: "baseline",
      nama: "Baseline Terkendali (-2% PDB)",
      values: { pendidikan: 760, kesehatan: 480, subsidi: 420, infrastruktur: 500, hankam: 360, tkd: 880, digitalUmkm: 200, ekonomiHijau: 180 }
    },
    {
      id: "kesejahteraan",
      nama: "Fokus Jaring Pengaman Sosial",
      values: { pendidikan: 800, kesehatan: 680, subsidi: 620, infrastruktur: 360, hankam: 300, tkd: 860, digitalUmkm: 180, ekonomiHijau: 120 }
    },
    {
      id: "pertumbuhan",
      nama: "Akselerasi Infrastruktur & Pasar",
      values: { pendidikan: 760, kesehatan: 420, subsidi: 220, infrastruktur: 760, hankam: 400, tkd: 760, digitalUmkm: 280, ekonomiHijau: 160 }
    },
    {
      id: "disiplin",
      nama: "Surplus & Penghematan Ketat",
      values: { pendidikan: 660, kesehatan: 380, subsidi: 180, infrastruktur: 420, hankam: 320, tkd: 860, digitalUmkm: 180, ekonomiHijau: 140 }
    },
    {
      id: "desentralisasi",
      nama: "Otonomi & Kemandirian Daerah",
      values: { pendidikan: 760, kesehatan: 460, subsidi: 320, infrastruktur: 380, hankam: 300, tkd: 1200, digitalUmkm: 200, ekonomiHijau: 160 }
    },
    {
      id: "ekonomi_hijau",
      nama: "Transisi Hijau & Industri Rendah Karbon",
      values: { pendidikan: 760, kesehatan: 440, subsidi: 220, infrastruktur: 540, hankam: 320, tkd: 760, digitalUmkm: 220, ekonomiHijau: 480 }
    },
    {
      id: "digital_sdm",
      nama: "Transformasi Digital, AI & SDM Unggul",
      values: { pendidikan: 920, kesehatan: 460, subsidi: 240, infrastruktur: 440, hankam: 380, tkd: 760, digitalUmkm: 420, ekonomiHijau: 180 }
    },
    {
      id: "ekspansif_agresif",
      nama: "Ekspansi Defisit Tinggi (Uji Batas UU)",
      values: { pendidikan: 820, kesehatan: 640, subsidi: 660, infrastruktur: 680, hankam: 480, tkd: 880, digitalUmkm: 220, ekonomiHijau: 180 }
    }
  ]
};