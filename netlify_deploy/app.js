const DATA = {
  cohorts: {
    day28: [
      { label: "Pass", count: 12356, pct: 44.9, cls: "bg-pass" },
      { label: "Fail", count: 7037, pct: 25.6, cls: "bg-fail" },
      { label: "Withdrawn", count: 5106, pct: 18.6, cls: "bg-withdrawn" },
      { label: "Distinction", count: 3023, pct: 11.0, cls: "bg-distinction" }
    ],
    full: [
      { label: "Pass", count: 12361, pct: 37.9, cls: "bg-pass" },
      { label: "Withdrawn", count: 10156, pct: 31.2, cls: "bg-withdrawn" },
      { label: "Fail", count: 7052, pct: 21.6, cls: "bg-fail" },
      { label: "Distinction", count: 3024, pct: 9.3, cls: "bg-distinction" }
    ]
  },
  engMeans: [
    ["assess_avg_score", "85.22", "75.69", "67.48", "65.34"],
    ["assess_submitted_by_cutoff", "0.99", "0.98", "0.82", "0.83"],
    ["assess_due_by_cutoff", "0.77", "0.84", "0.87", "0.95"],
    ["assess_weight_due", "5.14", "5.96", "6.07", "6.44"],
    ["vle_total_clicks", "14.15", "20.96", "3.10", "10.19"],
    ["vle_active_days", "0.41", "0.79", "0.15", "0.35"],
    ["vle_distinct_sites", "0.48", "1.09", "0.25", "0.51"],
    ["vle_clicks_oucontent", "5.08", "8.71", "1.39", "3.89"],
    ["vle_clicks_forumng", "4.78", "5.81", "0.66", "3.24"],
    ["vle_clicks_homepage", "3.01", "4.18", "0.63", "2.02"]
  ],
  eda: {
    code_module: {
      label: "Code Module",
      insight: "Module CCC has the highest withdrawal rate (44.5%) and lowest pass rate (26.6%). AAA leads in Pass (65.1%), while GGG has the lowest withdrawal rate (11.5%) and highest Distinction share (15.6%).",
      rows: [
        ["AAA", 5.9, 65.1, 12.2, 16.8],
        ["BBB", 8.6, 38.9, 22.3, 30.2],
        ["CCC", 11.2, 26.6, 17.6, 44.5],
        ["DDD", 6.1, 35.5, 22.5, 35.9],
        ["EEE", 12.1, 44.1, 19.2, 24.6],
        ["FFF", 8.6, 38.4, 22.0, 31.0],
        ["GGG", 15.6, 44.1, 28.7, 11.5]
      ]
    },
    highest_education: {
      label: "Highest Education",
      insight: "Prior educational attainment strongly separates outcomes: Post Graduate students achieve 28.1% Distinction vs. 4.6% for No Formal quals (where Withdrawn reaches 42.9%).",
      rows: [
        ["Post Graduate Qualification", 28.1, 37.4, 10.9, 23.6],
        ["HE Qualification", 14.7, 41.4, 16.7, 27.1],
        ["A Level or Equivalent", 10.7, 41.4, 19.3, 28.7],
        ["Lower Than A Level", 5.5, 33.3, 26.0, 35.1],
        ["No Formal quals", 4.6, 25.1, 27.4, 42.9]
      ]
    },
    imd_band: {
      label: "IMD Band (Index of Multiple Deprivation)",
      insight: "Clear socioeconomic gradient: Distinction climbs steadily from 5.1% (0–10% most deprived) to 14.1% (90–100% least deprived), while Withdrawn drops from 37.2% to 25.9%.",
      rows: [
        ["0-10%", 5.1, 30.1, 27.7, 37.2],
        ["10-20%", 5.4, 33.2, 25.9, 35.4],
        ["20-30%", 7.2, 33.6, 23.1, 36.2],
        ["30-40%", 8.9, 38.0, 22.2, 30.9],
        ["40-50%", 9.0, 37.6, 21.4, 32.0],
        ["50-60%", 9.5, 39.3, 22.4, 28.8],
        ["60-70%", 10.3, 41.6, 18.5, 29.6],
        ["70-80%", 10.9, 40.6, 20.8, 27.7],
        ["80-90%", 11.9, 42.2, 17.9, 28.0],
        ["90-100%", 14.1, 43.4, 16.6, 25.9]
      ]
    },
    age_band: {
      label: "Age Band",
      insight: "Older cohorts outperform younger ones: 55<= students reach 19.0% Distinction and 42.6% Pass, compared with 8.1% Distinction and 32.2% Withdrawn in 0–35.",
      rows: [
        ["0-35", 8.1, 36.9, 22.8, 32.2],
        ["35-55", 11.9, 40.3, 19.0, 28.8],
        ["55<=", 19.0, 42.6, 13.4, 25.0]
      ]
    },
    disability: {
      label: "Disability",
      insight: "Students with a declared disability (Y) withdraw at a higher rate (39.3% vs. 30.3%) and pass less often (31.1% vs. 38.7%).",
      rows: [
        ["N", 9.5, 38.7, 21.5, 30.3],
        ["Y", 7.0, 31.1, 22.5, 39.3]
      ]
    },
    gender: {
      label: "Gender",
      insight: "Gender shows only minor descriptive differences: Female students pass slightly more often (39.0% vs. 37.1%) and withdraw slightly less (30.5% vs. 31.7%).",
      rows: [
        ["F", 9.5, 39.0, 21.1, 30.5],
        ["M", 9.1, 37.1, 22.1, 31.7]
      ]
    }
  },
  models: [
    { name: "RandomForest (balanced)", accuracy: 0.466, balanced_acc: 0.413, macro_F1: 0.412, f1d: 0.331, f1p: 0.580, f1f: 0.385, f1w: 0.353, testAcc: 0.473, testF1: 0.419 },
    { name: "HistGB (balanced)", accuracy: 0.423, balanced_acc: 0.430, macro_F1: 0.402, f1d: 0.364, f1p: 0.500, f1f: 0.389, f1w: 0.357, testAcc: 0.428, testF1: 0.409 },
    { name: "HistGB", accuracy: 0.500, balanced_acc: 0.379, macro_F1: 0.388, f1d: 0.250, f1p: 0.638, f1f: 0.371, f1w: 0.294, testAcc: 0.509, testF1: 0.383 },
    { name: "LogReg (balanced)", accuracy: 0.379, balanced_acc: 0.440, macro_F1: 0.378, f1d: 0.347, f1p: 0.391, f1f: 0.377, f1w: 0.395, testAcc: 0.383, testF1: 0.382 },
    { name: "RandomForest", accuracy: 0.508, balanced_acc: 0.357, macro_F1: 0.353, f1d: 0.132, f1p: 0.653, f1f: 0.346, f1w: 0.281, testAcc: 0.514, testF1: 0.355 },
    { name: "LogReg", accuracy: 0.508, balanced_acc: 0.352, macro_F1: 0.345, f1d: 0.116, f1p: 0.654, f1f: 0.326, f1w: 0.284, testAcc: 0.513, testF1: 0.345 },
    { name: "Baseline (most frequent)", accuracy: 0.449, balanced_acc: 0.250, macro_F1: 0.155, f1d: 0.000, f1p: 0.620, f1f: 0.000, f1w: 0.000, testAcc: 0.449, testF1: 0.155 }
  ],
  tuning: [
    { cfg: "lr=0.05, leaves=15", acc: 0.412, bal: 0.453, f1: 0.403, rd: 0.652, rp: 0.373, rf: 0.388, rw: 0.398, chosen: true },
    { cfg: "lr=0.05, leaves=31", acc: 0.415, bal: 0.442, f1: 0.402, rd: 0.601, rp: 0.402, rf: 0.382, rw: 0.381 },
    { cfg: "lr=0.1, leaves=31", acc: 0.423, bal: 0.430, f1: 0.402, rd: 0.533, rp: 0.446, rf: 0.382, rw: 0.359 },
    { cfg: "lr=0.05, leaves=63", acc: 0.422, bal: 0.428, f1: 0.401, rd: 0.532, rp: 0.444, rf: 0.382, rw: 0.356 },
    { cfg: "lr=0.1, leaves=15", acc: 0.414, bal: 0.444, f1: 0.401, rd: 0.616, rp: 0.396, rf: 0.387, rw: 0.377 },
    { cfg: "lr=0.1, leaves=63", acc: 0.430, bal: 0.410, f1: 0.398, rd: 0.429, rp: 0.498, rf: 0.385, rw: 0.329 }
  ],
  cmCounts: [
    [392, 132, 46, 25],
    [812, 921, 442, 300],
    [196, 286, 568, 352],
    [154, 205, 253, 424]
  ],
  cmPct: [
    [65.9, 22.2, 7.7, 4.2],
    [32.8, 37.2, 17.9, 12.1],
    [14.0, 20.4, 40.5, 25.1],
    [14.9, 19.8, 24.4, 40.9]
  ],
  perClass: [
    { name: "Distinction", badge: "badge-distinction", precision: 0.252, recall: 0.659, f1: 0.365, support: 595 },
    { name: "Pass", badge: "badge-pass", precision: 0.597, recall: 0.372, f1: 0.458, support: 2475 },
    { name: "Fail", badge: "badge-fail", precision: 0.434, recall: 0.405, f1: 0.419, support: 1402 },
    { name: "Withdrawn", badge: "badge-withdrawn", precision: 0.385, recall: 0.409, f1: 0.397, support: 1036 }
  ],
  importance: [
    { feature: "assess_avg_score", mean: 0.1143, std: 0.0045 },
    { feature: "code_module", mean: 0.0245, std: 0.0028 },
    { feature: "highest_education", mean: 0.0159, std: 0.0033 },
    { feature: "assess_due_by_cutoff", mean: 0.0145, std: 0.0011 },
    { feature: "assess_submitted_by_cutoff", mean: 0.0136, std: 0.0015 },
    { feature: "module_presentation_length", mean: 0.0102, std: 0.0029 },
    { feature: "num_of_prev_attempts", mean: 0.0092, std: 0.0006 },
    { feature: "studied_credits", mean: 0.0089, std: 0.0028 },
    { feature: "imd_band", mean: 0.0070, std: 0.0021 },
    { feature: "gender", mean: 0.0057, std: 0.0022 }
  ],
  verifiedCases: [
    {
      label: "Typical Student Profile",
      actual: "Pass",
      predicted: "Pass",
      risk: 0.307,
      probs: { Distinction: 0.033, Pass: 0.660, Fail: 0.140, Withdrawn: 0.167 },
      note: "Warnings: none"
    },
    {
      label: "No Submission by Day 28",
      actual: "Pass",
      predicted: "Withdrawn",
      risk: 0.653,
      probs: { Distinction: 0.098, Pass: 0.249, Fail: 0.175, Withdrawn: 0.478 },
      note: "Missing assess_avg_score triggers high-risk alert (fail + withdrawn = 0.653)"
    },
    {
      label: "IMD Band Missing",
      actual: "Pass",
      predicted: "Pass",
      risk: 0.209,
      probs: { Distinction: 0.029, Pass: 0.762, Fail: 0.152, Withdrawn: 0.057 },
      note: "Missing imd_band handled cleanly as 'Missing' category"
    }
  ],
  batchSample: [
    [0, "Fail", "Pass", "0.008", "0.171", "0.445", "0.377", "0.821"],
    [1, "Fail", "Fail", "0.044", "0.301", "0.359", "0.296", "0.655"],
    [2, "Distinction", "Distinction", "0.544", "0.250", "0.089", "0.117", "0.207"],
    [3, "Distinction", "Pass", "0.523", "0.249", "0.113", "0.115", "0.228"],
    [4, "Distinction", "Pass", "0.389", "0.334", "0.119", "0.159", "0.277"]
  ],
  features: {
    categorical: ["code_module", "gender", "region", "highest_education", "imd_band", "age_band", "disability"],
    numeric: [
      "num_of_prev_attempts", "studied_credits", "date_registration", "module_presentation_length",
      "vle_active_days", "vle_distinct_sites", "vle_clicks_pre_start", "vle_clicks_days_0_13",
      "vle_clicks_days_14_28", "vle_clicks_forumng", "vle_clicks_homepage", "vle_clicks_oucontent",
      "vle_clicks_subpage", "vle_clicks_url", "assess_due_by_cutoff", "assess_weight_due",
      "assess_submitted_by_cutoff", "assess_avg_score"
    ]
  }
};

