/* ==========================================================================
   Minimal Editorial CNS Portfolio — Application Logic
   Subramanya S Kaktikar · 02FE24BCI023 · KLE Technological University
   ========================================================================== */

const BASE = document.body.dataset.base || "";
const num = (n) => String(n).padStart(2, "0");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const RUNNER_FIELDS = [
  "Plaintext:hello",
  "Two letters:HI",
  "Message:Hello world|Shift:3",
  "Message:HELLO",
  "8-bit plaintext:10101010|4-bit key:1010",
  "Plaintext (hex):1234|Key (hex):5678",
  "Prime p:17|Prime q:11|Message:88",
  "Plaintext:hello",
  "Message:hello",
  "Prime p:23|Generator:5|Alice:6|Bob:15",
];

const CATEGORIES = [
  "Classical Ciphers",
  "Classical Ciphers",
  "Classical Ciphers",
  "Classical Ciphers",
  "Symmetric Crypto",
  "Symmetric Crypto",
  "Asymmetric & Hash",
  "Symmetric Crypto",
  "Asymmetric & Hash",
  "Asymmetric & Hash",
  "Network & Auth",
  "Network & Auth",
  "Network & Auth",
  "Network & Auth",
  "Network & Auth",
];

const SCENARIOS = [
  ["Connect without the root CA. What did the client do?", "Continue the handshake", "Send an Unknown CA alert", 1, 2],
  ["Verify server.crt with the root but no intermediate. What happened?", "Verification failed", "Verification succeeded", 0, 2],
  ["Apply the ping block without administrator rights. What happened?", "Ping was blocked", "Ping still succeeded", 1, 3],
  ["Send one ping. Which packets triggered alerts?", "Request only", "Request and reply", 1, 1],
  ["Compare state before and after authorization. What changed?", "The state stayed the same", "A new state was generated", 0, 1],
];

/* ---------- Mobile Text Menu ---------- */
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
  const closeNav = () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeNav();
  });
  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("open") && !e.target.closest(".site-header")) {
      closeNav();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navLinks.classList.contains("open")) {
      closeNav();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeNav();
      navToggle.focus();
    }
  });
}

