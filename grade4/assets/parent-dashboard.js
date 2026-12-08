/* ==========================================================
   parent-dashboard.js
   Parent Dashboard, one tab at a time:
     Overview   last 7 days, subject cards, recent activity
     <Subject>  one tab per subject: chapter table with study
                guide, Quick Check and Chapter Quiz results;
                click a chapter for its history and missed
                questions. Math also shows daily homework.
     Homework   homework history with answer key
     Rewards    points and payout requests
     Settings   export / import / clear, reset locks

   Restricted to parent role. If a kid somehow gets here,
   a lock message is shown instead.
   ========================================================== */

import { Storage } from "./storage.js";
import { setCurrentSkill } from "./skill-tracker.js";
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

// Study guide reading was first recorded from this date
const STUDY_TRACKING_START = "Dec 8, 2026";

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

const QUIZ_PASS = 80; // same bar that unlocks the Chapter Quiz

// Remembers the open tab between refreshes (e.g. after approving a payout)
let activeTab = "overview";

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
  let pending = [];
  try {
    [attempts, pending] = await Promise.all([
      Storage.getAllAttempts(),
      getPendingRedemptions().catch(() => [])
    ]);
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

  const subjList = Object.values(subjects || {}).filter(s => s.chapters && s.chapters.length > 0);
  const tabs = [
    { id: "overview", label: "Overview", icon: "🏠" },
    ...subjList.map(s => ({ id: `subject:${s.id}`, label: s.name, icon: s.icon })),
    { id: "homework", label: "Homework", icon: "📝" },
    { id: "rewards", label: "Rewards", icon: "💰", badge: pending.length },
    { id: "settings", label: "Settings", icon: "⚙️" }
  ];
  if (!tabs.some(t => t.id === activeTab)) activeTab = "overview";

  mainEl.innerHTML = `
    <nav class="pd-nav" role="tablist">
      ${tabs.map(t => `
        <button class="pd-tab ${t.id === activeTab ? "active" : ""}" data-tab="${t.id}" role="tab">
          <span class="pd-tab-icon">${t.icon}</span>
          <span class="pd-tab-label">${t.label}</span>
          ${t.badge ? `<span class="pd-tab-badge">${t.badge}</span>` : ""}
        </button>
      `).join("")}
    </nav>
    <div class="pd-content" id="pdContent"></div>
  `;

  const content = mainEl.querySelector("#pdContent");
  const ctx = { mainEl, subjects, subjList, attempts, pending, showTab };

  async function showTab(tabId) {
    activeTab = tabId;
    mainEl.querySelectorAll(".pd-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
    content.innerHTML = "";
    window.scrollTo({ top: 0 });

    if (tabId === "overview") {
      renderOverview(content, ctx);
    } else if (tabId.startsWith("subject:")) {
      const subj = subjects[tabId.slice("subject:".length)];
      await renderSubjectTab(content, subj, ctx);
    } else if (tabId === "homework") {
      await renderHomeworkHistory(content, subjects, attempts);
      if (!content.children.length) {
        content.innerHTML = `<div class="card"><div class="empty-state">No homework done yet.</div></div>`;
      }
    } else if (tabId === "rewards") {
      await renderRewardsSection(content, subjects, mainEl);
    } else if (tabId === "settings") {
      renderSettings(content, ctx, session);
      await renderResetLocksSection(content);
    }
  }

  mainEl.querySelectorAll(".pd-tab").forEach(btn => {
    btn.addEventListener("click", () => showTab(btn.dataset.tab));
  });

  await showTab(activeTab);
}

/* ==========================================================
   Data helpers
   ========================================================== */

const isQuiz = (a) => a.type === "mini" || a.type === "chapter";
const isScored = (a) => a.type !== "study";

/**
 * Per-chapter summary for one subject:
 *   { studyViews, lastStudy, mini, quiz, quizTries, last, attempts[] }
 * mini/quiz are best percents, or null if never taken.
 */
function summarizeChapters(subj, attempts) {
  const by = {};
  for (const ch of subj.chapters) {
    by[ch.id] = { studyViews: 0, lastStudy: null, mini: null, quiz: null, quizTries: 0, last: null, attempts: [] };
  }
  for (const a of attempts) {
    if (a.subject !== subj.id || !by[a.chapter]) continue;
    const st = by[a.chapter];
    st.attempts.push(a);
    if (!st.last || a.timestamp > st.last) st.last = a.timestamp;
    if (a.type === "study") {
      st.studyViews++;
      if (!st.lastStudy || a.timestamp > st.lastStudy) st.lastStudy = a.timestamp;
    } else if (a.type === "mini") {
      st.mini = Math.max(st.mini ?? 0, a.percent || 0);
    } else if (a.type === "chapter") {
      st.quiz = Math.max(st.quiz ?? 0, a.percent || 0);
      st.quizTries++;
    }
  }
  return by;
}

function chapterStatus(st) {
  if (st.quiz !== null && st.quiz >= QUIZ_PASS) return { cls: "done", label: "✓ Passed" };
  if (st.attempts.length > 0) return { cls: "tried", label: "In progress" };
  return { cls: "none", label: "Not started" };
}

function scoreText(v) {
  return v === null ? `<span class="pd-muted">—</span>` : `<span class="score-pill ${scoreClass(v)}">${v}%</span>`;
}

function activityLabel(a) {
  if (a.type === "study") return "📖 Read study guide";
  if (a.type === "mini") return "🤔 Quick Check";
  if (a.type === "chapter") return "📝 Chapter Quiz";
  if (a.type === "homework") return "✏️ Homework";
  return typeLabel(a);
}

/* ==========================================================
   1. Overview tab
   ========================================================== */

function renderOverview(content, ctx) {
  const { subjList, attempts, pending, showTab } = ctx;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const week = attempts.filter(a => new Date(a.timestamp).getTime() >= weekAgo);
  const weekScored = week.filter(isScored);
  const daysActive = new Set(week.map(a => new Date(a.timestamp).toDateString())).size;
  const weekAvg = weekScored.length
    ? Math.round(weekScored.reduce((s, a) => s + (a.percent || 0), 0) / weekScored.length)
    : null;
  const weekMinutes = Math.round(week.reduce((s, a) => s + (a.duration || 0), 0) / 60);

  let html = "";

  if (pending.length > 0) {
    html += `
      <button class="pd-alert" data-goto="rewards">
        🔔 ${pending.length} payout request${pending.length === 1 ? "" : "s"} waiting for you →
      </button>
    `;
  }

  html += `
    <section class="pd-section">
      <h3 class="pd-h">Last 7 days</h3>
      <div class="pd-tiles">
        <div class="pd-tile"><div class="pd-tile-value">${daysActive}<span>/7</span></div><div class="pd-tile-label">Days active</div></div>
        <div class="pd-tile"><div class="pd-tile-value">${weekScored.length}</div><div class="pd-tile-label">Quizzes & homework</div></div>
        <div class="pd-tile"><div class="pd-tile-value">${weekAvg === null ? "—" : weekAvg + "%"}</div><div class="pd-tile-label">Average score</div></div>
        <div class="pd-tile"><div class="pd-tile-value">${weekMinutes}<span> min</span></div><div class="pd-tile-label">Time practicing</div></div>
      </div>
    </section>

    <section class="pd-section">
      <h3 class="pd-h">Subjects</h3>
      <div class="pd-subject-grid">
        ${subjList.map(subj => subjectCardHtml(subj, attempts)).join("")}
      </div>
    </section>
  `;

  const recent = attempts.slice(0, 10);
  html += `
    <section class="pd-section">
      <h3 class="pd-h">Recent activity</h3>
      ${recent.length === 0 ? `<div class="pd-empty">Nothing yet.</div>` : `
        <ul class="pd-feed">
          ${recent.map(a => `
            <li>
              <span class="pd-feed-what">${activityLabel(a)}</span>
              <span class="pd-feed-where">${a.subjectName || a.subject} · ${a.chapterName || a.skillLabel || ""}</span>
              <span class="pd-feed-score">${isScored(a) ? scoreText(a.percent) : ""}</span>
              <span class="pd-feed-when">${formatDate(a.timestamp)}</span>
            </li>
          `).join("")}
        </ul>
      `}
    </section>
  `;

  content.innerHTML = html;
  content.querySelectorAll("[data-goto]").forEach(el => {
    el.addEventListener("click", () => showTab(el.dataset.goto));
  });
}

function subjectCardHtml(subj, attempts) {
  const by = summarizeChapters(subj, attempts);
  const sts = Object.values(by);
  const started = sts.filter(s => s.attempts.length > 0).length;
  const passed = sts.filter(s => s.quiz !== null && s.quiz >= QUIZ_PASS).length;
  const read = sts.filter(s => s.studyViews > 0).length;
  const pct = Math.round((passed / subj.chapters.length) * 100);

  const subjAttempts = attempts.filter(a => a.subject === subj.id);
  const last = subjAttempts[0];
  const lastText = last
    ? `${last.chapterName || last.skillLabel || ""} · ${formatDate(last.timestamp)}`
    : "No activity yet";

  return `
    <button class="pd-subject-card" data-goto="subject:${subj.id}">
      <div class="pd-subject-top">
        <span class="pd-subject-name">${subj.icon} ${subj.name}</span>
        <span class="pd-subject-go">View →</span>
      </div>
      <div class="pd-progress"><span style="width:${pct}%"></span></div>
      <div class="pd-subject-stats">
        <span><strong>${passed}</strong> of ${subj.chapters.length} chapters passed</span>
        <span><strong>${started}</strong> started</span>
        <span><strong>${read}</strong> study guide${read === 1 ? "" : "s"} read</span>
      </div>
      <div class="pd-subject-last">Last: ${lastText}</div>
    </button>
  `;
}

/* ==========================================================
   2. Subject tab (one per subject)
   ========================================================== */

// Per-subject chapter filter: "all" | "started" | "todo"
const chapterFilter = {};

async function renderSubjectTab(content, subj, ctx) {
  const { attempts } = ctx;
  const by = summarizeChapters(subj, attempts);
  const sts = Object.values(by);
  const passed = sts.filter(s => s.quiz !== null && s.quiz >= QUIZ_PASS).length;
  const started = sts.filter(s => s.attempts.length > 0).length;
  const quizScores = attempts.filter(a => a.subject === subj.id && a.type === "chapter").map(a => a.percent || 0);
  const avgQuiz = quizScores.length ? Math.round(quizScores.reduce((s, v) => s + v, 0) / quizScores.length) : null;

  // The current chapter is the one the subject opens on (and, for
  // Math, where daily homework comes from)
  let meta = null;
  try {
    meta = await Storage.getMeta(`skillProgress_${subj.id}`);
  } catch (err) {
    console.warn("Could not read meta for", subj.id, err);
  }
  const currentChapterId = meta && subj.chapters.some(c => c.id === meta.chapterId) ? meta.chapterId : null;

  const homeworkHtml = hasGeneratedHomework(subj) ? homeworkCardHtml(subj, meta, attempts) : "";

  const filter = chapterFilter[subj.id] || "all";

  content.innerHTML = `
    <section class="pd-section">
      <div class="pd-tiles">
        <div class="pd-tile"><div class="pd-tile-value">${passed}<span>/${subj.chapters.length}</span></div><div class="pd-tile-label">Chapters passed</div></div>
        <div class="pd-tile"><div class="pd-tile-value">${started}</div><div class="pd-tile-label">Chapters started</div></div>
        <div class="pd-tile"><div class="pd-tile-value">${avgQuiz === null ? "—" : avgQuiz + "%"}</div><div class="pd-tile-label">Avg Chapter Quiz</div></div>
        <div class="pd-tile"><div class="pd-tile-value">${sts.filter(s => s.studyViews > 0).length}</div><div class="pd-tile-label">Study guides read</div></div>
      </div>
    </section>

    ${homeworkHtml}

    <section class="pd-section">
      <div class="pd-section-head">
        <h3 class="pd-h">Chapters</h3>
        <div class="pd-filter" role="group">
          ${[["all", "All"], ["started", "Started"], ["todo", "Not started"]].map(([k, l]) => `
            <button class="${k === filter ? "active" : ""}" data-filter="${k}">${l}</button>
          `).join("")}
        </div>
      </div>
      <div class="pd-table">
        <div class="pd-row pd-row-head">
          <span>Chapter</span>
          <span>Study guide</span>
          <span>Quick Check</span>
          <span>Chapter Quiz</span>
          <span>Last activity</span>
          <span>Current</span>
        </div>
        ${subj.chapters.map((ch, i) => chapterRowHtml(subj, ch, i, by[ch.id], ch.id === currentChapterId)).join("")}
      </div>
      <p class="pd-note">
        Best scores shown. A chapter is passed at ${QUIZ_PASS}%+ on the Chapter Quiz.
        Study guide reading is recorded from ${STUDY_TRACKING_START} onward.
        The current chapter is the one ${subj.name} opens on${hasGeneratedHomework(subj) ? " and where daily homework comes from" : ""}.
      </p>
    </section>
  `;

  applyChapterFilter(content, filter);

  content.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      chapterFilter[subj.id] = btn.dataset.filter;
      content.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b === btn));
      applyChapterFilter(content, btn.dataset.filter);
    });
  });

  content.querySelectorAll(".pd-row[data-chapter]").forEach(row => {
    row.addEventListener("click", () => {
      const detail = content.querySelector(`.pd-detail[data-for="${row.dataset.chapter}"]`);
      const open = detail.hidden;
      detail.hidden = !open;
      row.classList.toggle("open", open);
    });
  });

  content.querySelectorAll(".pd-set-current").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const ch = subj.chapters.find(c => c.id === btn.dataset.chapter);
      const first = ch.skills && ch.skills[0];
      const homeworkNote = hasGeneratedHomework(subj)
        ? (first ? `\n\nDaily homework will start at "${first.label}" (0/5).` : "\n\nThis chapter has no daily homework.")
        : "";
      if (!confirm(`Make "${ch.name}" his current ${subj.name} chapter?${homeworkNote}`)) return;
      try {
        await setCurrentSkill(subj.id, ch.id, first ? first.key : "");
        await renderParentDashboard(ctx.mainEl, ctx.subjects);
      } catch (err) {
        alert("Could not set the chapter: " + err.message);
        console.error(err);
      }
    });
  });

  const lessonSelect = content.querySelector("#pdLessonSelect");
  if (lessonSelect) {
    lessonSelect.addEventListener("change", async () => {
      const opt = lessonSelect.selectedOptions[0];
      if (!confirm(`Switch daily homework to "${opt.textContent.trim()}"?\n\nProgress on that lesson starts at 0/5.`)) {
        lessonSelect.value = lessonSelect.dataset.current;
        return;
      }
      try {
        await setCurrentSkill(subj.id, lessonSelect.dataset.chapter, lessonSelect.value);
        await renderParentDashboard(ctx.mainEl, ctx.subjects);
      } catch (err) {
        alert("Could not change the lesson: " + err.message);
        console.error(err);
      }
    });
  }

  content.querySelectorAll(".pd-open-chapter").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.App && window.App.openSubject) {
        window.App.openSubject(btn.dataset.subject, btn.dataset.chapter);
      }
    });
  });
}

