import {
  categories as cats,
  levels,
  criteria,
  samples,
  sum,
  stats,
  rank,
  score,
  scenario,
} from "./model.mjs";
import {
  csvText,
  stages,
  planFor,
  roadmapStats,
  validPlan,
} from "./roadmap.mjs";
import icons from "./assets/icons.mjs";

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const fmt = (v) => (v == null ? "—" : v.toFixed(1));
const ic = (name, size = 17) =>
  `<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const btn = (action, body, cls = "", label = "") =>
  `<button type="button" data-action="${action}" class="${cls}" ${label ? `title="${esc(label)}" aria-label="${esc(label)}"` : ""}>${body}</button>`;
const option = (v, name, s) =>
  `<option value="${esc(v)}" ${v === s ? "selected" : ""}>${esc(name)}</option>`;
const tag = (name, icon) => `${ic(icon)}${name}`;
const logos = [
  [
    "#7148ff",
    "#4824dc",
    '<path d="M5 10 12 5H28L21 11H5ZM5 19 12 14H24L17 20H5ZM5 28 11 23H15L9 28Z"/>',
  ],
  [
    "#1ed6a1",
    "#049c75",
    '<path d="M7 22C3 8 18 9 26 5Q29 24 11 25L21 12 7 24Z"/>',
  ],
  [
    "#ffab48",
    "#ff702d",
    '<g fill="none" stroke="white" stroke-width="2.4"><circle cx="16" cy="16" r="8"/><ellipse cx="16" cy="16" rx="14" ry="5" transform="rotate(-40 16 16)"/></g>',
  ],
  [
    "#fc789b",
    "#f04074",
    '<rect x="12" y="5" width="8" height="22" rx="3"/><rect x="5" y="12" width="22" height="8" rx="3"/>',
  ],
  [
    "#569eff",
    "#2464dc",
    '<path d="M4 11 16 5 28 11 16 17ZM4 16 7 14.5 16 19 25 14.5 28 16 16 22ZM4 21 7 19.5 16 24 25 19.5 28 21 16 27Z"/>',
  ],
  [
    "#bd74fc",
    "#9b2ded",
    '<circle cx="11" cy="11" r="5"/><circle cx="21" cy="21" r="5"/><path d="M16 6H26V16H16ZM6 16H16V26H6Z"/>',
  ],
  ["#2ccddf", "#0189b0", '<path d="M5 14 16 5 27 14V26H19V18H13V26H5Z"/>'],
  [
    "#656d85",
    "#20243c",
    '<path d="M5 26 11 6H15L9 26ZM12 26 18 6H22L16 26ZM19 26 25 6H29L23 26Z"/>',
  ],
];
function logo(i) {
  const [a, b, path] = logos[i.logo];
  return `<span class="logo" style="background:linear-gradient(135deg,${a},${b})"><svg viewBox="0 0 32 32" fill="white" aria-hidden="true">${path}</svg></span>`;
}
const key = "scoreup.workspace.v1";
let data = {
  model: structuredClone(criteria),
  ideas: structuredClone(samples),
  showSamples: true,
};
let storageOK = true;
try {
  data = JSON.parse(localStorage.getItem(key)) ?? data;
} catch {
  storageOK = false;
}
let roadId, stageNo;
try {
  roadId = localStorage.getItem(key + ".road");
} catch {}
let page = location.hash === "#roadmap" ? "roadmap" : "dashboard",
  search = "",
  sector = "",
  sort = -1,
  dir = -1,
  view = "table",
  selection = null,
  all,
  ranked,
  drafts,
  draft,
  step,
  modelEdit,
  editing,
  changed = false;
const dialog = $("#modal");
let timer;
function toast(text) {
  $("#toast").textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => ($("#toast").textContent = ""), 3500);
}
function privateMode() {
  document.body.dataset.workspace = "private";
  window.dispatchEvent(new Event("workspace-change"));
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    storageOK = true;
  } catch {
    storageOK = false;
    toast("Changes are in memory only. Export a backup before leaving.");
  }
}
function refresh() {
  all = rank(
    data.ideas.filter((i) => data.showSamples || !i.sample),
    data.model,
  );
  ranked = all.filter((i) => i.complete);
  drafts = all.filter((i) => !i.complete);
  if (selection)
    selection = selection.filter((id) => ranked.some((i) => i.id === id));
}
const heading = (title, sub, actions) =>
  `<div class="pagehead"><div><h1>${title}</h1><div class="subtitle">${sub}</div></div><div class="actions">${actions}</div></div>`;
const addButton = btn("add", tag("Add idea", "plus"), "primary");
const exportButton = btn("export", tag("Export", "download"), "outline");
function render() {
  refresh();
  $("#nav").innerHTML =
    `${btn("dashboard", '<img src="./assets/mark.svg" alt="">ScoreUp', "brand")}<nav>${[
      ["dashboard", "Dashboard", "layout-dashboard"],
      ["compare", "Compare", "git-compare-arrows"],
      ["roadmap", "Roadmap", "route"],
      ["model", "Scoring model", "sliders-horizontal"],
    ]
      .map(([a, n, i]) => btn(a, tag(n, i), page === a ? "active" : ""))
      .join(
        "",
      )}</nav><div class="end">${btn("help", ic("circle-question-mark", 20), "iconbtn", "How to use ScoreUp")}<i></i>${btn("workspace", `<span class="wicon">${ic("layers")}</span>${data.showSamples ? (data.ideas.some((i) => !i.sample) ? "All ideas" : "Sample data") : "My ideas"} ${ic("chevron-down", 15)}`, "workspace")}</div>`;
  $("#storage").innerHTML = storageOK
    ? tag("Saved in this browser", "hard-drive")
    : "Storage unavailable · Export before leaving";
  $("#main").innerHTML =
    page === "dashboard"
      ? dashboard()
      : page === "compare"
        ? comparison()
        : page === "roadmap"
          ? roadPage()
          : modelPage();
  if (page === "dashboard") showRankings();
  if (page === "model") percentages();
  if ($("#allocation")) sensitivity();
}
function go(p) {
  page = p;
  if (p === "roadmap") track("roadmap_view");
  if (p === "compare") track("comparison_view");
  if (p === "roadmap" || location.hash === "#roadmap")
    history.replaceState(
      null,
      "",
      p === "roadmap" ? "#roadmap" : location.href.split("#")[0],
    );
  if (page === "model") {
    modelEdit = structuredClone(data.model);
    changed = false;
  }
  render();
  window.scrollTo(0, 0);
}
const color = ["#7046f5", "#0cb589", "#ff9035", "#3888fb"];
const empty = (title, text, actions = "") =>
  `<div class="empty"><span>${ic("lightbulb", 26)}</span><h2>${title}</h2><p>${text}</p>${actions}</div>`;
function hero(i) {
  return `<section class="hero"><div class="eyebrow">${ic("trophy", 18)} ${ranked[1]?.rank === 1 ? "Joint top idea" : "Top ranked idea"}</div><h2 title="${esc(i.name)}">${esc(i.name)}</h2><div class="heroScore">${fmt(i.overall)} <span>/ 100</span></div>${btn("detail:" + i.id, `View breakdown ${ic("arrow-right", 16)}`, "glass")}</section>`;
}
function radar(list) {
  const point = (j, r) => [
    170 + Math.sin((j * Math.PI) / 3) * r,
    104 - Math.cos((j * Math.PI) / 3) * r,
  ];
  const poly = (r) => cats.map((_, j) => point(j, r[j])).join(" ");
  const path = list
    .map(
      (i, k) =>
        `<g class="series series${k}" stroke="${color[k]}"><polygon points="${poly(i.scores.map((v) => v * 0.8))}" fill="${color[k]}" fill-opacity=".105" stroke-width="2.1" />${i.scores
          .map((v, j) => {
            let [x, y] = point(j, v * 0.8);
            return `<circle cx="${x}" cy="${y}" r="3.4" fill="${color[k]}" stroke="white" stroke-width="1"><title>${esc(i.name)} · ${cats[j][0]} ${fmt(v)}</title></circle>`;
          })
          .join("")}</g>`,
    )
    .reverse()
    .join("");
  return `<svg class="radar" viewBox="0 0 340 208" role="img" aria-label="Radar chart of category scores from zero at center to 100 at edge"><g stroke="#dcdcea" fill="none">${[16, 32, 48, 64, 80].map((r) => `<polygon points="${poly(cats.map(() => r))}"/>`).join("")}${cats
    .map(([name], j) => {
      let [x, y] = point(j, 80);
      return `<line x1="170" y1="104" x2="${x}" y2="${y}"/><text x="${x + (j % 3 ? (j > 3 ? -9 : 9) : 0)}" y="${y + (j % 3 ? 4 : j === 0 ? -10 : 19)}" fill="#525369" stroke="none" font-size="12.3" font-weight="500" text-anchor="${j % 3 ? (j > 3 ? "end" : "start") : "middle"}">${name}</text>`;
    })
    .join("")}</g>${path}</svg>`;
}
function graph(list) {
  return `<div class="graph">${radar(list)}<div class="legend">${list.map((i, j) => btn("detail:" + i.id, `<span class="dot" style="background:${color[j]}"></span><span class="clip">${esc(i.name)}</span><b>${fmt(i.overall)}</b>`, "legendItem")).join("")}</div></div>`;
}
const graphCard = (list) =>
  `<section class="card radarCard"><div class="between"><h2>Top ideas comparison</h2>${btn("compare", `Compare ${ic("arrow-up-right", 16)}`, "link")}</div>${graph(list)}</section>`;
function dashboard() {
  const avg = stats(ranked.map((i) => i.overall)).average;
  return (
    heading(
      "Idea dashboard",
      `<span>${ic("lightbulb", 16)} ${all.length} idea${all.length === 1 ? "" : "s"}</span><i></i><span>${ic("chart-no-axes-combined", 16)} ${fmt(avg)} avg. score</span><i></i><span>${ic("grid-2x2", 15)} 6 categories</span>`,
      exportButton + addButton,
    ) +
    (ranked.length
      ? `<div class="pair">${hero(ranked[0])}${graphCard(ranked.slice(0, 3))}</div>`
      : drafts.length
        ? ""
        : `<section class="card">${empty("Score your first idea", "Describe an idea, rate it against the model, then compare it with your next one.", addButton + btn("samples", "Show sample ideas", "link"))}</section>`) +
    (drafts.length
      ? `<section class="card drafts"><h2>Needs scoring <span class="count">${drafts.length}</span></h2><p>Finish all active attributes to enter the rankings.</p>${drafts.map((i) => btn("edit:" + i.id, `${logo(i)}<strong class="clip">${esc(i.name)}</strong><span>${i.done}/${i.items.length} scored</span>${ic("chevron-right")}`, "draft")).join("")}</section>`
      : "") +
    (ranked.length
      ? `<section class="card board"><div class="between tools"><h2>Idea rankings <span class="count">${ranked.length}</span></h2><div class="actions"><label class="search">${ic("search", 16)}<input type="search" id="search" aria-label="Search ideas" placeholder="Search ideas..." value="${esc(search)}"></label>${btn("filter", tag("Filter", "list-filter"), "outline small" + (sector ? " tinted" : ""))}<div class="seg">${btn("table", ic("list", 18), view === "table" ? "on" : "", "Table view")}${btn("bars", ic("chart-no-axes-column", 18), view === "bars" ? "on" : "", "Bar chart view")}</div></div></div><div id="rankings"></div></section>` +
        leaders()
      : "")
  );
}

const bar = (v) => `<div class="bar"><div style="width:${v}%"></div></div>`;
const cell = (v) =>
  `<span class="cell c${v >= 85 ? 4 : v >= 75 ? 3 : v >= 65 ? 2 : v >= 55 ? 1 : 0}">${fmt(v)}</span>`;
const value = (i, j) => (j === -1 ? i.overall : i.scores[j]);
const names = ["Overall", ...cats.map((c) => c[0])];
const medal = (n) => (n > 3 ? n : `<span class="medal m${n}">${n}</span>`);
const identity = (i) =>
  `<span class="identity">${logo(i)}<span><strong class="clip">${esc(i.name)}</strong><small class="clip">${esc(i.sector)}</small></span></span>`;
const headCell = (name, j) =>
  `<th ${sort === j ? `aria-sort="${dir === -1 ? "descending" : "ascending"}"` : ""}>${btn("sort:" + j, esc(name) + (sort === j ? ic(dir === -1 ? "arrow-down" : "arrow-up", 14) : ""), sort === j ? "selected" : "")}</th>`;
function showRankings() {
  if (!$("#rankings")) return;
  const list = ranked
    .filter(
      (i) =>
        (!sector || i.sector === sector) &&
        [i.name, i.sector, i.description].some((s) =>
          s.toLowerCase().includes(search.toLowerCase().trim()),
        ),
    )
    .sort((a, b) => dir * (value(a, sort) - value(b, sort)));
  const filter = sector
    ? `<div class="filter">${btn("resetfilter", esc(sector) + ic("x", 14), "tinted small")}</div>`
    : "";
  const bars = `<div class="bars"><select aria-label="Bar chart category" id="metric">${names.map((n, j) => option(j - 1, n, sort)).join("")}</select>${list.map((i) => btn("detail:" + i.id, `${identity(i)}${bar(value(i, sort))}<b>${fmt(value(i, sort))}</b>`, "barItem")).join("")}</div>`;
  const rows = list
    .map(
      (i) =>
        `<tr data-row="${i.id}"><td>${medal(i.rank)}</td><td>${btn("detail:" + i.id, identity(i), "rowName")}</td><td><div class="overall"><b>${fmt(i.overall)}</b>${bar(i.overall)}</div></td>${i.scores.map((v) => `<td>${cell(v)}</td>`).join("")}<td>${btn("options:" + i.id, ic("ellipsis", 19), "iconbtn", "Actions for " + i.name)}</td></tr>`,
    )
    .join("");
  const table = `<div class="scroll"><table class="scores"><thead><tr><th>#</th><th>Idea</th>${names.map((n, j) => headCell(n, j - 1)).join("")}<th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
  $("#rankings").innerHTML =
    filter +
    (!list.length
      ? empty(
          "No matches",
          "Try a different search or filter.",
          btn("resetfilter", "Clear filters", "outline"),
        )
      : view === "bars"
        ? bars
        : table);
}
function leaders() {
  return `<section class="leaders"><h2>Category leaders</h2><div>${cats
    .map(([name, icon], j) => {
      const max = Math.max(...ranked.map((i) => i.scores[j]));
      const wins = ranked.filter((i) => fmt(i.scores[j]) === fmt(max));
      return `<div class="card"><div class="between"><h3>${ic(icon, 18)}${name}</h3>${cell(max)}</div>${wins.map((i) => btn("detail:" + i.id, `${logo(i)}<b class="clip">${esc(i.name)}</b>${ic("chevron-right", 15)}`)).join("")}</div>`;
    })
    .join("")}</div></section>`;
}
function comparison() {
  if (!selection?.length) selection = ranked.slice(0, 3).map((i) => i.id);
  const list = selection.map((id) => ranked.find((i) => i.id === id));
  const top = heading(
    "Compare ideas",
    "Select up to four ranked ideas for a side-by-side analysis.",
    addButton,
  );
  if (!ranked.length)
    return (
      top +
      `<div class="card">${empty("No ranked ideas", "Complete a scorecard to start comparing.", btn("dashboard", "View dashboard", "outline"))}</div>`
    );
  const numbers = stats(ranked.map((i) => i.overall));
  function row(label, fn, tail = "", heat = false) {
    const vs = list.map(fn);
    return `<tr><td>${label}</td>${vs.map((v) => `<td class="${v === Math.max(...vs) && vs.length > 1 ? "best" : ""}">${heat ? cell(v) : fmt(v) + tail}</td>`).join("")}<td>${fmt(stats(ranked.map(fn)).average) + tail}</td></tr>`;
  }
  return (
    top +
    `<div class="picks">${ranked.map((i) => btn("pick:" + i.id, `${logo(i)}<span class="clip">${esc(i.name)}</span>${ic(selection.includes(i.id) ? "circle-check" : "plus", 16)}`, selection.includes(i.id) ? "outline tinted" : "outline")).join("")}</div>
 <div class="pair compare"><section class="card radarCard"><h2>Category profiles</h2>${graph(list)}</section><section class="card stats"><h2>Score statistics <small>All ${ranked.length} ranked ideas</small></h2><div>${[
   ["Mean", numbers.average],
   ["Median", numbers.median],
   ["Std. deviation", numbers.sd],
   ["Range", numbers.range],
 ]
   .map(([n, v]) => `<div>${n}<b>${fmt(v)}</b></div>`)
   .join("")}</div></section></div>
 <section class="card comparison"><div class="between"><h2>Score breakdown</h2>${btn("method", tag("Method", "info"), "link")}</div><div class="scroll"><table><thead><tr><th>Measure</th>${list.map((i, j) => `<th>${btn("detail:" + i.id, `<span class="dot" style="background:${color[j]}"></span>${esc(i.name)}`)}</th>`).join("")}<th>All ideas · Avg.</th></tr></thead><tbody>${row("Overall score", (i) => i.overall)}${row("Before evidence adjustment", (i) => i.raw)}${row("Tested or proven", (i) => i.tested, "%")}${cats.map(([n], j) => row(n, (i) => i.scores[j], "", true)).join("")}</tbody></table></div>
 <details><summary>Individual attributes</summary><div class="scroll"><table><thead><tr><th>Evidence-adjusted</th>${list.map((i) => `<th>${esc(i.name)}</th>`).join("")}<th>All ideas · Avg.</th></tr></thead><tbody>${list[0].items.map((m, j) => row(esc(m.name), (i) => i.items[j].value, "", true)).join("")}</tbody></table></div></details>
 <p>Scores are out of 100. Tested or proven shows the share of model weight backed by observed results. Statistics use the full ranked set. Range is highest minus lowest.</p></section>
 <section class="card simulation"><h2>Ranking sensitivity</h2>
 <p>Would a different priority change your choice? Adjust one category’s share. The other five split the remaining weight proportionally. Your saved model stays unchanged.</p>
 <div class="controls"><select aria-label="Priority category" id="focusCat">${cats.map(([n], j) => option(j, n, 1)).join("")}</select>
 <input type="range" id="allocation" min="0" max="100" value="50" aria-label="Hypothetical weight in percent"><b id="focusValue"></b><small id="baseline"></small></div>
 <div id="outcomes" aria-live="polite"></div><p>Selected ideas by hypothetical score, with the change from their saved score in points.</p></section>`
  );
}
function popup(title, content, actions = "", size = "") {
  dialog.className = size;
  dialog.innerHTML = `<div class="dialogHead"><h2 id="dialogTitle">${title}</h2>${btn("close", ic("x", 20), "iconbtn", "Close")}</div><div class="dialogBody">${content}</div>${actions ? `<div class="dialogFoot">${actions}</div>` : ""}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function details(i) {
  if (!i.complete) return startEdit(i.id);
  const gap = [...i.items].sort(
    (a, b) => (100 - b.value) * b.weight - (100 - a.value) * a.weight,
  )[0];
  const risk = i.items.filter((m) => m.value < 40);
  const evidence = [...i.items].sort(
    (a, b) =>
      b.weight * (1 - levels[b.level][1]) - a.weight * (1 - levels[a.level][1]),
  )[0];
  popup(
    `${logo(i)}<span class="clip">${esc(i.name)}</span>`,
    `
 <div class="detailHead"><span>#${i.rank} overall · ${esc(i.sector)}${i.sample ? " · Sample idea" : ""}</span><p>${esc(i.description)}</p></div>
 <div class="metrics"><div>Overall<b>${fmt(i.overall)}</b></div><div>Unadjusted<b>${fmt(i.raw)}</b></div><div>Tested or proven<b>${Math.round(i.tested)}%</b></div></div>
 ${risk.length ? `<p class="notice">Review potential blockers below 40 before proceeding: ${risk.map((m) => esc(m.name)).join(", ")}.</p>` : ""}
 <h3>Category breakdown</h3><p>Expand a category for its ratings and evidence.</p>
 ${cats
   .map(
     ([n, icon], j) =>
       `<details class="category"><summary>${ic(icon)}${n}${bar(i.scores[j])}${cell(i.scores[j])}${ic("chevron-down", 15)}</summary>${i.items
         .filter((m) => m.cat === j)
         .map(
           (m) =>
             `<div class="measure"><div class="between"><strong>${esc(m.name)}</strong><b>${fmt(m.value)}</b></div><small>${m.rating}/10 · ${levels[m.level][0]} · ${fmt((100 * m.weight) / i.total)}% weight</small>${m.id in i.answers && i.answers[m.id][2] ? `<p>${esc(i.answers[m.id][2])}</p>` : ""}</div>`,
         )
         .join("")}</details>`,
   )
   .join("")}
 <div class="insight"><h3>${ic("flask-conical")} Next test · ${esc(gap.name)}</h3><p>${esc(gap.test)} This attribute has the most weighted room to improve (${fmt(((100 - gap.value) * gap.weight) / i.total)} points).</p>${evidence.level < 3 ? `<p>Largest evidence gap: <strong>${esc(evidence.name)}</strong>. If proven, ratings from 0 to 10 here could move the overall score between ${fmt(i.overall - (evidence.value * evidence.weight) / i.total)} and ${fmt(i.overall + ((100 - evidence.value) * evidence.weight) / i.total)}.</p>` : ""}</div>
 <p>Tested or proven is the weight of attributes supported by experiments or repeated results. Scores are relative priorities, not success probabilities.</p>`,
    btn("delete:" + i.id, ic("trash"), "iconbtn danger", "Delete idea") +
      btn("roadmap:" + i.id, tag("Roadmap", "route"), "outline") +
      btn("edit:" + i.id, tag("Edit scorecard", "pencil"), "primary"),
    "wide detailModal",
  );
}
function guide(help) {
  popup(
    help ? "How to use ScoreUp" : "Scoring method",
    `<article>
 ${help ? `<h3>Start a shortlist</h3><p>Explore the fictional sample ideas or switch to My ideas in the top bar. Add an idea, describe its buyer and rate each attribute. Save an unfinished card at any step.</p><h3>Plan the work</h3><p>Use Roadmap for any saved idea. Open a task for instructions, notes or a deadline. Complete each stage by recording your evidence at its checkpoint. View all upcoming work under Full checklist.</p><h3>Find the leaders</h3><p>Select a heading to sort by category. The # stays the overall rank. Green cells score 85+, blue 75+, violet 65+, amber 55+ and rose below 55. Open any row for evidence gaps and your next test.</p>` : ""}
 <h3>Rate the opportunity, then its evidence</h3><p>Score each attribute from 0 to 10 using its anchors. For each rating, choose the strongest evidence you actually have.</p>
 ${levels.map(([n, w, d]) => `<p><strong>${n} · ${Math.round(w * 100)}%</strong> — ${d}.</p>`).join("")}
 <h3>How the score works</h3><p>Multiply your rating by 10, then reduce its distance from neutral (50) according to the evidence. An 8 based on research scores 50 + (80 − 50) × 0.65 = 69.5. A tested 2 scores 24.5. This moderates optimistic and pessimistic guesses alike.</p>
 <p>Take the weighted mean of adjusted scores, using only the attributes in a category for its subscore. Each active attribute must be rated to enter the rankings. Rankings use one decimal place and share ties. Low scores can hide behind a high average, so check any blockers in the breakdown.</p>
 <h3>Use judgment</h3><p>The default weights favor demonstrated need and viable revenue. They are editable judgment calls, not coefficients trained on startup outcomes. Compare ideas at similar stages. Look at both unadjusted scores and evidence coverage before deciding where to invest your time.</p>
 <p>Further reading: <a href="https://www.strategyzer.com/library/how-strong-is-your-innovation-evidence" target="_blank" rel="noreferrer">Strategyzer on strength of evidence</a>.</p>
 <h3>Local storage</h3><p>Your workspace stays in this browser. Clearing site data removes it. Export a JSON backup to carry your scorecards to another device. Google Analytics counts visits and feature use. Clarity measures masked sample interactions. Use the footer for privacy settings.</p></article>`,
    btn("close", "Got it", "primary"),
    "wide",
  );
}

function startEdit(id) {
  privateMode();
  draft = structuredClone(
    data.ideas.find((i) => i.id === id) ?? {
      id: crypto.randomUUID(),
      name: "",
      description: "",
      sector: "",
      logo: data.ideas.length % logos.length,
      answers: {},
    },
  );
  step = -1;
  editor();
}
function editor() {
  const info = step === -1;
  const result = score(draft, data.model);
  const tabs = ["Idea", ...cats.map((c) => c[0])]
    .map((n, j) => {
      const done = j === 0 ? draft.name.trim() : result.scores[j - 1] != null;
      return btn(
        "step:" + (j - 1),
        (done ? ic("check", 14) : "") + n,
        step === j - 1 ? "tinted" : done ? "complete" : "",
      );
    })
    .join("");
  const fields = `<label>Idea name<input id="ideaName" maxlength="55" value="${esc(draft.name)}" placeholder="e.g. FlowPilot" required autofocus></label>
 <label>Industry <small>Optional</small><input id="sector" list="sectors" maxlength="40" value="${esc(draft.sector)}" placeholder="e.g. B2B SaaS"><datalist id="sectors">${[...new Set(data.ideas.map((i) => i.sector))].map((s) => option(s, s)).join("")}</datalist></label>
 <label>Description <small>Optional</small><textarea id="description" rows="3" maxlength="900" placeholder="Who is it for and what problem does it solve?">${esc(draft.description)}</textarea></label>
 <div>Idea icon<div class="logos">${logos.map((_, j) => btn("logo:" + j, logo({ logo: j }), j === draft.logo ? "chosen" : "", "Icon " + (j + 1))).join("")}</div></div>
 ${draft.sample ? "<p>Editing a fictional sample. Changes stay in your sample set.</p>" : data.showSamples ? `<label class="checkbox"><input type="checkbox" id="hide" ${draft.hide !== false ? "checked" : ""}> Hide sample ideas after saving</label>` : ""}`;
  const items = result.items.filter((m) => m.cat === step);
  const questions = info
    ? ""
    : `<div class="between"><h3>${cats[step][0]}</h3><small>${result.done} of ${result.items.length} scored</small></div>
 ${items
   .map(
     (
       m,
     ) => `<div class="question"><div class="between"><strong>${esc(m.name)}</strong><small>${fmt((m.weight / result.total) * 100)}% weight</small></div>
 <p>${esc(m.question)}</p>
 <div class="rating" role="group" aria-label="${esc(m.name)} score">${Array.from({ length: 11 }, (_, n) => btn("rate:" + m.id + ":" + n, n, n === m.rating ? "primary" : "")).join("")}</div>
 <div class="anchors"><span>${esc(m.low)}</span><span>${esc(m.mid)}</span><span>${esc(m.high)}</span></div>
 <div class="evidence"><label>Evidence<select data-level="${m.id}" ${m.rating == null ? "disabled" : ""}>${levels.map(([n, w], j) => option(j, n + " · " + Math.round(100 * w) + "%", m.level)).join("")}</select></label><small>${levels[m.level][2]}</small></div>
 <input aria-label="Evidence notes for ${esc(m.name)}" data-note="${m.id}" maxlength="450" placeholder="Evidence or source (optional)" value="${esc(draft.answers[m.id]?.[2])}"></div>`,
   )
   .join("")}`;
  popup(
    info
      ? data.ideas.some((i) => i.id === draft.id)
        ? "Edit idea"
        : "Add idea"
      : `${logo(draft)}<span class="clip">${esc(draft.name)}</span>`,
    `<div class="steps">${tabs}</div><div class="form">${info ? fields : questions}</div>`,
    (info && data.ideas.some((i) => i.id === draft.id)
      ? btn("delete:" + draft.id, ic("trash"), "danger iconbtn", "Delete idea")
      : "") +
      btn("save", result.complete ? "Save changes" : "Save draft", "link") +
      `<div class="actions">${info ? "" : btn("step:" + (step - 1), ic("arrow-left"), "outline", "Previous step")}${step === 5 ? btn("finish", "Finish scoring", "primary") : btn("step:" + (step + 1), (info ? "Start scoring" : "Next") + ic("arrow-right", 16), "primary")}</div>`,
    "wide editor",
  );
  $(".steps .tinted").scrollIntoView({ block: "nearest", inline: "center" });
}
function checkName() {
  if (draft.name.trim()) return true;
  $("#ideaName").focus();
  $("#ideaName").value = "";
  $("#ideaName").reportValidity();
  return false;
}
function saveIdea(finish) {
  if (!checkName()) return;
  const item = score(draft, data.model);
  if (finish && !item.complete) {
    step = item.scores.findIndex((v) => v == null);
    editor();
    $(".rating:not(:has(.primary))")?.scrollIntoView({
      block: "center",
    });
    $(".rating:not(:has(.primary))")?.classList.add("missing");
    return;
  }
  draft.name = draft.name.trim();
  draft.sector = draft.sector.trim() || "Other";
  if (!draft.sample && draft.hide !== false) data.showSamples = false;
  delete draft.hide;
  for (const [k, v] of Object.entries(draft.answers))
    if (v[0] == null) delete draft.answers[k];
  const index = data.ideas.findIndex((i) => i.id === draft.id);
  if (index === -1) data.ideas.push(draft);
  else data.ideas[index] = draft;
  save();
  dialog.close();
  search = sector = "";
  if (item.complete) track("scorecard_saved");
  if (page === "roadmap") {
    if (roadId !== draft.id) selectRoad(draft.id);
    render();
    if (storageOK) toast(item.complete ? "Scorecard updated" : "Draft saved");
    return;
  }
  if (!draft.sample) selectRoad(draft.id);
  go("dashboard");
  if (item.complete) details(all.find((i) => i.id === draft.id));
  else toast("Draft saved. Finish scoring to enter the rankings.");
}
function modelPage() {
  const total = sum(modelEdit.map((m) => m.weight));
  return (
    heading(
      "Scoring model",
      "Set relative weights. Give a criterion zero points to disable it.",
      btn("method", tag("Method", "info"), "outline") +
        btn("attribute", tag("Add attribute", "plus"), "primary"),
    ) +
    `<section class="modelTop card"><div class="between"><h2>Weight allocation</h2><b id="total">${total} points</b></div><div class="allocation">${cats.map((_, j) => `<div style="background:${[...color, "#ee609b", "#56b8cd"][j]};width:${total ? (sum(modelEdit.filter((m) => m.cat === j).map((m) => m.weight)) / total) * 100 : 0}%"></div>`).join("")}</div><p>Each category needs at least one point. Adding a new attribute moves existing ideas to Needs scoring until you rate it for each one.</p></section>
 <div class="models">${cats
   .map(
     ([name, icon, desc], j) =>
       `<section class="card"><div class="between"><h2>${ic(icon, 19)}${name}</h2><b class="percent"></b></div><p>${desc}</p>${modelEdit
         .filter((m) => m.cat === j)
         .map(
           (m) =>
             `<div class="rule">${btn("attribute:" + m.id, esc(m.name) + ic("pencil", 14))}<input aria-label="${esc(m.name)} points" type="number" min="0" max="100" step="1" data-weight="${m.id}" value="${m.weight}"></div>`,
         )
         .join(
           "",
         )}${btn("custom:" + j, tag("Add attribute", "plus"), "link")}</section>`,
   )
   .join("")}</div>
 <div class="modelFoot card">${btn("resetmodel", tag("Reset defaults", "rotate-ccw"), "link")}<div class="actions"><span id="change"></span>${btn("apply", "Save model", "primary")}</div></div>`
  );
}
function percentages() {
  const total = sum(modelEdit.map((m) => m.weight));
  $("#total").textContent = total + " points";
  $$(".percent").forEach((el, j) => {
    const pct = total
      ? (100 * sum(modelEdit.filter((m) => m.cat === j).map((m) => m.weight))) /
        total
      : 0;
    el.textContent = fmt(pct) + "%";
    $$(".allocation div")[j].style.width = pct + "%";
  });
  $("#change").textContent = changed ? "Unsaved changes" : "";
}
function attribute(id, cat = 0) {
  privateMode();
  editing = modelEdit.find((m) => m.id === id);
  const m = editing || { cat, weight: 5 };
  const field = (key, label, placeholder = "", limit = 160) =>
    `<label>${label}<input id="attr-${key}" maxlength="${limit}" value="${esc(m[key])}" placeholder="${placeholder}"></label>`;
  popup(
    editing ? "Edit attribute" : "Add attribute",
    `<div class="form">${field("name", "Attribute name", "e.g. Regulatory readiness", 48)}
 <div class="columns"><label>Category<select id="attr-cat">${cats.map(([n], j) => option(j, n, m.cat)).join("")}</select></label><label>Weight in points<input id="attr-weight" type="number" min="0" max="100" value="${m.weight}" required></label></div>
 ${field("question", "Scoring question", "What would a high rating mean?")}<small>Use higher scores for better outcomes. These examples guide each rating.</small>
 ${field("low", "0 · Low", "Unfavorable", 48)}${field("mid", "5 · Middle", "Mixed", 48)}${field("high", "10 · High", "Excellent", 48)}${field("test", "Suggested next test", "How could you validate this?", 300)}
 </div>`,
    (editing && !criteria.some((c) => c.id === id)
      ? btn("removeAttr", "Remove", "danger")
      : "") +
      btn(
        "attrsave",
        editing ? "Update attribute" : "Add attribute",
        "primary",
      ),
  );
}
function saveAttribute() {
  const get = (k) => $("#attr-" + k).value.trim();
  const name = get("name");
  if (
    !name ||
    modelEdit.some(
      (m) => m !== editing && m.name.toLowerCase() === name.toLowerCase(),
    )
  )
    return error("Enter a unique attribute name.");
  if (!$("#attr-weight").reportValidity()) return;
  const item = {
    id: editing?.id ?? crypto.randomUUID(),
    name,
    cat: +get("cat"),
    weight: +get("weight"),
    question: get("question") || "How strong is this idea on " + name + "?",
    low: get("low") || "Unfavorable",
    mid: get("mid") || "Mixed",
    high: get("high") || "Excellent",
    test: get("test") || "Run a small experiment to verify your rating.",
  };
  if (editing) Object.assign(editing, item);
  else modelEdit.push(item);
  changed = true;
  dialog.close();
  render();
}
function error(msg) {
  if (!$("#error"))
    $(".dialogBody").insertAdjacentHTML(
      "beforeend",
      '<p role="alert" id="error" class="notice"></p>',
    );
  $("#error").textContent = msg;
  $("#error").scrollIntoView({ block: "nearest" });
}

function choice(action, icon, name, detail) {
  return btn(
    action,
    `${ic(icon, 20)}<span>${name}<small>${detail}</small></span>${ic("chevron-right", 16)}`,
    "choice",
  );
}
function confirmBox(title, text, action, label, destructive = false) {
  popup(
    title,
    `<p>${text}</p>`,
    btn("close", "Cancel", "outline") +
      btn(action, label, destructive ? "primary red" : "primary"),
  );
}
function exportData(csv) {
  let content;
  if (csv) {
    const rows = [
      [
        "Rank",
        "Idea",
        "Sample",
        "Industry",
        "Description",
        "Overall",
        "Raw",
        "Tested %",
        "Roadmap points",
        "Tasks complete",
        "Tasks total",
        "Stages passed",
        ...names.slice(1),
        ...data.model.flatMap((m) => [
          m.name + " (0–10)",
          m.name + " evidence",
          m.name + " notes",
          m.name + " points",
        ]),
      ],
      ...all.map((i) => [
        i.rank,
        i.name,
        i.sample ? "Yes" : "No",
        i.sector,
        i.description,
        fmt(i.overall),
        fmt(i.raw),
        fmt(i.tested),
        ...((r) => [fmt(r.points), r.done, r.count, r.passed])(roadmapStats(i)),
        ...i.scores.map(fmt),
        ...data.model.flatMap((m) => {
          const a = i.answers[m.id];
          return [a?.[0], a ? levels[a[1]][0] : "", a?.[2], m.weight];
        }),
      ]),
    ];
    content = csvText(rows);
  } else content = JSON.stringify(data, null, 2);
  downloadData(content, csv, "scoreup");
}
function downloadData(content, csv, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([content], {
      type: csv ? "text/csv;charset=utf-8" : "application/json",
    }),
  );
  a.download = filename + "." + (csv ? "csv" : "json");
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  dialog.close();
}
let pending;
function validBackup(d) {
  const text = (v, max = 900) => typeof v === "string" && v.length <= max;
  const id = (v) =>
    text(v, 60) && /^[a-z0-9-]+$/i.test(v) && !(v in Object.prototype);
  const array = (a) =>
    Array.isArray(a) &&
    a.every((o) => id(o.id)) &&
    a.length === new Set(a.map((o) => o.id)).size;
  const int = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  return (
    typeof d.showSamples === "boolean" &&
    array(d.model) &&
    array(d.ideas) &&
    cats.every((_, j) => d.model.some((m) => m.cat === j && m.weight > 0)) &&
    d.model.every(
      (m) =>
        int(m.cat, 5) &&
        int(m.weight, 100) &&
        ["name", "question", "low", "mid", "high", "test"].every((k) =>
          text(m[k]),
        ),
    ) &&
    d.ideas.every(
      (i) =>
        validPlan(i.roadmap) &&
        text(i.name, 55) &&
        text(i.sector, 40) &&
        text(i.description) &&
        int(i.logo, logos.length - 1) &&
        typeof i.answers === "object" &&
        !Array.isArray(i.answers) &&
        Object.entries(i.answers).every(
          ([k, a]) =>
            id(k) &&
            Array.isArray(a) &&
            int(a[0], 10) &&
            int(a[1], 3) &&
            text(a[2] ?? ""),
        ),
    )
  );
}
function workspace() {
  popup(
    "Workspace",
    `<p>Your data is stored on this device. Sample ideas are fictional and can be hidden at any time.</p>` +
      choice(
        "samples",
        "layers",
        data.showSamples ? "Hide sample ideas" : "Show sample ideas",
        data.showSamples
          ? "Keep only your own ideas in view."
          : "Include examples alongside your ideas.",
      ) +
      choice(
        "backup",
        "download",
        "Back up workspace",
        "Save all ideas, notes and model settings.",
      ) +
      choice(
        "import",
        "upload",
        "Restore backup",
        "Replace this workspace from a JSON file.",
      ) +
      `<input type="file" id="import" accept=".json" hidden>`,
  );
}
document.addEventListener("input", (e) => {
  const t = e.target;
  if (["allocation", "focusCat"].includes(t.id)) sensitivity();
  if (t.id === "search") {
    privateMode();
    search = t.value;
    showRankings();
  }
  if (["ideaName", "sector", "description"].includes(t.id))
    draft[t.id === "ideaName" ? "name" : t.id] = t.value;
  if (t.id === "hide") draft.hide = t.checked;
  if (t.dataset.note) {
    let a = (draft.answers[t.dataset.note] ??= [undefined, 0]);
    a[2] = t.value;
  }
  if (t.dataset.weight) {
    modelEdit.find((m) => m.id === t.dataset.weight).weight = Math.min(
      100,
      Math.max(0, Math.round(+t.value)),
    );
    changed = true;
    percentages();
  }
});
document.addEventListener("change", async (e) => {
  const t = e.target;
  if (t.id === "listMode") {
    fullList(t.value);
    $("#listMode").focus();
    return;
  }
  if (t.id === "roadIdea") {
    selectRoad(t.value);
    render();
    return;
  }
  if (t.id === "phasePicker") {
    changeStage(+t.value);
    return;
  }
  if (t.dataset.task) {
    privateMode();
    const id = t.dataset.task,
      done = t.checked;
    updatePlan((plan) => {
      plan.tasks[id] = { ...plan.tasks[id], done };
    });
    document
      .querySelector('[data-task="' + id + '"]')
      ?.focus({ preventScroll: true });
    if (done) track("roadmap_task_completed");
    return;
  }
  if (t.dataset.level) {
    draft.answers[t.dataset.level][1] = +t.value;
    t.closest(".evidence").querySelector("small").textContent =
      levels[+t.value][2];
  }
  if (t.dataset.weight)
    t.value = modelEdit.find((m) => m.id === t.dataset.weight).weight;
  if (t.id === "metric") {
    sort = +t.value;
    dir = -1;
    showRankings();
  }
  if (t.id === "import" && t.files[0]) {
    try {
      const file = t.files[0];
      if (file.size > 5000000) throw Error();
      pending = JSON.parse(await file.text());
      if (!validBackup(pending)) throw Error();
      confirmBox(
        "Restore workspace?",
        `This replaces all current ideas and settings with ${pending.ideas.length} ideas from your backup.`,
        "restore",
        "Replace workspace",
        true,
      );
    } catch {
      pending = null;
      error("Choose a valid ScoreUp JSON backup under 5 MB.");
    }
  }
});
window.addEventListener("beforeunload", (e) => {
  if (changed || (dialog.open && dialog.classList.contains("editor"))) {
    e.preventDefault();
    e.returnValue = true;
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-action]");
  const action =
    b?.dataset.action ??
    (e.target.closest("[data-row]")
      ? "detail:" + e.target.closest("[data-row]").dataset.row
      : "");
  if (!action) return;
  const [a, id, n] = action.split(":");
  const idea = all.find((i) => i.id === id);
  if (
    changed &&
    ["dashboard", "model", "compare", "workspace", "roadmap"].includes(a)
  )
    return confirmBox(
      "Leave scoring model?",
      "Your unsaved changes to weights and attributes will be discarded.",
      "leave:" + a,
      "Discard changes",
      true,
    );
  switch (a) {
    case "leave":
      changed = false;
      dialog.close();
      if (id === "workspace") {
        go("model");
        workspace();
      } else go(id);
      break;
    case "roadmap":
      dialog.close();
      if (id) selectRoad(id);
      go("roadmap");
      break;
    case "phase":
      changeStage(+id);
      break;
    case "tasknew":
      roadTask();
      break;
    case "task":
      roadTask(id);
      break;
    case "taskstore":
      storeTask(id);
      break;
    case "taskdelete":
      confirmBox(
        "Remove custom task?",
        "Delete this task and its notes from this idea?",
        "taskremove:" + id,
        "Remove",
        true,
      );
      break;
    case "taskremove":
      updatePlan((plan) => {
        plan.custom = plan.custom.filter((t) => t.id !== id);
        delete plan.tasks[id];
      });
      dialog.close();
      break;
    case "review":
      stageReview();
      break;
    case "reviewstore":
      storeReview();
      break;
    case "fulllist":
      fullList();
      break;
    case "jump":
      changeStage(+id);
      roadTask(n);
      break;
    case "roadcsv":
      exportPlan();
      break;
    case "roadguide":
      roadGuide();
      break;
    case "revisit":
      startEdit(roadId);
      step = stages[stageNo].category;
      editor();
      break;
    case "roadnext": {
      const r = roadmapStats(roadIdea());
      changeStage(r.current);
      const todo = r.phases[r.current].tasks.find((t) => !t.done);
      if (todo) roadTask(todo.id);
      else stageReview();
      break;
    }
    case "dashboard":
    case "compare":
    case "model":
      go(a);
      break;
    case "workspace":
      workspace();
      break;
    case "restore":
      privateMode();
      data = pending;
      stageNo = null;
      roadId = null;
      selection = null;
      dialog.close();
      save();
      search = sector = "";
      go("dashboard");
      break;
    case "samples":
      data.showSamples = !data.showSamples;
      selection = null;
      save();
      dialog.close();
      search = sector = "";
      go("dashboard");
      break;
    case "help":
    case "method":
      guide(a === "help");
      break;
    case "export":
      popup(
        "Export ideas",
        choice(
          "csv",
          "file-spreadsheet",
          "CSV spreadsheet",
          "Visible workspace including drafts, scores and evidence.",
        ) +
          choice(
            "backup",
            "file-down",
            "JSON backup",
            "All ideas and model settings, including hidden samples.",
          ),
      );
      break;
    case "import":
      privateMode();
      $("#import").click();
      break;
    case "csv":
    case "backup":
      exportData(a === "csv");
      break;
    case "close":
      dialog.close();
      break;
    case "add":
    case "edit":
      startEdit(id);
      break;
    case "step":
      if (checkName()) {
        step = +id;
        editor();
      }
      break;
    case "logo":
      draft.logo = +id;
      $(".logos .chosen").classList.remove("chosen");
      b.classList.add("chosen");
      break;
    case "rate": {
      const prev = draft.answers[id] ?? [undefined, 0];
      prev[0] = +n;
      draft.answers[id] = prev;
      b.parentElement.querySelector(".primary")?.classList.remove("primary");
      b.classList.add("primary");
      b.parentElement.classList.remove("missing");
      b.closest(".question").querySelector("select").disabled = false;
      const result = score(draft, data.model);
      $(".form>.between small").textContent =
        result.done + " of " + result.items.length + " scored";
      if (result.complete) $("[data-action=save]").textContent = "Save changes";
      break;
    }
    case "save":
    case "finish":
      saveIdea(a === "finish");
      break;
    case "options":
      popup(
        esc(idea.name),
        choice(
          "detail:" + id,
          "chart-radar",
          "View breakdown",
          "Inspect scores and evidence.",
        ) +
          choice(
            "roadmap:" + id,
            "route",
            "Startup roadmap",
            "Track tasks and milestone evidence.",
          ) +
          choice(
            "edit:" + id,
            "pencil",
            "Edit idea",
            "Change details or ratings.",
          ) +
          btn("delete:" + id, tag("Delete idea", "trash"), "danger"),
      );
      break;
    case "delete":
      confirmBox(
        "Delete idea?",
        `Permanently remove ${esc(idea.name)} and its scorecard, roadmap and notes from this browser?`,
        "remove:" + id,
        "Delete idea",
        true,
      );
      break;
    case "remove":
      data.ideas = data.ideas.filter((i) => i.id !== id);
      dialog.close();
      save();
      render();
      break;
    case "detail":
      details(idea);
      break;
    case "pick":
      if (selection.includes(id)) {
        if (selection.length === 1)
          return toast("Keep at least one idea selected.");
        selection = selection.filter((x) => x !== id);
      } else if (selection.length < 4) selection.push(id);
      else return toast("Deselect an idea before adding another.");
      render();
      break;
    case "sort":
      dir = sort === +id ? -dir : -1;
      sort = +id;
      showRankings();
      break;
    case "table":
    case "bars":
      view = a;
      render();
      break;
    case "filter":
      popup(
        "Filter rankings",
        `<label>Industry<select id="industry">${option("", "All industries", sector)}${[
          ...new Set(ranked.map((i) => i.sector)),
        ]
          .sort()
          .map((n) => option(n, n, sector))
          .join("")}</select></label>`,
        btn("resetfilter", "Reset", "link") +
          btn("filterapply", "Apply filter", "primary"),
      );
      break;
    case "filterapply":
      sector = $("#industry").value;
      dialog.close();
      render();
      break;
    case "resetfilter":
      sector = search = "";
      dialog.close();
      render();
      break;
    case "attribute":
      attribute(id);
      break;
    case "custom":
      attribute(null, +id);
      break;
    case "attrsave":
      saveAttribute();
      break;
    case "removeAttr":
      modelEdit = modelEdit.filter((m) => m !== editing);
      changed = true;
      dialog.close();
      render();
      break;
    case "resetmodel":
      confirmBox(
        "Reset scoring model?",
        "Return to the default attributes and weights. Custom attributes will be removed when you save the model.",
        "defaults",
        "Reset defaults",
      );
      break;
    case "defaults":
      modelEdit = structuredClone(criteria);
      changed = true;
      dialog.close();
      render();
      break;
    case "apply":
      if (
        !cats.every((_, j) =>
          modelEdit.some((m) => m.cat === j && m.weight > 0),
        )
      )
        return toast("Give every category at least one point.");
      data.model = structuredClone(modelEdit);
      changed = false;
      save();
      selection = null;
      go("dashboard");
      if (storageOK) toast("Model saved. Scores recalculated.");
      break;
  }
});
document.addEventListener("mouseover", (e) => {
  const item = e.target.closest(".legendItem");
  if (item)
    item.closest(".graph").dataset.active = [
      ...item.parentElement.children,
    ].indexOf(item);
});
document.addEventListener("mouseout", (e) => {
  const item = e.target.closest(".legendItem");
  if (item) delete item.closest(".graph").dataset.active;
});
if (
  JSON.stringify(data.ideas) === JSON.stringify(samples) &&
  JSON.stringify(criteria) === JSON.stringify(data.model) &&
  data.showSamples
) {
  document.body.dataset.workspace = "sample";
  window.dispatchEvent(new Event("workspace-change"));
} else privateMode();
render();
if (page === "roadmap")
  window.addEventListener("DOMContentLoaded", () => track("roadmap_view"), {
    once: true,
  });

function sensitivity() {
  const cat = +$("#focusCat").value;
  const list = selection.map((id) => ranked.find((i) => i.id === id));
  const weight =
    (100 *
      sum(list[0].items.filter((m) => m.cat === cat).map((m) => m.weight))) /
    list[0].total;
  const percent = +$("#allocation").value;
  $("#focusValue").textContent = percent + "%";
  $("#baseline").textContent = fmt(weight) + "% in saved model";
  const sorted = list
    .map((i) => ({ ...i, whatIf: scenario(i, cat, percent) }))
    .sort((a, b) => b.whatIf - a.whatIf);
  $("#outcomes").innerHTML = sorted
    .map(
      (i) =>
        `<div class="barItem">${identity(i)}${bar(i.whatIf)}<b>${fmt(i.whatIf)}</b><small>${i.whatIf > i.overall ? "+" : ""}${fmt(i.whatIf - i.overall)}</small></div>`,
    )
    .join("");
}

function track(name) {
  window.dispatchEvent(new CustomEvent("scoreup-activity", { detail: name }));
}
function roadIdea() {
  return data.ideas.find((i) => i.id === roadId);
}
function selectRoad(id) {
  roadId = id;
  stageNo = roadmapStats(roadIdea()).current;
  try {
    localStorage.setItem(key + ".road", id);
  } catch {}
}
function roadPage() {
  if (!all.length)
    return (
      heading(
        "Startup roadmap",
        "Build a plan for any idea, including drafts.",
        addButton,
      ) +
      `<section class="card">${empty("Start with an idea", "Save a draft with just a name to start working through the roadmap.", addButton + btn("samples", "Explore sample ideas", "link"))}</section>`
    );
  if (!all.some((i) => i.id === roadId))
    selectRoad(all.find((i) => !i.sample)?.id || all[0].id);
  const idea = all.find((i) => i.id === roadId);
  const stats = roadmapStats(idea);
  if (stageNo == null) stageNo = stats.current;
  const phase = stats.phases[stageNo];
  const next = stats.phases[stats.current];
  const todo = next.tasks.find((t) => !t.done);
  const finished = stats.passed === stages.length;
  const points = Number(stats.points.toFixed(1));
  const headingText = `<span>${ic("route", 16)} ${stages.length} stages</span><i></i><span>${ic("list-checks", 16)} ${stats.count} tasks</span><i></i>${btn("roadguide", "How scoring works", "link")}`;
  const pick = `<label class="roadSelect">${logo(idea)}<select id="roadIdea" aria-label="Startup idea">${all.map((i) => option(i.id, i.name + (i.sample ? " · Sample" : ""), idea.id)).join("")}</select>${ic("chevron-down", 16)}</label>`;
  return (
    heading(
      "Startup roadmap",
      headingText,
      pick +
        btn(
          "fulllist",
          tag("Full checklist", "list-checks"),
          "outline listBtn",
        ) +
        btn("add", tag("Add idea", "plus"), "primary"),
    ) +
    `<div class="roadOverview">
 <section class="roadHero"><div class="meter"><svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="48" stroke="#ffffff2e"/><circle cx="55" cy="55" r="48" stroke="#bcabff" stroke-linecap="round" pathLength="100" stroke-dasharray="${stats.points} 100" opacity="${points ? 1 : 0}"/></svg><b>${points}</b><span>/ 100</span></div>
 <div><div class="eyebrow">${ic("flag", 16)} Roadmap score</div><h2>${stats.passed} of ${stages.length} stages passed</h2><span>${stats.done} of ${stats.count} tasks complete</span></div></section>
 <section class="card nextAction"><div class="between"><div class="eyebrow">${ic(finished ? "trophy" : "target", 17)} ${finished ? "Roadmap complete" : "Next action"}</div><small>${finished ? "" : esc(next.title)}</small></div>
 <h2>${finished ? "Review your results and refresh your scorecard" : esc(todo?.title || "Review the stage checkpoint")}</h2>
 ${btn(finished ? "edit:" + roadId : "roadnext", `${finished ? "Update scorecard" : todo ? "View task" : "Review evidence"} ${ic("arrow-right", 16)}`, "link")}</section></div>
 <div class="roadGrid">
 <section class="card timeline"><h2>Stages</h2>
 ${stats.phases.map((s, j) => btn("phase:" + j, `<span class="stepBullet">${s.passed ? ic("check", 16) : j + 1}</span><span>${s.title}</span><small>${s.passed ? "10 pts" : s.review.status === "pause" ? "Paused" : s.review.status === "revise" ? "Revise" : s.done + "/" + s.tasks.length}</small>`, `${j === stageNo ? "current" : ""} ${s.passed ? "passed" : ""}`)).join("")}</section>
 <label class="phasePicker">Stage<select id="phasePicker">${stats.phases.map((s, j) => option(j, `${j + 1}. ${s.title} · ${s.passed ? "Passed" : s.done + "/" + s.tasks.length}`, stageNo)).join("")}</select></label>
 <div class="roadMain">
 <section class="card checklist">
 <div class="stageHead"><span class="stageIcon">${ic(phase.icon, 24)}</span><div><div class="eyebrow">Stage ${String(stageNo + 1).padStart(2, "0")}</div><h2>${phase.title}</h2></div>
 <span class="phasePts">${Number(phase.points.toFixed(1))} / 10 pts</span></div>
 <p>${phase.goal}</p>
 <div class="between listHeader"><h3>Checklist <small>${phase.done}/${phase.tasks.length}</small></h3>${btn("tasknew", tag("Add task", "plus"), "link")}</div>
 ${phase.tasks
   .map(
     (t) => `<div class="roadTask ${t.done ? "checked" : ""}">
 <input type="checkbox" aria-label="${esc(t.title)}" data-task="${t.id}" ${t.done ? "checked" : ""}>
 ${btn("task:" + t.id, `<span>${esc(t.title)}${t.stage ? " <small>Custom</small>" : ""}</span><span class="taskMeta">${t.note ? ic("notebook-pen", 16) : ""}${t.date ? `<small class="${!t.done && t.date < today() ? "late" : ""}">${ic("calendar-days", 14)} ${esc(t.date)}</small>` : ""}</span>${ic("chevron-right", 17)}`)}
 </div>`,
   )
   .join("")}
 <div class="stageReview ${phase.passed ? "approved" : ""}">
 <h3>${ic(phase.passed ? "circle-check" : "flag", 17)} ${phase.passed ? "Checkpoint passed" : phase.review.status === "revise" ? "Revise your approach" : phase.review.status === "pause" ? "Stage paused" : "Stage checkpoint"} <small>5 pts</small></h3>
 <p>${phase.question}</p>${phase.review.note ? `<blockquote>${esc(phase.review.note)}</blockquote>` : ""}
 ${btn("review", phase.passed ? "Review evidence" : phase.done === phase.tasks.length ? "Record decision" : "Add evidence", "outline small")}
 </div>
 <div class="between stageNav">${stageNo ? btn("phase:" + (stageNo - 1), ic("arrow-left", 16) + "Previous", "link") : "<span></span>"}${stageNo < stages.length - 1 ? btn("phase:" + (stageNo + 1), "Next stage" + ic("arrow-right", 16), "primary") : btn("dashboard", "Back to dashboard", "outline")}</div>
 </section>
 <section class="card roadLink"><div class="between"><h3>${ic("chart-radar", 18)} Idea score · ${fmt(idea.overall)}</h3>${btn("revisit", `Update scorecard ${ic("arrow-up-right", 16)}`, "link")}</div>
 <p>Use what you learned here to reassess <strong>${cats[phase.category][0]}</strong> (${fmt(idea.scores[phase.category])}). Checklist progress never changes your idea rating automatically.</p></section>
 </div></div>`
  );
}
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
function updatePlan(edit) {
  const idea = roadIdea();
  const plan = planFor(idea);
  edit(plan);
  idea.roadmap = plan;
  const stage = roadmapStats(idea).phases[stageNo];
  if (stage.review.status === "passed" && !stage.passed) {
    stage.review.status = "open";
    toast("Checkpoint reopened. Your evidence is saved.");
  }
  save();
  render();
}
function changeStage(j) {
  stageNo = j;
  render();
  $(".roadGrid").scrollIntoView({ block: "nearest" });
  if ($(".checklist").getBoundingClientRect().top < 0)
    $(".checklist").scrollIntoView({ block: "start" });
}
function roadTask(id) {
  privateMode();
  const phase = roadmapStats(roadIdea()).phases[stageNo];
  const t = phase.tasks.find((t) => t.id === id);
  const custom = !t || !!t.stage;
  popup(
    t ? "Task details" : "Add task",
    `<div class="form">
 ${
   custom
     ? `<label>Task name<input id="taskTitle" maxlength="120" placeholder="What needs to happen?" value="${esc(t?.title)}" autofocus></label>
 <label>Instructions <small>Optional</small><textarea rows="2" id="taskTip" maxlength="500">${esc(t?.tip)}</textarea></label>`
     : `<div><h3>${esc(t.title)}</h3><p>${esc(t.tip)}</p></div>`
 }
 <label>Due date <small>Optional</small><input type="date" id="taskDate" min="0001-01-01" max="9999-12-31" value="${esc(t?.date)}"></label>
 <label>Notes & results<textarea id="taskNote" rows="4" placeholder="What did you observe? Include numbers or a reason to revisit." maxlength="1200">${esc(t?.note)}</textarea></label>
 <label class="checkbox"><input id="taskDone" type="checkbox" ${t?.done ? "checked" : ""}> Task completed</label>
 ${phase.passed ? "<small>Adding or reopening unfinished work reopens this checkpoint.</small>" : ""}</div>`,
    (t?.stage
      ? btn("taskdelete:" + t.id, ic("trash"), "iconbtn danger", "Delete task")
      : "") +
      btn(
        "taskstore:" + (t?.id || "new"),
        t ? "Save task" : "Add task",
        "primary",
      ),
  );
}
function storeTask(id) {
  const title = $("#taskTitle")?.value.trim();
  if (title === "") return error("Give this task a name.");
  if (!$("#taskDate").reportValidity()) return;
  const done = $("#taskDone").checked;
  const existing = planFor(roadIdea()).tasks[id];
  if (done && !existing?.done) track("roadmap_task_completed");
  if (id === "new") {
    id = "u-" + crypto.randomUUID();
    track("roadmap_task_added");
  }
  updatePlan((plan) => {
    if (title) {
      const entry = {
        id,
        title,
        tip: $("#taskTip").value.trim(),
        stage: stages[stageNo].key,
      };
      const old = plan.custom.find((t) => t.id === id);
      if (old) Object.assign(old, entry);
      else plan.custom.push(entry);
    }
    plan.tasks[id] = {
      done,
      note: $("#taskNote").value.trim(),
      date: $("#taskDate").value,
    };
  });
  dialog.close();
}
function stageReview() {
  privateMode();
  const s = roadmapStats(roadIdea()).phases[stageNo];
  const outstanding = s.tasks.length - s.done;
  popup(
    "Stage checkpoint",
    `<div class="form"><div><h3>${s.title}</h3><p>${s.question}</p></div>
 <label>Evidence & decision<textarea id="resultNote" rows="5" maxlength="1600" placeholder="What did you expect, what actually happened and what will you do next?">${esc(s.review.note)}</textarea></label>
 <label>Decision<select id="resultStatus">${[
   ["open", "Still testing"],
   ["revise", "Revise and retest"],
   ["pause", "Pause here"],
   ["passed", "Pass checkpoint (+5 points)"],
 ]
   .map(([id, title]) => option(id, title, s.review.status || "open"))
   .join("")}</select></label>
 <p>${outstanding ? `Complete the remaining ${outstanding} task${outstanding === 1 ? "" : "s"} before passing. You can save evidence now.` : "Pass only when your evidence supports the milestone. You can always revise this decision."}</p></div>`,
    btn("reviewstore", "Save decision", "primary"),
  );
}
function storeReview() {
  const s = roadmapStats(roadIdea()).phases[stageNo];
  const note = $("#resultNote").value.trim(),
    status = $("#resultStatus").value;
  if (status === "passed" && s.done !== s.tasks.length)
    return error("Finish the checklist before passing this stage.");
  if (status === "passed" && !note)
    return error("Describe the result that supports your decision.");
  updatePlan((plan) => {
    plan.reviews[s.key] = { note, status };
  });
  dialog.close();
  if (!s.passed && status === "passed") {
    track("roadmap_stage_passed");
    if (storageOK) toast("Stage passed · 5 points earned");
  }
}
function roadGuide() {
  popup(
    "How the roadmap works",
    `<article><h3>Ten stages, ten points each</h3><p>Each stage gives up to five points for its checklist. Finish three of five tasks to earn three points. Add a sixth task and those same three earn 2.5 points. All stages have equal weight.</p>
 <h3>Five more points for the outcome</h3><p>Complete the checklist, record the result and select Pass checkpoint. If evidence is weak, revise or pause. Reopening a task reopens the checkpoint and keeps your notes. You can work in any order.</p>
 <h3>Two independent scores</h3><p>Your roadmap score tracks work and self-reported milestones. Your idea score evaluates the opportunity. Use what you learn to update ratings and evidence yourself. Neither score predicts success.</p>
 <h3>Keep a copy</h3><p>Notes, dates and progress are saved per idea in this browser. Choose Back up workspace in the workspace menu to save everything to a JSON file.</p>
 <h3>Further reading</h3><p><a rel="noreferrer" target="_blank" href="https://www.startupschool.org/">YC Startup School</a> · <a rel="noreferrer" target="_blank" href="https://www.strategyzer.com/library/validate-your-ideas-with-the-test-card">Strategyzer Test Card</a> · <a rel="noreferrer" target="_blank" href="https://www.sba.gov/business-guide/10-steps-start-your-business">US SBA startup guide</a></p></article>`,
    btn("close", "Got it", "primary"),
    "wide",
  );
}

function fullList(mode = "all") {
  const idea = roadIdea();
  const phases = roadmapStats(idea).phases;
  const entries = phases.flatMap((s, j) => s.tasks.map((t) => ({ ...t, j })));
  const scheduled = entries
    .filter((t) => !t.done && t.date)
    .sort((a, b) => a.date.localeCompare(b.date));
  const items =
    mode === "due"
      ? scheduled
      : mode === "todo"
        ? entries.filter((t) => !t.done)
        : entries;
  const list = items
    .map((t, k) => {
      const s = phases[t.j];
      const title = mode === "due" ? t.date : s.title;
      const prev = items[k - 1];
      const group =
        !prev || (mode === "due" ? prev.date !== t.date : prev.j !== t.j);
      return (
        (group
          ? `<h3>${esc(title)}${mode === "due" && t.date < today() ? " · Overdue" : ""}</h3>`
          : "") +
        btn(
          "jump:" + t.j + ":" + t.id,
          `${ic(t.done ? "circle-check" : "circle-dashed", 18)}<span>${esc(t.title)}<small>${mode === "due" ? s.title : esc(t.date)}</small></span>${ic("chevron-right", 16)}`,
          t.done ? "listDone" : "",
        )
      );
    })
    .join("");
  popup(
    "Full checklist",
    `<div class="between taskFilter"><strong class="clip">${esc(idea.name)}</strong><select aria-label="Filter checklist" id="listMode">${option("all", "All tasks · " + entries.length, mode)}${option("todo", "Unfinished · " + entries.filter((t) => !t.done).length, mode)}${option("due", "By due date · " + scheduled.length, mode)}</select></div><div class="allTasks">${list || `<p>${mode === "due" ? "No open tasks have a due date. Open a task to schedule it." : "All tasks are complete. Review any remaining checkpoints."}</p>`}</div>`,
    btn("roadcsv", tag("Export full checklist", "download"), "outline") +
      btn("close", "Done", "primary"),
    "wide",
  );
}
function exportPlan() {
  const rows = [
    [
      "Idea",
      "Stage",
      "Task",
      "Instructions",
      "Done",
      "Due date",
      "Notes",
      "Checkpoint",
      "Decision",
      "Evidence",
      "Stage points",
    ],
  ];
  const idea = roadIdea();
  for (const s of roadmapStats(idea).phases)
    for (const t of s.tasks)
      rows.push([
        idea.name,
        s.title,
        t.title,
        t.tip,
        t.done ? "Yes" : "No",
        t.date,
        t.note,
        s.question,
        s.review.status || "open",
        s.review.note,
        fmt(s.points),
      ]);
  downloadData(csvText(rows), true, "scoreup-roadmap");
}
