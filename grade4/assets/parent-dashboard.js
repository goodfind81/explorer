/* ==========================================================
   parent-dashboard.js
   Parent Dashboard, reorganized around skill mastery.

   Sections:
     1. Overall stats
     2. Homework lessons by subject
     3. Homework history with answer key
     4. Quiz performance by chapter
     5. Recent attempts
     6. Most-missed questions

   Also handles export / import / clear.

   Restricted to parent role. If a kid somehow gets here,
   a lock message is shown instead.
   ========================================================== */

import { Storage } from "./storage.js";
import { getSession, isParent, renderRoleIndicator } from "./auth.js";
import {
  getPendingRedemptions,
  getAllRedemptions,
  approveRedemption,
  denyRedemption,
  getBalance,
  getTotalEarned,
  getTotalRedeemed,
  getRecentLedger,
  getRateInfo
} from "./points.js";

const PASSING_THRESHOLD = 85;
const SESSIONS_REQUIRED = 5;

/* ==========================================================
   Formatting helpers
   ========================================================== */

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function formatDuration(seconds) {
  if (!seconds || seconds < 0) return "—";
  if (seconds < 60) return seconds + "s";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m + "m " + s + "s";
}

function scoreClass(pct) {
  if (pct >= 80) return "good";
  if (pct >= 60) return "mid";
  return "bad";
}

function typeLabel(a) {
  if (a.type === "final") return "🎯 Final Exam";
  if (a.type === "chapter") return "📝 " + (a.chapterName || "Chapter Quiz");
  if (a.type === "mini") return "🤔 " + (a.chapterName || "Quick Check");
  if (a.type === "homework") return "📝 " + (a.skillLabel || a.chapterName || "Homework");
  if (a.type === "daily-homework") {
    const dayLabel = a.dayNumber === 6 || a.dayNumber === 7 ? "Weekend Review" : `Day ${a.dayNumber}`;
    return `📅 ${a.chapterName || "Daily"} — ${dayLabel}`;
  }
  return a.type;
}

function starsInline(n) {
  let html = '<span class="stars">';
  for (let i = 0; i < SESSIONS_REQUIRED; i++) {
    html += i < n
      ? '<span class="star filled">★</span>'
      : '<span class="star empty">★</span>';
  }
  html += '</span>';
  return html;
}

/* ==========================================================
   Main render
   ========================================================== */

export async function renderParentDashboard(mainEl, subjects) {
  const session = getSession();

  // Guard: only parents can see this view
  if (!isParent(session)) {
    mainEl.innerHTML = `
      <div class="card">
        <div class="empty-state">
          <strong>🔒 Parent access only.</strong><br>
          This view is available only when signed in with the parent code.
        </div>
      </div>
    `;
    return;
  }

  // Show loading state (Supabase reads can take a moment)
  mainEl.innerHTML = `<div class="loading-state">Loading dashboard…</div>`;

  let attempts = [];
  try {
    attempts = await Storage.getAllAttempts();
  } catch (err) {
    console.error("Could not load attempts:", err);
    mainEl.innerHTML = `
      <div class="card">
        <div class="empty-state">
          Could not load attempts from Supabase.<br>
          Check your internet connection and try again.
        </div>
      </div>
    `;
    return;
  }

  // Header card with role indicator + actions
  const headerCard = document.createElement("div");
  headerCard.className = "card";
  headerCard.style.borderLeftColor = "var(--primary-purple)";
  headerCard.innerHTML = `
    <h2>📊 Parent Dashboard</h2>
    <p>All homework, quiz, and exam attempts are saved to the cloud. Access from any device with your parent code.</p>
    <div class="btn-row">
      <button class="btn-primary" id="btnExport">📥 Export Data (JSON)</button>
      <button class="btn-secondary" id="btnImport">📤 Import Data</button>
      <input type="file" id="importFile" accept=".json" style="display:none;">
      <button class="btn-danger" id="btnClear">🗑️ Clear All Data</button>
    </div>
    <div id="roleIndicatorWrap" style="margin-top:14px;"></div>
  `;
  mainEl.innerHTML = "";
  mainEl.appendChild(headerCard);

  // Render role indicator + sign out
  renderRoleIndicator(
    headerCard.querySelector("#roleIndicatorWrap"),
    session
  );

  wireDashboardActions(headerCard, mainEl, subjects);

  if (attempts.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.innerHTML = `<div class="empty-state">
      No attempts yet. Once practice starts, results show up here.
    </div>`;
    mainEl.appendChild(empty);
    await renderResetLocksSection(mainEl);
    await renderRewardsSection(mainEl, subjects);
    await renderSkillMastery(mainEl, subjects, attempts);
    return;
  }

  await renderResetLocksSection(mainEl);
  renderOverallStats(mainEl, attempts);
  await renderRewardsSection(mainEl, subjects);
  await renderSkillMastery(mainEl, subjects, attempts);
  await renderHomeworkHistory(mainEl, subjects, attempts);
  renderChapterPerformance(mainEl, attempts, subjects);
  renderRecentAttempts(mainEl, attempts);
  renderMostMissed(mainEl, attempts);
}