function applyChapterFilter(content, filter) {
  content.querySelectorAll(".pd-row[data-chapter]").forEach(row => {
    const startedRow = row.dataset.started === "1";
    const show = filter === "all" || (filter === "started" ? startedRow : !startedRow);
    row.hidden = !show;
    const detail = content.querySelector(`.pd-detail[data-for="${row.dataset.chapter}"]`);
    if (!show) { detail.hidden = true; row.classList.remove("open"); }
  });
}

function chapterRowHtml(subj, ch, idx, st, isCurrent) {
  const status = chapterStatus(st);
  const study = st.studyViews > 0
    ? `<span class="pd-check">✓</span> ${st.studyViews}×`
    : `<span class="pd-muted">—</span>`;

  return `
    <div class="pd-row ${isCurrent ? "current" : ""}" data-chapter="${ch.id}" data-started="${st.attempts.length > 0 ? 1 : 0}" tabindex="0">
      <span class="pd-cell-chapter">
        <span class="pd-num">${idx + 1}</span>
        <span class="pd-chapter-name">${ch.name}</span>
        <span class="mastery-chip ${status.cls}">${status.label}</span>
      </span>
      <span data-label="Study guide">${study}</span>
      <span data-label="Quick Check">${scoreText(st.mini)}</span>
      <span data-label="Chapter Quiz">${scoreText(st.quiz)}${st.quizTries > 1 ? ` <span class="pd-muted">×${st.quizTries}</span>` : ""}</span>
      <span data-label="Last activity" class="pd-muted">${st.last ? formatDate(st.last) : "—"}</span>
      <span class="pd-cell-current">
        ${isCurrent
          ? `<span class="pd-current-tag">▶ Current</span>`
          : `<button class="pd-set-current" data-chapter="${ch.id}">Set current</button>`}
      </span>
    </div>
    <div class="pd-detail" data-for="${ch.id}" hidden>
      ${chapterDetailHtml(subj, ch, st)}
    </div>
  `;
}

