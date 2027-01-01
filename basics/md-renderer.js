/**
 * Clean Markdown + KaTeX + Table + Image Lightbox renderer
 * Zero raw HTML/LaTeX exposed on screen.
 */

let lightboxEl = null;

function ensureLightbox() {
  if (lightboxEl) return lightboxEl;
  const overlay = document.createElement("div");
  overlay.className = "img-lightbox";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="img-lightbox-backdrop"></div>
    <figure class="img-lightbox-body">
      <button type="button" class="img-lightbox-close" aria-label="닫기">✕</button>
      <img src="" alt="">
      <figcaption></figcaption>
    </figure>
  `;
  const close = () => { overlay.hidden = true; };
  overlay.querySelector(".img-lightbox-backdrop").addEventListener("click", close);
  overlay.querySelector(".img-lightbox-close").addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) close();
  });
  document.body.append(overlay);
  lightboxEl = overlay;
  return overlay;
}

export function openImageZoom(src, alt) {
  const lb = ensureLightbox();
  const img = lb.querySelector("img");
  const cap = lb.querySelector("figcaption");
  img.src = src;
  img.alt = alt || "";
  cap.textContent = alt || "";
  cap.hidden = !alt;
  lb.hidden = false;
}

function renderKatexInto(node, expr, displayMode) {
  if (window.katex && typeof window.katex.render === "function") {
    try {
      window.katex.render(expr, node, { displayMode, throwOnError: false });
      return;
    } catch {
      // fallback
    }
  }
  node.textContent = expr;
}

export function renderInline(container, text, inTable = false) {
  if (!text) return;
  const str = String(text);
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|!\[[^\]]*\]\([^)]+\)|\*\*[^*]+?\*\*|<br\s*\/?>)/gi;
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
    } else if (token.startsWith("![")) {
      const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(token);
      if (imgMatch) {
        const [, alt, src] = imgMatch;
        const img = document.createElement("img");
        img.src = src;
        img.alt = alt || "요약집 도면";
        img.loading = "lazy";
        img.className = inTable ? "summary-symbol-img" : "summary-figure-img";
        img.title = "클릭하여 확대 보기";
        img.addEventListener("click", () => openImageZoom(src, alt));
        container.append(img);
      }
    } else if (token.startsWith("**") && token.endsWith("**")) {
      const strong = document.createElement("strong");
      renderInline(strong, token.slice(2, -2), inTable);
      container.append(strong);
    } else if (/^<br\s*\/?>$/i.test(token)) {
      container.append(document.createElement("br"));
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < str.length) {
    container.append(document.createTextNode(str.slice(lastIndex)));
  }
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((c) => c.trim());
}

function isSeparatorRow(line) {
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

export function renderMarkdown(container, markdown) {
  container.replaceChildren();
  if (!markdown) return;
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^-{3,}$/.test(trimmed)) {
      const hr = document.createElement("hr");
      hr.className = "summary-hr";
      container.append(hr);
      i += 1;
      continue;
    }

    // Multi-line or single-line $$ ... $$ math block
    if (trimmed.startsWith("$$")) {
      let expr = "";
      if (trimmed.length > 4 && trimmed.endsWith("$$")) {
        expr = trimmed.slice(2, -2).trim();
        i += 1;
      } else {
        const buf = [trimmed.slice(2)];
        i += 1;
        while (i < lines.length) {
          const cur = lines[i].trim();
          if (cur.endsWith("$$")) {
            buf.push(cur.slice(0, -2));
            i += 1;
            break;
          }
          buf.push(lines[i]);
          i += 1;
        }
        expr = buf.join("\n").trim();
      }
      const box = document.createElement("div");
      box.className = "formula-box";
      renderKatexInto(box, expr, true);
      container.append(box);
      continue;
    }

    // Headings
    const hMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (hMatch) {
      const level = Math.min(hMatch[1].length + 1, 5);
      const h = document.createElement(`h${level}`);
      h.className = `summary-h${hMatch[1].length}`;
      renderInline(h, hMatch[2].trim(), false);
      container.append(h);
      i += 1;
      continue;
    }

    // Standalone image line
    const imgOnly = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (imgOnly) {
      const fig = document.createElement("figure");
      fig.className = "summary-figure";
      const img = document.createElement("img");
      img.src = imgOnly[2];
      img.alt = imgOnly[1] || "요약집 도면";
      img.loading = "lazy";
      img.className = "summary-figure-img";
      img.title = "클릭하여 확대 보기";
      img.addEventListener("click", () => openImageZoom(imgOnly[2], imgOnly[1]));
      fig.append(img);
      if (imgOnly[1]) {
        const cap = document.createElement("figcaption");
        cap.textContent = imgOnly[1];
        fig.append(cap);
      }
      container.append(fig);
      i += 1;
      continue;
    }

    // Markdown table
    if (trimmed.includes("|") && i + 1 < lines.length && isSeparatorRow(lines[i + 1])) {
      const headers = splitTableRow(trimmed);
      i += 2; // skip header & separator
      const rows = [];
      while (i < lines.length && lines[i].trim().includes("|") && !/^-{3,}$/.test(lines[i].trim())) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }

      const wrap = document.createElement("div");
      wrap.className = "table-wrap summary-table-wrap";
      const table = document.createElement("table");
      table.className = "memo-table summary-table";

      const thead = document.createElement("thead");
      const headTr = document.createElement("tr");
      for (const hCell of headers) {
        const th = document.createElement("th");
        renderInline(th, hCell, true);
        headTr.append(th);
      }
      thead.append(headTr);
      table.append(thead);

      const tbody = document.createElement("tbody");
      for (const r of rows) {
        const tr = document.createElement("tr");
        for (let c = 0; c < headers.length; c += 1) {
          const td = document.createElement("td");
          if (c > 0) td.className = "summary-blind-target";
          renderInline(td, r[c] || "", true);
          tr.append(td);
        }
        tbody.append(tr);
      }
      table.append(tbody);
      wrap.append(table);
      container.append(wrap);
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      const bq = document.createElement("div");
      bq.className = "tip-box";
      renderInline(bq, quoteLines.join(" "), false);
      container.append(bq);
      continue;
    }

    // Bullet list (* or -)
    if (/^[\*\-]\s+/.test(trimmed)) {
      const ul = document.createElement("ul");
      ul.className = "concept-list summary-list";
      while (i < lines.length && /^[\*\-]\s+/.test(lines[i].trim())) {
        const li = document.createElement("li");
        renderInline(li, lines[i].trim().replace(/^[\*\-]\s+/, ""), false);
        ul.append(li);
        i += 1;
      }
      container.append(ul);
      continue;
    }

    // Normal paragraph (consume consecutive plain lines)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s+|-{3,}$|\$\$|!\[|>|[\*\-]\s+)/.test(lines[i].trim()) &&
      !(lines[i].trim().includes("|") && i + 1 < lines.length && isSeparatorRow(lines[i + 1]))
    ) {
      pLines.push(lines[i].trim());
      i += 1;
    }
    const p = document.createElement("p");
    p.className = "summary-p";
    pLines.forEach((pl, idx) => {
      if (idx > 0) p.append(document.createElement("br"));
      renderInline(p, pl, false);
    });
    container.append(p);
  }
}
