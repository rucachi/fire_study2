import { SUBJECTS, CURRICULUM } from "./data/curriculum.js?v=20270101g";
import { renderMarkdown, openImageZoom } from "./md-renderer.js?v=20270101e";

const STORAGE_KEY = "fire_study2_basics_v1";
const CHOICE_LABELS = ["①", "②", "③", "④", "⑤"];

const EXAM_DATES = [
  { label: "기계필기(2월)", date: "2027-02-15", main: false },
  { label: "관리사 1차", date: "2027-05-01", main: true },
  { label: "기계실기", date: "2027-05-08", main: false },
];

const el = {
  viewHome: document.querySelector("#view-home"),
  viewLesson: document.querySelector("#view-lesson"),
  brandHome: document.querySelector("#brand-home"),
  ddayGroup: document.querySelector("#dday-group"),
  homeProgressPct: document.querySelector("#home-progress-pct"),
  homeProgressBar: document.querySelector("#home-progress-bar"),
  homeProgressText: document.querySelector("#home-progress-text"),
  homeAccuracy: document.querySelector("#home-accuracy"),
  homeQuizCount: document.querySelector("#home-quiz-count"),
  homeNextTitle: document.querySelector("#home-next-title"),
  homeNextDesc: document.querySelector("#home-next-desc"),
  homeNextBtn: document.querySelector("#home-next-btn"),
  curriculumCountPill: document.querySelector("#curriculum-count-pill"),
  subjectTabs: document.querySelector("#subject-tabs"),
  lessonGrid: document.querySelector("#lesson-grid"),

  lessonBackBtn: document.querySelector("#lesson-back-btn"),
  lessonBadge: document.querySelector("#lesson-badge"),
  lessonSubjectLabel: document.querySelector("#lesson-subject-label"),
  lessonExamTags: document.querySelector("#lesson-exam-tags"),
  lessonTitle: document.querySelector("#lesson-title"),
  lessonSubtitle: document.querySelector("#lesson-subtitle"),
  lessonCompleteToggle: document.querySelector("#lesson-complete-toggle"),
  stepTabs: Array.from(document.querySelectorAll(".step-tab")),
  stepConcept: document.querySelector("#step-concept"),
  stepTable: document.querySelector("#step-table"),
  stepQuiz: document.querySelector("#step-quiz"),
  stepSummary: document.querySelector("#step-summary"),
  stepTabSummary: document.querySelector("#step-tab-summary"),
  lessonSummaryChapters: document.querySelector("#lesson-summary-chapters"),
  summaryGotoQuizBtn: document.querySelector("#summary-goto-quiz-btn"),

  conceptContent: document.querySelector("#concept-content"),
  gotoTableBtn: document.querySelector("#goto-table-btn"),
  backConceptBtn: document.querySelector("#back-concept-btn"),
  gotoQuizBtn: document.querySelector("#goto-quiz-btn"),

  blindToggleBtn: document.querySelector("#blind-toggle-btn"),
  blindRevealAllBtn: document.querySelector("#blind-reveal-all-btn"),
  memoTableBody: document.querySelector("#memo-table-body"),

  quizSession: document.querySelector("#quiz-session"),
  quizResult: document.querySelector("#quiz-result"),
  quizProgressBar: document.querySelector("#quiz-progress-bar"),
  quizProgressLabel: document.querySelector("#quiz-progress-label"),
  quizPosition: document.querySelector("#quiz-position"),
  quizAnswered: document.querySelector("#quiz-answered"),
  quizAccuracy: document.querySelector("#quiz-accuracy"),
  quizSourceNote: document.querySelector("#quiz-source-note"),
  quizNumber: document.querySelector("#quiz-number"),
  quizTypeBadge: document.querySelector("#quiz-type-badge"),
  quizTitle: document.querySelector("#quiz-title"),
  quizPrompt: document.querySelector("#quiz-prompt"),
  quizOptions: document.querySelector("#quiz-options"),
  quizShortWrap: document.querySelector("#quiz-short-wrap"),
  quizShortInput: document.querySelector("#quiz-short-input"),
  quizFeedback: document.querySelector("#quiz-feedback"),
  quizFeedbackTitle: document.querySelector("#quiz-feedback-title"),
  quizFeedbackAnswer: document.querySelector("#quiz-feedback-answer"),
  quizExplanation: document.querySelector("#quiz-explanation"),
  quizToggleExplanation: document.querySelector("#quiz-toggle-explanation"),
  quizSubmit: document.querySelector("#quiz-submit"),
  quizSelfCheck: document.querySelector("#quiz-self-check"),
  quizMarkCorrect: document.querySelector("#quiz-mark-correct"),
  quizMarkWrong: document.querySelector("#quiz-mark-wrong"),
  quizPrev: document.querySelector("#quiz-prev"),
  quizSkip: document.querySelector("#quiz-skip"),
  quizNext: document.querySelector("#quiz-next"),
  quizRestartBtn: document.querySelector("#quiz-restart-btn"),

  quizResultHeading: document.querySelector("#quiz-result-heading"),
  quizResultSummary: document.querySelector("#quiz-result-summary"),
  resCorrect: document.querySelector("#res-correct"),
  resWrong: document.querySelector("#res-wrong"),
  resRate: document.querySelector("#res-rate"),
  quizRetryWrong: document.querySelector("#quiz-retry-wrong"),
  quizRetryAll: document.querySelector("#quiz-retry-all"),
  quizNextLesson: document.querySelector("#quiz-next-lesson"),
};

