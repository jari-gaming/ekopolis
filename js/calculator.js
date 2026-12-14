// js/calculator.js — Mesin Simulasi Dampak Kebijakan Fiskal Pribadi

document.addEventListener("DOMContentLoaded", () => {
  const HISTORY_KEY = "ekopolis_fiscal_scenarios_v1";

  // Elemen DOM
  const elRegionName = document.getElementById("calc-region-name");
  const elRegionMeta = document.getElementById("calc-region-meta");
  const presetContainer = document.getElementById("calc-presets");
  const btnUseUmp = document.getElementById("btn-use-ump");

  const inpGaji = document.getElementById("inp-gaji");
  const inpPtkp = document.getElementById("inp-ptkp");
  const inpBelanjaPpn = document.getElementById("inp-belanja-ppn");
  const inpBelanjaPokok = document.getElementById("inp-belanja-pokok");
  const inpEnergi = document.getElementById("inp-energi");
  const inpCicilan = document.getElementById("inp-cicilan");

  const rngPpn = document.getElementById("rng-ppn");
  const rngEnergi = document.getElementById("rng-energi");
  const rngBunga = document.getElementById("rng-bunga");
  const rngPtkpShift = document.getElementById("rng-ptkp-shift");

  const lblPpn = document.getElementById("lbl-ppn");
  const lblEnergi = document.getElementById("lbl-energi");
  const lblBunga = document.getElementById("lbl-bunga");
  const lblPtkpShift = document.getElementById("lbl-ptkp-shift");

  const elStatusBadge = document.getElementById("calc-status-badge");
  const elDeltaMonth = document.getElementById("calc-delta-month");
  const elDeltaYear = document.getElementById("calc-delta-year");
  const elUmpRatio = document.getElementById("calc-ump-ratio");
  const elSisaKas = document.getElementById("calc-sisa-kas");
  const elBreakdownList = document.getElementById("calc-breakdown-list");
  const elInsight = document.getElementById("calc-insight-text");

  const btnSave = document.getElementById("btn-save-fiscal");
  const btnClearHistory = document.getElementById("btn-clear-scenarios");
  const historyGrid = document.getElementById("saved-scenarios-grid");

  let activePresetName = "Kenaikan PPN 12%";
  let latestCalc = null;

  // 1. Hitung PPh 21 Bulanan (Progresif)
  function calcMonthlyPPh21(gajiBulanan, ptkpTahunan) {
    const brutoTahunan = gajiBulanan * 12;
    const biayaJabatan = Math.min(
      brutoTahunan * TAX_RULES.biayaJabatanRate,
      TAX_RULES.biayaJabatanMaxTahunan
    );
    const netoTahunan = Math.max(0, brutoTahunan - biayaJabatan);
    let pkp = Math.floor(Math.max(0, netoTahunan - ptkpTahunan) / 1000) * 1000;

    let pajakTahunan = 0;
    let prevLimit = 0;

    for (const bracket of TAX_RULES.pphBrackets) {
      if (pkp <= prevLimit) break;
      const taxableInBracket = Math.min(pkp, bracket.limit) - prevLimit;
      pajakTahunan += taxableInBracket * bracket.rate;
      prevLimit = bracket.limit;
    }

    return Math.round(pajakTahunan / 12);
  }

  // 2. Sinkronisasi Banner Wilayah dari EkoState (Modul 2)
  function syncRegionContext() {
    const { region } = EkoState.get();
    elRegionName.textContent = region.nama;
    elRegionMeta.textContent = `(UMP ${EkoState.formatRupiah(region.ump)} • Inflasi ${region.inflasi}%)`;
  }

  // 3. Populate Dropdown PTKP & Tombol Preset
  function initControls() {
    inpPtkp.innerHTML = TAX_RULES.ptkpList
      .map((p) => `<option value="${p.id}">${p.label}</option>`)
      .join("");

    presetContainer.innerHTML = TAX_RULES.presets
      .map(
        (preset, idx) => `
          <button type="button" class="preset-chip ${idx === 0 ? "active" : ""}" data-preset="${preset.id}">
            ${preset.name}
          </button>
        `
      )
      .join("");

    presetContainer.querySelectorAll(".preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const preset = TAX_RULES.presets.find((p) => p.id === chip.dataset.preset);
        if (!preset) return;

        presetContainer.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");

        activePresetName = preset.name;
        rngPpn.value = preset.ppn;
        rngEnergi.value = preset.energiPct;
        rngBunga.value = preset.bungaDelta;
        rngPtkpShift.value = preset.ptkpShift;
        runCalculation();
      });
    });
  }

  // 4. Jalankan Perhitungan Utama
  function runCalculation() {
    const state = EkoState.get();
    const { region } = state;

    const gaji = Math.max(0, Number(inpGaji.value) || 0);
    const belanjaPpn = Math.max(0, Number(inpBelanjaPpn.value) || 0);
    const belanjaPokok = Math.max(0, Number(inpBelanjaPokok.value) || 0);
    const energi = Math.max(0, Number(inpEnergi.value) || 0);
    const cicilan = Math.max(0, Number(inpCicilan.value) || 0);

    const ptkpObj = TAX_RULES.ptkpList.find((p) => p.id === inpPtkp.value) || TAX_RULES.ptkpList[0];

    const ppnBaru = Number(rngPpn.value);
    const energiPct = Number(rngEnergi.value);
    const bungaDelta = Number(rngBunga.value);
    const ptkpShift = Number(rngPtkpShift.value);

    // Update label slider
    lblPpn.textContent = `${ppnBaru}%`;
    lblEnergi.textContent = `${energiPct > 0 ? "+" : ""}${energiPct}%`;
    lblBunga.textContent = `${bungaDelta > 0 ? "+" : ""}${bungaDelta}%`;
    lblPtkpShift.textContent = `${ptkpShift > 0 ? "+" : ""}${ptkpShift}%`;

    // A. Dampak Selisih PPN pada belanja ritel/jasa
    const ppnDiffRate = (ppnBaru - TAX_RULES.basePPN) / 100;
    const deltaPpn = Math.round(belanjaPpn * ppnDiffRate);

    // B. Dampak Energi & Efek Rambatan Logistik ke Pangan (25% dari % energi)
    const deltaEnergiLangsung = Math.round(energi * (energiPct / 100));
    const deltaRambatanPangan = Math.round(belanjaPokok * ((energiPct * 0.15) / 100));
    const deltaEnergiTotal = deltaEnergiLangsung + deltaRambatanPangan;

    // C. Dampak PPh 21 (akibat perubahan batas PTKP)
    const pphBase = calcMonthlyPPh21(gaji, ptkpObj.amount);
    const ptkpBaru = ptkpObj.amount * (1 + ptkpShift / 100);
    const pphBaru = calcMonthlyPPh21(gaji, ptkpBaru);
    const deltaPph = pphBaru - pphBase;

    // D. Dampak Suku Bunga pada Cicilan Mengambang (estimasi sensitivitas ~6,5% per kenaikan 1% bunga)
    const deltaCicilan = Math.round(cicilan * (bungaDelta * 0.065));

    // E. Tekanan Inflasi Wilayah Domisili (baseline pangan & belanja harian)
    const tekananInflasiWilayah = Math.round((belanjaPokok + belanjaPpn) * (region.inflasi / 100));

    // Total Selisih Kebijakan (di luar inflasi dasar agar jelas porsi kebijakan)
    const totalDeltaKebijakan = deltaPpn + deltaEnergiTotal + deltaPph + deltaCicilan;
    const totalPengeluaranBaru =
      belanjaPpn + belanjaPokok + energi + cicilan + pphBaru + totalDeltaKebijakan;
    const sisaKas = gaji - totalPengeluaranBaru;

    latestCalc = {
      gaji,
      totalDeltaKebijakan,
      skenario: `${activePresetName} (${region.nama})`,
      sisaKas,
      pphBaru,
      tekananInflasiWilayah,
      regionName: region.nama
    };

    // Render Angka Utama
    const sign = totalDeltaKebijakan > 0 ? "+" : "";
    elDeltaMonth.textContent = `${sign}${EkoState.formatRupiah(totalDeltaKebijakan)} / bln`;
    elDeltaMonth.className = "impact-big-number " + (
      totalDeltaKebijakan > 0 ? "" : totalDeltaKebijakan < 0 ? "relief" : "neutral"
    );

    elDeltaYear.textContent = `Setara ${sign}${EkoState.formatRupiah(totalDeltaKebijakan * 12)} per tahun (belum termasuk inflasi daerah ${region.inflasi}%)`;

    if (totalDeltaKebijakan > 0) {
      elStatusBadge.textContent = "Beban Pengeluaran Naik";
      elStatusBadge.className = "impact-pill warn";
    } else if (totalDeltaKebijakan < 0) {
      elStatusBadge.textContent = "Penghematan Fiskal";
      elStatusBadge.className = "impact-pill good";
    } else {
      elStatusBadge.textContent = "Netral (0%)";
      elStatusBadge.className = "impact-pill good";
    }

    const umpRatio = region.ump > 0 ? (gaji / region.ump).toFixed(2) : "0";
    elUmpRatio.textContent = `${umpRatio}x UMP`;
    elSisaKas.textContent = EkoState.formatRupiah(sisaKas);
    elSisaKas.style.color = sisaKas < 0 ? "var(--accent-danger)" : "var(--accent-success)";

    // Render Breakdown Bar
    const items = [
      { label: `Perubahan PPN (11% → ${ppnBaru}%)`, val: deltaPpn, color: "#38bdf8" },
      { label: `BBM/Energi & Rambatan Pangan (${energiPct > 0 ? "+" : ""}${energiPct}%)`, val: deltaEnergiTotal, color: "#fbbf24" },
      { label: `Selisih PPh 21 (Estimasi PPh: ${EkoState.formatRupiah(pphBaru)}/bln)`, val: deltaPph, color: "#818cf8" },
      { label: `Sensitivitas Cicilan/KPR (${bungaDelta > 0 ? "+" : ""}${bungaDelta}%)`, val: deltaCicilan, color: "#fb7185" },
      { label: `Tekanan Inflasi ${region.nama} (${region.inflasi}%/thn)`, val: tekananInflasiWilayah, color: "#94a3b8" }
    ];

    const maxAbs = Math.max(...items.map((i) => Math.abs(i.val)), 1);

    elBreakdownList.innerHTML = items.map((item) => {
      const pct = Math.min(100, Math.round((Math.abs(item.val) / maxAbs) * 100));
      const itemSign = item.val > 0 ? "+" : "";
      const valColor = item.val > 0 ? "var(--accent-danger)" : item.val < 0 ? "var(--accent-success)" : "var(--text-muted)";

      return `
        <div class="breakdown-row">
          <div class="breakdown-top">
            <span>${item.label}</span>
            <strong style="color:${valColor}">${itemSign}${EkoState.formatRupiah(item.val)}</strong>
          </div>
          <div class="breakdown-track">
            <div class="breakdown-bar" style="width:${pct}%; background:${item.color};"></div>
          </div>
        </div>
      `;
    }).join("");

    // Render Insight Kontekstual
    const persenBeban = gaji > 0 ? ((totalDeltaKebijakan / gaji) * 100).toFixed(2) : 0;
    if (sisaKas < 0) {
      elInsight.textContent = `Peringatan: Dengan gaji ${umpRatio}x UMP ${region.nama}, kombinasi pengeluaran dan kebijakan ini membuat arus kas defisit ${EkoState.formatRupiah(Math.abs(sisaKas))}/bulan. Perlu penyesuaian pos belanja non-pokok.`;
    } else if (totalDeltaKebijakan > 0) {
      elInsight.textContent = `Kebijakan ini menggerus sekitar ${persenBeban}% dari penghasilan bulananmu. Ditambah inflasi ${region.nama} (${region.inflasi}%), daya beli efektifmu turun sekitar ${EkoState.formatRupiah(totalDeltaKebijakan + tekananInflasiWilayah)}/bulan.`;
    } else {
      elInsight.textContent = `Skenario ini memberi ruang fiskal tambahan sebesar ${EkoState.formatRupiah(Math.abs(totalDeltaKebijakan))}/bulan yang dapat menahan tekanan inflasi ${region.nama} (${region.inflasi}%).`;
    }
  }

  // 5. Riwayat Skenario di localStorage
  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
      return [];
    }
  }

  function renderHistory() {
    const list = getHistory();
    if (list.length === 0) {
      historyGrid.innerHTML = `<p class="muted-text small-note">Belum ada skenario tersimpan. Atur simulasi di atas lalu klik tombol simpan.</p>`;
      return;
    }

    historyGrid.innerHTML = list.map((item) => {
      const sign = item.delta > 0 ? "+" : "";
      const color = item.delta > 0 ? "var(--accent-danger)" : "var(--accent-success)";
      return `
        <div class="scenario-mini-card">
          <span class="step-tag">${item.waktu} • ${item.region}</span>
          <div style="font-weight:600; font-size:0.9rem;">${item.nama}</div>
          <strong style="color:${color}">${sign}${EkoState.formatRupiah(item.delta)} / bln</strong>
          <span class="muted-text small-note">Gaji: ${EkoState.formatRupiah(item.gaji)} • Sisa Kas: ${EkoState.formatRupiah(item.sisaKas)}</span>
        </div>
      `;
    }).join("");
  }

  // Event Listeners Input & Slider
  [inpGaji, inpPtkp, inpBelanjaPpn, inpBelanjaPokok, inpEnergi, inpCicilan].forEach((el) => {
    el.addEventListener("input", runCalculation);
  });

  [rngPpn, rngEnergi, rngBunga, rngPtkpShift].forEach((rng) => {
    rng.addEventListener("input", () => {
      activePresetName = "Simulasi Kustom";
      presetContainer.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("active"));
      runCalculation();
    });
  });

  btnUseUmp.addEventListener("click", () => {
    const { region } = EkoState.get();
    inpGaji.value = region.ump;
    inpBelanjaPpn.value = Math.round(region.ump * 0.35);
    inpBelanjaPokok.value = Math.round(region.ump * 0.3);
    inpEnergi.value = Math.round(region.ump * 0.12);
    runCalculation();
  });

  btnSave.addEventListener("click", () => {
    if (!latestCalc) return;

    // 1. Update EkoState (Otomatis menyalakan titik hijau Modul 3 & update Dashboard)
    EkoState.update(
      "personalImpact",
      {
        gajiBulanan: latestCalc.gaji,
        selisihBulanan: latestCalc.totalDeltaKebijakan,
        skenarioTerakhir: latestCalc.skenario
      },
      "calculator"
    );

    // 2. Simpan ke Riwayat lokal (maksimal 4 terbaru)
    const list = getHistory();
    const waktu = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    list.unshift({
      nama: activePresetName,
      region: latestCalc.regionName,
      delta: latestCalc.totalDeltaKebijakan,
      gaji: latestCalc.gaji,
      sisaKas: latestCalc.sisaKas,
      waktu
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 4)));
    renderHistory();

    btnSave.textContent = "✓ Tersimpan di Dashboard & Riwayat";
    setTimeout(() => {
      btnSave.textContent = "Simpan Skenario ke Dashboard & Riwayat";
    }, 1800);
  });

  btnClearHistory.addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
  });

  // Dengarkan perubahan wilayah dari Modul 2 atau Reset dari Dashboard
  window.addEventListener("ekopolis:stateChanged", (e) => {
    syncRegionContext();
    runCalculation();
    if (!e.detail.completed.calculator) {
      localStorage.removeItem(HISTORY_KEY);
      renderHistory();
    }
  });

  // Inisialisasi Awal
  initControls();
  syncRegionContext();
  runCalculation();
  renderHistory();
});