// js/home.js — Sinkronisasi Pratinjau Sesi & Smart CTA pada Halaman Beranda

document.addEventListener("DOMContentLoaded", () => {
  const MODULE_STEPS = [
    { key: "compass", label: "Modul 1: Kompas", href: "compass.html" },
    { key: "heatmap", label: "Modul 2: Peta Regional", href: "heatmap.html" },
    { key: "calculator", label: "Modul 3: Fiskal", href: "calculator.html" },
    { key: "apbn", label: "Modul 4: APBN", href: "apbn.html" },
    { key: "crisis", label: "Modul 5: Krisis", href: "crisis.html" }
  ];

  const primaryCta = document.getElementById("home-primary-cta");
  const bottomCta = document.getElementById("home-bottom-cta");
  const statusPill = document.getElementById("home-status-pill");
  const previewProgress = document.getElementById("home-preview-progress");
  const previewBar = document.getElementById("home-preview-bar");

  const elProfile = document.getElementById("home-preview-profile");
  const elRegion = document.getElementById("home-preview-region");
  const elApbn = document.getElementById("home-preview-apbn");
  const elCrisis = document.getElementById("home-preview-crisis");

  function syncHomeState() {
    const state = EkoState.get();
    const progress = EkoState.getProgress();

    previewProgress.textContent = `${progress.done} / ${progress.total} Modul`;
    previewBar.style.width = `${progress.percent}%`;

    // Update titik hijau di 5 kartu alur
    Object.entries(state.completed).forEach(([key, isDone]) => {
      const dot = document.getElementById(`home-dot-${key}`);
      if (dot) dot.classList.toggle("done", isDone);
    });

    // Update 4 ringkasan mini
    elProfile.textContent = state.profile.archetype;
    elRegion.textContent = state.region.nama;

    const def = state.apbnResult.surplusDefisitPersen;
    elApbn.textContent = def === 0 ? "Seimbang (0%)" : def > 0 ? `Surplus +${def}%` : `Defisit ${def}%`;
    elCrisis.textContent = state.crisisResult.statusAkhir;

    // Sesuaikan CTA utama & pill status
    const nextIncomplete = MODULE_STEPS.find((s) => !state.completed[s.key]);

    if (progress.done === 0) {
      statusPill.textContent = "Pengunjung Baru";
      statusPill.classList.remove("complete");
      primaryCta.href = "compass.html";
      primaryCta.textContent = "Mulai Simulasi (Modul 1) →";
      bottomCta.href = "compass.html";
      bottomCta.textContent = "Mulai Sekarang →";
    } else if (nextIncomplete) {
      statusPill.textContent = `Aktif (${progress.done}/5)`;
      statusPill.classList.remove("complete");
      primaryCta.href = nextIncomplete.href;
      primaryCta.textContent = `Lanjutkan ke ${nextIncomplete.label} →`;
      bottomCta.href = nextIncomplete.href;
      bottomCta.textContent = `Lanjut ke ${nextIncomplete.label} →`;
    } else {
      statusPill.textContent = "✓ Ekosistem Lengkap";
      statusPill.classList.add("complete");
      primaryCta.href = "dashboard.html#ecosystem-report";
      primaryCta.textContent = "Lihat Rapor Lengkap 5/5 →";
      bottomCta.href = "crisis.html";
      bottomCta.textContent = "Uji Ulang Simulasi Krisis →";
    }
  }

  window.addEventListener("ekopolis:stateChanged", syncHomeState);
  syncHomeState();
});