/* ==========================================================
   Action buttons
   ========================================================== */

function wireDashboardActions(headerCard, mainEl, subjects) {
  headerCard.querySelector("#btnExport").addEventListener("click", async () => {
    try {
      const json = await Storage.exportJSON();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `explorer-data-${dateStr}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Export failed: " + err.message);
    }
  });

  headerCard.querySelector("#btnImport").addEventListener("click", () => {
    headerCard.querySelector("#importFile").click();
  });

  headerCard.querySelector("#importFile").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data.attempts || !Array.isArray(data.attempts)) {
          alert("That file doesn't look like an Explorer export.");
          return;
        }
        const merge = confirm(
          `Import ${data.attempts.length} attempts?\n\n` +
          `OK = MERGE with existing data\n` +
          `Cancel = REPLACE existing data`
        );
        await Storage.importJSON(e.target.result, merge ? "merge" : "replace");
        alert("Import complete!");
        renderParentDashboard(mainEl, subjects);
      } catch (err) {
        alert("Could not read that file: " + err.message);
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  });

  headerCard.querySelector("#btnClear").addEventListener("click", async () => {
    if (confirm("This will permanently delete ALL history. Are you sure?\n\n(Tip: Export first if you want a backup!)")) {
      if (confirm("Really delete everything? This can't be undone.")) {
        try {
          await Storage.clearAllAttempts();
          alert("All data cleared.");
          renderParentDashboard(mainEl, subjects);
        } catch (err) {
          alert("Clear failed: " + err.message);
        }
      }
    }
  });
}

/* ==========================================================
   1. Overall stats
   ========================================================== */

function renderOverallStats(mainEl, attempts) {
  const totalAttempts = attempts.length;
  const totalCorrect = attempts.reduce((s, a) => s + a.score, 0);
  const totalQuestions = attempts.reduce((s, a) => s + a.total, 0);
  const overallPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const totalTime = attempts.reduce((s, a) => s + (a.duration || 0), 0);
  const timeStr = totalTime > 3600
    ? Math.floor(totalTime / 3600) + "h " + Math.floor((totalTime % 3600) / 60) + "m"
    : Math.floor(totalTime / 60) + "m " + (totalTime % 60) + "s";

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const last7 = attempts.filter(a => new Date(a.timestamp).getTime() >= sevenDaysAgo);
  const last7Pct = last7.length > 0
    ? Math.round(last7.reduce((s, a) => s + a.percent, 0) / last7.length)
    : 0;

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>📈 Overall Stats</h3>
    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-value">${totalAttempts}</div>
        <div class="stat-label">Total Attempts</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${overallPct}%</div>
        <div class="stat-label">Overall Average</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${last7Pct}%</div>
        <div class="stat-label">Last 7 Days Avg</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${timeStr}</div>
        <div class="stat-label">Total Practice Time</div>
      </div>
    </div>
  `;
  mainEl.appendChild(card);
}

/* ==========================================================
   2. Homework lessons by subject
   ========================================================== */

// Remembers which subject tab is open between dashboard refreshes
let activeMasteryTab = null;

async function renderSkillMastery(mainEl, subjects, attempts) {
  const subjList = Object.values(subjects || {}).filter(s => s.chapters && s.chapters.length > 0);

  const card = document.createElement("div");
  card.className = "card mastery-card";
  card.style.borderLeftColor = "var(--primary-blue)";

  if (subjList.length === 0) {
    card.innerHTML = `<h3>🎯 Progress by Subject</h3><div class="empty-state">No chapters found.</div>`;
    mainEl.appendChild(card);
    return;
  }

  // Real results per skill, from the saved homework attempts
  const statsBySkill = {};
  for (const a of attempts || []) {
    if (a.type !== "homework" || !a.skillKey) continue;
    const k = `${a.subject}|${a.skillKey}`;
    const st = statsBySkill[k] || (statsBySkill[k] = { tries: 0, passed: 0, best: 0, last: null });
    st.tries++;
    if ((a.percent || 0) >= PASSING_THRESHOLD) st.passed++;
    st.best = Math.max(st.best, a.percent || 0);
    if (!st.last || a.timestamp > st.last) st.last = a.timestamp;
  }

  const panels = [];
  for (const subj of subjList) {
    let meta = null;
    try {
      meta = await Storage.getMeta(`skillProgress_${subj.id}`);
    } catch (err) {
      console.warn("Could not read meta for", subj.id, err);
    }
    // Only Math has generated homework; the other subjects are
    // studied through each chapter's Quick Check and Chapter Quiz.
    panels.push(hasGeneratedHomework(subj)
      ? buildMasteryPanel(subj, meta, statsBySkill)
      : buildQuizPanel(subj, attempts));
  }

  if (!activeMasteryTab || !subjList.some(s => s.id === activeMasteryTab)) {
    activeMasteryTab = subjList[0].id;
  }

  card.innerHTML = `
    <h3>🎯 Progress by Subject</h3>
    <p class="mastery-intro">
      Math: each homework lesson needs ${SESSIONS_REQUIRED} passing sessions (${PASSING_THRESHOLD}%+) before moving on.
      To change it, open a chapter and use the yellow Parent box at the top.
      Science and History: progress comes from each chapter's Quick Check and Chapter Quiz.
    </p>
    <div class="mastery-tabs" role="tablist">
      ${panels.map(p => `
        <button class="mastery-tab ${p.id === activeMasteryTab ? "active" : ""}" data-tab="${p.id}" role="tab">
          ${p.icon} ${p.name}
          <span class="mastery-tab-count">${p.doneCount}/${p.totalCount}</span>
        </button>
      `).join("")}
    </div>
    ${panels.map(p => `
      <div class="mastery-panel" data-panel="${p.id}" ${p.id === activeMasteryTab ? "" : "hidden"}>
        ${p.html}
      </div>
    `).join("")}
  `;
  mainEl.appendChild(card);

  card.querySelectorAll(".mastery-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeMasteryTab = btn.dataset.tab;
      card.querySelectorAll(".mastery-tab").forEach(b => b.classList.toggle("active", b === btn));
      card.querySelectorAll(".mastery-panel").forEach(p => { p.hidden = p.dataset.panel !== activeMasteryTab; });
    });
  });

  card.querySelectorAll(".mastery-open-chapter").forEach(btn => {
    btn.addEventListener("click", () => {
      if (window.App && window.App.openSubject) {
        window.App.openSubject(btn.dataset.subject, btn.dataset.chapter);
      }
    });
  });
}