function badgeClass(cls) {
  return "badge badge-" + cls.toLowerCase();
}

// Tabs
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

// Overview Cohort Bars
function renderCohort(key) {
  const container = document.getElementById("cohort-bars");
  container.innerHTML = DATA.cohorts[key]
    .map(
      (r) => `
    <div class="bar-row">
      <div class="bar-label">${r.label}</div>
      <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${r.pct}%"></div></div>
      <div class="bar-val">${r.pct.toFixed(1)}% <span style="color:#64748b;font-weight:500;">(${r.count.toLocaleString()})</span></div>
    </div>`
    )
    .join("");
}

document.getElementById("cohort-toggle").addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-btn");
  if (!btn) return;
  document.querySelectorAll("#cohort-toggle .toggle-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderCohort(btn.dataset.cohort);
});

// Engineered Means Table
document.getElementById("eng-means-body").innerHTML = DATA.engMeans
  .map(
    (r) => `<tr>
      <td><code>${r[0]}</code></td>
      <td class="num">${r[1]}</td>
      <td class="num">${r[2]}</td>
      <td class="num">${r[3]}</td>
      <td class="num">${r[4]}</td>
    </tr>`
  )
  .join("");

// EDA Stacked Chart & Table
function renderEDA(dim) {
  const info = DATA.eda[dim];
  document.getElementById("eda-insight").textContent = info.insight;
  document.getElementById("eda-col-label").textContent = info.label;

  document.getElementById("eda-stacked-chart").innerHTML = info.rows
    .map(
      ([cat, d, p, f, w]) => `
    <div class="stacked-row">
      <div class="bar-label" title="${cat}">${cat}</div>
      <div class="stacked-bar">
        <div class="seg bg-distinction" style="width:${d}%" title="Distinction: ${d}%">${d >= 7 ? d + "%" : ""}</div>
        <div class="seg bg-pass" style="width:${p}%" title="Pass: ${p}%">${p >= 9 ? p + "%" : ""}</div>
        <div class="seg bg-fail" style="width:${f}%" title="Fail: ${f}%">${f >= 8 ? f + "%" : ""}</div>
        <div class="seg bg-withdrawn" style="width:${w}%" title="Withdrawn: ${w}%">${w >= 9 ? w + "%" : ""}</div>
      </div>
    </div>`
    )
    .join("");

  document.getElementById("eda-table-body").innerHTML = info.rows
    .map(
      ([cat, d, p, f, w]) => `
    <tr>
      <td><strong>${cat}</strong></td>
      <td class="num">${d.toFixed(1)}%</td>
      <td class="num">${p.toFixed(1)}%</td>
      <td class="num">${f.toFixed(1)}%</td>
      <td class="num">${w.toFixed(1)}%</td>
    </tr>`
    )
    .join("");
}