let store = loadStore();
let activeSubject = "all";
let currentLesson = null;
let blindMode = false;
let quizState = null;
let summaryChaptersCache = null;

async function loadSummaryChapters() {
  if (summaryChaptersCache) return summaryChaptersCache;
  try {
    const res = await fetch("./summary-data/summary_book.json?v=20270101f");
    summaryChaptersCache = await res.json();
  } catch {
    summaryChaptersCache = [];
  }
  return summaryChaptersCache;
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: {}, quizStats: {} };
    const parsed = JSON.parse(raw);
    return {
      completed: parsed.completed || {},
      quizStats: parsed.quizStats || {},
    };
  } catch {
    return { completed: {}, quizStats: {} };
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Renders text with $$display$$ math, $inline$ math, and **bold** formatting safely.
 */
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
      const expr = token.slice(2, -2).trim();
      const div = document.createElement("div");
      div.className = "math-display";
      renderKatexInto(div, expr, true);
      container.append(div);
    } else if (token.startsWith("$") && token.endsWith("$")) {
      const expr = token.slice(1, -1).trim();
      const span = document.createElement("span");
      span.className = "math-inline";
      renderKatexInto(span, expr, false);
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

function renderKatexInto(node, expr, displayMode) {
  if (window.katex && typeof window.katex.render === "function") {
    try {
      window.katex.render(expr, node, { displayMode, throwOnError: false });
      return;
    } catch {
      // Fallback below
    }
  }
  node.textContent = expr;
}

function renderDdays() {
  el.ddayGroup.replaceChildren();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (const exam of EXAM_DATES) {
    const target = new Date(`${exam.date}T00:00:00`);
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    const chip = document.createElement("div");
    chip.className = `dday-chip${exam.main ? " is-main" : ""}`;
    const label = document.createElement("span");
    label.textContent = exam.label;
    const strong = document.createElement("strong");
    strong.textContent = diff > 0 ? `D-${diff}` : diff === 0 ? "D-Day" : `D+${Math.abs(diff)}`;
    chip.append(label, strong);
    el.ddayGroup.append(chip);
  }
}

function getReadyLessons() {
  return CURRICULUM.filter((item) => item.ready);
}

function renderHome() {
  el.viewHome.hidden = false;
  el.viewLesson.hidden = true;
  renderDdays();

  const readyLessons = getReadyLessons();
  const completedReady = readyLessons.filter((item) => store.completed[item.id]).length;
  const pct = readyLessons.length ? Math.round((completedReady / readyLessons.length) * 100) : 0;

  el.homeProgressPct.textContent = `${pct}%`;
  el.homeProgressBar.style.width = `${pct}%`;
  el.homeProgressText.textContent = `완료 ${completedReady}강 / 현재 공개 ${readyLessons.length}강 (전체 ${CURRICULUM.length}강 커리큘럼)`;

  let totalCorrect = 0;
  let totalAnswered = 0;
  for (const stat of Object.values(store.quizStats)) {
    totalCorrect += stat.correct || 0;
    totalAnswered += stat.total || 0;
  }
  el.homeAccuracy.textContent = totalAnswered ? `${Math.round((totalCorrect / totalAnswered) * 100)}%` : "—";
  el.homeQuizCount.textContent = totalAnswered
    ? `누적 ${totalAnswered}문항 중 ${totalCorrect}문항 정답`
    : "아직 푼 퀴즈가 없어요";

  const nextLesson = readyLessons.find((item) => !store.completed[item.id]) || readyLessons[0];
  if (nextLesson) {
    renderRichText(el.homeNextTitle, `Day ${nextLesson.day}. ${nextLesson.title}`);
    renderRichText(el.homeNextDesc, `${nextLesson.subjectName} · ${nextLesson.summary}`);
    el.homeNextBtn.onclick = () => openLesson(nextLesson.id);
  }

  renderSubjectTabs();
  renderLessonGrid();
}

function renderSubjectTabs() {
  el.subjectTabs.replaceChildren();
  const tabs = [{ id: "all", name: "전체 30강" }, ...SUBJECTS];
  for (const tab of tabs) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `subject-tab${activeSubject === tab.id ? " is-active" : ""}`;
    btn.textContent = tab.name;
    btn.addEventListener("click", () => {
      activeSubject = tab.id;
      renderSubjectTabs();
      renderLessonGrid();
    });
    el.subjectTabs.append(btn);
  }
}