function hasGeneratedHomework(subj) {
  return subj.chapters.some(c => c.skills && c.skills.some(s => s.generator));
}

/**
 * Builds a quiz-based subject's panel (Science, History): the chapter
 * he studied most recently, then every chapter with its best
 * Quick Check and Chapter Quiz scores.
 */
function buildQuizPanel(subj, attempts) {
  const QUIZ_PASS = 80; // same bar that unlocks the Chapter Quiz
  const quizAttempts = (attempts || []).filter(a =>
    a.subject === subj.id && (a.type === "mini" || a.type === "chapter")
  );

  const byChapter = {};
  for (const a of quizAttempts) {
    const st = byChapter[a.chapter] || (byChapter[a.chapter] = { mini: null, quiz: null, tries: 0, last: null });
    st.tries++;
    const key = a.type === "mini" ? "mini" : "quiz";
    st[key] = Math.max(st[key] ?? 0, a.percent || 0);
    if (!st.last || a.timestamp > st.last) st.last = a.timestamp;
  }

  // The chapter he studied most recently
  let latest = null;
  for (const ch of subj.chapters) {
    const st = byChapter[ch.id];
    if (st && (!latest || st.last > byChapter[latest.id].last)) latest = ch;
  }

  const score = (v) => v === null ? "not taken" : `${v}%`;
  let passedCount = 0;

  const rows = subj.chapters.map(ch => {
    const st = byChapter[ch.id];
    const passed = st && st.quiz !== null && st.quiz >= QUIZ_PASS;
    if (passed) passedCount++;

    let chip;
    if (passed) chip = `<span class="mastery-chip done">✓ Passed</span>`;
    else if (st) chip = `<span class="mastery-chip tried">Studying</span>`;
    else chip = `<span class="mastery-chip none">Not started</span>`;

    return `
      <div class="quiz-chapter-row ${latest && ch.id === latest.id ? "current" : ""}">
        ${chip}
        <span class="quiz-chapter-name">${ch.name}</span>
        <span class="quiz-chapter-scores">
          ${st ? `Quick Check ${score(st.mini)} · Quiz ${score(st.quiz)} · ${formatDate(st.last)}` : ""}
        </span>
        <button class="mastery-open-chapter" data-subject="${subj.id}" data-chapter="${ch.id}">Open →</button>
      </div>
    `;
  }).join("");

  const latestSt = latest ? byChapter[latest.id] : null;
  const nowHtml = latest ? `
    <div class="mastery-now">
      <div class="mastery-now-label">Studied most recently</div>
      <div class="mastery-now-skill">${latest.name}</div>
      <div class="mastery-now-chapter">
        Best Quick Check ${score(latestSt.mini)} · Best Chapter Quiz ${score(latestSt.quiz)} ·
        ${latestSt.tries} ${latestSt.tries === 1 ? "try" : "tries"} · last ${formatDate(latestSt.last)}
      </div>
    </div>
  ` : `
    <div class="mastery-now">
      <div class="mastery-now-label">Not started yet</div>
      <div class="mastery-now-chapter">No ${subj.name} quizzes taken yet.</div>
    </div>
  `;

  return {
    id: subj.id,
    name: subj.name,
    icon: subj.icon,
    doneCount: passedCount,
    totalCount: subj.chapters.length,
    html: nowHtml + `<div class="quiz-chapter-list">${rows}</div>`
  };
}