document.getElementById("eda-dim-buttons").addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-btn");
  if (!btn) return;
  document.querySelectorAll("#eda-dim-buttons .toggle-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderEDA(btn.dataset.dim);
});

// Model Benchmark
function renderModels(metric) {
  const sorted = [...DATA.models].sort((a, b) => b[metric] - a[metric]);
  document.getElementById("model-bars").innerHTML = sorted
    .map((m) => {
      const val = m[metric];
      const cls = m.name === "HistGB (balanced)" ? "bg-distinction" : m.name.includes("balanced") ? "bg-pass" : "bg-slate";
      return `
      <div class="bar-row">
        <div class="bar-label" title="${m.name}">${m.name}</div>
        <div class="bar-track"><div class="bar-fill ${cls}" style="width:${(val * 100).toFixed(1)}%"></div></div>
        <div class="bar-val">${val.toFixed(3)}</div>
      </div>`;
    })
    .join("");
}

document.getElementById("metric-toggle").addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-btn");
  if (!btn) return;
  document.querySelectorAll("#metric-toggle .toggle-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderModels(btn.dataset.metric);
});

document.getElementById("tuning-table-body").innerHTML = DATA.tuning
  .map(
    (r) => `<tr class="${r.chosen ? "row-highlight" : ""}">
      <td><code>${r.cfg}</code>${r.chosen ? " ★" : ""}</td>
      <td class="num">${r.acc.toFixed(3)}</td>
      <td class="num">${r.bal.toFixed(3)}</td>
      <td class="num">${r.f1.toFixed(3)}</td>
      <td class="num">${r.rd.toFixed(3)}</td>
      <td class="num">${r.rp.toFixed(3)}</td>
      <td class="num">${r.rf.toFixed(3)}</td>
      <td class="num">${r.rw.toFixed(3)}</td>
    </tr>`
  )
  .join("");