function renderLessonGrid() {
  el.lessonGrid.replaceChildren();
  const filtered = activeSubject === "all"
    ? CURRICULUM
    : CURRICULUM.filter((item) => item.subjectId === activeSubject);

  const readyCount = filtered.filter((item) => item.ready).length;
  el.curriculumCountPill.textContent = `${filtered.length}강 (공개 ${readyCount}강)`;

  for (const lesson of filtered) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `lesson-card${lesson.ready ? "" : " is-coming-soon"}`;
    card.disabled = !lesson.ready;

    const top = document.createElement("div");
    top.className = "lesson-card-top";
    const dayPill = document.createElement("span");
    dayPill.className = `pill${store.completed[lesson.id] ? " is-done" : lesson.ready ? "" : " is-soon"}`;
    dayPill.textContent = store.completed[lesson.id]
      ? `✓ Day ${lesson.day} 완료`
      : lesson.ready
        ? `Day ${lesson.day}`
        : `Day ${lesson.day} 예정`;

    const subjectTag = document.createElement("span");
    subjectTag.className = "muted";
    subjectTag.style.fontSize = "12px";
    subjectTag.style.fontWeight = "700";
    subjectTag.textContent = lesson.subjectName;
    top.append(dayPill, subjectTag);

    const body = document.createElement("div");
    const h3 = document.createElement("h3");
    renderRichText(h3, lesson.title);
    const p = document.createElement("p");
    renderRichText(p, lesson.summary);
    body.append(h3, p);

    const footer = document.createElement("div");
    footer.className = "lesson-card-footer";
    const leftMeta = document.createElement("span");
    leftMeta.textContent = lesson.examTags;
    const rightMeta = document.createElement("strong");
    if (!lesson.ready) {
      rightMeta.textContent = "순차 공개 예정";
      rightMeta.style.color = "#8c90a4";
    } else if (store.quizStats[lesson.id]) {
      const s = store.quizStats[lesson.id];
      rightMeta.textContent = `퀴즈 ${s.correct}/${s.total}`;
    } else {
      rightMeta.textContent = "학습하기 →";
    }
    footer.append(leftMeta, rightMeta);

    card.append(top, body, footer);
    if (lesson.ready) {
      card.addEventListener("click", () => openLesson(lesson.id));
    }
    el.lessonGrid.append(card);
  }
}