/**
 * Builds one subject's panel: the lesson he's on now, then every
 * chapter with its lessons and real homework results.
 */
function buildMasteryPanel(subj, meta, statsBySkill) {
  const chapters = subj.chapters.filter(c => c.skills && c.skills.length > 0);

  // Where homework is now. With no saved progress, homework starts
  // at the first lesson the first time he opens it.
  let curChapter = meta ? chapters.find(c => c.id === meta.chapterId) : null;
  let curSkill = curChapter ? curChapter.skills.find(s => s.key === meta.skillKey) : null;
  const started = !!(curChapter && curSkill);
  if (!started) {
    curChapter = chapters[0];
    curSkill = curChapter.skills[0];
  }
  const curPassed = started ? (meta.sessionsPassed || 0) : 0;
  const curTried = started ? (meta.sessionsAttempted || 0) : 0;

  let doneCount = 0;
  let totalCount = 0;

  const chapterHtml = chapters.map(ch => {
    const isCurChapter = ch.id === curChapter.id;
    let chDone = 0;

    const rows = ch.skills.map(skill => {
      totalCount++;
      const st = statsBySkill[`${subj.id}|${skill.key}`];
      const isCurrent = isCurChapter && skill.key === curSkill.key;
      const done = st && st.passed >= SESSIONS_REQUIRED;
      if (done) { chDone++; doneCount++; }

      let chip;
      if (isCurrent) chip = started
        ? `<span class="mastery-chip now">▶ Now</span>`
        : `<span class="mastery-chip now">Up next</span>`;
      else if (done) chip = `<span class="mastery-chip done">✓ Done</span>`;
      else if (st) chip = `<span class="mastery-chip tried">Practiced</span>`;
      else chip = `<span class="mastery-chip none">Not started</span>`;

      const detail = st
        ? `${st.passed} passed of ${st.tries} · best ${st.best}% · ${formatDate(st.last)}`
        : "";

      return `
        <li class="mastery-skill ${isCurrent ? "current" : ""}">
          ${chip}
          <span class="mastery-skill-label">${skill.label}</span>
          ${detail ? `<span class="mastery-skill-detail">${detail}</span>` : ""}
        </li>
      `;
    }).join("");

    const pct = Math.round((chDone / ch.skills.length) * 100);
    return `
      <details class="mastery-chapter" ${isCurChapter ? "open" : ""}>
        <summary>
          <span class="mastery-chapter-name">${isCurChapter ? "▶ " : ""}${ch.name}</span>
          <span class="mastery-chapter-progress">
            <span class="mastery-bar"><span style="width:${pct}%"></span></span>
            ${chDone}/${ch.skills.length}
          </span>
        </summary>
        <ul class="mastery-skill-list">${rows}</ul>
        <button class="mastery-open-chapter" data-subject="${subj.id}" data-chapter="${ch.id}">
          Open chapter →
        </button>
      </details>
    `;
  }).join("");

  const nowHtml = `
    <div class="mastery-now">
      <div class="mastery-now-label">${started ? "Working on now" : "Not started yet. Homework will begin with"}</div>
      <div class="mastery-now-skill">${curSkill.label}</div>
      <div class="mastery-now-chapter">${curChapter.name}</div>
      ${started ? `
        <div class="mastery-now-stars">
          ${starsInline(Math.min(curPassed, SESSIONS_REQUIRED))}
          <span>${curPassed}/${SESSIONS_REQUIRED} passed · ${curTried} tried</span>
        </div>
      ` : ""}
    </div>
  `;

  return {
    id: subj.id,
    name: subj.name,
    icon: subj.icon,
    doneCount,
    totalCount,
    html: nowHtml + chapterHtml
  };
}