document.getElementById("cv-full-body").innerHTML = DATA.models
  .map(
    (m) => `<tr class="${m.name === "HistGB (balanced)" ? "row-highlight" : ""}">
      <td>${m.name}</td>
      <td class="num">${m.accuracy.toFixed(3)}</td>
      <td class="num">${m.balanced_acc.toFixed(3)}</td>
      <td class="num">${m.macro_F1.toFixed(3)}</td>
      <td class="num">${m.f1d.toFixed(3)}</td>
      <td class="num">${m.f1p.toFixed(3)}</td>
      <td class="num">${m.f1f.toFixed(3)}</td>
      <td class="num">${m.f1w.toFixed(3)}</td>
      <td class="num">${m.testAcc.toFixed(3)}</td>
      <td class="num">${m.testF1.toFixed(3)}</td>
    </tr>`
  )
  .join("");

// Confusion Matrix
const CM_CLASSES = ["Distinction", "Pass", "Fail", "Withdrawn"];
function renderCM(mode) {
  const mat = mode === "pct" ? DATA.cmPct : DATA.cmCounts;
  const maxVal = mode === "pct" ? 70 : 950;
  let html = `<div></div>` + CM_CLASSES.map((c) => `<div class="cm-head">Pred ${c}</div>`).join("");
  mat.forEach((row, i) => {
    html += `<div class="cm-row-label">Actual ${CM_CLASSES[i]}</div>`;
    row.forEach((val, j) => {
      const alpha = Math.min(0.85, 0.1 + (val / maxVal) * 0.75);
      const textColor = alpha > 0.48 ? "#ffffff" : "#0f172a";
      const bg = i === j ? `rgba(79, 70, 229, ${alpha})` : `rgba(100, 116, 139, ${alpha * 0.65})`;
      const text = mode === "pct" ? `${val.toFixed(1)}%` : val.toLocaleString();
      html += `<div class="cm-cell" style="background:${bg};color:${textColor}">${text}</div>`;
    });
  });
  document.getElementById("cm-grid").innerHTML = html;
}