function openLesson(lessonId, initialStep = "concept") {
  const lesson = CURRICULUM.find((item) => item.id === lessonId && item.ready);
  if (!lesson) return;
  currentLesson = lesson;
  blindMode = false;

  el.viewHome.hidden = true;
  el.viewLesson.hidden = false;
  window.scrollTo({ top: 0, behavior: "instant" });

  el.lessonBadge.textContent = `Day ${lesson.day}`;
  el.lessonSubjectLabel.textContent = lesson.subjectName;
  el.lessonExamTags.textContent = lesson.examTags;
  el.lessonTitle.replaceChildren();
  renderRichText(el.lessonTitle, lesson.title);
  renderRichText(el.lessonSubtitle, lesson.summary);
  updateCompleteButton();

  renderConceptStep(lesson);
  renderTableStep(lesson);
  initQuiz(lesson.quizzes);
  renderLessonSummaryStep(lesson);
  switchStep(initialStep);

  history.replaceState(null, "", `#${lesson.id}`);
}

function updateCompleteButton() {
  if (!currentLesson) return;
  const done = Boolean(store.completed[currentLesson.id]);
  el.lessonCompleteToggle.textContent = done ? "✓ 완료됨" : "완료 체크";
  el.lessonCompleteToggle.className = `button ${done ? "button-success" : "button-quiet"}`;
}

function switchStep(stepName) {
  for (const tab of el.stepTabs) {
    tab.classList.toggle("is-active", tab.dataset.step === stepName);
  }
  el.stepConcept.hidden = stepName !== "concept";
  el.stepTable.hidden = stepName !== "table";
  el.stepQuiz.hidden = stepName !== "quiz";
  if (el.stepSummary) el.stepSummary.hidden = stepName !== "summary";
}

async function renderLessonSummaryStep(lesson) {
  if (!el.stepTabSummary || !el.lessonSummaryChapters) return;
  el.stepTabSummary.hidden = true;
  el.lessonSummaryChapters.replaceChildren();

  const chapters = await loadSummaryChapters();
  const matched = chapters.filter((ch) => Array.isArray(ch.lessonIds) && ch.lessonIds.includes(lesson.id));
  if (!matched.length) return;

  const imgSum = matched.reduce((s, c) => s + (c.imageCount || 0), 0);
  el.stepTabSummary.hidden = false;
  el.stepTabSummary.textContent = imgSum > 0
    ? `4. 요약집 원문·도면 (${imgSum}장)`
    : "4. 요약집 원문 전체";

  for (const ch of matched) {
    const card = document.createElement("article");
    card.className = "card summary-article";
    const head = document.createElement("div");
    head.className = "summary-article-head";
    const left = document.createElement("div");
    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = `요약집 원문 · ${ch.part}`;
    const h2 = document.createElement("h2");
    h2.textContent = ch.title;
    left.append(eyebrow, h2);
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = ch.imageCount > 0 ? `도면 ${ch.imageCount}장` : "핵심 정리";
    head.append(left, pill);

    const body = document.createElement("div");
    body.className = "summary-md-body";
    renderMarkdown(body, ch.markdown);

    card.append(head, body);
    el.lessonSummaryChapters.append(card);
  }
}

