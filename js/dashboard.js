// js/dashboard.js — Sinkronisasi Dashboard, Aksi Pintar, & Rapor Ekosistem Terpadu

document.addEventListener("DOMContentLoaded", () => {
  const btnReset = document.getElementById("btn-reset-state");
  const btnNextStep = document.getElementById("btn-next-step");
  const elProgressHint = document.getElementById("progress-hint");

  const elReportBadge = document.getElementById("report-badge");
  const elReportTime = document.getElementById("report-timestamp");
  const elReportNarrative = document.getElementById("report-narrative");
  const elReportHighlights = document.getElementById("report-highlights");

  const btnCopyReport = document.getElementById("btn-copy-report");
  const btnExportJson = document.getElementById("btn-export-json");
  const btnPrintReport = document.getElementById("btn-print-report");

  const MODULE_STEPS = [
    { key: "compass", label: "Modul 1: Kompas Kebijakan", href: "compass.html" },
    { key: "heatmap", label: "Modul 2: Peta Regional", href: "heatmap.html" },
    { key: "calculator", label: "Modul 3: Kalkulator Fiskal", href: "calculator.html" },
    { key: "apbn", label: "Modul 4: Simulator APBN", href: "apbn.html" },
    { key: "crisis", label: "Modul 5: Game Krisis", href: "crisis.html" }
  ];

  let plainTextSummary = "";

  function getApbnLabel(defisit) {
    if (defisit === 0) return "Seimbang (0% PDB)";
    return defisit > 0 ? `Surplus +${defisit}% PDB` : `Defisit ${defisit}% PDB`;
  }

  function renderExecutiveReport(state, progress) {
    const nowStr = new Date().toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short"
    });
    elReportTime.textContent = `Pembaruan terakhir: ${nowStr} • Progres ${progress.done}/${progress.total} Modul`;

    const isComplete = progress.done === progress.total;
    elReportBadge.textContent = isComplete
      ? "✓ Rapor Lengkap (5/5 Modul)"
      : `Draf Rapor (${progress.done}/5 Modul Selesai)`;

    const tandaFiskal = state.personalImpact.selisihBulanan > 0 ? "+" : "";
    const fiskalText = `${tandaFiskal}${EkoState.formatRupiah(state.personalImpact.selisihBulanan)}/bulan`;
    const apbnLabel = getApbnLabel(state.apbnResult.surplusDefisitPersen);
    const avgMakro = Math.round(
      (state.apbnResult.cadanganDevisa +
        state.apbnResult.kepercayaanInvestor +
        state.apbnResult.dayaBeli +
        state.apbnResult.stabilitasKurs) / 4
    );

    // Susun Narasi Lintas Modul
    const p1 = state.completed.compass
      ? `Secara ideologi kebijakan, kamu terpetakan sebagai <strong>${state.profile.archetype}</strong> (Ekonomi X: ${state.profile.xScore}, Tata Kelola Y: ${state.profile.yScore}).`
      : `Profil ideologi di <strong>Modul 1 (Kompas)</strong> belum diuji, sehingga kecenderungan dasar kebijakan masih netral.`;

    const p2 = state.completed.heatmap
      ? `Dalam konteks kewilayahan, acuan ekonomimu berpusat di <strong>${state.region.nama}</strong> dengan UMP ${EkoState.formatRupiah(state.region.ump)} dan inflasi ${state.region.inflasi}%.`
      : `Wilayah domisili saat ini menggunakan acuan bawaan <strong>${state.region.nama}</strong> (UMP ${EkoState.formatRupiah(state.region.ump)}).`;

    const p3 = state.completed.calculator
      ? `Pada skala mikro rumah tangga, simulasi <em>${state.personalImpact.skenarioTerakhir}</em> menggeser pengeluaran pribadimu sebesar <strong>${fiskalText}</strong>.`
      : `Simulasi dampak pajak & daya beli pribadi di <strong>Modul 3</strong> belum disimpan.`;

    const p4 = state.completed.apbn
      ? `Saat memegang kendali fiskal nasional di Modul 4, kamu mengesahkan postur <strong>${apbnLabel}</strong> dengan rata-rata modal ketahanan makro <strong>${avgMakro}/100</strong>.`
      : `Postur APBN di <strong>Modul 4</strong> belum disahkan sehingga ketahanan makro masih di angka standar.`;

    const p5 = state.completed.crisis
      ? `Pada ujian puncak <strong>Game Simulasi Krisis</strong>, arah kebijakanmu berhasil menjaga stabilitas negara selama <strong>${state.crisisResult.kuartalBertahan} kuartal</strong> dengan hasil akhir <strong>${state.crisisResult.statusAkhir}</strong>.`
      : `Ujian ketahanan krisis di <strong>Modul 5</strong> belum dijalankan.`;

    elReportNarrative.innerHTML = `<p>${p1} ${p2} ${p3}</p><p>${p4} ${p5}</p>`;

    // Kartu Sorotan 4 Pilar
    elReportHighlights.innerHTML = `
      <div class="highlight-box">
        <span class="step-tag">Arketipe & Wilayah</span>
        <strong>${state.profile.archetype}</strong>
        <span class="muted-text small-note">${state.region.nama} (Inflasi ${state.region.inflasi}%)</span>
      </div>
      <div class="highlight-box">
        <span class="step-tag">Dampak Dompet Pribadi</span>
        <strong>${fiskalText}</strong>
        <span class="muted-text small-note">${state.personalImpact.skenarioTerakhir}</span>
      </div>
      <div class="highlight-box">
        <span class="step-tag">Postur APBN & Modal</span>
        <strong>${apbnLabel}</strong>
        <span class="muted-text small-note">Devisa ${state.apbnResult.cadanganDevisa} • Investor ${state.apbnResult.kepercayaanInvestor} • Daya Beli ${state.apbnResult.dayaBeli} • Kurs ${state.apbnResult.stabilitasKurs}</span>
      </div>
      <div class="highlight-box">
        <span class="step-tag">Hasil Simulasi Krisis</span>
        <strong>${state.crisisResult.statusAkhir}</strong>
        <span class="muted-text small-note">Bertahan ${state.crisisResult.kuartalBertahan} / 12 Kuartal</span>
      </div>
    `;

    // Siapkan format teks polos untuk fitur Salin Ringkasan
    plainTextSummary = [
      "=== RAPOR EKOSISTEM EKOPOLIS ===",
      `Tanggal: ${nowStr}`,
      `Progres: ${progress.done}/${progress.total} Modul`,
      "",
      `1. Profil Ideologi : ${state.profile.archetype} (X: ${state.profile.xScore}, Y: ${state.profile.yScore})`,
      `2. Wilayah Domisili: ${state.region.nama} (UMP ${EkoState.formatRupiah(state.region.ump)}, Inflasi ${state.region.inflasi}%)`,
      `3. Dampak Fiskal   : ${fiskalText} (${state.personalImpact.skenarioTerakhir})`,
      `4. Postur APBN     : ${apbnLabel} | Modal Makro: Devisa ${state.apbnResult.cadanganDevisa}, Investor ${state.apbnResult.kepercayaanInvestor}, Daya Beli ${state.apbnResult.dayaBeli}, Kurs ${state.apbnResult.stabilitasKurs}`,
      `5. Ketahanan Krisis: ${state.crisisResult.statusAkhir} (${state.crisisResult.kuartalBertahan}/8 Kuartal)`
    ].join("\n");
  }

  function renderDashboard() {
    const state = EkoState.get();
    const progress = EkoState.getProgress();

    document.getElementById("progress-text").textContent = `${progress.done} / ${progress.total} Modul`;
    document.getElementById("progress-fill").style.width = `${progress.percent}%`;

    // Update Tombol Langkah Pintar & Hindari Tombol Redundan
    const secondaryHeroBtn = document.querySelector('.hero-actions a[href="#ecosystem-report"]');
    const nextIncomplete = MODULE_STEPS.find((step) => !state.completed[step.key]);

    if (nextIncomplete) {
      btnNextStep.href = nextIncomplete.href;
      btnNextStep.textContent = `Lanjut ke ${nextIncomplete.label} →`;
      elProgressHint.textContent = `Langkah berikutnya: ${nextIncomplete.label}`;
      if (secondaryHeroBtn) {
        secondaryHeroBtn.href = "#ecosystem-report";
        secondaryHeroBtn.textContent = "Lihat Rapor Kebijakan";
      }
    } else {
      btnNextStep.href = "#ecosystem-report";
      btnNextStep.textContent = "✓ Semua Modul Selesai — Lihat Rapor ↓";
      elProgressHint.textContent = "Seluruh 5 modul terhubung! Kamu bisa cetak atau ekspor rapormu.";
      if (secondaryHeroBtn) {
        secondaryHeroBtn.href = "crisis.html";
        secondaryHeroBtn.textContent = "Uji Ulang Simulasi Krisis →";
      }
    }

    // Update Titik Hijau
    Object.entries(state.completed).forEach(([key, isDone]) => {
      const dot = document.getElementById(`status-${key}`);
      if (dot) dot.classList.toggle("done", isDone);
    });

    // Modul 1: Kompas
    document.getElementById("dash-profile").textContent = state.profile.archetype;
    document.getElementById("dash-profile-sub").textContent =
      `Sumbu X: ${state.profile.xScore} | Sumbu Y: ${state.profile.yScore}`;

    // Modul 2: Wilayah
    document.getElementById("dash-region").textContent = state.region.nama;
    document.getElementById("dash-region-sub").textContent =
      `UMP: ${EkoState.formatRupiah(state.region.ump)} • Inflasi: ${state.region.inflasi}%`;

    // Modul 3: Fiskal
    const tanda = state.personalImpact.selisihBulanan > 0 ? "+" : "";
    document.getElementById("dash-impact").textContent =
      `${tanda}${EkoState.formatRupiah(state.personalImpact.selisihBulanan)} / bln`;
    document.getElementById("dash-impact-sub").textContent = state.personalImpact.skenarioTerakhir;

    // Modul 4: APBN
    const defisit = state.apbnResult.surplusDefisitPersen;
    const labelApbn = defisit === 0
      ? "Seimbang (0%)"
      : defisit > 0
        ? `Surplus +${defisit}%`
        : `Defisit ${defisit}%`;
    document.getElementById("dash-apbn").textContent = labelApbn;
    document.getElementById("dash-apbn-sub").textContent =
      `Cadangan: ${state.apbnResult.cadanganDevisa} • Investor: ${state.apbnResult.kepercayaanInvestor}`;

    // Modul 5: Krisis
    document.getElementById("dash-crisis").textContent = state.crisisResult.statusAkhir;
    document.getElementById("dash-crisis-sub").textContent =
      `Rekor bertahan: ${state.crisisResult.kuartalBertahan} kuartal`;

    renderExecutiveReport(state, progress);
  }

  // Event Listeners Aksi Rapor & Reset
  btnCopyReport.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(plainTextSummary);
      if (window.EkoToast) window.EkoToast("Ringkasan rapor berhasil disalin ke clipboard!");
    } catch {
      await EkoModal.alert({
        title: "Gagal Menyalin Otomatis",
        message: "Browser membatasi akses clipboard. Silakan gunakan tombol Unduh JSON atau Cetak / Simpan PDF.",
        variant: "warning"
      });
    }
  });

  btnExportJson.addEventListener("click", () => {
    const exportPayload = {
      aplikasi: "EkoPolis",
      dieksportPada: new Date().toISOString(),
      data: EkoState.get()
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ekopolis-rapor-kebijakan.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    if (window.EkoToast) window.EkoToast("File ekopolis-rapor-kebijakan.json berhasil diunduh.");
  });

  btnPrintReport.addEventListener("click", () => {
    window.print();
  });

  btnReset.addEventListener("click", async () => {
    const confirmed = await EkoModal.confirm({
      title: "Reset Semua Data Simulasi?",
      message: "Seluruh hasil Kompas Kebijakan, wilayah domisili, riwayat fiskal, postur APBN, dan rekor Krisis akan dihapus permanen dari browser ini.",
      confirmText: "Ya, Reset Semua",
      cancelText: "Batal",
      variant: "danger"
    });

    if (confirmed) {
      localStorage.removeItem("ekopolis_fiscal_scenarios_v1");
      EkoState.reset();
      if (window.EkoToast) window.EkoToast("Seluruh data simulasi telah direset.");
    }
  });

  window.addEventListener("ekopolis:stateChanged", renderDashboard);
  renderDashboard();
});