document.getElementById("cm-toggle").addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-btn");
  if (!btn) return;
  document.querySelectorAll("#cm-toggle .toggle-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderCM(btn.dataset.cm);
});

// Per-class metrics & Importance
document.getElementById("per-class-metrics").innerHTML = DATA.perClass
  .map(
    (c) => `
  <div class="pc-card">
    <div class="pc-top">
      <span class="badge ${c.badge}">${c.name}</span>
      <span style="font-size:0.8rem;color:#64748b;">Support: ${c.support.toLocaleString()}</span>
    </div>
    <div class="pc-metrics">
      <div>Precision: <strong>${c.precision.toFixed(3)}</strong></div>
      <div>Recall: <strong>${c.recall.toFixed(3)}</strong></div>
      <div>F1-Score: <strong>${c.f1.toFixed(3)}</strong></div>
    </div>
  </div>`
  )
  .join("");

const maxImp = DATA.importance[0].mean;
document.getElementById("importance-bars").innerHTML = DATA.importance
  .map(
    (r) => `
  <div class="bar-row">
    <div class="bar-label"><code>${r.feature}</code></div>
    <div class="bar-track"><div class="bar-fill bg-distinction" style="width:${(r.mean / maxImp * 100).toFixed(1)}%"></div></div>
    <div class="bar-val">${r.mean.toFixed(4)}</div>
  </div>`
  )
  .join("");

