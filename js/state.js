// js/state.js — Pengelola State Terpusat EkoPolis

const EkoState = (() => {
  const STORAGE_KEY = "ekopolis_state_v1";

  function getDefaultState() {
    return {
      completed: {
        compass: false,
        heatmap: false,
        calculator: false,
        apbn: false,
        crisis: false
      },
      profile: {
        archetype: "Belum Diuji",
        xScore: 0, // -10 (Intervensi) s.d. +10 (Pasar Bebas)
        yScore: 0  // -10 (Desentralisasi) s.d. +10 (Sentralisasi)
      },
      region: {
        id: "ID-SN",
        nama: "Sulawesi Selatan",
        ump: 3657527,
        inflasi: 2.8,
        pengangguran: 4.3
      },
      personalImpact: {
        gajiBulanan: 0,
        selisihBulanan: 0,
        skenarioTerakhir: "Belum ada simulasi pajak & belanja"
      },
      apbnResult: {
        surplusDefisitPersen: 0,
        cadanganDevisa: 50,
        kepercayaanInvestor: 50,
        dayaBeli: 50,
        stabilitasKurs: 50
      },
      crisisResult: {
        kuartalBertahan: 0,
        statusAkhir: "Belum Dimainkan"
      }
    };
  }

  function get() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();

      const parsed = JSON.parse(raw);
      const defaults = getDefaultState();

      // Gabungkan aman agar struktur baru di fase mendatang tidak error
      return {
        completed: { ...defaults.completed, ...parsed.completed },
        profile: { ...defaults.profile, ...parsed.profile },
        region: { ...defaults.region, ...parsed.region },
        personalImpact: { ...defaults.personalImpact, ...parsed.personalImpact },
        apbnResult: { ...defaults.apbnResult, ...parsed.apbnResult },
        crisisResult: { ...defaults.crisisResult, ...parsed.crisisResult }
      };
    } catch (error) {
      console.warn("State rusak, kembali ke default:", error);
      return getDefaultState();
    }
  }

  function update(section, newData, moduleKey = null) {
    const current = get();
    if (current[section]) {
      current[section] = { ...current[section], ...newData };
    }
    if (moduleKey && Object.prototype.hasOwnProperty.call(current.completed, moduleKey)) {
      current.completed[moduleKey] = true;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));

    // Kirim event kustom agar Dashboard otomatis memperbarui tampilan
    window.dispatchEvent(new CustomEvent("ekopolis:stateChanged", { detail: current }));
    return current;
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    const fresh = getDefaultState();
    window.dispatchEvent(new CustomEvent("ekopolis:stateChanged", { detail: fresh }));
    return fresh;
  }

  function getProgress() {
    const { completed } = get();
    const values = Object.values(completed);
    const doneCount = values.filter(Boolean).length;
    return {
      done: doneCount,
      total: values.length,
      percent: Math.round((doneCount / values.length) * 100)
    };
  }

  function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(angka);
  }

  return { get, update, reset, getProgress, formatRupiah };
})();