/* ---------- Image Lightbox ---------- */
function ensureLightbox() {
  let lb = document.getElementById("cns-lightbox");
  if (lb) return lb;
  lb = document.createElement("div");
  lb.id = "cns-lightbox";
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Image preview");
  lb.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close preview">Close [ESC]</button>
    <img src="" alt="">
    <p class="lightbox-caption"></p>
  `;
  document.body.appendChild(lb);

  const closeBtn = lb.querySelector(".lightbox-close");
  const close = () => {
    lb.hidden = true;
  };
  closeBtn.addEventListener("click", close);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lb.hidden) close();
  });
  return lb;
}

document.addEventListener("click", (e) => {
  const img = e.target.closest("figure.exp-figure img");
  if (!img) return;
  e.preventDefault();
  const lb = ensureLightbox();
  lb.querySelector("img").src = img.src;
  lb.querySelector("img").alt = img.alt;
  lb.querySelector(".lightbox-caption").textContent = img.alt;
  lb.hidden = false;
  lb.querySelector(".lightbox-close").focus();
});

/* ---------- Minimal Syntax Highlighter ---------- */
function highlightCode(source) {
  const tokenRe = /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|return|if|elif|else|for|while|in|import|from|try|except|and|or|not|True|False|None|break|pass|with|as|print|input|int|str|len|range|list|all|zip|map|chr|ord|pow)\b|\b(\d+)\b/g;
  let out = "";
  let last = 0;
  for (const m of source.matchAll(tokenRe)) {
    out += esc(source.slice(last, m.index));
    if (m[1]) out += `<span class="tok-com">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="tok-str">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="tok-kw">${esc(m[3])}</span>`;
    else if (m[4]) out += `<span class="tok-num">${esc(m[4])}</span>`;
    last = m.index + m[0].length;
  }
  out += esc(source.slice(last));
  return out;
}

/* ---------- Copy Code Helper ---------- */
window.copyCode = async function copyCode(btn) {
  const pre = btn.closest("details").querySelector("pre.code-block");
  try {
    await navigator.clipboard.writeText(pre.textContent);
    btn.textContent = "Copied";
    setTimeout(() => (btn.textContent = "Copy code"), 1800);
  } catch {
    const r = document.createRange();
    r.selectNodeContents(pre);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(r);
    btn.textContent = "Selected · Ctrl+C";
  }
};

/* ---------- Experiment Index Numbered List ---------- */
const indexList = document.getElementById("index-exp-list");
if (indexList && typeof labs !== "undefined") {
  const renderList = (cat = "All", query = "") => {
    const q = query.trim().toLowerCase();
    const filtered = labs
      .map((l, i) => ({ l, i }))
      .filter(({ l, i }) => {
        const matchCat = cat === "All" || CATEGORIES[i] === cat;
        const matchQ =
          !q ||
          l.title.toLowerCase().includes(q) ||
          l.aim.toLowerCase().includes(q) ||
          num(i + 1).includes(q);
        return matchCat && matchQ;
      });

    indexList.innerHTML =
      filtered.length > 0
        ? filtered
            .map(
              ({ l, i }) => `
            <li class="exp-row">
              <a href="${BASE}experiments/exp-${num(i + 1)}.html">
                <span class="exp-row-num">${num(i + 1)}</span>
                <span class="exp-row-title">${esc(l.title)}</span>
                <span class="exp-row-action">View →</span>
              </a>
            </li>
          `
            )
            .join("")
        : `<li class="muted" style="padding: 24px 0;">No experiments matched your search.</li>`;
  };

  renderList();

  let activeCat = "All";
  const searchInput = document.getElementById("exp-search");
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderList(activeCat, searchInput ? searchInput.value : "");
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderList(activeCat, searchInput.value);
    });
  }
}

/* ---------- Experiment Document Builder ---------- */
function buildExperimentHTML(l, i, full = false) {
  const n = i + 1;
  const paras = (arr) => arr.map((s) => `<p>${esc(s)}</p>`).join("");
  const stepsHTML = l.steps.map((s) => `<li class="step-item">${esc(s)}</li>`).join("");

  let interactiveHTML = "";
  if (!full && i < 10) {
    const fieldsHTML = RUNNER_FIELDS[i]
      .split("|")
      .map((f) => {
        const [label, val] = f.split(":");
        return `<label>${esc(label)}<input required maxlength="120" value="${esc(val)}"></label>`;
      })
      .join("");
    interactiveHTML = `
      <aside class="quiet-box">
        <div class="kicker" style="margin-bottom: 6px;">Live Python · Original Program</div>
        <p class="muted" style="font-size: 0.9rem;">${i === 4 ? "Uses the default permutations and S-boxes. " : ""}Use sample values only. Inputs stay in this browser.</p>
        <form class="runner-form" id="python-runner-form">
          ${fieldsHTML}
          <button type="submit" class="btn-minimal">Run program</button>
        </form>
        <pre class="output-block" id="python-output" hidden aria-live="polite"></pre>
      </aside>
    `;
  }

  let walkthroughHTML = "";
  if (!full && i >= 10) {
    const [q, a, b, k, j] = SCENARIOS[i - 10];
    walkthroughHTML = `
      <aside class="quiet-box">
        <div class="kicker" style="margin-bottom: 6px;">Predict the Recorded Result</div>
        <p>${esc(q)}</p>
        <div class="link-row" style="margin-top: 12px; gap: 12px;">
          <button type="button" class="btn-outline quiz-btn" data-correct="${0 === k}" data-target="${j}">${esc(a)}</button>
          <button type="button" class="btn-outline quiz-btn" data-correct="${1 === k}" data-target="${j}">${esc(b)}</button>
        </div>
        <p class="quiz-status" role="status" aria-live="polite"></p>
      </aside>
      <aside class="quiet-box">
        <div class="kicker" style="margin-bottom: 6px;">Recorded Walkthrough</div>
        <p class="muted" style="font-size: 0.9rem;">Select a checkpoint to inspect the original lab capture. No system commands are executed.</p>
        <select class="checkpoint-select" id="checkpoint-select" aria-label="Checkpoint">
          ${l.images.map(([, c]) => `<option>${esc(c)}</option>`).join("")}
        </select>
      </aside>
    `;
  }

  const figuresHTML = l.images
    .map(
      ([src, c], j) => `
      <figure class="exp-figure" ${!full && i >= 10 && j > 0 ? "hidden" : ""}>
        <img src="${BASE}assets/images/${esc(src)}" alt="${esc(c)}" loading="lazy">
        <figcaption>${esc(c)}</figcaption>
      </figure>
    `
    )
    .join("");

  return `
    <article class="exp-article">
      <header class="doc-header">
        <div class="kicker">Experiment ${num(n)}</div>
        <h1>${esc(l.title)}</h1>
      </header>

      <section class="doc-section">
        <h2>Aim &amp; Problem Statement</h2>
        <p>${esc(l.aim)}</p>
        ${interactiveHTML}
      </section>

      <section class="doc-section">
        <h2>Algorithm &amp; Procedure</h2>
        <ol class="step-list">${stepsHTML}</ol>
      </section>

      <section class="doc-section">
        <h2>${i < 10 ? "Program Code" : "Lab Commands"}</h2>
        <details class="code-panel" open>
          <summary>
            <span>${i < 10 ? "Python" : "Commands & Configuration"}</span>
            <button type="button" class="btn-outline" onclick="event.preventDefault(); copyCode(this)">Copy code</button>
          </summary>
          <pre class="code-block">${highlightCode(l.code)}</pre>
        </details>
      </section>

      <section class="doc-section">
        <h2>Output &amp; Results</h2>
        ${walkthroughHTML}
        ${figuresHTML}
      </section>

      <section class="doc-section">
        <h2>Observation</h2>
        <div class="obs-block">${paras(l.obs)}</div>
      </section>
    </article>
  `;
}

/* ---------- Hydrate Individual Experiment Page ---------- */
const expMount = document.getElementById("experiment-mount");
if (expMount && typeof labs !== "undefined") {
  const idx = Number(expMount.dataset.exp) - 1;
  const l = labs[idx];
  if (l) {
    const n = idx + 1;
    const prevLink =
      n > 1 ? `<a href="exp-${num(n - 1)}.html">← Experiment ${num(n - 1)}</a>` : `<span></span>`;
    const nextLink =
      n < 15 ? `<a href="exp-${num(n + 1)}.html">Experiment ${num(n + 1)} →</a>` : `<span></span>`;

    expMount.innerHTML =
      buildExperimentHTML(l, idx, false) +
      `<nav class="pager-bar" aria-label="Experiment navigation">
        ${prevLink}
        <a href="${BASE}experiments.html">All experiments</a>
        ${nextLink}
      </nav>`;

    const form = document.getElementById("python-runner-form");
    if (form) {
      let worker = null;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const values = Array.from(form.querySelectorAll("input"), (x) => x.value);
        const out = document.getElementById("python-output");
        const submitBtn = form.querySelector('button[type="submit"]');
        out.hidden = false;

        if (n === 5) {
          if (!/^[01]{8}$/.test(values[0]) || !/^[01]{4}$/.test(values[1])) {
            out.textContent = "Enter 8 bits and 4 bits.";
            return;
          }
          values.push("", "", "y", "y");
        }
        if ([7, 10].includes(n) && values.some((v) => !/^\d{1,4}$/.test(v))) {
          out.textContent = "Use integers from 0 to 9999.";
          return;
        }

        out.textContent = "Loading Pyodide & running Python…";
        submitBtn.disabled = true;
        worker = worker || new Worker(`${BASE}js/run.js`);
        const current = worker;
        const timer = setTimeout(() => {
          if (worker !== current) return;
          worker.terminate();
          worker = null;
          out.textContent = "Run timed out. Try smaller inputs.";
          submitBtn.disabled = false;
        }, 45000);

        worker.onmessage = (ev) => {
          clearTimeout(timer);
          out.textContent = ev.data || "(No output)";
          submitBtn.disabled = false;
        };
        worker.onerror = () => {
          clearTimeout(timer);
          out.textContent =
            "Could not load Python runtime. Ensure you are serving over HTTP/HTTPS with internet access.";
          submitBtn.disabled = false;
        };
        worker.postMessage([l.code, values]);
      });
    }

    const select = document.getElementById("checkpoint-select");
    if (select) {
      const figures = Array.from(expMount.querySelectorAll("figure.exp-figure"));
      const showFigure = (j) => {
        figures.forEach((f, k) => {
          f.hidden = k !== j;
        });
      };
      select.addEventListener("change", () => showFigure(select.selectedIndex));

      expMount.querySelectorAll(".quiz-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetIdx = Number(btn.dataset.target);
          const isCorrect = btn.dataset.correct === "true";
          select.selectedIndex = targetIdx;
          showFigure(targetIdx);
          const status = btn.closest("aside").querySelector(".quiz-status");
          status.textContent =
            (isCorrect ? "Correct. " : "Review the capture below. ") +
            l.obs[idx === 11 ? 0 : l.obs.length - 1];
        });
      });
    }
  }
}

/* ---------- Hydrate Full Lab Report Page ---------- */
const reportMount = document.getElementById("report-mount");
if (reportMount && typeof labs !== "undefined") {
  reportMount.innerHTML = labs
    .map((l, i) => `${i > 0 ? '<hr class="divider">' : ""}${buildExperimentHTML(l, i, true)}`)
    .join("");
}