/* ==========================================================
   3. Homework history with answer key
   ========================================================== */

async function renderHomeworkHistory(mainEl, subjects, attempts) {
  const homeworkAttempts = attempts.filter(a =>
    a.type === "homework" || a.type === "daily-homework"
  );

  if (homeworkAttempts.length === 0) return;

  const card = document.createElement("div");
  card.className = "card";
  card.style.borderLeftColor = "var(--accent-orange)";

  let html = `<h3>📝 Homework History</h3>
    <p style="color:#666; font-size:0.95em;">Click any attempt to open the full answer key.</p>
    <table class="data-table">
      <thead>
        <tr>
          <th>When</th>
          <th>Subject</th>
          <th>Skill</th>
          <th>Score</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>`;

  homeworkAttempts.slice(0, 30).forEach((a, idx) => {
    const cls = scoreClass(a.percent);
    const skillLabel = a.skillLabel || a.chapterName || "Homework";
    const subjectName = a.subjectName || a.subject || "—";
    html += `<tr class="hw-row" data-attempt-idx="${idx}" style="cursor:pointer;">
      <td>${formatDate(a.timestamp)}</td>
      <td>${subjectName}</td>
      <td>${skillLabel}</td>
      <td><span class="score-pill ${cls}">${a.score}/${a.total} (${a.percent}%)</span></td>
      <td>${formatDuration(a.duration)}</td>
    </tr>`;
  });

  html += `</tbody></table>
    <div id="hwAnswerKey" style="margin-top: 20px;"></div>`;

  card.innerHTML = html;
  mainEl.appendChild(card);

  card.querySelectorAll(".hw-row").forEach(row => {
    row.addEventListener("click", () => {
      const idx = parseInt(row.dataset.attemptIdx);
      const attempt = homeworkAttempts[idx];
      renderHomeworkAnswerKey(card.querySelector("#hwAnswerKey"), attempt);
    });
  });
}

