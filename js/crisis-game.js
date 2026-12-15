// js/crisis-game.js — State Machine Game Simulasi Krisis & Integrasi EkoState

document.addEventListener("DOMContentLoaded", () => {
  const STAT_KEYS = ["cadanganDevisa", "kepercayaanInvestor", "dayaBeli", "stabilitasKurs"];

  // Elemen DOM Utama
  const elApbnSource = document.getElementById("crisis-apbn-source");
  const elBriefing = document.getElementById("crisis-briefing");
  const elBriefingContext = document.getElementById("briefing-context");
  const elBriefingWarning = document.getElementById("briefing-warning");
  const btnStart = document.getElementById("btn-start-crisis");

  const elArena = document.getElementById("crisis-arena");
  const elQuarterBadge = document.getElementById("crisis-quarter-badge");
  const elCategoryTag = document.getElementById("crisis-category-tag");
  const elNewsFlash = document.getElementById("crisis-news-flash");
  const elNewsFlashText = document.getElementById("news-flash-text");
  const elTitle = document.getElementById("crisis-title");
  const elStory = document.getElementById("crisis-story");
  const elAdvisor = document.getElementById("crisis-advisor");

  const btnChoiceA = document.getElementById("btn-choice-a");
  const btnChoiceB = document.getElementById("btn-choice-b");
  const elChoiceALabel = document.getElementById("choice-a-label");
  const elChoiceADesc = document.getElementById("choice-a-desc");
  const elChoiceBLabel = document.getElementById("choice-b-label");
  const elChoiceBDesc = document.getElementById("choice-b-desc");

  const elLogList = document.getElementById("crisis-log-list");
  const btnAbort = document.getElementById("btn-abort-crisis");

  const elDebrief = document.getElementById("crisis-debrief");
  const elDebriefBadge = document.getElementById("debrief-badge");
  const elDebriefTitle = document.getElementById("debrief-title");
  const elDebriefSummary = document.getElementById("debrief-summary");
  const elDebriefQuarters = document.getElementById("debrief-quarters");
  const elDebriefAvg = document.getElementById("debrief-avg");
  const elDebriefRank = document.getElementById("debrief-rank");
  const elDebriefEcoNote = document.getElementById("debrief-ecosystem-note");
  const btnReplay = document.getElementById("btn-replay-crisis");

  // State Permainan
  let stats = {};
  let currentQuarter = 1;
  let currentCardId = CRISIS_DATA.startCardId;
  let decisionLog = [];
  let deltaTimers = {};

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  // 1. Ambil Modal Awal dari Hasil APBN (Modul 4)
  function loadStartingStats() {
    const state = EkoState.get();
    const apbn = state.apbnResult;

    stats = {
      cadanganDevisa: apbn.cadanganDevisa,
      kepercayaanInvestor: apbn.kepercayaanInvestor,
      dayaBeli: apbn.dayaBeli,
      stabilitasKurs: apbn.stabilitasKurs
    };

    if (state.completed.apbn) {
      const def = apbn.surplusDefisitPersen;
      const lbl = def >= 0 ? `Surplus +${def}% PDB` : `Defisit ${def}% PDB`;
      elApbnSource.textContent = `Dari APBN (${lbl})`;
      elBriefingContext.innerHTML =
        `Kamu memulai simulasi menggunakan postur APBN yang telah disahkan di Modul 4 (` +
        `<strong>${lbl}</strong>), dengan latar profil <strong>${state.profile.archetype}</strong> ` +
        `dan wilayah domisili <strong>${state.region.nama}</strong>.`;
      elBriefingWarning.classList.add("hidden");
    } else {
      elApbnSource.textContent = "Default (50/100)";
      elBriefingContext.innerHTML =
        `Kamu dapat langsung bermain menggunakan modal standar <strong>50/100</strong> di seluruh indikator, ` +
        `atau sahkan anggaranmu terlebih dahulu di <strong>Modul 4 (Simulator APBN)</strong> agar kondisi awal mencerminkan strategi fiskalmu.`;
      elBriefingWarning.innerHTML =
        `<strong>Tips Ekosistem:</strong> Postur APBN dari Modul 4 belum disahkan. Menyelesaikan Modul 4 bisa memberimu modal awal lebih kuat di sektor prioritasmu.`;
      elBriefingWarning.classList.remove("hidden");
    }

    renderGauges();
  }

  // 2. Render 4 Gauge Indikator
  function renderGauges(deltas = null) {
    STAT_KEYS.forEach((key) => {
      const val = stats[key];
      const elVal = document.getElementById(`val-${key}`);
      const elBar = document.getElementById(`bar-${key}`);
      const elDelta = document.getElementById(`delta-${key}`);
      const card = document.querySelector(`.gauge-card[data-stat="${key}"]`);

      const color =
        val >= 60 ? "var(--accent-success)" : val >= 30 ? "var(--accent-primary)" : "var(--accent-danger)";

      elVal.textContent = val;
      elVal.style.color = color;
      elBar.style.width = `${val}%`;
      elBar.style.background = color;
      card.classList.toggle("critical", val <= 25);

      if (deltas && typeof deltas[key] === "number" && deltas[key] !== 0) {
        const d = deltas[key];
        elDelta.textContent = d > 0 ? `+${d}` : `${d}`;
        elDelta.className = `delta-tag show ${d > 0 ? "up" : "down"}`;

        clearTimeout(deltaTimers[key]);
        deltaTimers[key] = setTimeout(() => {
          elDelta.classList.remove("show");
        }, 1600);
      }
    });
  }

  // 3. Tampilkan Petunjuk Titik Berdenyut Saat Hover Pilihan
  function showImpactHints(effects) {
    STAT_KEYS.forEach((key) => {
      const dot = document.getElementById(`hint-${key}`);
      if (dot) dot.classList.toggle("active-hint", Boolean(effects && effects[key] !== 0));
    });
  }

  function clearImpactHints() {
    STAT_KEYS.forEach((key) => {
      const dot = document.getElementById(`hint-${key}`);
      if (dot) dot.classList.remove("active-hint");
    });
  }

  // 4. Render Kartu Skenario Aktif
  function renderCurrentCard(lastHeadline = null) {
    const card = CRISIS_DATA.cards[currentCardId];
    if (!card) return;

    const year = Math.ceil(currentQuarter / 4);
    const qInYear = ((currentQuarter - 1) % 4) + 1;
    elQuarterBadge.textContent = `Kuartal ${currentQuarter} / ${CRISIS_DATA.totalQuarters} • Tahun ${year} (Q${qInYear})`;
    elCategoryTag.textContent = card.category;

    if (lastHeadline) {
      elNewsFlash.classList.remove("hidden");
      elNewsFlashText.textContent = lastHeadline;
    } else {
      elNewsFlash.classList.add("hidden");
    }

    elTitle.textContent = card.title;
    elStory.textContent = card.story;
    elAdvisor.textContent = card.advisor;

    elChoiceALabel.textContent = card.optionA.label;
    elChoiceADesc.textContent = card.optionA.desc;
    elChoiceBLabel.textContent = card.optionB.label;
    elChoiceBDesc.textContent = card.optionB.desc;
  }

  // 5. Render Log Keputusan
  function renderLog() {
    if (decisionLog.length === 0) {
      elLogList.innerHTML = `<p class="muted-text small-note">Belum ada keputusan diambil. Pilih Opsi A atau B untuk memulai.</p>`;
      return;
    }

    elLogList.innerHTML = decisionLog
      .map(
        (item) => `
          <div class="log-entry">
            <span class="step-tag">Kuartal ${item.quarter} • ${item.title}</span>
            <strong>${item.choiceLabel}</strong>
            <span class="muted-text">${item.consequence}</span>
          </div>
        `
      )
      .join("");
  }

  // 6. Proses Pilihan Pengguna
  function applyChoice(optionKey) {
    const card = CRISIS_DATA.cards[currentCardId];
    if (!card) return;

    const chosen = card[optionKey];
    clearImpactHints();

    // Terapkan efek ke 4 indikator
    STAT_KEYS.forEach((key) => {
      const delta = chosen.effects[key] || 0;
      stats[key] = clamp(stats[key] + delta, 0, 100);
    });

    renderGauges(chosen.effects);

    // Catat ke riwayat
    decisionLog.unshift({
      quarter: currentQuarter,
      title: card.title,
      choiceLabel: chosen.label,
      consequence: chosen.consequence
    });
    renderLog();

    // Cek Kondisi Kolaps (Indikator menyentuh 0)
    const collapsedKey = STAT_KEYS.find((k) => stats[k] <= 0);
    if (collapsedKey) {
      finishGame(false, collapsedKey, currentQuarter - 1);
      return;
    }

    // Cek Kondisi Menang (Selesai Kuartal 8)
    if (currentQuarter >= CRISIS_DATA.totalQuarters || !chosen.nextId) {
      finishGame(true, null, CRISIS_DATA.totalQuarters);
      return;
    }

    // Lanjut ke Kuartal Berikutnya
    currentQuarter++;
    currentCardId = chosen.nextId;
    renderCurrentCard(chosen.consequence);
  }

  // 7. Selesai Permainan & Simpan ke EkoState
  function finishGame(isVictory, collapsedKey, survivedQuarters) {
    elArena.classList.add("hidden");
    elDebrief.classList.remove("hidden");

    const avg = Math.round(
      (stats.cadanganDevisa + stats.kepercayaanInvestor + stats.dayaBeli + stats.stabilitasKurs) / 4
    );
    const state = EkoState.get();

    let statusAkhir = "";
    let rankLabel = "";

    if (isVictory) {
      if (avg >= 70) {
        rankLabel = "S — Arsitek Stabilitas";
        statusAkhir = "Lolos Krisis (S)";
      } else if (avg >= 50) {
        rankLabel = "A — Pengelola Tangguh";
        statusAkhir = "Stabil (A)";
      } else {
        rankLabel = "B — Bertahan Tipis";
        statusAkhir = "Bertahan (B)";
      }

      elDebriefBadge.textContent = "✓ Krisis Berhasil Dilalui";
      elDebriefTitle.style.color = "var(--accent-success)";
      elDebriefTitle.textContent = `Ekonomi Nasional Selamat Melewati ${CRISIS_DATA.totalQuarters} Kuartal!`;
      elDebriefSummary.textContent =
        `Di bawah arah kebijakanmu, negara berhasil meredam guncangan kurs, inflasi, pajak karbon, serangan siber, hingga transisi politik selama 3 tahun penuh tanpa satu pun pilar ekonomi runtuh.`;
    } else {
      const reason = CRISIS_DATA.collapseReasons[collapsedKey];
      statusAkhir = reason.shortStatus;
      rankLabel = "D — Krisis Sistemik";

      elDebriefBadge.textContent = "⚠ Simulasi Berhenti (Kolaps)";
      elDebriefTitle.textContent = `Gagal di Kuartal ${currentQuarter}: ${reason.title}`;
      elDebriefTitle.style.color = "var(--accent-danger)";
      elDebriefSummary.textContent = reason.desc;
    }

    elDebriefQuarters.textContent = `${survivedQuarters} / ${CRISIS_DATA.totalQuarters} Kuartal`;
    elDebriefAvg.textContent = `${avg} / 100`;
    elDebriefRank.textContent = rankLabel;

    elDebriefEcoNote.innerHTML =
      `Dengan profil <strong>${state.profile.archetype}</strong>, acuan domisili <strong>${state.region.nama}</strong>, ` +
      `dan postur APBN (${state.apbnResult.surplusDefisitPersen}% PDB), kamu mencatat ketahanan <strong>${survivedQuarters} kuartal</strong>. ` +
      `Seluruh 5 modul EkoPolis kini terhubung di Dashboard Utama.`;

    // Simpan hasil ke EkoState (menyalakan titik hijau Modul 5 -> 5/5 Modul)
    EkoState.update(
      "crisisResult",
      {
        kuartalBertahan: survivedQuarters,
        statusAkhir
      },
      "crisis"
    );
  }

  // 8. Mulai / Ulangi Permainan
  function startNewRun() {
    loadStartingStats();
    currentQuarter = 1;
    currentCardId = CRISIS_DATA.startCardId;
    decisionLog = [];

    elBriefing.classList.add("hidden");
    elDebrief.classList.add("hidden");
    elArena.classList.remove("hidden");

    renderLog();
    renderCurrentCard(null);
  }

  // Event Listeners
  btnStart.addEventListener("click", startNewRun);
  btnReplay.addEventListener("click", startNewRun);
  btnAbort.addEventListener("click", async () => {
    const confirmed = await EkoModal.confirm({
      title: "Ulangi Simulasi Krisis?",
      message: "Progres kuartal dan rekam jejak keputusan saat ini akan dihapus, lalu simulasi dimulai kembali dari Kuartal 1.",
      confirmText: "Ya, Mulai Ulang",
      cancelText: "Lanjut Main",
      variant: "warning"
    });

    if (confirmed) {
      startNewRun();
      if (window.EkoToast) window.EkoToast("Simulasi krisis dimulai ulang dari Kuartal 1.");
    }
  });

  btnChoiceA.addEventListener("click", () => applyChoice("optionA"));
  btnChoiceB.addEventListener("click", () => applyChoice("optionB"));

  btnChoiceA.addEventListener("mouseenter", () => {
    const card = CRISIS_DATA.cards[currentCardId];
    if (card) showImpactHints(card.optionA.effects);
  });
  btnChoiceB.addEventListener("mouseenter", () => {
    const card = CRISIS_DATA.cards[currentCardId];
    if (card) showImpactHints(card.optionB.effects);
  });
  btnChoiceA.addEventListener("mouseleave", clearImpactHints);
  btnChoiceB.addEventListener("mouseleave", clearImpactHints);

  // Inisialisasi Awal
  loadStartingStats();
});