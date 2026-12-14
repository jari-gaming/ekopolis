// js/heatmap.js — Peta Koroplet SVG Interaktif & Perbandingan Wilayah

document.addEventListener("DOMContentLoaded", () => {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("indonesia-svg");
  const metricButtons = document.querySelectorAll(".metric-btn");
  const elMetricTitle = document.getElementById("map-metric-title");
  const elLegendMin = document.getElementById("legend-min");
  const elLegendMax = document.getElementById("legend-max");
  const elLegendBar = document.getElementById("legend-bar");

  // Elemen Panel Detail
  const elCode = document.getElementById("detail-region-code");
  const elDomicileBadge = document.getElementById("detail-domicile-badge");
  const elName = document.getElementById("detail-region-name");
  const elDesc = document.getElementById("detail-region-desc");
  const elUmp = document.getElementById("detail-ump");
  const elInflasi = document.getElementById("detail-inflasi");
  const elPengangguran = document.getElementById("detail-pengangguran");
  const elPertumbuhan = document.getElementById("detail-pertumbuhan");
  const elKomoditas = document.getElementById("detail-komoditas");
  const btnSetDomicile = document.getElementById("btn-set-domicile");

  // Elemen Perbandingan
  const selectA = document.getElementById("compare-a");
  const selectB = document.getElementById("compare-b");
  const compareBody = document.getElementById("compare-body");

  const METRICS = {
    ump: {
      title: "Sebaran Upah Minimum Provinsi (UMP)",
      format: (v) => EkoState.formatRupiah(v),
      shortFormat: (v) => `${(v / 1000000).toFixed(1)} jt`,
      lowColor: [30, 58, 138],   // Biru tua
      highColor: [56, 189, 248]  // Cyan terang
    },
    inflasi: {
      title: "Tingkat Inflasi Tahunan (YoY)",
      format: (v) => `${v}%`,
      shortFormat: (v) => `${v}%`,
      lowColor: [16, 185, 129],  // Hijau stabil
      highColor: [251, 113, 133] // Merah hangat
    },
    pengangguran: {
      title: "Tingkat Pengangguran Terbuka (TPT)",
      format: (v) => `${v}%`,
      shortFormat: (v) => `${v}%`,
      lowColor: [20, 184, 166],  // Teal rendah
      highColor: [244, 63, 94]   // Rose tinggi
    },
    pertumbuhan: {
      title: "Laju Pertumbuhan Ekonomi Regional",
      format: (v) => `${v}%`,
      shortFormat: (v) => `${v}%`,
      lowColor: [71, 85, 105],   // Slate
      highColor: [52, 211, 153]  // Emerald cerah
    }
  };

  let activeMetric = "ump";
  let selectedRegionId = EkoState.get().region.id || "ID-SN";

  function interpolateColor(c1, c2, ratio) {
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * ratio);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * ratio);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function renderMap() {
    svg.innerHTML = "";
    const meta = METRICS[activeMetric];
    const values = REGIONS_DATA.map((r) => r[activeMetric]);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const currentDomicileId = EkoState.get().region.id;

    // Update Header & Legenda
    elMetricTitle.textContent = meta.title;
    elLegendMin.textContent = meta.shortFormat(minVal);
    elLegendMax.textContent = meta.shortFormat(maxVal);
    elLegendBar.style.background = `linear-gradient(90deg, rgb(${meta.lowColor.join(",")}), rgb(${meta.highColor.join(",")}))`;

    // Label Gugus Pulau (Latar Geografis)
    const islandLabels = [
      { text: "SUMATRA", x: 52, y: 24 },
      { text: "KALIMANTAN", x: 394, y: 84 },
      { text: "SULAWESI", x: 562, y: 66 },
      { text: "JAWA", x: 376, y: 254 },
      { text: "BALI & NUSRA", x: 634, y: 254 },
      { text: "MALUKU & PAPUA", x: 750, y: 132 }
    ];

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    islandLabels.forEach((lbl) => {
      const t = createSvgEl("text", {
        x: lbl.x,
        y: lbl.y,
        fill: isLight ? "rgba(51, 65, 85, 0.72)" : "rgba(148, 163, 184, 0.45)",
        "font-size": "10",
        "font-weight": "700",
        "letter-spacing": "1.2",
        "text-anchor": "middle"
      });
      t.textContent = lbl.text;
      svg.appendChild(t);
    });

    // Render Blok 16 Provinsi
    REGIONS_DATA.forEach((reg) => {
      const ratio = maxVal === minVal ? 0.5 : (reg[activeMetric] - minVal) / (maxVal - minVal);
      const fillColor = interpolateColor(meta.lowColor, meta.highColor, ratio);

      const g = createSvgEl("g", { class: "region-tile", "data-id": reg.id });
      if (reg.id === selectedRegionId) g.classList.add("selected");
      if (reg.id === currentDomicileId) g.classList.add("is-domicile");

      const rect = createSvgEl("rect", {
        x: reg.x,
        y: reg.y,
        width: 78,
        height: 46,
        rx: 10,
        fill: fillColor,
        "fill-opacity": "0.86"
      });

      const codeText = createSvgEl("text", {
        x: reg.x + 39,
        y: reg.y + 20,
        fill: "#ffffff",
        "font-size": "11",
        "font-weight": "800",
        "text-anchor": "middle"
      });
      codeText.textContent = reg.short;

      const valText = createSvgEl("text", {
        x: reg.x + 39,
        y: reg.y + 36,
        fill: "rgba(255, 255, 255, 0.9)",
        "font-size": "10",
        "font-weight": "600",
        "text-anchor": "middle"
      });
      valText.textContent = meta.shortFormat(reg[activeMetric]);

      g.appendChild(rect);
      g.appendChild(codeText);
      g.appendChild(valText);

      g.addEventListener("click", () => {
        selectedRegionId = reg.id;
        renderMap();
        renderDetail();
      });

      svg.appendChild(g);
    });
  }

  function renderDetail() {
    const reg = REGIONS_DATA.find((r) => r.id === selectedRegionId) || REGIONS_DATA[0];
    const state = EkoState.get();
    const isCurrentDomicile = state.region.id === reg.id && state.completed.heatmap;

    elCode.textContent = `${reg.id} • ${reg.pulau}`;
    elName.textContent = reg.nama;
    elDesc.textContent = reg.deskripsi;
    elUmp.textContent = EkoState.formatRupiah(reg.ump);
    elInflasi.textContent = `${reg.inflasi}%`;
    elPengangguran.textContent = `${reg.pengangguran}%`;
    elPertumbuhan.textContent = `${reg.pertumbuhan}%`;
    elKomoditas.textContent = reg.komoditas;

    elDomicileBadge.classList.toggle("hidden", !isCurrentDomicile);
    btnSetDomicile.textContent = isCurrentDomicile
      ? "✓ Wilayah Domisili Tersimpan"
      : "Jadikan Wilayah Domisili Saya";
  }

  function populateCompareSelects() {
    const optionsHtml = REGIONS_DATA.map(
      (r) => `<option value="${r.id}">${r.nama}</option>`
    ).join("");
    selectA.innerHTML = optionsHtml;
    selectB.innerHTML = optionsHtml;

    selectA.value = selectedRegionId;
    selectB.value = selectedRegionId === "ID-JK" ? "ID-SN" : "ID-JK";
  }

  function renderCompare() {
    const regA = REGIONS_DATA.find((r) => r.id === selectA.value);
    const regB = REGIONS_DATA.find((r) => r.id === selectB.value);
    if (!regA || !regB) return;

    const rows = [
      { key: "ump", label: "Upah Minimum (UMP)", fmt: (v) => EkoState.formatRupiah(v), diffFmt: (d) => EkoState.formatRupiah(Math.abs(d)) },
      { key: "inflasi", label: "Inflasi Tahunan", fmt: (v) => `${v}%`, diffFmt: (d) => `${Math.abs(d).toFixed(1)}%` },
      { key: "pengangguran", label: "Pengangguran Terbuka", fmt: (v) => `${v}%`, diffFmt: (d) => `${Math.abs(d).toFixed(1)}%` },
      { key: "pertumbuhan", label: "Pertumbuhan Ekonomi", fmt: (v) => `${v}%`, diffFmt: (d) => `${Math.abs(d).toFixed(1)}%` }
    ];

    compareBody.innerHTML = rows.map((row) => {
      const valA = regA[row.key];
      const valB = regB[row.key];
      const max = Math.max(valA, valB) || 1;
      const pctA = Math.round((valA / max) * 100);
      const pctB = Math.round((valB / max) * 100);
      const diff = valA - valB;

      let diffText = "Nilai identik";
      if (diff > 0) diffText = `${regA.short} lebih tinggi ${row.diffFmt(diff)}`;
      if (diff < 0) diffText = `${regB.short} lebih tinggi ${row.diffFmt(diff)}`;

      return `
        <div class="compare-item">
          <span class="step-tag">${row.label}</span>
          <div class="compare-values">
            <span style="color: var(--accent-primary)">${regA.short}: ${row.fmt(valA)}</span>
            <span style="color: var(--accent-secondary)">${regB.short}: ${row.fmt(valB)}</span>
          </div>
          <div class="compare-bar-dual">
            <div class="bar-slot"><div class="bar-a" style="width:${pctA}%"></div></div>
            <div class="bar-slot"><div class="bar-b" style="width:${pctB}%"></div></div>
          </div>
          <span class="compare-diff">${diffText}</span>
        </div>
      `;
    }).join("");
  }

  // Event Listeners
  metricButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMetric = btn.dataset.metric;
      metricButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderMap();
    });
  });

  btnSetDomicile.addEventListener("click", () => {
    const reg = REGIONS_DATA.find((r) => r.id === selectedRegionId);
    if (!reg) return;

    EkoState.update(
      "region",
      {
        id: reg.id,
        nama: reg.nama,
        ump: reg.ump,
        inflasi: reg.inflasi,
        pengangguran: reg.pengangguran
      },
      "heatmap"
    );

    selectA.value = reg.id;
    renderMap();
    renderDetail();
    renderCompare();
  });

  selectA.addEventListener("change", renderCompare);
  selectB.addEventListener("change", renderCompare);

  window.addEventListener("ekopolis:stateChanged", () => {
    selectedRegionId = EkoState.get().region.id || "ID-SN";
    renderMap();
    renderDetail();
  });

  window.addEventListener("ekopolis:themeChanged", renderMap);

  // Inisialisasi
  populateCompareSelects();
  renderMap();
  renderDetail();
  renderCompare();
});