function renderHomeworkAnswerKey(container, attempt) {
  const dayLabel = attempt.skillLabel || attempt.chapterName || "Homework";
  const subjectName = attempt.subjectName || attempt.subject || "";

  let html = `
    <div style="background: #FAFBFF; border-radius: 14px; padding: 20px; border: 2px solid #D6E4FF;">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 16px;">
        <div>
          <div style="font-weight: bold; font-size: 1.1em; color: var(--primary-purple);">
            ${subjectName} — ${dayLabel}
          </div>
          <div style="font-size: 0.9em; color: #666;">
            ${formatDate(attempt.timestamp)} • Session ${attempt.sessionNumber || "—"} of 5
          </div>
        </div>
        <div class="score-pill ${scoreClass(attempt.percent)}" style="font-size: 1.1em; padding: 8px 16px;">
          ${attempt.score}/${attempt.total} (${attempt.percent}%)
        </div>
      </div>
  `;

  if (attempt.questions && attempt.questions.length > 0) {
    html += `<ol style="list-style: decimal; padding-left: 24px;">`;
    attempt.questions.forEach(q => {
      const clean = (s) => (s || "").toString().trim().toLowerCase().replace(/,/g, "").replace(/\s+/g, "");
      const isCorrect = clean(q.userAnswer) === clean(q.correctAnswer);
      html += `<li style="padding: 8px 0; border-bottom: 1px solid #EEE;">
        <div style="color: #333;">${q.question}</div>
        <div style="font-size: 0.95em; margin-top: 4px;">
          <span style="color: ${isCorrect ? "#28A745" : "#DC3545"};">
            ${isCorrect ? "✓" : "✗"} Student: ${q.userAnswer || "(blank)"}
          </span>
          ${!isCorrect ? `<span style="color: #28A745; margin-left: 12px;">Correct: ${q.correctAnswer}</span>` : ""}
        </div>
      </li>`;
    });
    html += `</ol>`;
  } else {
    html += `<div style="color:#666; font-style:italic;">Detailed answers not available for this attempt.</div>`;
  }

  html += `</div>`;
  container.innerHTML = html;
  container.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ==========================================================
   4. Quiz performance by chapter
   ========================================================== */

function renderChapterPerformance(mainEl, attempts, subjects) {
  const card = document.createElement("div");
  card.className = "card";

  let html = `<h3>📚 Quiz Performance by Chapter</h3>`;

  Object.values(subjects || {}).forEach(subj => {
    if (!subj.chapters || subj.chapters.length === 0) return;

    const hasAny = subj.chapters.some(ch =>
      attempts.some(a => a.subject === subj.id && a.chapter === ch.id &&
        (a.type === "chapter" || a.type === "mini"))
    );
    if (!hasAny) return;

    html += `<div style="margin-top: 20px;">
      <div style="font-weight: bold; font-size: 1.05em; color: var(--primary-purple); margin-bottom: 12px;">
        ${subj.icon} ${subj.name}
      </div>`;

    subj.chapters.forEach(ch => {
      const chAttempts = attempts.filter(a =>
        a.subject === subj.id && a.chapter === ch.id &&
        (a.type === "chapter" || a.type === "mini")
      );

      if (chAttempts.length === 0) {
        html += `<div class="topic-row">
          <div class="topic-name">${ch.name}
            <span style="color:#999; font-weight:normal; font-size:0.85em;">— no attempts</span>
          </div>
          <div class="topic-bar"><div class="topic-bar-fill" style="width:0%; background:#CCC;"></div></div>
        </div>`;
        return;
      }

      const avg = Math.round(chAttempts.reduce((s, a) => s + a.percent, 0) / chAttempts.length);
      const color = avg >= 80 ? "#2ECC71" : (avg >= 60 ? "#F1C40F" : "#E74C3C");
      html += `<div class="topic-row">
        <div class="topic-name">${ch.name}
          <span style="font-weight:normal; color:#666; font-size:0.9em;">
            — avg ${avg}% (${chAttempts.length} attempts)
          </span>
        </div>
        <div class="topic-bar">
          <div class="topic-bar-fill" style="width:${avg}%; background:${color};">${avg}%</div>
        </div>
      </div>`;
    });

    html += `</div>`;
  });

  if (html === `<h3>📚 Quiz Performance by Chapter</h3>`) {
    html += `<p style="color:#666; font-style:italic;">No quiz attempts yet.</p>`;
  }

  card.innerHTML = html;
  mainEl.appendChild(card);
}

/* ==========================================================
   5. Recent attempts
   ========================================================== */

function renderRecentAttempts(mainEl, attempts) {
  const card = document.createElement("div");
  card.className = "card";

  const recent = attempts.slice(0, 25);
  let html = `<h3>🕐 Recent Activity (last 25)</h3>
    <table class="data-table">
      <thead><tr><th>When</th><th>Type</th><th>Score</th><th>Time</th></tr></thead>
      <tbody>`;

  recent.forEach(a => {
    const cls = scoreClass(a.percent);
    html += `<tr>
      <td>${formatDate(a.timestamp)}</td>
      <td>${typeLabel(a)}</td>
      <td><span class="score-pill ${cls}">${a.score}/${a.total} (${a.percent}%)</span></td>
      <td>${formatDuration(a.duration)}</td>
    </tr>`;
  });

  html += `</tbody></table>`;
  card.innerHTML = html;
  mainEl.appendChild(card);
}

/* ==========================================================
   6. Most-missed questions
   ========================================================== */

function renderMostMissed(mainEl, attempts) {
  const missCounts = {};
  attempts.forEach(a => {
    (a.missed || []).forEach(m => {
      const key = m.question;
      if (!missCounts[key]) {
        missCounts[key] = {
          count: 0,
          correct: m.correctAnswer,
          explanation: m.explanation
        };
      }
      missCounts[key].count++;
    });
  });

  const topMissed = Object.entries(missCounts)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 10);

  const card = document.createElement("div");
  card.className = "card";
  let html = `<h3>🎯 Most-Missed Questions</h3>`;

  if (topMissed.length === 0) {
    html += `<p style="color:#666; font-style:italic;">No missed questions recorded yet — great work!</p>`;
  } else {
    html += `<div class="missed-list">`;
    topMissed.forEach(([q, data]) => {
      html += `
        <div class="missed-item">
          <div class="missed-q">
            ${q}
            <span style="background:#F8D7DA; color:#721C24; padding:2px 8px;
                         border-radius:10px; font-size:0.85em; margin-left:8px;">
              missed ${data.count}×
            </span>
          </div>
          <div class="missed-a">Correct answer:
            <span class="correct-ans">${data.correct}</span>
          </div>
          ${data.explanation ? `<div class="missed-a" style="margin-top:4px;"><em>${data.explanation}</em></div>` : ""}
        </div>
      `;
    });
    html += `</div>`;
  }

  card.innerHTML = html;
  mainEl.appendChild(card);
}

/* ==========================================================
   7. Rewards section (points + redemptions)
   ========================================================== */