function chapterDetailHtml(subj, ch, st) {
  const missed = {};
  for (const a of st.attempts) {
    for (const m of a.missed || []) {
      const k = m.question;
      if (!missed[k]) missed[k] = { count: 0, correct: m.correctAnswer, explanation: m.explanation };
      missed[k].count++;
    }
  }
  const missedList = Object.entries(missed).sort((a, b) => b[1].count - a[1].count);

  return `
    <div class="pd-detail-grid">
      <div>
        <h4>History</h4>
        ${st.attempts.length === 0 ? `<div class="pd-empty">Not started yet.</div>` : `
          <ul class="pd-feed compact">
            ${st.attempts.map(a => `
              <li>
                <span class="pd-feed-what">${activityLabel(a)}</span>
                <span class="pd-feed-score">${isScored(a) ? scoreText(a.percent) : ""}</span>
                <span class="pd-feed-when">${formatDate(a.timestamp)}${a.duration ? ` · ${formatDuration(a.duration)}` : ""}</span>
              </li>
            `).join("")}
          </ul>
        `}
      </div>
      <div>
        <h4>Missed questions</h4>
        ${missedList.length === 0
          ? `<div class="pd-empty">${st.attempts.some(isQuiz) ? "None missed. 🎉" : "No quizzes yet."}</div>`
          : missedList.map(([q, d]) => `
            <div class="pd-missed">
              <div>${q}${d.count > 1 ? ` <span class="pd-missed-count">missed ${d.count}×</span>` : ""}</div>
              <div class="pd-missed-ans">Answer: <strong>${d.correct}</strong></div>
            </div>
          `).join("")}
      </div>
    </div>
    <button class="pd-open-chapter" data-subject="${subj.id}" data-chapter="${ch.id}">Open this chapter →</button>
  `;
}