// Verified Cases & Batch Sample
document.getElementById("verified-cases").innerHTML = DATA.verifiedCases
  .map(
    (c) => `
  <div class="case-card">
    <div class="case-top">
      <strong>${c.label}</strong>
      <div>
        <span style="font-size:0.8rem;color:#64748b;">Actual: ${c.actual} → Predicted:</span>
        <span class="${badgeClass(c.predicted)}">${c.predicted}</span>
      </div>
    </div>
    <div class="prob-pills">
      <span class="prob-pill">Distinction: <strong>${(c.probs.Distinction * 100).toFixed(1)}%</strong></span>
      <span class="prob-pill">Pass: <strong>${(c.probs.Pass * 100).toFixed(1)}%</strong></span>
      <span class="prob-pill">Fail: <strong>${(c.probs.Fail * 100).toFixed(1)}%</strong></span>
      <span class="prob-pill">Withdrawn: <strong>${(c.probs.Withdrawn * 100).toFixed(1)}%</strong></span>
      <span class="prob-pill">Risk Score: <strong>${c.risk.toFixed(3)}</strong></span>
    </div>
    <div style="font-size:0.79rem;color:#64748b;margin-top:6px;">${c.note}</div>
  </div>`
  )
  .join("");

document.getElementById("batch-sample-body").innerHTML = DATA.batchSample
  .map(
    (r) => `<tr>
      <td>${r[0]}</td>
      <td><span class="${badgeClass(r[1])}">${r[1]}</span></td>
      <td>${r[2]}</td>
      <td class="num">${r[3]}</td>
      <td class="num">${r[4]}</td>
      <td class="num">${r[5]}</td>
      <td class="num">${r[6]}</td>
      <td class="num"><strong>${r[7]}</strong></td>
    </tr>`
  )
  .join("");