async function renderRewardsSection(mainEl, subjects) {
  const rate = getRateInfo();

  let balance = 0;
  let totalEarned = 0;
  let redeemed = { dollars: 0, points: 0 };
  let pending = [];
  let allRedemptions = [];
  let ledger = [];

  try {
    [balance, totalEarned, redeemed, pending, allRedemptions, ledger] = await Promise.all([
      getBalance(),
      getTotalEarned(),
      getTotalRedeemed(),
      getPendingRedemptions(),
      getAllRedemptions(20),
      getRecentLedger(20)
    ]);
  } catch (err) {
    console.warn("Could not load rewards data:", err);
  }

  const card = document.createElement("div");
  card.className = "card";
  card.style.borderLeftColor = "var(--accent-green)";

  const dollars = (balance / rate.pointsPerDollar).toFixed(2);

  let html = `
    <h3>💰 Rewards & Points</h3>

    <div class="stat-grid">
      <div class="stat-box">
        <div class="stat-value">${balance}</div>
        <div class="stat-label">Current Balance</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${totalEarned}</div>
        <div class="stat-label">Total Earned</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">$${redeemed.dollars.toFixed(2)}</div>
        <div class="stat-label">Total Paid Out</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${rate.pointsPerDollar} = $1</div>
        <div class="stat-label">Redemption Rate</div>
      </div>
    </div>

    <div style="background:#FAFBFF; border-radius:12px; padding:14px 18px; margin: 16px 0; border-left:4px solid var(--primary-blue);">
      <strong>💡 ${balance} points ≈ $${dollars}</strong>
      ${balance >= rate.minRedemptionPoints
        ? `<span style="color:#666; margin-left:10px;">Ready to cash out</span>`
        : `<span style="color:#666; margin-left:10px;">${rate.minRedemptionPoints - balance} more to reach minimum</span>`}
    </div>
  `;

  // ---------- Pending redemptions ----------
  if (pending.length > 0) {
    html += `
      <h4 style="color:var(--accent-orange); margin: 20px 0 12px 0;">🔔 Pending Payout Requests</h4>
    `;
    pending.forEach(red => {
      html += `
        <div class="redemption-pending" data-id="${red.id}">
          <div class="redemption-info">
            <div class="redemption-amount">$${parseFloat(red.dollars).toFixed(2)}</div>
            <div class="redemption-detail">${red.points} points • requested ${formatDate(red.requested_at)}</div>
          </div>
          <div class="redemption-actions">
            <button class="redemption-approve" data-action="approve" data-id="${red.id}">✓ Approve</button>
            <button class="redemption-deny" data-action="deny" data-id="${red.id}">✗ Deny</button>
          </div>
        </div>
      `;
    });
  } else {
    html += `
      <h4 style="color:var(--text-muted); margin: 20px 0 12px 0;">🔔 Pending Payout Requests</h4>
      <p style="color:#888; font-style:italic;">No pending requests.</p>
    `;
  }

  // ---------- Redemption history ----------
  const decided = allRedemptions.filter(r => r.status !== "pending").slice(0, 10);
  if (decided.length > 0) {
    html += `
      <h4 style="color:var(--primary-purple); margin: 24px 0 12px 0;">📜 Payout History</h4>
      <table class="data-table">
        <thead><tr><th>When</th><th>Amount</th><th>Status</th><th>Note</th></tr></thead>
        <tbody>
    `;
    decided.forEach(red => {
      const statusClass = red.status === "approved" ? "redemption-status-approved" : "redemption-status-denied";
      html += `<tr>
        <td>${formatDate(red.decided_at || red.requested_at)}</td>
        <td>$${parseFloat(red.dollars).toFixed(2)}</td>
        <td><span class="${statusClass}">${red.status}</span></td>
        <td>${red.parent_note || "—"}</td>
      </tr>`;
    });
    html += `</tbody></table>`;
  }

  // ---------- Recent points ledger ----------
  if (ledger.length > 0) {
    html += `
      <h4 style="color:var(--primary-purple); margin: 24px 0 12px 0;">💰 Recent Point Activity</h4>
      <table class="data-table">
        <thead><tr><th>When</th><th>Reason</th><th>Points</th></tr></thead>
        <tbody>
    `;
    ledger.forEach(r => {
      const sign = r.points > 0 ? "+" : "";
      const cls = r.points > 0 ? "points-positive" : "points-negative";
      html += `<tr>
        <td>${formatDate(r.timestamp)}</td>
        <td>${r.reason || r.type}</td>
        <td class="${cls}"><strong>${sign}${r.points}</strong></td>
      </tr>`;
    });
    html += `</tbody></table>`;
  }

  card.innerHTML = html;
  mainEl.appendChild(card);

  // ---------- Wire up approve/deny buttons ----------
  card.querySelectorAll(".redemption-approve").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const note = prompt("Optional note for this approval:", "") || null;
      try {
        await approveRedemption(id, note);
        alert("✅ Approved. Points deducted.");
        renderParentDashboard(mainEl, subjects || {});
        // Simpler: reload the section
        //location.reload();
      } catch (err) {
        alert("Could not approve: " + err.message);
      }
    });
  });

  card.querySelectorAll(".redemption-deny").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const note = prompt("Reason for denying (shown to kid):", "") || null;
      if (!confirm("Deny this payout request?")) return;
      try {
        await denyRedemption(id, note);
        alert("❌ Denied. No points deducted.");
        renderParentDashboard(mainEl, subjects);
      } catch (err) {
        alert("Could not deny: " + err.message);
      }
    });
  });
}

