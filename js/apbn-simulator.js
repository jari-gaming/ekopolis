// js/apbn-simulator.js — Mesin Simulasi APBN, Chart.js, & Integrasi Kompas/Krisis

document.addEventListener("DOMContentLoaded", () => {
  const { pendapatanNegara, pdbNasional, batasDefisitUU, sectors, presets } = APBN_CONFIG;

  // Elemen DOM
  const elProfileName = document.getElementById("apbn-profile-name");
  const presetWrap = document.getElementById("apbn-presets");
  const elKpiPendapatan = document.getElementById("kpi-pendapatan");
  const elKpiBelanja = document.getElementById("kpi-belanja");
  const elKpiBalance = document.getElementById("kpi-balance");
  const elFiscalRule = document.getElementById("kpi-fiscal-rule");
  const elAlerts = document.getElementById("apbn-alerts");
  const slidersContainer = document.getElementById("sector-sliders-list");
  const btnReset = document.getElementById("btn-apbn-reset");

  const elMacroMeters = document.getElementById("macro-meters");
  const elAlignmentScore = document.getElementById("alignment-score");
  const elAlignmentFeedback = document.getElementById("alignment-feedback");
  const btnSave = document.getElementById("btn-save-apbn");
  const chartCanvas = document.getElementById("apbn-chart");

  // State lokal alokasi (Triliun Rp)
  const allocations = {};
  sectors.forEach((s) => {
    allocations[s.id] = s.defaultVal;
  });

  let chartInstance = null;
  let latestResult = null;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  // 1. Render Preset Chips
  function initPresets() {
    presetWrap.innerHTML = presets
      .map(
        (p, idx) => `
          <button type="button" class="preset-chip ${idx === 0 ? "active" : ""}" data-preset="${p.id}">
            ${p.nama}
          </button>
        `
      )
      .join("");

    presetWrap.querySelectorAll(".preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const found = presets.find((p) => p.id === chip.dataset.preset);
        if (!found) return;

        presetWrap.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");

        Object.entries(found.values).forEach(([id, val]) => {
          allocations[id] = val;
          const rng = document.getElementById(`rng-${id}`);
          if (rng) rng.value = val;
        });

        recalculateAll();
      });
    });
  }

  // 2. Render 6 Kartu Slider Sektor
  function initSliders() {
    slidersContainer.innerHTML = sectors
      .map(
        (s) => `
          <div class="sector-card" id="card-${s.id}">
            <div class="sector-top">
              <div class="sector-title-wrap">
                <span class="sector-dot" style="background:${s.color}"></span>
                <strong>${s.nama}</strong>
              </div>
              <div class="sector-val-group">
                <strong id="val-${s.id}">Rp${s.defaultVal} T</strong>
                <span id="pct-${s.id}" class="muted-text">(0%)</span>
              </div>
            </div>
            <input
              type="range"
              id="rng-${s.id}"
              class="glass-range"
              min="${s.min}"
              max="${s.max}"
              step="${s.step}"
              value="${s.defaultVal}"
            />
            <div class="sector-meta">
              <span>${s.desc}</span>
              ${s.mandatoryMinPct > 0 ? `<strong id="min-${s.id}">Min ${s.mandatoryMinPct}%</strong>` : ""}
            </div>
          </div>
        `
      )
      .join("");

    sectors.forEach((s) => {
      const rng = document.getElementById(`rng-${s.id}`);
      rng.addEventListener("input", () => {
        allocations[s.id] = Number(rng.value);
        presetWrap.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("active"));
        recalculateAll();
      });
    });
  }

 // 3. Inisialisasi & Update Chart.js (Adaptif Tema & Lebar Layar)
  function getChartTextColor() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "#334155" : "#cbd5e1";
  }

  function getLegendPosition() {
    return window.innerWidth <= 640 ? "bottom" : "right";
  }

  function renderChart() {
    if (typeof Chart === "undefined") return;

    const dataValues = sectors.map((s) => allocations[s.id]);
    const labels = sectors.map((s) => s.nama);
    const colors = sectors.map((s) => s.color);

    if (!chartInstance) {
      chartInstance = new Chart(chartCanvas, {
        type: "doughnut",
        data: {
          labels,
          datasets: [
            {
              data: dataValues,
              backgroundColor: colors,
              borderColor: "transparent",
              hoverOffset: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          plugins: {
            legend: {
              position: getLegendPosition(),
              labels: {
                color: getChartTextColor(),
                boxWidth: 12,
                padding: 12,
                font: { size: 11 }
              }
            },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                  const pct = ((ctx.raw / total) * 100).toFixed(1);
                  return ` Rp${ctx.raw} T (${pct}%)`;
                }
              }
            }
          }
        }
      });
    } else {
      chartInstance.data.datasets[0].data = dataValues;
      chartInstance.options.plugins.legend.position = getLegendPosition();
      chartInstance.options.plugins.legend.labels.color = getChartTextColor();
      chartInstance.update();
    }
  }

  // 4. Evaluasi Konsistensi vs Profil Kompas Kebijakan (Modul 1)
  function evaluateIdeologyAlignment(totalBelanja, defisitDiff) {
    const state = EkoState.get();
    elProfileName.textContent = state.profile.archetype;

    if (!state.completed.compass) {
      elAlignmentScore.textContent = "Belum Tersambung";
      elAlignmentFeedback.innerHTML =
        `Kamu belum menyelesaikan <strong>Modul 1 (Kompas Kebijakan)</strong>. Selesaikan tes Kompas terlebih dahulu untuk melihat seberapa konsisten APBN-mu dengan pandangan ekonomimu.`;
      return;
    }

    // Konversi postur APBN ke koordinat sumbu (-10 s.d. +10)
    const socialShare = (allocations.pendidikan + allocations.kesehatan + allocations.subsidi + allocations.ekonomiHijau) / totalBelanja;
    const tkdShare = (allocations.tkd + allocations.digitalUmkm * 0.35) / totalBelanja;

    const apbnX = clamp((0.477 - socialShare) * 55 + defisitDiff * 2.5, -10, 10);
    const apbnY = clamp((0.262 - tkdShare) * 65, -10, 10);

    const dx = state.profile.xScore - apbnX;
    const dy = state.profile.yScore - apbnY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const matchPct = clamp(Math.round(100 - (distance / 16) * 100), 15, 100);

    elAlignmentScore.textContent = `${matchPct}% Selaras`;
    elAlignmentScore.style.color =
      matchPct >= 75 ? "var(--accent-success)" : matchPct >= 50 ? "var(--accent-warning)" : "var(--accent-danger)";

    const xDesc = apbnX < -1.5 ? "bercorak intervensi sosial kuat" : apbnX > 1.5 ? "bercorak disiplin pasar & pro-investasi" : "bercorak seimbang";
    const yDesc = apbnY < -1.5 ? "condong ke desentralisasi daerah" : apbnY > 1.5 ? "condong ke kendali pemerintah pusat" : "berimbang antara pusat dan daerah";

    elAlignmentFeedback.innerHTML =
      `Postur APBN-mu saat ini <strong>${xDesc}</strong> dan <strong>${yDesc}</strong>. ` +
      `Dibandingkan profilmu (<strong>${state.profile.archetype}</strong>, X:${state.profile.xScore} | Y:${state.profile.yScore}), ` +
      (matchPct >= 75
        ? `keputusan anggaranmu sangat konsisten dengan prinsip kebijakanmu.`
        : matchPct >= 50
          ? `ada beberapa kompromi pragmatis antara prinsip idealmu dan realitas fiskal.`
          : `alokasi anggaran ini berlawanan cukup jauh dengan hasil Kompas Kebijakanmu—menarik untuk diuji di simulasi krisis.`);
  }

  // 5. Hitung Total APBN, Aturan UU, & 4 Indikator Makro
  function recalculateAll() {
    const totalBelanja = sectors.reduce((sum, s) => sum + allocations[s.id], 0);
    const balanceTriliun = pendapatanNegara - totalBelanja;
    const balancePctPdb = Number(((balanceTriliun / pdbNasional) * 100).toFixed(2));
    const alerts = [];

    // Update KPI Utama
    elKpiPendapatan.textContent = `Rp${pendapatanNegara.toLocaleString("id-ID")} T`;
    elKpiBelanja.textContent = `Rp${totalBelanja.toLocaleString("id-ID")} T`;

    const signT = balanceTriliun > 0 ? "+" : "";
    const signP = balancePctPdb > 0 ? "+" : "";
    elKpiBalance.textContent = `${signT}Rp${balanceTriliun.toLocaleString("id-ID")} T (${signP}${balancePctPdb}% PDB)`;
    elKpiBalance.style.color =
      balancePctPdb < batasDefisitUU
        ? "var(--accent-danger)"
        : balancePctPdb >= 0
          ? "var(--accent-success)"
          : "var(--accent-primary)";

    const breachUU = balancePctPdb < batasDefisitUU;
    if (breachUU) {
      elFiscalRule.textContent = "⚠ Melanggar Batas UU (-3,0% PDB)";
      elFiscalRule.className = "rule-pill danger";
      alerts.push(
        `<strong>Pelanggaran Disiplin Fiskal:</strong> Defisit mencapai ${balancePctPdb}% PDB (melewati batas maksimal -3,0% PDB). Kepercayaan investor dan stabilitas mata uang mendapat penalti berat.`
      );
    } else if (balancePctPdb >= 0) {
      elFiscalRule.textContent = "✓ Surplus Fiskal Sehat";
      elFiscalRule.className = "rule-pill ok";
    } else {
      elFiscalRule.textContent = "✓ Aman (Di Bawah Batas UU -3,0%)";
      elFiscalRule.className = "rule-pill ok";
    }

    // Update Tiap Kartu Sektor & Cek Batas Minimal Wajib
    let mandatoryViolationPenalty = 0;
    sectors.forEach((s) => {
      const val = allocations[s.id];
      const pct = Number(((val / totalBelanja) * 100).toFixed(1));
      const card = document.getElementById(`card-${s.id}`);

      document.getElementById(`val-${s.id}`).textContent = `Rp${val} T`;
      document.getElementById(`pct-${s.id}`).textContent = `(${pct}%)`;

      const violated = s.mandatoryMinPct > 0 && pct < s.mandatoryMinPct;
      card.classList.toggle("violated", violated);

      if (violated) {
        mandatoryViolationPenalty += 8;
        alerts.push(
          `<strong>Batas Minimal ${s.nama}:</strong> Porsi saat ini ${pct}%, masih di bawah ketentuan minimal ${s.mandatoryMinPct}% dari total belanja.`
        );
      }
    });

    // Render Kotak Peringatan
    if (alerts.length > 0) {
      elAlerts.classList.remove("hidden");
      elAlerts.innerHTML = alerts.map((msg) => `<div class="alert-banner">${msg}</div>`).join("");
    } else {
      elAlerts.classList.add("hidden");
      elAlerts.innerHTML = "";
    }

    // Hitung Deviasi dari Baseline untuk 4 Indikator Makro (Skala 10–95)
    const dPend = allocations.pendidikan - 760;
    const dKes = allocations.kesehatan - 480;
    const dSub = allocations.subsidi - 420;
    const dInf = allocations.infrastruktur - 500;
    const dHan = allocations.hankam - 360;
    const dTkd = allocations.tkd - 880;
    const dDig = (allocations.digitalUmkm || 200) - 200;
    const dHij = (allocations.ekonomiHijau || 180) - 180;

    const defisitDiff = balancePctPdb - -2.0;
    const uuPenalty = breachUU ? Math.abs(batasDefisitUU - balancePctPdb) * 16 : 0;

    const cadanganDevisa = Math.round(
      clamp(58 + defisitDiff * 10 - dSub * 0.035 + dInf * 0.025 + dHij * 0.04 + dDig * 0.025 - uuPenalty * 0.5, 10, 95)
    );
    const kepercayaanInvestor = Math.round(
      clamp(58 + defisitDiff * 9 + dInf * 0.05 + dPend * 0.025 + dHan * 0.03 + dDig * 0.055 + dHij * 0.05 - dSub * 0.025 - uuPenalty - mandatoryViolationPenalty * 0.5, 10, 95)
    );
    const dayaBeli = Math.round(
      clamp(58 + dSub * 0.07 + dKes * 0.065 + dPend * 0.035 + dTkd * 0.025 + dDig * 0.045 - mandatoryViolationPenalty, 10, 95)
    );
    const stabilitasKurs = Math.round(
      clamp(58 + defisitDiff * 8.5 + dHan * 0.025 + dHij * 0.03 + dSub * 0.015 - uuPenalty * 0.9, 10, 95)
    );

    latestResult = {
      surplusDefisitPersen: balancePctPdb,
      cadanganDevisa,
      kepercayaanInvestor,
      dayaBeli,
      stabilitasKurs
    };

    // Render 4 Meteran Makro
    const meters = [
      { label: "Cadangan Devisa", val: cadanganDevisa },
      { label: "Kepercayaan Investor", val: kepercayaanInvestor },
      { label: "Daya Beli Rakyat", val: dayaBeli },
      { label: "Stabilitas Mata Uang", val: stabilitasKurs }
    ];

    elMacroMeters.innerHTML = meters
      .map((m) => {
        const barColor =
          m.val >= 65 ? "var(--accent-success)" : m.val >= 40 ? "var(--accent-primary)" : "var(--accent-danger)";
        return `
          <div class="macro-row">
            <div class="macro-row-head">
              <span>${m.label}</span>
              <strong style="color:${barColor}">${m.val} / 100</strong>
            </div>
            <div class="macro-track">
              <div class="macro-fill" style="width:${m.val}%; background:${barColor};"></div>
            </div>
          </div>
        `;
      })
      .join("");

    evaluateIdeologyAlignment(totalBelanja, defisitDiff);
    renderChart();
  }

  // Event Listeners
  btnReset.addEventListener("click", () => {
    sectors.forEach((s) => {
      allocations[s.id] = s.defaultVal;
      document.getElementById(`rng-${s.id}`).value = s.defaultVal;
    });
    presetWrap.querySelectorAll(".preset-chip").forEach((c, idx) => c.classList.toggle("active", idx === 0));
    recalculateAll();
  });

  btnSave.addEventListener("click", () => {
    if (!latestResult) return;

    EkoState.update("apbnResult", latestResult, "apbn");

    btnSave.textContent = "✓ Postur APBN Disahkan & Siap untuk Krisis";
    setTimeout(() => {
      btnSave.textContent = "Sahkan Postur APBN & Kunci Modal Krisis";
    }, 2000);
  });

  // Update warna legenda Chart.js saat Mode Terang/Gelap diubah
  window.addEventListener("ekopolis:themeChanged", renderChart);

  window.addEventListener("resize", () => {
    if (chartInstance && chartInstance.options.plugins.legend.position !== getLegendPosition()) {
      renderChart();
    }
  });

  // Inisialisasi
  initPresets();
  initSliders();
  recalculateAll();
});