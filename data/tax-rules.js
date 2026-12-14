// data/tax-rules.js — Parameter Tarif Pajak Lengkap & 8 Skenario Kebijakan Fiskal

const TAX_RULES = {
  basePPN: 11, // Basis tarif PPN awal (%)
  biayaJabatanRate: 0.05,
  biayaJabatanMaxTahunan: 6000000,

  // Lapisan PPh 21 Tahunan (UU HPP)
  pphBrackets: [
    { limit: 60000000, rate: 0.05 },
    { limit: 250000000, rate: 0.15 },
    { limit: 500000000, rate: 0.25 },
    { limit: 5000000000, rate: 0.30 },
    { limit: Infinity, rate: 0.35 }
  ],

  ptkpList: [
    { id: "TK0", label: "TK/0 — Lajang tanpa tanggungan", amount: 54000000 },
    { id: "TK1", label: "TK/1 — Lajang, 1 tanggungan", amount: 58500000 },
    { id: "TK2", label: "TK/2 — Lajang, 2 tanggungan", amount: 63000000 },
    { id: "TK3", label: "TK/3 — Lajang, 3 tanggungan", amount: 67500000 },
    { id: "K0", label: "K/0 — Menikah tanpa tanggungan", amount: 58500000 },
    { id: "K1", label: "K/1 — Menikah, 1 tanggungan", amount: 63000000 },
    { id: "K2", label: "K/2 — Menikah, 2 tanggungan", amount: 67500000 },
    { id: "K3", label: "K/3 — Menikah, 3 tanggungan", amount: 72000000 },
    { id: "KI0", label: "K/I/0 — Penghasilan Suami-Istri Digabung", amount: 112500000 }
  ],

  presets: [
    {
      id: "ppn12",
      name: "Kenaikan PPN 12%",
      desc: "Penyesuaian PPN dari 11% ke 12% tanpa perubahan subsidi energi.",
      ppn: 12,
      energiPct: 0,
      bungaDelta: 0,
      ptkpShift: 0
    },
    {
      id: "bbm",
      name: "Pengurangan Subsidi BBM",
      desc: "Harga energi naik 20% dengan efek rambatan logistik ke pangan, PPN tetap 11%.",
      ppn: 11,
      energiPct: 20,
      bungaDelta: 0.25,
      ptkpShift: 0
    },
    {
      id: "ketat",
      name: "Pengetatan Fiskal & Moneter",
      desc: "PPN naik ke 12,5%, subsidi energi turun 15%, dan suku bunga acuan naik +1,5%.",
      ppn: 12.5,
      energiPct: 15,
      bungaDelta: 1.5,
      ptkpShift: 0
    },
    {
      id: "stimulus",
      name: "Stimulus Daya Beli",
      desc: "PPN turun sementara ke 10%, diskon tarif energi -10%, dan PTKP dinaikkan +15%.",
      ppn: 10,
      energiPct: -10,
      bungaDelta: -0.5,
      ptkpShift: 15
    },
    {
      id: "pro_middle",
      name: "Keringanan Kelas Menengah",
      desc: "Batas bebas pajak (PTKP) dinaikkan +20% dan suku bunga turun -1% untuk menopang konsumsi.",
      ppn: 11,
      energiPct: 0,
      bungaDelta: -1.0,
      ptkpShift: 20
    },
    {
      id: "krisis_energi",
      name: "Lonjakan Minyak Global",
      desc: "Gejolak geopolitik menaikkan biaya energi +35% dan memicu kenaikan suku bunga +2%.",
      ppn: 11,
      energiPct: 35,
      bungaDelta: 2.0,
      ptkpShift: 0
    },
    {
      id: "ekspansi_pajak",
      name: "Ekspansi Penerimaan Negara",
      desc: "Tarif PPN dinaikkan ke 14%, energi +10%, dan pengetatan insentif PTKP -10%.",
      ppn: 14,
      energiPct: 10,
      bungaDelta: 0.5,
      ptkpShift: -10
    },
    {
      id: "relaksasi_kpr",
      name: "Pelonggaran Moneter & Properti",
      desc: "Suku bunga dipangkas -2% untuk mendorong kredit rumah, PPN turun ke 10,5%.",
      ppn: 10.5,
      energiPct: -5,
      bungaDelta: -2.0,
      ptkpShift: 10
    }
  ]
};