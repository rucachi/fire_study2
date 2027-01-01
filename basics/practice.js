const STORAGE_KEY = "fire_study2_feb_practice_v1";
const CHOICE_LABELS = ["①", "②", "③", "④"];

const el = {
  setupView: document.querySelector("#practice-setup-view"),
  sessionView: document.querySelector("#practice-session-view"),
  resultView: document.querySelector("#practice-result-view"),

  presetMechBtn: document.querySelector("#preset-mech-btn"),
  totalPill: document.querySelector("#practice-total-pill"),
  ctrlMode: document.querySelector("#ctrl-mode"),
  ctrlOrder: document.querySelector("#ctrl-order"),
  ctrlCount: document.querySelector("#ctrl-count"),
  subjectsGrid: document.querySelector("#practice-subjects"),
  selectionText: document.querySelector("#practice-selection-text"),
  startBtn: document.querySelector("#practice-start-btn"),

  backBtn: document.querySelector("#session-back-btn"),
  subjectPill: document.querySelector("#session-subject-pill"),
  positionTop: document.querySelector("#session-position-top"),
  progressBar: document.querySelector("#session-progress-bar"),
  qNumber: document.querySelector("#q-number"),
  qChapter: document.querySelector("#q-chapter"),
  qPrompt: document.querySelector("#q-prompt"),
  qOptions: document.querySelector("#q-options"),
  qFeedback: document.querySelector("#q-feedback"),
  qFeedbackTitle: document.querySelector("#q-feedback-title"),
  qFeedbackAnswer: document.querySelector("#q-feedback-answer"),
  qExplanation: document.querySelector("#q-explanation"),
  qToggleExpl: document.querySelector("#q-toggle-expl"),
  qPrev: document.querySelector("#q-prev"),
  qSkip: document.querySelector("#q-skip"),
  qNext: document.querySelector("#q-next"),

  railProgressLabel: document.querySelector("#rail-progress-label"),
  railAnswered: document.querySelector("#rail-answered"),
  railAccuracy: document.querySelector("#rail-accuracy"),
  railWrong: document.querySelector("#rail-wrong"),

  resHeading: document.querySelector("#res-heading"),
  resSummary: document.querySelector("#res-summary"),
  resCorrect: document.querySelector("#res-correct"),
  resWrong: document.querySelector("#res-wrong"),
  resRate: document.querySelector("#res-rate"),
  resRetryWrong: document.querySelector("#res-retry-wrong"),
  resRetrySame: document.querySelector("#res-retry-same"),
  resHome: document.querySelector("#res-home"),
};

let manifest = [];
const dataCache = new Map();
let selectedSubjectIds = [];
let store = loadStore();
let state = null;

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { solved: {}, wrong: {} };
    const parsed = JSON.parse(raw);
    return { solved: parsed.solved || {}, wrong: parsed.wrong || {} };
  } catch {
    return { solved: {}, wrong: {} };
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage errors
  }
}

function renderKatexInto(node, expr, displayMode) {
  if (window.katex && typeof window.katex.render === "function") {
    try {
      window.katex.render(expr, node, { displayMode, throwOnError: false });
      return;
    } catch {
      // Fallback
    }
  }
  node.textContent = expr;
}