function renderConceptStep(lesson) {
  el.conceptContent.replaceChildren();
  lesson.sections.forEach((sec, idx) => {
    const card = document.createElement("article");
    card.className = "card concept-card";

    const h2 = document.createElement("h2");
    const num = document.createElement("span");
    num.className = "concept-num";
    num.textContent = String(idx + 1);
    const titleSpan = document.createElement("span");
    renderRichText(titleSpan, sec.heading);
    h2.append(num, titleSpan);
    card.append(h2);

    const body = document.createElement("div");
    body.className = "concept-body";

    for (const para of sec.paragraphs || []) {
      const p = document.createElement("p");
      renderRichText(p, para);
      body.append(p);
    }

    if (sec.formula) {
      const formulaDiv = document.createElement("div");
      formulaDiv.className = "formula-box";
      renderRichText(formulaDiv, sec.formula);
      body.append(formulaDiv);
    }

    if (sec.bullets && sec.bullets.length) {
      const ul = document.createElement("ul");
      ul.className = "concept-list";
      for (const b of sec.bullets) {
        const li = document.createElement("li");
        renderRichText(li, b);
        ul.append(li);
      }
      body.append(ul);
    }

    if (sec.analogy) {
      const box = document.createElement("div");
      box.className = "analogy-box";
      renderRichText(box, `⚡ **전기·일상 비유:** ${sec.analogy}`);
      body.append(box);
    }

    if (sec.tip) {
      const tip = document.createElement("div");
      tip.className = "tip-box";
      renderRichText(tip, `💡 **실전 암기 팁:** ${sec.tip}`);
      body.append(tip);
    }

    if (Array.isArray(sec.images) && sec.images.length) {
      for (const im of sec.images) {
        const fig = document.createElement("figure");
        fig.className = "summary-figure";
        const img = document.createElement("img");
        img.src = im.src;
        img.alt = im.caption || "요약집 도면";
        img.loading = "lazy";
        img.className = "summary-figure-img";
        img.title = "클릭하여 크게 확대 보기";
        img.addEventListener("click", () => openImageZoom(im.src, im.caption));
        fig.append(img);
        if (im.caption) {
          const cap = document.createElement("figcaption");
          cap.textContent = `${im.caption} (클릭 시 확대)`;
          fig.append(cap);
        }
        body.append(fig);
      }
    }

    card.append(body);
    el.conceptContent.append(card);
  });
}

function renderTableStep(lesson) {
  el.memoTableBody.replaceChildren();
  updateBlindControls();

  for (const row of lesson.memoTable) {
    const tr = document.createElement("tr");

    const tdTerm = document.createElement("td");
    renderRichText(tdTerm, row.term);

    const tdValue = document.createElement("td");
    tdValue.className = `blind-cell${blindMode ? " is-hidden" : ""}`;
    const inner = document.createElement("div");
    inner.className = "blind-inner";
    renderRichText(inner, row.value);
    tdValue.append(inner);
    tdValue.addEventListener("click", () => {
      if (!blindMode) return;
      const hidden = tdValue.classList.contains("is-hidden");
      tdValue.classList.toggle("is-hidden", !hidden);
      tdValue.classList.toggle("is-revealed", hidden);
    });

    const tdNote = document.createElement("td");
    renderRichText(tdNote, row.note);

    tr.append(tdTerm, tdValue, tdNote);
    el.memoTableBody.append(tr);
  }
}

function updateBlindControls() {
  el.blindToggleBtn.textContent = blindMode ? "🔓 가리기 모드 끄기" : "🙈 핵심 가리기 모드";
  el.blindRevealAllBtn.hidden = !blindMode;
}

/* ==================== Step 3: Quiz Engine (study_web UI) ==================== */

function initQuiz(questions) {
  quizState = {
    questions: [...questions],
    index: 0,
    results: {}, // { [qIndex]: 'correct' | 'wrong' }
    selectedChoice: {}, // { [qIndex]: choiceIdx }
    shortMemo: {},
  };
  el.quizSession.hidden = false;
  el.quizResult.hidden = true;
  renderQuizQuestion();
}

