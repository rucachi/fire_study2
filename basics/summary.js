import { renderMarkdown } from "./md-renderer.js?v=20270101e";

const el = {
  toc: document.querySelector("#summary-toc"),
  search: document.querySelector("#summary-search"),
  searchMeta: document.querySelector("#summary-search-meta"),
  blindBtn: document.querySelector("#summary-blind-btn"),
  part: document.querySelector("#chapter-part"),
  title: document.querySelector("#chapter-title"),
  imgPill: document.querySelector("#chapter-img-pill"),
  body: document.querySelector("#chapter-body"),
  prev: document.querySelector("#chapter-prev"),
  next: document.querySelector("#chapter-next"),
};

let chapters = [];
let activeIdx = 0;
let blindMode = false;

function applyBlindToTables() {
  const cells = el.body.querySelectorAll(".summary-blind-target");
  for (const td of cells) {
    // Don't blind cells that only hold symbol images unless clicked
    if (blindMode) {
      td.classList.add("summary-blind-cell", "is-hidden");
      td.classList.remove("is-revealed");
      if (!td.dataset.blindBound) {
        td.dataset.blindBound = "1";
        td.addEventListener("click", () => {
          if (!blindMode) return;
          const hidden = td.classList.contains("is-hidden");
          td.classList.toggle("is-hidden", !hidden);
          td.classList.toggle("is-revealed", hidden);
        });
      }
    } else {
      td.classList.remove("summary-blind-cell", "is-hidden", "is-revealed");
    }
  }
}

function renderToc(filterText = "") {
  el.toc.replaceChildren();
  const q = filterText.trim().toLowerCase();
  const filtered = q
    ? chapters.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.part.toLowerCase().includes(q) ||
          c.markdown.toLowerCase().includes(q),
      )
    : chapters;

  const totalImgs = filtered.reduce((s, c) => s + c.imageCount, 0);
  el.searchMeta.textContent = q
    ? `검색 결과 ${filtered.length}개 단원`
    : `전체 ${chapters.length}단원 · 도면 ${totalImgs}장`;

  let lastPart = "";
  for (const ch of filtered) {
    const idx = chapters.indexOf(ch);
    if (ch.part !== lastPart) {
      lastPart = ch.part;
      const groupLabel = document.createElement("div");
      groupLabel.className = "toc-group-label";
      groupLabel.textContent = ch.part;
      el.toc.append(groupLabel);
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `toc-item${idx === activeIdx ? " is-active" : ""}`;
    const spanTitle = document.createElement("span");
    spanTitle.textContent = ch.title;
    btn.append(spanTitle);
    if (ch.imageCount > 0) {
      const badge = document.createElement("small");
      badge.textContent = `도면 ${ch.imageCount}`;
      btn.append(badge);
    }
    btn.addEventListener("click", () => selectChapter(idx));
    el.toc.append(btn);
  }
}

function selectChapter(idx) {
  if (idx < 0 || idx >= chapters.length) return;
  activeIdx = idx;
  const ch = chapters[idx];

  el.part.textContent = ch.part;
  el.title.textContent = ch.title;
  el.imgPill.textContent = ch.imageCount > 0 ? `도면 ${ch.imageCount}장 포함` : "핵심 공식·표 정리";
  renderMarkdown(el.body, ch.markdown);
  applyBlindToTables();

  el.prev.disabled = idx === 0;
  el.next.disabled = idx === chapters.length - 1;
  renderToc(el.search.value);
  history.replaceState(null, "", `#${ch.id}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

el.search.addEventListener("input", () => renderToc(el.search.value));

el.blindBtn.addEventListener("click", () => {
  blindMode = !blindMode;
  el.blindBtn.textContent = blindMode ? "🔓 표 가리기 끄기" : "🙈 표 내용 가리기";
  el.blindBtn.className = `button ${blindMode ? "button-primary" : "button-quiet"}`;
  applyBlindToTables();
});

el.prev.addEventListener("click", () => selectChapter(activeIdx - 1));
el.next.addEventListener("click", () => selectChapter(activeIdx + 1));

async function boot() {
  try {
    const res = await fetch("./summary-data/summary_book.json?v=20270101f");
    chapters = await res.json();
    const hashId = location.hash ? location.hash.slice(1) : "";
    const foundIdx = hashId ? chapters.findIndex((c) => c.id === hashId) : 0;
    selectChapter(foundIdx >= 0 ? foundIdx : 0);
  } catch {
    el.title.textContent = "요약집 데이터를 불러오지 못했습니다.";
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