function renderRichText(container, text) {
  container.replaceChildren();
  if (!text) return;
  const str = String(text);
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(str)) !== null) {
    if (match.index > lastIndex) {
      container.append(document.createTextNode(str.slice(lastIndex, match.index)));
    }
    const token = match[0];
    if (token.startsWith("$$") && token.endsWith("$$")) {
      const div = document.createElement("div");
      div.className = "math-display";
      renderKatexInto(div, token.slice(2, -2).trim(), true);
      container.append(div);
    } else if (token.startsWith("$") && token.endsWith("$")) {
      const span = document.createElement("span");
      span.className = "math-inline";
      renderKatexInto(span, token.slice(1, -1).trim(), false);
      container.append(span);
    } else if (token.startsWith("**") && token.endsWith("**")) {
      const strong = document.createElement("strong");
      renderRichText(strong, token.slice(2, -2));
      container.append(strong);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < str.length) {
    container.append(document.createTextNode(str.slice(lastIndex)));
  }
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showView(view) {
  el.setupView.hidden = view !== "setup";
  el.sessionView.hidden = view !== "session";
  el.resultView.hidden = view !== "result";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function getSubjectStats(subjId) {
  const prefix = `${subjId}-`;
  let solved = 0;
  let wrong = 0;
  for (const id of Object.keys(store.solved)) {
    if (id.startsWith(prefix)) solved += 1;
  }
  for (const id of Object.keys(store.wrong)) {
    if (id.startsWith(prefix)) wrong += 1;
  }
  return { solved, wrong };
}

function renderSubjects() {
  el.subjectsGrid.replaceChildren();
  const total = manifest.reduce((s, m) => s + m.count, 0);
  el.totalPill.textContent = `총 ${total.toLocaleString()}문항`;

  for (const item of manifest) {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSelected = selectedSubjectIds.includes(item.id);
    btn.className = `practice-subject${isSelected ? " is-selected" : ""}`;
    btn.setAttribute("aria-pressed", String(isSelected));

    const stats = getSubjectStats(item.id);
    const badge = document.createElement("small");
    badge.className = "subject-badge";
    badge.textContent = item.badge;

    const strong = document.createElement("strong");
    strong.textContent = item.name;

    const meta = document.createElement("span");
    meta.textContent = `${item.count}문항 · 풀이 ${stats.solved}${stats.wrong ? ` · 오답 ${stats.wrong}` : ""}`;

    btn.append(badge, strong, meta);
    btn.addEventListener("click", () => {
      if (selectedSubjectIds.includes(item.id)) {
        selectedSubjectIds = selectedSubjectIds.filter((id) => id !== item.id);
      } else {
        selectedSubjectIds = [item.id];
      }
      renderSubjects();
      updateSelectionText();
    });
    el.subjectsGrid.append(btn);
  }
  updateSelectionText();
}

function updateSelectionText() {
  if (!selectedSubjectIds.length) {
    el.selectionText.textContent = "위에서 풀고 싶은 과목을 선택해 주세요.";
    el.startBtn.disabled = true;
    return;
  }
  const chosen = manifest.filter((m) => selectedSubjectIds.includes(m.id));
  const names = chosen.map((m) => m.name).join(" + ");
  const sum = chosen.reduce((s, m) => s + m.count, 0);
  el.selectionText.textContent = `선택됨: ${names} (총 ${sum}문항 풀)`;
  el.startBtn.disabled = false;
}

async function fetchSubjectQuestions(item) {
  if (dataCache.has(item.id)) return dataCache.get(item.id);
  const res = await fetch(`${item.file}?v=20270101d`);
  if (!res.ok) throw new Error(`${item.name} 문제 데이터를 불러오지 못했습니다.`);
  const data = await res.json();
  dataCache.set(item.id, data);
  return data;
}

async function startSession(customQuestions = null, customLabel = null) {
  let pool = [];
  let label = customLabel;

  if (customQuestions) {
    pool = [...customQuestions];
  } else {
    const chosen = manifest.filter((m) => selectedSubjectIds.includes(m.id));
    if (!chosen.length) return;
    label = chosen.map((m) => m.name).join(" + ");
    el.startBtn.disabled = true;
    el.startBtn.textContent = "문항 불러오는 중...";
    try {
      const lists = await Promise.all(chosen.map(fetchSubjectQuestions));
      pool = lists.flat();
    } catch (err) {
      alert(err.message);
      el.startBtn.disabled = false;
      el.startBtn.textContent = "문제 풀기 시작 →";
      return;
    }
    el.startBtn.disabled = false;
    el.startBtn.textContent = "문제 풀기 시작 →";

    const mode = el.ctrlMode.value;
    if (mode === "wrong") {
      const wrongPool = pool.filter((q) => store.wrong[q.id]);
      if (!wrongPool.length) {
        alert("선택한 과목에 저장된 오답이 아직 없어요! 전체 문항으로 풀어보세요.");
        return;
      }
      pool = wrongPool;
    } else if (mode === "unsolved") {
      const unsolved = pool.filter((q) => !store.solved[q.id]);
      const solved = pool.filter((q) => store.solved[q.id]);
      pool = el.ctrlOrder.value === "random"
        ? [...shuffle(unsolved), ...shuffle(solved)]
        : [...unsolved, ...solved];
    }

    if (mode !== "unsolved" && el.ctrlOrder.value === "random") {
      pool = shuffle(pool);
    }

    const countVal = el.ctrlCount.value;
    if (countVal !== "all") {
      pool = pool.slice(0, Math.min(Number(countVal), pool.length));
    }
  }

  state = {
    label,
    questions: pool,
    index: 0,
    results: {},
    selectedChoice: {},
  };

  el.subjectPill.textContent = label;
  showView("session");
  renderQuestion();
}

function updateRail() {
  const total = state.questions.length;
  const answeredKeys = Object.keys(state.results);
  const answered = answeredKeys.length;
  const correct = answeredKeys.filter((k) => state.results[k] === "correct").length;
  const wrong = answered - correct;
  const pct = total ? Math.round((answered / total) * 100) : 0;

  el.progressBar.style.width = `${pct}%`;
  el.positionTop.textContent = `${state.index + 1} / ${total}`;
  el.railProgressLabel.textContent = `진행률 ${pct}%`;
  el.railAnswered.textContent = `${answered} / ${total}`;
  el.railAccuracy.textContent = answered ? `${Math.round((correct / answered) * 100)}%` : "—";
  el.railWrong.textContent = `${wrong}문항`;
}

function renderQuestion() {
  const idx = state.index;
  const q = state.questions[idx];
  const already = state.results[idx] || null;

  el.qNumber.textContent = `${idx + 1}번`;
  el.qChapter.textContent = q.chapter || "";
  renderRichText(el.qPrompt, q.prompt);

  el.qOptions.replaceChildren();
  q.options.forEach((optText, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "practice-option";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");

    const num = document.createElement("span");
    num.className = "practice-option-label";
    num.textContent = CHOICE_LABELS[optIdx];

    const content = document.createElement("span");
    content.className = "practice-option-content";
    renderRichText(content, optText);

    btn.append(num, content);
    btn.addEventListener("click", () => {
      if (state.results[idx]) return;
      gradeChoice(idx, optIdx);
    });
    el.qOptions.append(btn);
  });

  el.qFeedback.hidden = true;
  el.qFeedback.className = "practice-feedback";
  el.qExplanation.hidden = true;
  el.qToggleExpl.hidden = true;
  el.qPrev.disabled = idx === 0;
  el.qSkip.hidden = Boolean(already);
  el.qNext.hidden = !already;
  el.qNext.textContent = idx === state.questions.length - 1 ? "결과 보기 →" : "다음 문제 →";

  if (already) {
    applyChoiceVisual(q, state.selectedChoice[idx]);
    showFeedback(q, already);
  }
  updateRail();
}

function gradeChoice(idx, chosenIdx) {
  const q = state.questions[idx];
  const isCorrect = chosenIdx === q.answerIndex;
  state.selectedChoice[idx] = chosenIdx;
  state.results[idx] = isCorrect ? "correct" : "wrong";

  store.solved[q.id] = true;
  if (isCorrect) {
    delete store.wrong[q.id];
  } else {
    store.wrong[q.id] = true;
  }
  saveStore();

  applyChoiceVisual(q, chosenIdx);
  showFeedback(q, state.results[idx]);
  el.qSkip.hidden = true;
  el.qNext.hidden = false;
  updateRail();
}

function applyChoiceVisual(q, chosenIdx) {
  const buttons = el.qOptions.querySelectorAll(".practice-option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    btn.setAttribute("aria-checked", String(i === chosenIdx));
    if (i === q.answerIndex) {
      btn.classList.add("is-correct");
    } else if (i === chosenIdx && i !== q.answerIndex) {
      btn.classList.add("is-incorrect");
    }
  });
}

function showFeedback(q, status) {
  el.qFeedback.hidden = false;
  if (status === "correct") {
    el.qFeedback.className = "practice-feedback is-correct";
    el.qFeedbackTitle.textContent = "정답이에요! 👍";
  } else {
    el.qFeedback.className = "practice-feedback is-incorrect";
    el.qFeedbackTitle.textContent = "틀렸어요 — 오답 노트에 저장됨";
  }

  renderRichText(
    el.qFeedbackAnswer,
    `정답: ${CHOICE_LABELS[q.answerIndex]} ${q.options[q.answerIndex]}`,
  );

  if (q.explanation && q.explanation.trim()) {
    renderRichText(el.qExplanation, q.explanation);
    el.qToggleExpl.hidden = false;
    const autoOpen = status === "wrong";
    el.qExplanation.hidden = !autoOpen;
    el.qToggleExpl.textContent = autoOpen ? "풀이과정 접기" : "풀이과정 보기";
  } else {
    el.qToggleExpl.hidden = true;
    el.qExplanation.hidden = true;
  }
}

function finishSession() {
  const total = state.questions.length;
  const correct = Object.values(state.results).filter((r) => r === "correct").length;
  const wrongIndices = state.questions
    .map((_, i) => i)
    .filter((i) => state.results[i] !== "correct");
  const rate = total ? Math.round((correct / total) * 100) : 0;

  el.resHeading.textContent = rate >= 80 ? "훌륭합니다! 🎉" : rate >= 60 ? "합격권 돌파! 👏" : "오답만 한 번 더 잡아볼까요?";
  el.resSummary.textContent = `${state.label} — ${total}문항 풀이를 완료했습니다.`;
  el.resCorrect.textContent = String(correct);
  el.resWrong.textContent = String(wrongIndices.length);
  el.resRate.textContent = `${rate}%`;

  el.resRetryWrong.hidden = wrongIndices.length === 0;
  el.resRetryWrong.onclick = () => {
    const wrongList = wrongIndices.map((i) => state.questions[i]);
    startSession(wrongList, `${state.label} (오답 복습)`);
  };

  showView("result");
}

/* ==================== Events ==================== */
el.presetMechBtn.addEventListener("click", () => {
  selectedSubjectIds = ["hydraulics", "structure"];
  renderSubjects();
  startSession();
});

el.startBtn.addEventListener("click", () => startSession());

el.backBtn.addEventListener("click", () => {
  renderSubjects();
  showView("setup");
});

el.qToggleExpl.addEventListener("click", () => {
  const hidden = el.qExplanation.hidden;
  el.qExplanation.hidden = !hidden;
  el.qToggleExpl.textContent = hidden ? "풀이과정 접기" : "풀이과정 보기";
});

el.qPrev.addEventListener("click", () => {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
});

el.qSkip.addEventListener("click", () => {
  if (state.index + 1 < state.questions.length) {
    state.index += 1;
    renderQuestion();
  } else {
    finishSession();
  }
});

el.qNext.addEventListener("click", () => {
  if (state.index + 1 < state.questions.length) {
    state.index += 1;
    renderQuestion();
  } else {
    finishSession();
  }
});

el.resRetrySame.addEventListener("click", () => startSession());
el.resHome.addEventListener("click", () => {
  renderSubjects();
  showView("setup");
});

// Keyboard shortcuts (1~4 choose, Enter/Right next)
document.addEventListener("keydown", (e) => {
  if (el.sessionView.hidden || !state) return;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

  const idx = state.index;
  if (!state.results[idx] && ["1", "2", "3", "4"].includes(e.key)) {
    const optIdx = Number(e.key) - 1;
    if (optIdx < state.questions[idx].options.length) {
      gradeChoice(idx, optIdx);
    }
  } else if (state.results[idx] && (e.key === "Enter" || e.key === "ArrowRight")) {
    e.preventDefault();
    el.qNext.click();
  }
});

async function boot() {
  try {
    const res = await fetch("./practice-data/manifest.json?v=20270101d");
    manifest = await res.json();
    renderSubjects();
  } catch (err) {
    el.totalPill.textContent = "불러오기 실패";
    el.selectionText.textContent = "문제 목록을 불러오지 못했습니다. 새로고침해 주세요.";
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