/* ==========================================================
   8. Reset Locks (parent control)
   Allows the parent to clear today's quiz/homework locks so
   a stuck or mis-scored activity can be retaken.
   ========================================================== */

async function renderResetLocksSection(mainEl) {
  const card = document.createElement("div");
  card.className = "card";
  card.style.borderLeftColor = "var(--accent-orange)";

  card.innerHTML = `
    <h3>🔓 Reset Locks</h3>
    <p style="color:#666; font-size:0.95em;">
      Use these if a quiz or homework is stuck, scored wrong, or you need
      Krishna to retry. Each button clears <strong>today's</strong> lock for that category.
    </p>

    <div class="btn-row" style="margin-top:16px;">
      <button class="btn-secondary" data-reset="mini">🔄 Reset Mini-Checks</button>
      <button class="btn-secondary" data-reset="chapter">🔄 Reset Chapter Quizzes</button>
      <button class="btn-secondary" data-reset="homework">🔄 Reset Homework</button>
      <button class="btn-danger" data-reset="all">🔄 Reset Everything Today</button>
    </div>

    <div id="resetLocksResult" style="margin-top:14px; font-size:0.9em; color:#666;"></div>
  `;

  mainEl.appendChild(card);

  // Wire buttons
  card.querySelectorAll("[data-reset]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const target = btn.dataset.reset;
      const label = {
        mini: "mini-checks",
        chapter: "chapter quizzes",
        homework: "homework",
        all: "all locks (mini, chapter, homework)"
      }[target];

      if (!confirm(`Reset ${label} for today?\n\nKrishna will be able to retake them immediately.`)) {
        return;
      }

      await performReset(card, target);
    });
  });
}

/**
 * Perform the actual reset in Supabase.
 * @param {HTMLElement} card - the reset card, for status display
 * @param {string} target - "mini" | "chapter" | "homework" | "all"
 */
async function performReset(card, target) {
  const resultEl = card.querySelector("#resetLocksResult");
  resultEl.textContent = "Working…";
  resultEl.style.color = "#666";

  try {
    const { supaDelete, FAMILY_ID } = await import("./supabase-config.js");
    const today = new Date().toISOString().slice(0, 10);
    const fam = `family_id=eq.${encodeURIComponent(FAMILY_ID)}`;
    const dateStr = `date=eq.${today}`;

    const deleted = { mini: 0, chapter: 0, homework: 0, streak: 0 };

    if (target === "mini" || target === "all") {
      await supaDelete(`quiz_locks?${fam}&${dateStr}&type=eq.mini`);
      deleted.mini = 1;
    }
    if (target === "chapter" || target === "all") {
      await supaDelete(`quiz_locks?${fam}&${dateStr}&type=eq.chapter`);
      deleted.chapter = 1;
    }
    if (target === "homework") {
      // Homework doesn't use quiz_locks — it uses skill_progress + attempts.
      // For homework reset, we just need to remove today's homework attempt
      // so the "best of the day" check resets, and clear any relevant locks.
      await supaDelete(`quiz_locks?${fam}&${dateStr}&type=eq.homework`);
      deleted.homework = 1;
    }

    if (target === "all") {
      // For "all", also clear any leftover locks regardless of type
      await supaDelete(`quiz_locks?${fam}&${dateStr}`);
    }

    // Also clear localStorage fallback for safety
    Object.keys(localStorage)
      .filter(k => k.startsWith("quizLock_"))
      .forEach(k => localStorage.removeItem(k));

    const summary = [];
    if (target === "mini" || target === "all") summary.push("mini-checks");
    if (target === "chapter" || target === "all") summary.push("chapter quizzes");
    if (target === "homework" || target === "all") summary.push("homework");

    resultEl.textContent = `✅ Reset ${summary.join(", ")} for today. Krishna can retake them now. Refresh his device if needed.`;
    resultEl.style.color = "#27AE60";

  } catch (err) {
    resultEl.textContent = "❌ Reset failed: " + err.message;
    resultEl.style.color = "#E74C3C";
    console.error(err);
  }
}