function hasGeneratedHomework(subj) {
  return subj.chapters.some(c => c.skills && c.skills.some(s => s.generator));
}

/**
 * Math homework: the lesson he's on now and how far along it is.
 */
function homeworkCardHtml(subj, meta, attempts) {
  const chapters = subj.chapters.filter(c => c.skills && c.skills.length > 0);
  if (meta && !chapters.some(c => c.id === meta.chapterId) && subj.chapters.some(c => c.id === meta.chapterId)) {
    return `
      <section class="pd-section">
        <div class="mastery-now">
          <div class="mastery-now-label">Daily homework</div>
          <div class="mastery-now-chapter">The current chapter has no daily homework. Set a chapter with homework lessons as current to start it again.</div>
        </div>
      </section>
    `;
  }
  let curChapter = meta ? chapters.find(c => c.id === meta.chapterId) : null;
  let curSkill = curChapter ? curChapter.skills.find(s => s.key === meta.skillKey) : null;
  const started = !!(curChapter && curSkill);
  if (!started) {
    curChapter = chapters[0];
    curSkill = curChapter.skills[0];
  }
  const passedNow = started ? (meta.sessionsPassed || 0) : 0;
  const triedNow = started ? (meta.sessionsAttempted || 0) : 0;
  const hw = attempts.filter(a => a.subject === subj.id && a.type === "homework");
  const last = hw[0];

  return `
    <section class="pd-section">
      <div class="mastery-now">
        <div class="mastery-now-label">${started ? "Daily homework: working on" : "Daily homework starts with"}</div>
        <div class="mastery-now-skill">${curSkill.label}</div>
        <div class="mastery-now-chapter">${curChapter.name}</div>
        ${started && curChapter.skills.length > 1 ? `
          <label class="pd-lesson-pick">Change lesson:
            <select id="pdLessonSelect" data-chapter="${curChapter.id}" data-current="${curSkill.key}">
              ${curChapter.skills.map(sk => `<option value="${sk.key}" ${sk.key === curSkill.key ? "selected" : ""}>${sk.label}</option>`).join("")}
            </select>
          </label>
        ` : ""}
        ${started ? `
          <div class="mastery-now-stars">
            ${starsInline(Math.min(passedNow, SESSIONS_REQUIRED))}
            <span>${passedNow}/${SESSIONS_REQUIRED} passed · ${triedNow} tried${last ? ` · last ${formatDate(last.timestamp)}` : ""}</span>
          </div>
        ` : ""}
        <div class="pd-note" style="margin-top:8px;">
          Each lesson needs ${SESSIONS_REQUIRED} sessions at ${PASSING_THRESHOLD}%+. To move to another chapter, use Set current in the table below.
          See every sheet in the Homework tab.
        </div>
      </div>
    </section>
  `;
}