function updateQuizStats() {
  const total = quizState.questions.length;
  const answeredKeys = Object.keys(quizState.results);
  const answered = answeredKeys.length;
  const correct = answeredKeys.filter((k) => quizState.results[k] === "correct").length;
  const pct = total ? Math.round((answered / total) * 100) : 0;

  el.quizProgressBar.style.width = `${pct}%`;
  el.quizProgressLabel.textContent = `진행률 ${pct}%`;
  el.quizPosition.textContent = `${quizState.index + 1} / ${total}`;
  el.quizAnswered.textContent = `${answered} / ${total}`;
  el.quizAccuracy.textContent = answered ? `${Math.round((correct / answered) * 100)}%` : "—";
}

function renderQuizQuestion() {
  const idx = quizState.index;
  const q = quizState.questions[idx];
  const isChoice = Array.isArray(q.options) && q.options.length > 0;
  const alreadyResult = quizState.results[idx] || null;

  el.quizNumber.textContent = `${idx + 1}번`;
  el.quizTypeBadge.textContent = isChoice ? "객관식 4지선다" : "단답 · 계산 확인";
  renderRichText(el.quizTitle, q.title || `${idx + 1}번 확인 문제`);
  renderRichText(el.quizPrompt, q.prompt);

  // Reset UI
  el.quizOptions.replaceChildren();
  el.quizOptions.hidden = !isChoice;
  el.quizShortWrap.hidden = isChoice;
  el.quizShortInput.value = quizState.shortMemo[idx] || "";
  el.quizShortInput.disabled = Boolean(alreadyResult);

  el.quizFeedback.hidden = true;
  el.quizFeedback.className = "practice-feedback";
  el.quizFeedbackTitle.textContent = "";
  el.quizFeedbackAnswer.replaceChildren();
  el.quizExplanation.replaceChildren();
  el.quizExplanation.hidden = true;
  el.quizToggleExplanation.hidden = true;
  el.quizToggleExplanation.textContent = "풀이과정 보기";

  el.quizSubmit.hidden = isChoice || Boolean(alreadyResult);
  el.quizSelfCheck.hidden = true;
  el.quizPrev.disabled = idx === 0;
  el.quizSkip.hidden = Boolean(alreadyResult);
  el.quizNext.hidden = !alreadyResult;
  el.quizNext.textContent = idx === quizState.questions.length - 1 ? "결과 보기 →" : "다음 문제 →";

  el.quizSourceNote.textContent = isChoice
    ? "보기를 클릭하면 바로 채점되고, 풀이과정을 펼쳐볼 수 있어요."
    : "정답·풀이과정 보기를 누른 뒤 스스로 맞았는지 체크해 주세요.";

  if (isChoice) {
    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "practice-option";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");

      const label = document.createElement("span");
      label.className = "practice-option-label";
      label.textContent = CHOICE_LABELS[optIdx];

      const content = document.createElement("span");
      content.className = "practice-option-content";
      renderRichText(content, optText);

      btn.append(label, content);
      btn.addEventListener("click", () => {
        if (quizState.results[idx]) return;
        handleChoiceSelect(idx, optIdx);
      });
      el.quizOptions.append(btn);
    });
  }

  if (alreadyResult) {
    if (isChoice) {
      applyChoiceVisual(q, quizState.selectedChoice[idx]);
    }
    showFeedback(q, alreadyResult, false);
  }

  updateQuizStats();
}

function handleChoiceSelect(idx, chosenIdx) {
  const q = quizState.questions[idx];
  const isCorrect = chosenIdx === q.answerIndex;
  quizState.selectedChoice[idx] = chosenIdx;
  quizState.results[idx] = isCorrect ? "correct" : "wrong";

  applyChoiceVisual(q, chosenIdx);
  showFeedback(q, quizState.results[idx], false);
  el.quizSkip.hidden = true;
  el.quizNext.hidden = false;
  updateQuizStats();
}