// Interactive Risk Explorer (calibrated heuristic)
function updateSim() {
  const mod = document.getElementById("sim-module").value;
  const edu = document.getElementById("sim-edu").value;
  const noSub = document.getElementById("sim-no-sub").checked;
  const scoreInput = document.getElementById("sim-score");
  scoreInput.disabled = noSub;
  const score = Number(scoreInput.value);
  const days = Number(document.getElementById("sim-days").value);
  const prev = Number(document.getElementById("sim-prev").value);
  const credits = Number(document.getElementById("sim-credits").value);
  const imd = document.getElementById("sim-imd").value;

  document.getElementById("val-score").textContent = noSub ? "Missing" : score;
  document.getElementById("val-days").textContent = days;
  document.getElementById("val-prev").textContent = prev;
  document.getElementById("val-credits").textContent = credits;

  // Base logits reflecting balanced class weighting + Day-28 patterns
  let d = 0.0, p = 0.35, f = 0.0, w = 0.0;
  if (noSub) {
    w += 1.05; f += 0.45; p -= 0.45; d -= 0.45;
  } else {
    const sNorm = (score - 72) / 20;
    d += sNorm * 1.15;
    p += sNorm * 0.45;
    f -= sNorm * 0.55;
    w -= sNorm * 0.60;
  }

  // Module effects from Stage 4 table
  const modAdj = {
    AAA: { p: 0.55, w: -0.45, f: -0.35, d: -0.15 },
    BBB: { p: 0.0, w: 0.05, f: 0.05, d: 0.0 },
    CCC: { p: -0.45, w: 0.70, f: -0.10, d: 0.15 },
    DDD: { p: -0.10, w: 0.25, f: 0.10, d: -0.25 },
    EEE: { p: 0.20, w: -0.20, f: -0.10, d: 0.20 },
    FFF: { p: 0.0, w: 0.08, f: 0.05, d: 0.0 },
    GGG: { p: 0.20, w: -0.65, f: 0.25, d: 0.35 }
  }[mod];
  d += modAdj.d; p += modAdj.p; f += modAdj.f; w += modAdj.w;

  // Education effects
  const eduAdj = {
    "Post Graduate Qualification": { d: 0.75, p: 0.15, f: -0.45, w: -0.25 },
    "HE Qualification": { d: 0.35, p: 0.15, f: -0.20, w: -0.10 },
    "A Level or Equivalent": { d: 0.05, p: 0.10, f: -0.05, w: -0.05 },
    "Lower Than A Level": { d: -0.35, p: -0.15, f: 0.20, w: 0.25 },
    "No Formal quals": { d: -0.50, p: -0.45, f: 0.30, w: 0.55 }
  }[edu];
  d += eduAdj.d; p += eduAdj.p; f += eduAdj.f; w += eduAdj.w;

  // Engagement, attempts, credits, IMD
  d += (days - 6) * 0.025; p += (days - 6) * 0.03; f -= (days - 6) * 0.03; w -= (days - 6) * 0.02;
  f += prev * 0.35; w += prev * 0.20; d -= prev * 0.45;
  w += Math.max(0, (credits - 90) / 150) * 0.45;
  if (imd === "0-10%") { f += 0.25; w += 0.25; d -= 0.25; }
  if (imd === "90-100%") { d += 0.25; p += 0.15; w -= 0.20; }

  const exps = [Math.exp(d), Math.exp(p), Math.exp(f), Math.exp(w)];
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((v) => v / sum);
  const labels = ["Distinction", "Pass", "Fail", "Withdrawn"];
  const topIdx = probs.indexOf(Math.max(...probs));
  const risk = probs[2] + probs[3];
  const riskTier = risk >= 0.55 ? "High Early-Warning Risk" : risk >= 0.38 ? "Moderate Watch" : "Low Risk";

  document.getElementById("sim-result").innerHTML = `
    <div class="case-top">
      <div><strong>Simulated Prediction:</strong> <span class="${badgeClass(labels[topIdx])}">${labels[topIdx]}</span></div>
      <div><strong>Fail + Withdrawn Score:</strong> ${(risk * 100).toFixed(1)}% (${riskTier})</div>
    </div>
    <div class="bar-chart-list mt-16">
      ${labels
        .map((lbl, i) => {
          const pct = (probs[i] * 100).toFixed(1);
          const bg = ["bg-distinction", "bg-pass", "bg-fail", "bg-withdrawn"][i];
          return `<div class="bar-row">
            <div class="bar-label">${lbl}</div>
            <div class="bar-track"><div class="bar-fill ${bg}" style="width:${pct}%"></div></div>
            <div class="bar-val">${pct}%</div>
          </div>`;
        })
        .join("")}
    </div>`;
}

document.getElementById("sim-form").addEventListener("input", updateSim);
document.getElementById("sim-form").addEventListener("change", updateSim);

// Feature chips
document.getElementById("feature-chips").innerHTML =
  DATA.features.categorical.map((c) => `<span class="chip chip-cat">${c} (cat)</span>`).join("") +
  DATA.features.numeric.map((n) => `<span class="chip">${n}</span>`).join("");

// Initial renders
renderCohort("day28");
renderEDA("code_module");
renderModels("macro_F1");
renderCM("pct");
updateSim();
