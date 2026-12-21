/*
  Sumer: draws the page.
  Everything lives in `state`, in memory. Closing or reloading the page clears it.
  All text is set as text, never as HTML.
*/
(function () {
  "use strict";

  const ref = window.RQ_REFERENCE;
  const strings = window.RQ_STRINGS;
  const approvals = window.RQ_APPROVALS;
  const engine = window.RQ_ENGINE;
  const terms = window.RQ_TERMS;
  const situations = window.RQ_SITUATIONS;
  const more = { terms, situations };
  const $ = (id) => document.getElementById(id);

  const state = {
    lang: startLanguage(),
    situation: "",  // where the family is now, only if they pick one
    cancer: "",
    picks: {},      // marker id -> result id
    terms: {},      // word id (terms.js) -> true
    group: "",      // which kind of words is open; "" follows the situation
    ticks: {},      // question id -> true/false, only where the person changed it
    short: false,   // the short list for a quick visit is on
    shortTicks: {}, // the same as `ticks`, for the short list, so the full list comes back unchanged
    own: [],        // { id, text, on }
    ownCount: 0,
    english: true,  // show English under each question when another language is chosen
    times: false,   // show how long treatments worked: only after the reader asks
    example: false,
    word: "",       // what is typed in the search box over the report words
    folds: {}       // section id -> true when closed, only where the person changed it
  };

  /* ---------- helpers ---------- */

  // The address ends in #hi, #en-find, #hi-guide and so on: the language, and the page.
  function readAddress() {
    const words = location.hash.slice(1).split("-");
    return { lang: ref.languages.find((lang) => words.includes(lang)), page: ["visit", "find", "guide", "sumer"].find((name) => words.includes(name)) || "report" };
  }

  function startLanguage() {
    const fromLink = readAddress().lang;
    if (fromLink) return fromLink;
    const fromBrowser = (navigator.language || "").slice(0, 2);
    return ref.languages.includes(fromBrowser) ? fromBrowser : "en";
  }

  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (key in node && key !== "lang") node[key] = value;
      else node.setAttribute(key, value);
    }
    node.append(...children.filter((c) => c !== null && c !== undefined));
    return node;
  }

  const t = (key) => strings[state.lang][key];
  const tr = (text) => text[state.lang];
  const put = (text, values) => Object.entries(values).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, v), text);
  const second = () => state.lang !== "en" && state.english;

  function longDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(state.lang === "en" ? "en-GB" : `${state.lang}-IN`, { day: "numeric", month: "long", year: "numeric" });
  }

  function sourceLink(id, text = ref.sources[id].title) {
    return el("a", { href: ref.sources[id].url, target: "_blank", rel: "noopener noreferrer", title: t("openNew"), lang: "en" }, text);
  }

  // [publisher, [source ids]], so that a publisher is named once.
  function byPublisher(ids) {
    const groups = new Map();
    for (const id of ids) {
      const name = ref.sources[id].publisher;
      groups.set(name, [...(groups.get(name) || []), id]);
    }
    return [...groups];
  }

  function shortSources(ids) {
    const line = el("p", { className: "src" }, `${t("sources")}: `);
    byPublisher(ids).forEach(([publisher, list], i) => {
      line.append(i ? "; " : "", `${publisher}, `);
      list.forEach((id, j) => line.append(j ? "; " : "", sourceLink(id)));
    });
    return line;
  }

  // "First line: What is ...?"
  const say = (q, lang) => (q.tag ? `${q.tag[lang]}: ` : "") + q.text[lang];

  const SHORT = 5;
  let shortIds = new Set();   // the questions the short list starts with, set by sections()
  const ticks = () => (state.short ? state.shortTicks : state.ticks);
  const isOn = (q) => (q.id in ticks() ? ticks()[q.id] : state.short ? shortIds.has(q.id) : q.on);

  // The first few questions, in the order the page already gives them. With a situation
  // and gene results, both get a place. A question unticked in the full list stays out.
  function pickShort(list) {
    const from = (id) => (list.find((s) => s.id === id) || { questions: [] }).questions.filter((q) => state.ticks[q.id] ?? q.on);
    const situation = from("situation"), first = from("first");
    const rest = list.filter((s) => !["situation", "first", "lines", "family"].includes(s.id)).flatMap((s) => from(s.id));
    const lead = situation.length && first.length ? [...situation.slice(0, 3), ...first.slice(0, 2), ...situation.slice(3), ...first.slice(2)] : [...situation, ...first];
    return new Set([...lead, ...rest].slice(0, SHORT).map((q) => q.id));
  }

  /* ---------- picker ---------- */

  let choosing = true;   // the full list of cancers is open

  function drawCancers() {
    const choose = (id) => { state.cancer = id; choosing = false; draw(); $("cancer-change").focus({ preventScroll: true }); };
    const tile = (id, text) => el("button", { type: "button", id: `c-${id || "none"}`, className: "tile", "aria-pressed": String(state.cancer === id && !choosing), onclick: () => choose(id) }, text);
    const chosen = ref.cancers.find((c) => c.id === state.cancer);
    $("cancer").replaceChildren(...(choosing && !chosen
      ? [el("div", { className: "tiles" }, ...ref.cancers.map((c) => tile(c.id, tr(c.name))), tile("other", t("cancerOther")), tile("", t("cancerNone")))]
      : [el("p", { className: "chosen" }, el("mark", {}, chosen ? tr(chosen.name) : t(state.cancer === "other" ? "cancerOther" : "cancerNone")),
        el("button", { type: "button", id: "cancer-change", className: "plain", onclick: () => { state.cancer = ""; choosing = true; draw(); $("cancer").querySelector("button").focus({ preventScroll: true }); } }, t("cancerChange")))]));
  }

  /* ---------- where the family is now ---------- */

  const situationOf = () => situations.list.find((s) => s.id === state.situation) || null;

  // Six big choices, or the chosen one with a few things that help now.
  // Nothing here is guessed: the family picks it, and it lives in memory only.
  function drawWhere() {
    const item = situationOf();
    if (!item) {
      $("where").replaceChildren(el("div", { className: "tiles where-tiles" }, ...situations.list.map((s) =>
        el("button", { type: "button", id: `where-${s.id}`, className: "tile", "aria-pressed": "false", onclick: () => { state.situation = s.id; state.group = ""; draw(); $("where-change").focus({ preventScroll: true }); } }, tr(s.name)))));
      return;
    }
    const stages = item.guide.map((id) => window.RQ_GUIDE.stages.find((g) => g.id === id)).filter(Boolean);
    const line = item.line || (stages[0] ? stages[0].line : null);
    const now = item.now || (stages[0] ? stages[0].now : []);
    // Cite what this box shows: its own points, or the family guide stage they come from.
    const cited = item.now ? item.sources : stages[0].sources;
    $("where").replaceChildren(
      el("p", { className: "chosen" }, el("mark", {}, tr(item.name)),
        el("button", { type: "button", id: "where-change", className: "plain", onclick: () => { state.situation = ""; state.group = ""; draw(); $("where").querySelector("button").focus({ preventScroll: true }); } }, t("cancerChange"))),
      line ? el("p", { className: "kind" }, tr(line)) : null,
      now.length ? el("div", { className: "now" }, el("h3", {}, t("whereNow")), el("ul", {}, ...now.map((n) => el("li", {}, tr(n))))) : null,
      stages.length ? el("button", { type: "button", id: "where-guide", className: "plain", onclick: (e) => { guidePage.choose(stages[0].id); openPage("guide", e); } }, t("whereGuide")) : null,
      shortSources(cited));
  }

  /* ---------- the words in the report ---------- */

  const plain = (text) => text.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{M}\d]/gu, "");

  // The words as small buttons to tap, by kind: gene tests, pathology, stains, scans,
  // stage and treatment. Typing searches every kind at once.
  function drawMarkers() {
    const { often, others } = engine.orderMarkers(ref, state.cancer);
    const wanted = plain(state.word);
    const item = situationOf();
    const group = state.group || (item ? item.groups[0] : "genes");
    const fits = (marker) => !wanted || plain(`${marker.label} ${marker.aka}`).includes(wanted);
    const termFits = (w) => !wanted || plain(`${w.name.en} ${w.name[state.lang]} ${w.aka}`).includes(wanted);
    const termsIn = (id) => terms.list.filter((w) => w.group === id && termFits(w));
    const chip = (marker) => el("label", { className: state.picks[marker.id] ? "chip on" : "chip", title: marker.aka },
      el("input", { type: "checkbox", id: `m-${marker.id}`, checked: Boolean(state.picks[marker.id]), onchange: (e) => { clearWord(); pick(marker.id, e.target.checked ? "unsure" : null); } }),
      el("span", { lang: "en" }, marker.label));
    const wordChip = (w) => el("label", { className: state.terms[w.id] ? "chip word on" : "chip word", title: w.aka },
      el("input", { type: "checkbox", id: `term-${w.id}`, checked: Boolean(state.terms[w.id]), onchange: (e) => { clearWord(); pickTerm(w.id, e.target.checked); } }),
      el("span", { lang: "en" }, w.name.en),
      state.lang === "en" ? null : el("small", {}, w.name[state.lang]));
    const tabs = el("div", { className: "kinds", role: "group", "aria-label": t("wordKinds") }, ...terms.groups.map((g) =>
      el("button", { type: "button", id: `kind-${g.id}`, "aria-pressed": String(!wanted && g.id === group), onclick: () => { state.group = g.id; clearWord(); drawMarkers(); $(`kind-${g.id}`).focus(); } }, tr(g.name))));
    const parts = [];
    const show = (title, list, make) => {
      if (!list.length) return;
      if (title) parts.push(el("h3", {}, title));
      parts.push(el("div", { className: "chips" }, ...list.map(make)));
    };
    if (wanted || group === "genes") {
      for (const [title, list] of [[often.length ? t("markersOften") : "", often.filter(fits)], [often.length ? t("markersOthers") : "", others.filter(fits)]]) show(wanted && !title ? tr(terms.groups[0].name) : title, list, chip);
      show(t("wordsTest"), termsIn("genes"), wordChip);
    }
    for (const g of terms.groups) if (g.id !== "genes" && (wanted || g.id === group)) show(wanted ? tr(g.name) : "", termsIn(g.id), wordChip);
    if (!parts.length) parts.push(el("p", {}, put(t("wordNone"), { w: state.word.trim() })),
      el("button", { type: "button", id: "word-ask", className: "plain", onclick: () => { addOwn(put(t("wordQuestion"), { w: state.word.trim() })); $("said").textContent = t("wordAdded"); clearWord(); draw(); $("find-word").focus(); } }, t("wordAsk")));
    $("markers").replaceChildren(tabs, ...parts);
    $("picked").replaceChildren(...ref.markers.filter((k) => state.picks[k.id]).map(drawPicked), ...terms.list.filter((w) => state.terms[w.id]).map(drawTerm));
  }

  // Sources of a word: pages of the NCI dictionary by name, then the other sources.
  function termSources(w) {
    const line = el("p", { className: "src" }, `${t("sources")}: `);
    if (w.nci.length) {
      line.append(`${ref.sources.nciDict.publisher}, `, sourceLink("nciDict"), " (");
      w.nci.forEach((slug, i) => line.append(i ? ", " : "", el("a", { href: terms.dictionary + slug, target: "_blank", rel: "noopener noreferrer", title: t("openNew"), lang: "en" }, slug.replaceAll("-", " "))));
      line.append(")");
    }
    byPublisher(w.sources).forEach(([publisher, list], i) => {
      line.append(w.nci.length || i ? "; " : "", `${publisher}, `);
      list.forEach((id, j) => line.append(j ? "; " : "", sourceLink(id)));
    });
    return line;
  }

  // One card for each chosen word: what it means, what it cannot tell on its own, and why it matters.
  function drawTerm(w) {
    return el("section", { className: "card term" },
      el("h3", {}, el("span", { lang: "en" }, w.name.en), state.lang === "en" ? null : el("small", {}, w.name[state.lang])),
      el("p", {}, tr(w.plain)),
      el("p", {}, el("b", {}, `${t("termAlone")}: `), tr(w.alone)),
      el("p", {}, el("b", {}, `${t("termWhy")}: `), tr(w.why)),
      termSources(w),
      el("p", { className: "src" }, put(t("termChecked"), { date: longDate(terms.checked) })),
      el("button", { type: "button", id: `term-off-${w.id}`, className: "plain", onclick: () => { pickTerm(w.id, false); $("find-word").focus(); } }, t("ownRemove")));
  }

  const clearWord = () => { state.word = ""; $("find-word").value = ""; };

  // One card for each chosen word: what the report says about it, and what it means.
  function drawPicked(marker) {
    const picked = state.picks[marker.id];
    return el("section", { className: "card" },
      el("h3", { lang: "en" }, marker.label),
      el("fieldset", {},
        el("legend", {}, put(t("resultLabel"), { m: marker.label })),
        el("div", { className: "results" }, ...marker.results.map((result) =>
          el("label", {},
            el("input", { type: "radio", name: `r-${marker.id}`, id: `r-${marker.id}-${result}`, checked: picked === result, onchange: () => pick(marker.id, result) }),
            el("span", {}, tr(engine.resultLabel(ref, marker, result))))))),
      el("p", {}, tr(marker.explain)),
      picked === "unsure" || !state.cancer ? null : treatmentButton(`fda-open-${marker.id}`, put(t("fdaButtonFor"), { m: marker.label })),
      el("p", { className: "src" }, `${t("aka")}: `, el("span", { lang: "en" }, marker.aka)),
      shortSources(marker.sources));
  }

  /* ---------- question list ---------- */

  function drawQuestion(q) {
    const on = isOn(q);
    return el("li", { className: on ? "q" : "q off" },
      el("label", {},
        el("input", { type: "checkbox", id: `q-${q.id}`, checked: on, onchange: (e) => { ticks()[q.id] = e.target.checked; draw(); } }),
        el("span", {}, q.tag ? el("b", {}, `${tr(q.tag)}: `) : null, tr(q.text), second() ? el("em", { lang: "en" }, say(q, "en")) : null)
      )
    );
  }

  function drawOwn(q) {
    return el("li", { className: q.on ? "q" : "q off" },
      el("label", {},
        el("input", { type: "checkbox", id: `q-${q.id}`, checked: q.on, onchange: (e) => { q.on = e.target.checked; draw(); } }),
        el("span", {}, q.text)
      ),
      el("button", { type: "button", className: "plain remove screen-only", onclick: () => { state.own = state.own.filter((o) => o !== q); draw(); $("own").focus(); } }, t("ownRemove"))
    );
  }

  /* ---------- FDA-approved treatments ---------- */

  const isStale = () => (Date.now() - new Date(`${approvals.checked}T00:00:00`)) / 864e5 > approvals.staleAfterDays;

  // " (EGFR)" when the treatment matches one of the picked results.
  const matchOf = (a) => (ref.markers.find((k) => k.id === a.marker) || {}).label;
  const matchText = (a) => (a.marker ? ` (${matchOf(a)})` : "");

  // Never ticked for the family: a medicine goes on the page only when they choose it.
  const treatmentOn = (a) => Boolean(state.ticks[a.id]);
  const lineTitle = (line) => `${t("fdaLines")[line]}: ${t("fdaSubs")[line]}`;

  function treatmentGroups() {
    const known = ref.cancers.some((c) => c.id === state.cancer);
    const { byLine, unmatched } = engine.matchApprovals(ref, approvals, state);
    const all = Object.values(byLine).flat();
    return { ready: known || all.length > 0, byLine, unmatched, all };
  }

  function treatmentNotes() {
    const date = longDate(approvals.checked);
    return [
      el("p", {}, t("fdaNote")),
      el("p", {}, el("b", {}, t("fdaAsk"))),
      el("p", { className: isStale() ? "example-note" : "src" }, put(t(isStale() ? "fdaStale" : "fdaChecked"), { date }))
    ];
  }

  // "With chemotherapy. Median time before the cancer grew ...: 25.5 months"
  const stop = (lang) => (lang === "hi" ? "। " : ". ");
  const timesText = (a) => (a.times ? a.times.map((time) => timeText(time, state.lang)).join(stop(state.lang)) : t("timeNone"));
  function timeText(time, lang) {
    const key = (time.kind === "grew" ? "timeGrew" : "timeResponse") + (time.months === null ? "Not" : "");
    return put(strings[lang][key], { of: time.of ? time.of[lang] + stop(lang) : "", n: time.months });
  }

  function drawTimes(a) {
    if (!state.times) return null;
    if (!a.times) return el("p", { className: "time none-yet" }, t("timeNone"));
    return el("div", { className: "time" }, ...a.times.map((time) => el("p", {}, timeText(time, state.lang), " ",
      el("a", { className: "screen-only", href: time.url, target: "_blank", rel: "noopener noreferrer", title: t("openNew") }, t("timeSource")))));
  }

  const timeButton = () => el("div", { className: "time-ask" },
    el("button", { type: "button", id: "time-toggle", className: "plain", "aria-pressed": String(state.times), onclick: () => { state.times = !state.times; draw(); } }, t(state.times ? "timeHide" : "timeShow")),
    el("p", { className: state.times ? "" : "src" }, t(state.times ? "timeNote" : "timeHint")));

  // The window: one column per line, opened by the button.
  function drawTreatmentCard(a) {
    const src = approvals.sources[a.src];
    return el("li", {},
      el("label", {},
        el("input", { type: "checkbox", id: `t-${a.id}`, checked: treatmentOn(a), onchange: (e) => { state.ticks[a.id] = e.target.checked; draw(); } }),
        el("span", {}, el("b", { lang: "en" }, a.drug), a.marker ? " " : null, a.marker ? el("mark", { lang: "en" }, matchOf(a)) : null)),
      el("p", {}, tr(a.need)),
      drawTimes(a),
      a.early ? el("p", { className: "src" }, t("fdaEarly")) : null,
      el("p", { className: "src" }, el("a", { href: src.url, target: "_blank", rel: "noopener noreferrer", title: t("openNew"), lang: "en" }, a.date ? `${src.name}, ${a.date}` : src.name)));
  }

  function drawTreatmentWindow() {
    const cancer = ref.cancers.find((c) => c.id === state.cancer);
    const results = ref.markers.filter((k) => state.picks[k.id]).map((k) => `${k.label}: ${tr(engine.resultLabel(ref, k, state.picks[k.id]))}`);
    $("fda-for").textContent = [cancer ? tr(cancer.name) : "", ...results].filter(Boolean).join("  |  ");

    const { ready, byLine, unmatched } = treatmentGroups();
    if (!ready) return $("fda-body").replaceChildren(el("p", { className: "fda-pick" }, t("fdaPick")));
    const column = (line) => el("section", { className: line ? "line" : "line open" },
      el("h3", {}, t("fdaLines")[line], el("small", {}, t("fdaSubs")[line])),
      byLine[line].length ? el("ul", {}, ...byLine[line].map(drawTreatmentCard)) : el("div", { className: "none" },
        el("p", {}, t(byLine[0].length ? "fdaSeeOpen" : "fdaEmpty")),
        byLine[0].length ? el("button", { type: "button", className: "plain", onclick: () => $("fda-body").querySelector(".open").scrollIntoView() }, t("fdaGoOpen")) : null));
    $("fda-body").replaceChildren(
      el("div", { className: "fda-notes" }, state.example ? el("p", { className: "example-note" }, t("exampleNote")) : null, ...treatmentNotes(), el("p", {}, t("fdaTick"))),
      unmatched.length ? el("p", { className: "unmatched" }, put(t("fdaNone"), { m: unmatched.map((k) => k.label).join(", ") })) : "",
      timeButton(),
      el("div", { className: "lines" }, ...[1, 2, 3].map(column)),
      byLine[0].length ? column(0) : ""
    );
  }

  let opener = "fda-open";
  function openTreatments(e) {
    opener = e.currentTarget.id;
    drawTreatmentWindow();
    $("fda").showModal();
    $("fda").scrollTop = 0;
  }

  const treatmentButton = (id, text) => el("button", { type: "button", id, className: "fda-open", onclick: openTreatments }, text);

  // On the question page: a button on screen, the ticked treatments on paper.
  function drawTreatments() {
    const { ready, byLine, all } = treatmentGroups();
    const chosen = all.filter(treatmentOn).length;
    const parts = [
      el("h3", { className: chosen ? "" : "empty" }, t("fdaTitle")),
      el("div", { className: "aside" },
        el("p", {}, !ready ? t("fdaPick") : chosen ? put(t("fdaOnPage")[chosen === 1 ? "one" : "many"], { n: chosen }) : t("fdaNoneTicked")),
        ready ? treatmentButton("fda-open-sheet", t("fdaButton")) : null)
    ];
    if (!chosen) return parts;
    const paper = el("div", { className: "print-only paper" }, ...treatmentNotes(), state.times ? el("p", {}, t("timeNote")) : "");
    for (const line of [1, 2, 3, 0]) {
      const items = byLine[line].filter(treatmentOn);
      if (!items.length) continue;
      paper.append(el("h4", {}, lineTitle(line)), el("ul", {}, ...items.map((a) => el("li", { className: "q" }, el("label", {},
        el("input", { type: "checkbox", tabIndex: -1 }),
        el("span", {}, el("b", { lang: "en" }, a.drug), matchText(a),
          el("em", {}, tr(a.need) + (a.early ? `. ${t("fdaEarly")}` : "")),
          state.times ? el("em", {}, timesText(a)) : null,
          second() ? el("em", { lang: "en" }, a.need.en) : null))))));
    }
    return parts.concat(paper);
  }

  // One entry per section, used by the screen, the printed page and the copied text.
  function sections() {
    const built = engine.buildQuestions(ref, state, more);
    const list = [];
    if (built.situation) list.push({ id: "situation", title: tr(built.situation.item.name), mark: true, questions: built.situation.questions });
    if (built.first.length || !built.situation) list.push({ id: "first", title: t(built.situation ? "genesFirstTitle" : "firstTitle"), mark: !built.situation, questions: built.first });
    for (const g of built.groups) {
      list.push({ id: g.marker.id, title: g.marker.label, detail: tr(g.label), questions: g.questions, aside: g.questions.length ? "" : t("seeFirst") });
    }
    for (const w of built.words) {
      list.push({ id: `word-${w.term.id}`, title: w.term.name.en, detail: state.lang === "en" ? "" : tr(w.term.name), questions: w.questions });
    }
    list.push({ id: "lines", closed: true, title: t("linesTitle"), questions: built.lines, aside: tr(ref.linesNote), asideSources: ref.linesNote.sources });
    list.push({ id: "family", closed: true, title: t("familyTitle"), questions: built.family, aside: tr(ref.familyNote), asideSources: ref.familyNote.sources });
    list.push({ id: "practical", closed: true, title: t("practicalTitle"), questions: built.practical });
    shortIds = pickShort(list);
    return { built, list };
  }

  function drawSheet() {
    const { built, list } = sections();
    const parts = [];
    // Closed parts are only closed on screen. On paper everything ticked shows.
    const part = (s, ...inside) => {
      const on = s.questions.filter(isOn).length;
      const closed = state.folds[s.id] ?? Boolean(s.closed);
      return el("section", { className: closed ? "part folded" : "part" },
        el("h3", { className: on ? "" : "empty" }, el("button", { type: "button", id: `fold-${s.id}`, className: "fold", "aria-expanded": String(!closed), onclick: () => { state.folds[s.id] = !closed; draw(); } },
          s.mark ? el("mark", {}, s.title) : el("span", { className: "name-of" }, s.title, s.detail ? el("span", {}, `: ${s.detail}`) : null),
          el("small", { className: "screen-only" }, s.questions.length ? put(t("partCount"), { on, all: s.questions.length }) : ""))),
        el("div", { className: "inside" }, ...inside));
    };
    for (const s of list) {
      parts.push(part(s,
        s.aside ? el("div", { className: "aside" }, el("p", {}, s.aside), s.asideSources ? shortSources(s.asideSources) : null) : null,
        s.questions.length ? el("ul", {}, ...s.questions.map(drawQuestion)) : null,
        ...(s.questions === built.lines ? drawTreatments() : [])));
    }
    if (state.own.length) parts.push(part({ id: "own", title: t("ownTitle"), questions: state.own.map((q) => ({ id: q.id, on: q.on })) }, el("ul", {}, ...state.own.map(drawOwn))));
    $("questions").replaceChildren(...parts);

    const n = list.reduce((sum, s) => sum + s.questions.filter(isOn).length, 0) + state.own.filter((q) => q.on).length;
    const count = put(t("count")[n === 1 ? "one" : "many"], { n });
    $("count").textContent = count;
    $("see-list").textContent = put(t("seeList"), { n });
    $("example-note").hidden = !state.example;
    $("length-full").setAttribute("aria-pressed", String(!state.short));
    $("length-short").setAttribute("aria-pressed", String(state.short));
    drawPrintParts(built);
  }

  function drawPrintParts(built) {
    const blank = (label, value) => el("div", {}, el("dt", {}, label), el("dd", {}, value || ""));
    $("print-head").replaceChildren(
      blank(t("printCancer"), built.cancer ? tr(built.cancer.name) : ""),
      blank(t("printDoctor")),
      blank(t("printDate"))
    );

    const used = new Set();
    const tail = [];
    if (built.groups.length || built.words.length) {
      tail.push(el("h3", {}, t("printExplain")));
      for (const g of built.groups) {
        g.marker.sources.forEach((id) => used.add(id));
        tail.push(el("p", {}, el("b", {}, `${g.marker.label}: `), tr(g.marker.explain)));
      }
      for (const { term } of built.words) {
        term.sources.forEach((id) => used.add(id));
        if (term.nci.length) used.add("nciDict");
        tail.push(el("p", {}, el("b", {}, `${term.name.en}: `), `${tr(term.plain)} ${tr(term.alone)}`));
      }
    }
    tail.push(el("p", { className: "words-of" }, `“${tr(ref.support[0].quote)}” ${tr(ref.support[0].by)}`),
      el("p", { className: "words-of" }, `“${tr(ref.support[1].quote)}” ${tr(ref.support[1].by)}`));
    tail.push(el("p", { className: "fine" }, el("b", {}, t("limits")), " ", reviewText()));
    if (used.size) {
      tail.push(el("p", { className: "fine" }, `${t("printSources")}: `, byPublisher(used).map(([publisher, ids]) => `${publisher}, ${ids.map((id) => ref.sources[id].title).join("; ")}`).join("; ") + "."));
    }
    $("print-tail").replaceChildren(...tail);
  }

  /* ---------- treatment pages and trial search words ---------- */

  const namedLink = (id) => el("li", {}, sourceLink(id), el("small", {}, ref.sources[id].publisher));

  function drawLookUp() {
    const cancer = ref.cancers.find((c) => c.id === state.cancer);
    const pages = cancer ? cancer.treatment : [ref.allTreatmentPages];
    $("usual").replaceChildren(
      ...pages.map((page) => el("li", {},
        el("a", { href: page.url, target: "_blank", rel: "noopener noreferrer", title: t("openNew"), lang: "en" }, page.title),
        el("small", {}, ref.sources.testing.publisher))),
      ...ref.guidelineLinks.map(namedLink)
    );
    const words = engine.trialSearches(ref, state);
    $("searches").replaceChildren(
      el("p", {}, el("b", {}, words.length ? `${t("searchWords")}:` : t("searchNone"))),
      ...words.map((w) => el("p", { className: "type", lang: "en" }, w))
    );
  }

  /* ---------- fixed text, words and sources ---------- */

  const reviewText = () => (ref.clinicianReview.done ? put(t("reviewed"), ref.clinicianReview) : t("draft"));

  function drawFixed() {
    document.documentElement.lang = state.lang;
    drawPage();
    $("app-name").textContent = tr(strings.appName);
    document.querySelectorAll("[data-t]").forEach((node) => { node.textContent = t(node.dataset.t); });

    $("langs").setAttribute("aria-label", t("languageLabel"));
    $("langs").replaceChildren(...ref.languages.map((lang) =>
      el("button", { type: "button", id: `lang-${lang}`, lang, "aria-pressed": String(lang === state.lang), onclick: () => setLanguage(lang) }, strings[lang].langName)));

    $("english-row").hidden = state.lang === "en";
    $("tabs").setAttribute("aria-label", t("tabsLabel"));
    $("which").setAttribute("aria-label", t("whichLabel"));
    $("find-word").placeholder = t("wordHint");
    $("find-word").setAttribute("aria-label", t("wordHint"));
    $("fda-open").textContent = t("fdaButton");
    $("length").setAttribute("aria-label", t("lengthLabel"));
    $("length-short").textContent = put(t("lengthShort"), { n: SHORT });
    $("length-help").textContent = put(t("lengthHelp"), { n: SHORT });
    $("support").replaceChildren(...ref.support.map((s) => el("figure", {},
      el("h3", {}, tr(s.who)), el("blockquote", {}, `“${tr(s.quote)}”`), el("figcaption", {}, tr(s.by)), el("p", {}, tr(s.plain)))));
    $("glossary").replaceChildren(...ref.glossary.map((g) =>
      el("div", {}, el("dt", {}, tr(g.term)), el("dd", {}, tr(g.text), shortSources(g.sources)))));
    $("trials").replaceChildren(...ref.trialLinks.map(namedLink));
    $("usual-note").replaceChildren(tr(ref.guidelineNote));
    finder.drawFixed();
    drawSteps();
    guidePage.drawFixed();
    drawTribute();
    document.querySelectorAll(".review").forEach((node) => { node.textContent = reviewText(); });
    $("about").textContent = put(t("aboutText"), { date: longDate(ref.sourcesLookedUp) });
    $("sources-open").textContent = put(t("sourcesAll"), { n: Object.keys(ref.sources).length });
    $("sources").replaceChildren(...byPublisher(Object.keys(ref.sources).filter((id) => !["ctri", "ctgov", "ncg"].includes(id))).flatMap(([publisher, ids]) => [
      el("h3", {}, publisher),
      el("ul", {}, ...ids.map((id) => el("li", {}, sourceLink(id),
        ref.sources[id].dated ? el("small", {}, put(t("pageDate"), { date: ref.sources[id].dated })) : null)))
    ]));
  }

  /* ---------- the pages: report and questions, finder, family guide, tribute ---------- */

  const PAGES = {
    report: { title: null, focus: "tab-report" }, visit: { title: "visitTitle", focus: "visit-title" }, find: { title: "navFind", focus: "find-title" },
    guide: { title: "navGuide", focus: "guide-title" }, sumer: { title: "tributeLink", focus: "tribute-title" }
  };
  let page = "report";
  const left = { report: { id: PAGES.report.focus, y: 0 } };   // where the reader was on the landing page
  let steps = 0;                                               // pages opened since the landing page
  try { history.scrollRestoration = "manual"; } catch { /* the browser keeps its own way of scrolling */ }
  const address = () => `#${state.lang}${page === "report" ? "" : `-${page}`}`;

  function drawPage() {
    document.body.dataset.page = page;
    for (const name of ["report", "visit", "find", "guide"]) {
      if (name === page) $(`tab-${name}`).setAttribute("aria-current", "page");
      else $(`tab-${name}`).removeAttribute("aria-current");
    }
    const title = PAGES[page].title;
    document.title = title ? `${t(title)} | ${tr(strings.appName)}` : tr(strings.appName);
  }

  function goTo(next) {
    if (next === page) return;
    if (page === "report") left.report.y = scrollY;
    if (next === "find") finder.suggest(state.cancer);
    if (next === "guide") guidePage.draw();
    if (next === "visit") visit.draw();
    visit.keepAwake(next === "visit");
    for (const id of ["fda", "doctors", "share"]) if ($(id).open) $(id).close();
    page = next;
    drawPage();
    scrollTo({ top: page === "report" ? left.report.y : 0, behavior: "instant" });
    $(page === "report" ? left.report.id : PAGES[page].focus).focus({ preventScroll: true });
  }

  function openPage(next, e) {
    if (next === page) return scrollTo(0, 0);
    if (page === "report") left.report.id = e.currentTarget.id;
    goTo(next);
    steps = next === "report" ? 0 : steps + 1;
    if (next === "report") $(state.cancer || Object.keys(state.picks).length ? "list" : "pick-title").scrollIntoView();
    try { history.pushState({ own: true }, "", address()); } catch { steps = 0; }
  }

  function backToReport() {
    if (steps === 1) { steps = 0; history.back(); return; }
    goTo("report");
    steps = 0;
    try { history.pushState({ own: true }, "", address()); } catch { /* the address just stays as it was */ }
  }

  // Back and forward keep the language the reader chose last. An address typed by hand can change it.
  function followAddress(e) {
    const next = readAddress(), own = e.state && e.state.own;
    steps = 0;
    goTo(next.page);
    if (own) history.replaceState({ own: true }, "", address());
    else if (next.lang && next.lang !== state.lang) setLanguage(next.lang);
  }

  function drawTribute() {
    const from = window.SUMER_TRIBUTE;
    $("tribute-title").replaceChildren(el("span", {}, t("tributeFor")), el("mark", {}, tr(from.name)));
    $("tribute-letter").replaceChildren(...from.letter.map((p) => el("p", {}, tr(p))));
    $("tribute-signed").textContent = tr(from.signed);
    $("tribute-memories").hidden = !from.memories.length;
    $("tribute-memories").replaceChildren(...from.memories.map((m) => el("li", {}, tr(m))));
    $("tribute-photo").hidden = !from.photo;
    if (from.photo) Object.assign($("tribute-photo"), { src: from.photo, alt: tr(from.name) });
  }

  function drawSteps() {
    const first = { name: t("stepOne"), text: tr(ref.findNote), sources: ref.findNote.sources };
    $("next-steps").replaceChildren(
      el("li", {}, el("h3", {}, first.name), el("p", {}, first.text), el("button", { type: "button", id: "find-open-steps", onclick: (e) => openPage("find", e) }, t("navFind")), shortSources(first.sources)),
      ...ref.familySteps.map((s) => el("li", {},
        el("h3", {}, tr(s.name)), el("p", {}, tr(s.text)),
        s.go ? el("button", { type: "button", className: "plain", id: "steps-ask", onclick: (e) => openPage("report", e) }, t("goQuestions")) : null,
        s.sources ? shortSources(s.sources) : null)));
  }

  /* ---------- the oncologist finder ---------- */

  // The finder can reach Google, so it is never given `state` or the picks.
  // It only hears the type of cancer, through finder.suggest.
  const finder = window.RQ_FINDER({ el, $, t, tr, put, lang: () => state.lang, ref, engine, book: window.RQ_DOCTORS, hospitals: window.RQ_HOSPITALS, towns: window.RQ_TOWNS, shortSources, sourceLink, longDate });

  /* ---------- the family guide ---------- */

  const guidePage = window.RQ_GUIDE_PAGE({ el, $, t, tr, put, guide: window.RQ_GUIDE, engine, ref, shortSources, sourceLink, openPage, reviewText: () => reviewText(), report: () => engine.buildQuestions(ref, state, more) });

  /* ---------- the page for the doctor's room ---------- */

  function visitQuestions() {
    const of = (s) => (q) => ({ id: q.id, part: s.title + (s.detail ? `: ${s.detail}` : ""), text: say(q, state.lang), english: second() ? say(q, "en") : "" });
    return sections().list.flatMap((s) => s.questions.filter(isOn).map(of(s))).concat(
      state.own.filter((q) => q.on).map((q) => ({ id: q.id, part: t("ownTitle"), text: q.text, english: "" })));
  }
  const visit = window.RQ_VISIT({ el, $, t, put, questions: visitQuestions, openPage, limits: () => t("limits"), example: () => state.example });

  // First the exact text, which the person can change. Then the phone's own share sheet,
  // where they pick WhatsApp, mail and so on. Without one, the text is copied.
  // Nothing is sent before the person chooses.
  function openShare(text) {
    $("share-text").value = text;
    $("share-said").textContent = "";
    $("share-go").textContent = t(navigator.share ? "shareGo" : "shareCopy");
    $("share").showModal();
    $("share").scrollTop = $("share-text").scrollTop = 0;
    $("share-go").focus({ preventScroll: true });
  }

  async function sendShared() {
    const text = $("share-text").value;
    if (navigator.share) {
      try { await navigator.share({ text }); return $("share").close(); } catch (problem) { if (problem && problem.name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(text);
      $("share-said").textContent = t("sendCopied");
    } catch {
      $("share-said").textContent = t("copyFailed");
    }
  }

  /* ---------- actions ---------- */

  function draw() {
    const focused = document.activeElement && document.activeElement.id;
    drawWhere();
    drawCancers();
    drawMarkers();
    drawSheet();
    drawLookUp();
    if (page === "visit") visit.draw();
    if ($("fda").open) drawTreatmentWindow();
    if (focused && $(focused) && document.activeElement !== $(focused)) $(focused).focus({ preventScroll: true });
  }

  function pick(id, result) {
    if (result) state.picks[id] = result;
    else delete state.picks[id];
    $("said").textContent = "";
    draw();
  }

  function pickTerm(id, on) {
    if (on) state.terms[id] = true;
    else delete state.terms[id];
    $("said").textContent = "";
    draw();
  }

  function setLanguage(lang) {
    state.lang = lang;
    try { history.replaceState({ own: true }, "", address()); } catch { /* the link just keeps its old language */ }
    $("said").textContent = "";
    drawFixed();
    draw();
    $(`lang-${lang}`).focus();
  }

  function reset(next = {}) {
    Object.assign(state, { cancer: "", picks: {}, ticks: {}, short: false, shortTicks: {}, own: [], times: false, example: false, folds: {}, situation: "", terms: {}, group: "" }, next);
    choosing = !state.cancer;
    clearWord();
    visit.reset();
    $("own").value = "";
    $("said").textContent = "";
    draw();
  }

  function asText() {
    const lines = [t("sheetTitle")];
    if (state.example) lines.push(t("exampleNote"));
    const add = (title, texts) => {
      if (texts.length) lines.push("", title, ...texts);
    };
    const both = (q) => `- ${say(q, state.lang)}` + (second() ? `\n  (${say(q, "en")})` : "");
    const { built, list } = sections();
    for (const s of list) {
      add(s.title + (s.detail ? `: ${s.detail}` : ""), s.questions.filter(isOn).map(both));
      if (s.questions !== built.lines) continue;
      const { byLine } = treatmentGroups();
      const chosen = [1, 2, 3, 0].map((line) => [line, byLine[line].filter(treatmentOn)]).filter(([, items]) => items.length);
      if (chosen.length) add(t("fdaTitle"), [t("fdaNote"), t("fdaAsk"), put(t(isStale() ? "fdaStale" : "fdaChecked"), { date: longDate(approvals.checked) }), ...(state.times ? [t("timeNote")] : [])]);
      for (const [line, items] of chosen) add(lineTitle(line), items.map((a) => `- ${a.drug}${matchText(a)}: ${tr(a.need)}${a.early ? `. ${t("fdaEarly")}` : ""}${state.times ? `. ${timesText(a)}` : ""}`));
    }
    add(t("ownTitle"), state.own.filter((q) => q.on).map((q) => `- ${q.text}`));
    add(t("printExplain"), built.groups.map((g) => `- ${g.marker.label}: ${tr(g.marker.explain)}`)
      .concat(built.words.map(({ term }) => `- ${term.name.en}: ${tr(term.plain)} ${tr(term.alone)}`)));
    lines.push("", t("limits"));
    return lines.join("\n");
  }

  $("find-word").addEventListener("input", (e) => { state.word = e.target.value; drawMarkers(); });
  $("see-list").addEventListener("click", () => $("list").scrollIntoView());
  $("send").addEventListener("click", () => openShare(asText()));
  $("visit-send").addEventListener("click", () => openShare(visit.asText()));
  $("share-go").addEventListener("click", sendShared);
  $("share-close").addEventListener("click", () => $("share").close());
  $("share").addEventListener("click", (e) => { if (e.target === $("share")) $("share").close(); });
  $("share").addEventListener("close", () => { $("share-text").value = ""; });
  for (const [id, on] of [["length-full", false], ["length-short", true]]) $(id).addEventListener("click", () => { state.short = on; state.shortTicks = {}; $("said").textContent = ""; draw(); });
  $("english").addEventListener("change", (e) => { state.english = e.target.checked; draw(); });
  $("fda-open").addEventListener("click", openTreatments);
  $("fda-close").addEventListener("click", () => $("fda").close());
  $("fda").addEventListener("close", () => ($(opener) || $("fda-open")).focus({ preventScroll: true }));
  $("fda").addEventListener("click", (e) => { if (e.target === $("fda")) $("fda").close(); });
  $("clear").addEventListener("click", () => { reset(); finder.reset(); guidePage.reset(); });
  document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", (e) => (b.dataset.open === "report" && page !== "report" ? backToReport() : openPage(b.dataset.open, e))));
  $("example").addEventListener("click", () => reset({ cancer: ref.example.cancer, picks: { ...ref.example.picks }, example: true }));

  const addOwn = (text) => state.own.push({ id: `own-${++state.ownCount}`, text, on: true });
  $("own-add").addEventListener("click", (e) => {
    e.preventDefault();
    const text = $("own").value.trim();
    if (!text) return;
    addOwn(text);
    $("own").value = "";
    draw();
  });

  $("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(asText());
      $("said").textContent = t("copied");
    } catch {
      $("said").textContent = t("copyFailed");
    }
  });

  // Browsers inside chat apps often ignore print(). If no print event arrives, say so.
  let printed = false;
  addEventListener("beforeprint", () => { printed = true; });
  const printFrom = (button, said) => $(button).addEventListener("click", () => {
    printed = false;
    try { window.print(); } catch { /* reported below */ }
    setTimeout(() => { $(said).textContent = printed ? "" : t("printFailed"); }, 600);
  });
  printFrom("print", "said");
  printFrom("print-home", "home-said");
  printFrom("visit-print", "visit-said");

  try { history.replaceState({ own: true }, ""); } catch { /* going back may then follow the old address */ }
  addEventListener("hashchange", followAddress);
  addEventListener("popstate", followAddress);

  drawFixed();
  draw();
  goTo(readAddress().page);

  // Keeps a copy of the site on the phone, so that it opens where there is no signal.
  if ("serviceWorker" in navigator && location.protocol === "https:" && self === top) navigator.serviceWorker.register("sw.js").catch(() => { /* works online only */ });
})();