/* ==========================================================
   Settings tab: data export / import / clear, account
   ========================================================== */

function renderSettings(content, ctx, session) {
  const { mainEl, subjects } = ctx;
  const card = document.createElement("div");
  card.className = "card";
  card.style.borderLeftColor = "var(--primary-purple)";
  card.innerHTML = `
    <h3>💾 Data</h3>
    <p style="color:#666; font-size:0.95em;">All homework, quiz, and study activity is saved to the cloud.</p>
    <div class="btn-row">
      <button class="btn-primary" id="btnExport">📥 Export Data (JSON)</button>
      <button class="btn-secondary" id="btnImport">📤 Import Data</button>
      <input type="file" id="importFile" accept=".json" style="display:none;">
      <button class="btn-danger" id="btnClear">🗑️ Clear All Data</button>
    </div>
    <div id="roleIndicatorWrap" style="margin-top:14px;"></div>
  `;
  content.appendChild(card);
  renderRoleIndicator(card.querySelector("#roleIndicatorWrap"), session);
  wireDashboardActions(card, mainEl, subjects);
}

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
   Homework tab: history with answer key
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
   Rewards tab (points + redemptions)
   ========================================================== */

async function renderRewardsSection(mainEl, subjects, rootEl = mainEl) {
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
        renderParentDashboard(rootEl, subjects || {});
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
        renderParentDashboard(rootEl, subjects);
      } catch (err) {
        alert("Could not deny: " + err.message);
      }
    });
  });
}

/* ==========================================================
   Settings tab: Reset Locks (parent control)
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