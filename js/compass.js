// js/compass.js — Logika Kuis Kompas Kebijakan & Visualisasi Canvas

document.addEventListener("DOMContentLoaded", () => {
  const questions = COMPASS_DATA.questions;
  const archetypes = COMPASS_DATA.archetypes;

  let currentIndex = 0;
  let lastScore = null;
  let answers = new Array(questions.length).fill(null);

  // Elemen DOM
  const quizPanel = document.getElementById("compass-quiz-panel");
  const resultPanel = document.getElementById("compass-result-panel");
  const btnRestart = document.getElementById("btn-compass-restart");

  const elCategory = document.getElementById("quiz-category");
  const elCounter = document.getElementById("quiz-counter");
  const elProgress = document.getElementById("quiz-progress-fill");
  const elQuestion = document.getElementById("quiz-question");
  const elContext = document.getElementById("quiz-context");
  const optionButtons = document.querySelectorAll(".likert-btn");
  const btnPrev = document.getElementById("btn-quiz-prev");

  const canvas = document.getElementById("compass-canvas");
  const elXLabel = document.getElementById("res-x-label");
  const elYLabel = document.getElementById("res-y-label");
  const elArchetype = document.getElementById("res-archetype");
  const elDescription = document.getElementById("res-description");
  const elTraits = document.getElementById("res-traits");

  function renderQuestion() {
    const q = questions[currentIndex];
    elCategory.textContent = q.category;
    elCounter.textContent = `Pertanyaan ${currentIndex + 1} / ${questions.length}`;
    elProgress.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
    elQuestion.textContent = q.text;
    elContext.textContent = q.context;

    btnPrev.disabled = currentIndex === 0;

    optionButtons.forEach((btn) => {
      const val = Number(btn.dataset.val);
      btn.classList.toggle("selected", answers[currentIndex] === val);
    });
  }

  function determineArchetype(x, y) {
    if (Math.abs(x) <= 2.5 && Math.abs(y) <= 2.5) {
      return archetypes.pragmatis;
    }
    if (x < 0 && y >= 0) return archetypes.kesejahteraanTerpusat;
    if (x < 0 && y < 0) return archetypes.ekonomiKerakyatan;
    if (x >= 0 && y >= 0) return archetypes.teknokratPasar;
    return archetypes.liberalOtonom;
  }

  function calculateAndSave() {
    let rawX = 0, maxX = 0;
    let rawY = 0, maxY = 0;

    questions.forEach((q, idx) => {
      const val = answers[idx] ?? 0;
      if (q.axis === "x") {
        rawX += val * q.direction;
        maxX += 2;
      } else {
        rawY += val * q.direction;
        maxY += 2;
      }
    });

    // Normalisasi ke rentang -10 s.d. +10
    const xScore = Number(((rawX / maxX) * 10).toFixed(1));
    const yScore = Number(((rawY / maxY) * 10).toFixed(1));
    const profileObj = determineArchetype(xScore, yScore);

    EkoState.update(
      "profile",
      {
        archetype: profileObj.name,
        xScore,
        yScore
      },
      "compass"
    );

    showResult(xScore, yScore, profileObj);
  }

  function showResult(xScore, yScore, profileObj) {
    quizPanel.classList.add("hidden");
    resultPanel.classList.remove("hidden");
    btnRestart.classList.remove("hidden");

    const xText = xScore > 0 ? `+${xScore} (Pasar)` : xScore < 0 ? `${xScore} (Intervensi)` : "0 (Netral)";
    const yText = yScore > 0 ? `+${yScore} (Sentralisasi)` : yScore < 0 ? `${yScore} (Desentralisasi)` : "0 (Netral)";

    elXLabel.textContent = `Ekonomi (X): ${xText}`;
    elYLabel.textContent = `Tata Kelola (Y): ${yText}`;
    elArchetype.textContent = profileObj.name;
    elDescription.textContent = profileObj.desc;

    elTraits.innerHTML = profileObj.traits.map((t) => `<li>${t}</li>`).join("");
    lastScore = { xScore, yScore };

    drawCompassCanvas(xScore, yScore);
  }

  function drawCompassCanvas(xScore, yScore) {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const ctx = canvas.getContext("2d");
    const size = 380;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pad = 42;
    const inner = size - pad * 2;
    const mid = size / 2;

    ctx.clearRect(0, 0, size, size);

    // Latar 4 Kuadran Halus
    const half = inner / 2;
    ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
    ctx.fillRect(pad, pad, half, half); // Kiri Atas (-X, +Y)
    ctx.fillStyle = "rgba(129, 140, 248, 0.08)";
    ctx.fillRect(mid, pad, half, half); // Kanan Atas (+X, +Y)
    ctx.fillStyle = "rgba(52, 211, 153, 0.08)";
    ctx.fillRect(pad, mid, half, half); // Kiri Bawah (-X, -Y)
    ctx.fillStyle = "rgba(251, 191, 36, 0.08)";
    ctx.fillRect(mid, mid, half, half); // Kanan Bawah (+X, -Y)

    // Grid Minor
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const pos = pad + (inner / 4) * i;
      ctx.beginPath();
      ctx.moveTo(pos, pad);
      ctx.lineTo(pos, size - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pad, pos);
      ctx.lineTo(size - pad, pos);
      ctx.stroke();
    }

    // Sumbu Utama X & Y
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.45)" : "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(mid, pad);
    ctx.lineTo(mid, size - pad);
    ctx.moveTo(pad, mid);
    ctx.lineTo(size - pad, mid);
    ctx.stroke();

    // Label Sumbu
    ctx.fillStyle = isLight ? "#334155" : "#cbd5e1";
    ctx.font = "600 11px -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SENTRALISASI (+Y)", mid, 24);
    ctx.fillText("DESENTRALISASI (-Y)", mid, size - 16);

    ctx.save();
    ctx.translate(18, mid);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("INTERVENSI (-X)", 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(size - 18, mid);
    ctx.rotate(Math.PI / 2);
    ctx.fillText("PASAR BEBAS (+X)", 0, 0);
    ctx.restore();

    // Posisi Titik Pengguna
    const px = mid + (xScore / 10) * half;
    const py = mid - (yScore / 10) * half;

    // Garis Bantu Putus-putus
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
    ctx.beginPath();
    ctx.moveTo(px, mid);
    ctx.lineTo(px, py);
    ctx.moveTo(mid, py);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.setLineDash([]);

    // Efek Glow Titik
    const glow = ctx.createRadialGradient(px, py, 2, px, py, 22);
    glow.addColorStop(0, "rgba(56, 189, 248, 0.9)");
    glow.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(px, py, 22, 0, Math.PI * 2);
    ctx.fill();

    // Titik Inti
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function resetQuizUI() {
    currentIndex = 0;
    answers = new Array(questions.length).fill(null);
    resultPanel.classList.add("hidden");
    btnRestart.classList.add("hidden");
    quizPanel.classList.remove("hidden");
    renderQuestion();
  }

  // Event Listeners
  optionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      answers[currentIndex] = Number(btn.dataset.val);
      if (currentIndex < questions.length - 1) {
        currentIndex++;
        renderQuestion();
      } else {
        calculateAndSave();
      }
    });
  });

  btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  });

  btnRestart.addEventListener("click", resetQuizUI);

  // Sinkronisasi saat state di-reset dari Dashboard
  window.addEventListener("ekopolis:stateChanged", (e) => {
    if (!e.detail.completed.compass) {
      resetQuizUI();
    }
  });

  window.addEventListener("ekopolis:themeChanged", () => {
    if (lastScore) drawCompassCanvas(lastScore.xScore, lastScore.yScore);
  });

  // Inisialisasi: jika sudah pernah selesai, langsung tampilkan hasilnya
  const initialState = EkoState.get();
  if (initialState.completed.compass) {
    const profileObj = determineArchetype(initialState.profile.xScore, initialState.profile.yScore);
    showResult(initialState.profile.xScore, initialState.profile.yScore, profileObj);
  } else {
    renderQuestion();
  }
});