function applyChoiceVisual(q, chosenIdx) {
  const buttons = el.quizOptions.querySelectorAll(".practice-option");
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

function showFeedback(q, status, isSelfCheckPending) {
  el.quizFeedback.hidden = false;
  if (isSelfCheckPending) {
    el.quizFeedback.className = "practice-feedback needs-self-check";
    el.quizFeedbackTitle.textContent = "정답을 확인하고 스스로 채점해 보세요";
  } else if (status === "correct") {
    el.quizFeedback.className = "practice-feedback is-correct";
    el.quizFeedbackTitle.textContent = "정답이에요! 👍";
  } else {
    el.quizFeedback.className = "practice-feedback is-incorrect";
    el.quizFeedbackTitle.textContent = "아쉬워요, 풀이과정을 확인해 보세요";
  }

  const answerText = Array.isArray(q.options) && q.options.length
    ? `정답: ${CHOICE_LABELS[q.answerIndex]} ${q.options[q.answerIndex]}`
    : `정답: ${q.answerText}`;
  renderRichText(el.quizFeedbackAnswer, answerText);

  if (q.explanation) {
    renderRichText(el.quizExplanation, q.explanation);
    el.quizToggleExplanation.hidden = false;
    // 오답이거나 단답형이면 바로 펼쳐주고, 정답이면 접어두고 버튼으로 열기
    const shouldOpen = status === "wrong" || isSelfCheckPending;
    el.quizExplanation.hidden = !shouldOpen;
    el.quizToggleExplanation.textContent = shouldOpen ? "풀이과정 접기" : "풀이과정 보기";
  }
}

function finishQuiz() {
  const total = quizState.questions.length;
  const correct = Object.values(quizState.results).filter((r) => r === "correct").length;
  const wrongIndices = quizState.questions
    .map((_, i) => i)
    .filter((i) => quizState.results[i] !== "correct");
  const rate = total ? Math.round((correct / total) * 100) : 0;

  // Save stats & auto-complete lesson if >= 50% or all answered
  if (currentLesson) {
    store.quizStats[currentLesson.id] = { correct, total };
    if (correct > 0) {
      store.completed[currentLesson.id] = true;
      updateCompleteButton();
    }
    saveStore();
  }

  el.quizSession.hidden = true;
  el.quizResult.hidden = false;
  el.quizResultHeading.textContent = rate === 100 ? "완벽합니다! 🎉" : rate >= 70 ? "잘 하셨어요! 👏" : "한 번 더 복습해 볼까요?";
  el.quizResultSummary.textContent = `Day ${currentLesson.day} (${currentLesson.title}) 확인 퀴즈를 마쳤습니다.`;
  el.resCorrect.textContent = String(correct);
  el.resWrong.textContent = String(wrongIndices.length);
  el.resRate.textContent = `${rate}%`;

  el.quizRetryWrong.hidden = wrongIndices.length === 0;
  el.quizRetryWrong.onclick = () => {
    const wrongQuestions = wrongIndices.map((i) => quizState.questions[i]);
    initQuiz(wrongQuestions);
  };

  const readyLessons = getReadyLessons();
  const curPos = readyLessons.findIndex((item) => item.id === currentLesson.id);
  const next = curPos >= 0 && curPos + 1 < readyLessons.length ? readyLessons[curPos + 1] : null;
  el.quizNextLesson.hidden = !next;
  if (next) {
    el.quizNextLesson.textContent = `Day ${next.day}: ${next.title} →`;
    el.quizNextLesson.onclick = () => openLesson(next.id);
  }
}

/* ==================== Event Bindings ==================== */

el.brandHome.addEventListener("click", (e) => {
  e.preventDefault();
  history.replaceState(null, "", "./index.html");
  renderHome();
});

el.lessonBackBtn.addEventListener("click", () => {
  history.replaceState(null, "", "./index.html");
  renderHome();
});

el.lessonCompleteToggle.addEventListener("click", () => {
  if (!currentLesson) return;
  if (store.completed[currentLesson.id]) {
    delete store.completed[currentLesson.id];
  } else {
    store.completed[currentLesson.id] = true;
  }
  saveStore();
  updateCompleteButton();
});

for (const tab of el.stepTabs) {
  tab.addEventListener("click", () => switchStep(tab.dataset.step));
}

el.gotoTableBtn.addEventListener("click", () => {
  switchStep("table");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
el.backConceptBtn.addEventListener("click", () => {
  switchStep("concept");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
el.gotoQuizBtn.addEventListener("click", () => {
  switchStep("quiz");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
if (el.summaryGotoQuizBtn) {
  el.summaryGotoQuizBtn.addEventListener("click", () => {
    switchStep("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

el.blindToggleBtn.addEventListener("click", () => {
  blindMode = !blindMode;
  if (currentLesson) renderTableStep(currentLesson);
});

el.blindRevealAllBtn.addEventListener("click", () => {
  for (const cell of el.memoTableBody.querySelectorAll(".blind-cell")) {
    cell.classList.remove("is-hidden");
    cell.classList.add("is-revealed");
  }
});

el.quizToggleExplanation.addEventListener("click", () => {
  const hidden = el.quizExplanation.hidden;
  el.quizExplanation.hidden = !hidden;
  el.quizToggleExplanation.textContent = hidden ? "풀이과정 접기" : "풀이과정 보기";
});

el.quizSubmit.addEventListener("click", () => {
  const idx = quizState.index;
  const q = quizState.questions[idx];
  quizState.shortMemo[idx] = el.quizShortInput.value;
  el.quizShortInput.disabled = true;
  el.quizSubmit.hidden = true;
  el.quizSelfCheck.hidden = false;
  showFeedback(q, null, true);
});

el.quizMarkCorrect.addEventListener("click", () => {
  const idx = quizState.index;
  const q = quizState.questions[idx];
  quizState.results[idx] = "correct";
  el.quizSelfCheck.hidden = true;
  el.quizSkip.hidden = true;
  el.quizNext.hidden = false;
  showFeedback(q, "correct", false);
  updateQuizStats();
});

el.quizMarkWrong.addEventListener("click", () => {
  const idx = quizState.index;
  const q = quizState.questions[idx];
  quizState.results[idx] = "wrong";
  el.quizSelfCheck.hidden = true;
  el.quizSkip.hidden = true;
  el.quizNext.hidden = false;
  showFeedback(q, "wrong", false);
  updateQuizStats();
});

el.quizPrev.addEventListener("click", () => {
  if (quizState.index > 0) {
    quizState.index -= 1;
    renderQuizQuestion();
  }
});

el.quizSkip.addEventListener("click", () => {
  if (quizState.index + 1 < quizState.questions.length) {
    quizState.index += 1;
    renderQuizQuestion();
  } else {
    finishQuiz();
  }
});

el.quizNext.addEventListener("click", () => {
  if (quizState.index + 1 < quizState.questions.length) {
    quizState.index += 1;
    renderQuizQuestion();
  } else {
    finishQuiz();
  }
});

el.quizRestartBtn.addEventListener("click", () => {
  if (currentLesson) initQuiz(currentLesson.quizzes);
});

el.quizRetryAll.addEventListener("click", () => {
  if (currentLesson) initQuiz(currentLesson.quizzes);
});

// Boot (wait briefly for defer KaTeX if needed)
function boot() {
  const hashId = location.hash ? location.hash.slice(1) : "";
  if (hashId && CURRICULUM.some((item) => item.id === hashId && item.ready)) {
    openLesson(hashId);
  } else {
    renderHome();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
