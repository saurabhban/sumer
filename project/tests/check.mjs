// Run from the project folder: node tests/check.mjs   (no packages needed)
// Checks the medical reference file, the translations, every question list the
// tool can produce, and that the site code cannot send or store anything.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const site = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "site");
const read = (file) => readFileSync(path.join(site, file), "utf8");

for (const file of ["js/reference.js", "js/terms.js", "js/situations.js", "js/approvals.js", "js/doctors.js", "js/hospitals.js", "js/towns.js", "js/strings.js", "js/guide-text.js", "js/tribute.js", "js/engine.js"]) (0, eval)(read(file));
const { RQ_REFERENCE: ref, RQ_TERMS: words, RQ_SITUATIONS: situations, RQ_APPROVALS: approvals, RQ_DOCTORS: book, RQ_HOSPITALS: hospitals, RQ_TOWNS: towns, RQ_STRINGS: strings, RQ_ENGINE: engine, RQ_GUIDE: guide, SUMER_TRIBUTE: tribute } = globalThis;

const problems = [];
let checks = 0;
const check = (ok, message) => { checks++; if (!ok) problems.push(message); };

/* 1. Every text exists in every language, and is written in that language's script. */
const devanagari = /[\u0900-\u097F]/;
function eachText(node, where, visit) {
  if (Array.isArray(node)) return node.forEach((n, i) => eachText(n, `${where}[${i}]`, visit));
  if (!node || typeof node !== "object") return;
  if (typeof node.en === "string" || typeof node.hi === "string") visit(node, where);
  for (const [key, value] of Object.entries(node)) if (typeof value === "object") eachText(value, `${where}.${key}`, visit);
}
const medicalTexts = [];
const refParts = ["hospitalNote", "cancers", "markers", "resultLabels", "generalAsk", "unlistedAsk", "firstAsk", "linesNote", "linesAsk", "guidelineNote", "familyAsk", "practicalAsk", "familyNote", "glossary", "support", "findNote", "ratingsNote", "indiaLinkNotes", "doctorChecks", "familySteps", "moreCancers", "expertise", "posts", "topNote"];
for (const [part, texts] of [...refParts.map((name) => [name, ref[name]]), ["terms", words.groups], ["terms", words.list], ["situations", situations.list], ["guide", guide], ["tribute", tribute], ["appName", strings.appName]]) {
  eachText(texts, part, (text, where) => {
    if (part !== "tribute") medicalTexts.push([where, text]);
    for (const lang of ref.languages) check(typeof text[lang] === "string" && text[lang].trim(), `${where}: no ${lang} text`);
    check(!devanagari.test(text.en), `${where}: Hindi letters in the English text`);
    check(devanagari.test(text.hi), `${where}: Hindi text is not in Hindi`);
    const slots = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
    check(slots(text.en) === slots(text.hi), `${where}: placeholders differ between languages`);
  });
}
const keys = (o) => Object.keys(o).sort().join();
for (const lang of ref.languages) check(ref.joinWord[lang], `joinWord: no ${lang} text`);
for (const lang of ref.languages) check(strings[lang] && keys(strings[lang]) === keys(strings.en), `strings.js: ${lang} does not have the same keys as English`);
for (const [, key] of read("index.html").matchAll(/data-t="(\w+)"/g)) check(key in strings.en, `index.html uses "${key}", which is not in strings.js`);
// The words in index.html are what people without JavaScript, search engines and reviewers read.
for (const [, key, text] of read("index.html").matchAll(/data-t="(\w+)"[^>]*>([^<]*)/g)) check(text === strings.en[key].replaceAll("&", "&amp;"), `index.html: the text for "${key}" differs from strings.js`);

/* 2. Every explanation is cited, short, and points to an official site. */
const official = /^https:\/\/(www\.cancer\.gov|dceg\.cancer\.gov|www\.canceraustralia\.gov\.au|ctri\.nic\.in|clinicaltrials\.gov|www\.nccn\.org|tmc\.gov\.in|www\.fda\.gov|www\.accessdata\.fda\.gov|pmc\.ncbi\.nlm\.nih\.gov|www\.cancer\.org|nmc\.org\.in|www\.ncgindia\.org|hospitals\.pmjay\.gov\.in|www\.cancerresearchuk\.org|112\.gov\.in|pib\.gov\.in|www\.palliativecare\.in|openalex\.org|ror\.org|www\.geonames\.org)\//;
for (const [id, s] of Object.entries(ref.sources)) check(official.test(s.url) && s.title && s.publisher, `source ${id}: incomplete or not an official site`);
for (const page of [ref.allTreatmentPages, ...ref.cancers.flatMap((c) => c.treatment || [{}])]) check(page.title && official.test(page.url), `treatment page missing or not official: ${page.title}`);
const cited = new Set([...ref.trialLinks, ...ref.guidelineLinks]);
for (const item of [...ref.markers, ...ref.glossary, ref.familyNote, ref.linesNote, ref.guidelineNote, ref.findNote, ref.ratingsNote, ref.topNote, ref.hospitalNote, ...ref.doctorChecks, ...ref.familySteps]) {
  const name = item.label || item.term?.en || item.name?.en || item.en.slice(0, 30);
  check(item.sources?.length > 0 || item.go, `${name}: no source`);
  for (const id of item.sources || []) { cited.add(id); check(ref.sources[id], `${name}: unknown source "${id}"`); }
}
for (const c of ref.doctorChecks) if (c.india) { cited.add(c.india); check(ref.sources[c.india], `${c.name.en}: unknown source "${c.india}"`); }
for (const s of ref.familySteps) if (s.go) check(read("index.html").includes(`id="${s.go}"`), `${s.name.en}: leads to a part of the page that does not exist`);
/* 2b. The family guide: every point sourced, the urgent list complete, and no pretend doctor. */
const cite = (item, name) => { check(item.sources?.length > 0, `guide, ${name}: no source`); for (const id of item.sources || []) { cited.add(id); check(ref.sources[id], `guide, ${name}: unknown source "${id}"`); } };
for (const item of [...guide.urgent.now, ...guide.urgent.call, ...guide.urgent.notes]) cite(item, item.en);
for (const item of [...guide.stages, ...guide.treatments]) cite(item, item.id);
for (const item of [...guide.talking, ...guide.worries]) { cite(item, item.q.en); check(item.q.en.endsWith("?") && item.q.hi.endsWith("?"), `guide: not a question: ${item.q.en}`); }
cite(guide.you, "you");
for (const l of guide.lines) { cited.add(l.source); check(ref.sources[l.source] && /^\d{3,11}$/.test(l.tel) && (!l.shown || l.shown.replace(/\D/g, "") === l.tel), `guide: helpline ${l.name.en}`); }
const urgentWords = [...guide.urgent.now, ...guide.urgent.call].map((u) => u.en).join(" ");
for (const sign of [/38 °C/, /breathing/i, /weakness or numbness in the legs/i, /confusion/i, /bleeding/i, /back pain/i]) check(sign.test(urgentWords), `guide: warning sign missing: ${sign}`);
for (const s of guide.stages) check(s.now.length <= 4 && s.wait.length && s.say.length && s.say.every((l) => ["patient", "doctor"].includes(l.to)), `guide, ${s.id}: too long or incomplete`);
for (const text of [JSON.stringify(guide), JSON.stringify(strings)]) check(!/\b(?:as|I am|I’m) (?:a|an|your) (?:doctor|oncologist)\b|\bDr\.? [A-Z]\w+/.test(text), "the guide pretends that a doctor is speaking");
check(tribute.name.en && tribute.letter.length > 0 && /^$|^[\w-]+\.(?:jpe?g|png|webp)$/.test(tribute.photo), "tribute: needs a name, a letter, and a photo that sits in the site folder (or none)");

/* 2c. Report words (terms.js): complete, cited, and every kind of word has some. */
check(/^\d{4}-\d{2}-\d{2}$/.test(words.checked) && words.dictionary === "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/", "terms.js: date or dictionary address is wrong");
const groupIds = words.groups.map((g) => g.id);
check(new Set(words.list.map((w) => w.id)).size === words.list.length, "terms.js: two words share an id");
check(groupIds.includes("genes") && groupIds.every((id) => words.list.some((w) => w.group === id)), "terms.js: a kind of word has no words");
for (const w of words.list) {
  const name = `word ${w.id}`;
  check(groupIds.includes(w.group) && w.name && w.plain && w.alone && w.why && typeof w.aka === "string", `${name}: incomplete`);
  check(w.ask.length > 0 && w.ask.every((q) => q.en.endsWith("?") && q.hi.endsWith("?")), `${name}: needs questions that end with a question mark`);
  check(w.nci.length + w.sources.length > 0, `${name}: no source`);
  for (const slug of w.nci) check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug), `${name}: odd dictionary page "${slug}"`);
  for (const id of w.sources) { cited.add(id); check(ref.sources[id], `${name}: unknown source "${id}"`); }
  if (w.nci.length) cited.add("nciDict");
  check(w.plain.en.split(/\s+/).length <= 70 && w.alone.en.split(/\s+/).length <= 45, `${name}: explanation is too long`);
  check(!/\b(?:will|always) (?:die|spread)\b|\bmeans? (?:you|they) (?:have|are) stage\b/i.test(w.plain.en + w.alone.en + w.why.en), `${name}: reads as a verdict about one person`);
}
check(words.list.some((w) => /not the same as stage|not the stage/i.test(w.alone.en)) && words.list.find((w) => w.id === "stage").alone.en.includes("cannot work out a stage"), "terms.js: grade and stage must say they are not a stage calculation");

/* 2d. Situations: six, cited, and their questions are questions. */
const sitIds = situations.list.map((x) => x.id);
check(sitIds.join() === "waiting,diagnosed,consult,treatment,advanced,caregiver", "situations.js: the six situations changed");
for (const x of situations.list) {
  const name = `situation ${x.id}`;
  check(x.ask.length >= 3 && x.ask.length <= 6 && x.ask.every((q) => q.en.endsWith("?") && q.hi.endsWith("?")), `${name}: needs 3 to 6 questions`);
  check(x.about && x.about.en.includes("{m}") && x.about.en.endsWith("?"), `${name}: the question about the picked words is missing`);
  check(x.groups.length && x.groups.every((id) => groupIds.includes(id)), `${name}: unknown kind of word`);
  check(x.guide.every((id) => guide.stages.some((g) => g.id === id)), `${name}: unknown family guide stage`);
  check((x.line && x.now) || x.guide.length, `${name}: needs its own words or a family guide stage`);
  check(!x.now || x.now.length <= 4, `${name}: too many points`);
  check(x.sources.length > 0, `${name}: no source`);
  for (const id of x.sources) { cited.add(id); check(ref.sources[id], `${name}: unknown source "${id}"`); }
}
for (const id of ["openalex", "ror", "geonames"]) cited.add(id);   // cited by the hospital list in finder.js
for (const id of Object.keys(ref.sources)) check(cited.has(id), `source ${id} is listed but never cited`);
for (const m of ref.markers) {
  check(m.explain.en.split(/\s+/).length <= 50, `${m.label}: explanation is longer than 50 words`);
  if (m.cancers !== "any") for (const id of m.cancers) check(ref.cancers.some((c) => c.id === id), `${m.label}: unknown cancer "${id}"`);
}

/* 3. No medicine names, outcome talk or advice. These patterns are a safety net, not a medical review. */
const banned = [
  /\b\w+(?:tinib|rasib|rafenib|metinib|lisib|parib|mab|platin|taxel|sertib)\b/i,
  /\b(?:survival|life expectancy|prognosis|cure[ds]?|curable|terminal|months to live|death)\b/i,
  /\byou (?:should|must|need to) (?:take|start|stop|avoid|ask for)\b/i
];
for (const [where, text] of medicalTexts) for (const rule of banned) check(!rule.test(text.en), `${where}: "${text.en.match(rule)?.[0]}" is not allowed`);

/* 4. Build the list for every cancer, marker and result, alone and in pairs. */
const cancers = ["", "other", ...ref.cancers.map((c) => c.id)];
let lists = 0;
function inspect(state) {
  lists++;
  const built = engine.buildQuestions(ref, state);
  const all = [...built.first, ...built.groups.flatMap((g) => g.questions), ...built.lines, ...built.family, ...built.practical];
  const name = JSON.stringify(state);
  check(built.first.length >= 2 && built.first.length <= 6, `${name}: ${built.first.length} opening questions`);
  check(new Set(all.map((q) => q.id)).size === all.length, `${name}: repeated question id`);
  check(new Set(all.map((q) => q.text.en)).size === all.length, `${name}: the same question appears twice`);
  for (const q of all) for (const lang of ref.languages) {
    check(q.text[lang].endsWith("?"), `${name}: not a question: ${q.text[lang]}`);
    check(!/[{}]|undefined| {2}/.test(q.text[lang]), `${name}: unfinished text: ${q.text[lang]}`);
  }
  for (const g of built.groups) check(g.result === "unsure" || g.questions.length > 0, `${name}: ${g.marker.label} has no question`);
}
for (const cancer of cancers) {
  inspect({ cancer, picks: {} });
  ref.markers.forEach((a, i) => a.results.forEach((ra) => {
    inspect({ cancer, picks: { [a.id]: ra } });
    ref.markers.slice(i + 1).forEach((b) => b.results.forEach((rb) => inspect({ cancer, picks: { [a.id]: ra, [b.id]: rb } })));
  }));
  for (const result of ["found", "notfound", "unsure"]) inspect({ cancer, picks: Object.fromEntries(ref.markers.map((m) => [m.id, result])) });
}

/* 4b. With a situation or report words, every list is still complete, and without them nothing changes. */
const more = { terms: words, situations };
const sample = (state) => engine.buildQuestions(ref, state, more);
function inspectMore(state) {
  lists++;
  const built = sample(state);
  const all = [...(built.situation ? built.situation.questions : []), ...built.first, ...built.groups.flatMap((g) => g.questions), ...built.words.flatMap((w) => w.questions), ...built.lines, ...built.family, ...built.practical];
  const name = JSON.stringify(state);
  check(built.situation ? built.situation.questions.length >= 3 : built.first.length >= 2, `${name}: too few opening questions`);
  check(new Set(all.map((q) => q.id)).size === all.length, `${name}: repeated question id`);
  check(new Set(all.map((q) => q.text.en)).size === all.length, `${name}: the same question appears twice`);
  for (const q of all) for (const lang of ref.languages) {
    check(q.text[lang].endsWith("?"), `${name}: not a question: ${q.text[lang]}`);
    check(!/[{}]|undefined| {2}/.test(q.text[lang]), `${name}: unfinished text: ${q.text[lang]}`);
  }
  if (!state.situation && !Object.keys(state.terms || {}).length) {
    const before = engine.buildQuestions(ref, state);
    check(JSON.stringify([before.first, before.groups, before.lines, before.family, before.practical]) === JSON.stringify([built.first, built.groups, built.lines, built.family, built.practical]), `${name}: the list changed without a situation or words`);
  }
}
const byGroup = groupIds.map((id) => words.list.find((w) => w.group === id).id);
const termSets = [{}, ...words.list.map((w) => ({ [w.id]: true })), Object.fromEntries(byGroup.map((id) => [id, true])), Object.fromEntries(words.list.map((w) => [w.id, true]))];
for (const situation of ["", ...sitIds]) for (const cancer of ["", "colorectal", "breast"]) for (const terms of termSets) {
  inspectMore({ cancer, picks: {}, situation, terms });
  inspectMore({ cancer, picks: { egfr: "found", kras: "notfound" }, situation, terms });
}
for (const situation of sitIds) {
  const none = sample({ cancer: "", picks: {}, situation, terms: {} });
  check(!none.first.length && !none.situation.questions.some((q) => q.id.endsWith("-about")), `${situation}: gene questions or a question about words, with nothing picked`);
  const some = sample({ cancer: "", picks: { egfr: "found" }, situation, terms: { grade: true } });
  check(some.first.length >= 2 && some.situation.questions.at(-1).text.en.includes("EGFR and Grade"), `${situation}: picked words not used`);
}

/* 5. A negative or unclear result must never lead to "could a targeted therapy be an option?". */
for (const m of ref.markers) for (const result of m.results.filter((r) => !["found", "low"].includes(r))) {
  const ids = engine.buildQuestions(ref, { cancer: "", picks: { [m.id]: result } }).first.map((q) => q.id);
  check(!ids.includes("first-targeted") && !ids.includes("first-immune") && !ids.includes("first-inherited"), `${m.label} ${result}: asks about treatment as if it were positive`);
}

/* 5b. A marker that is not a routine target never opens with the targeted or immunotherapy question. */
for (const m of ref.markers.filter((k) => k.route === "none")) {
  const ids = engine.buildQuestions(ref, { cancer: "lung", picks: { [m.id]: "found" } }).first.map((q) => q.id);
  check(!ids.includes("first-targeted") && !ids.includes("first-immune"), `${m.label}: treated as a target for medicines`);
}
for (const m of ref.markers) check(["targeted", "immune", "none"].includes(m.route), `${m.label}: unknown route "${m.route}"`);

/* 5c. FDA approvals: complete, sourced, and never shown against a result that rules them out. */
const markerIds = ref.markers.map((m) => m.id);
approvals.list.forEach((a, i) => {
  const name = `approval ${i} (${a.drug})`;
  check(a.cancer === "any" || ref.cancers.some((c) => c.id === a.cancer), `${name}: unknown cancer`);
  check(a.marker === "" ? a.cancer !== "any" : markerIds.includes(a.marker), `${name}: unknown marker`);
  check([0, 1, 2, 3].includes(a.line), `${name}: unknown line`);
  check(/^[\x20-\x7E]+$/.test(a.drug), `${name}: medicine names stay in English`);
  check(a.need?.en && devanagari.test(a.need?.hi || ""), `${name}: condition missing in one language`);
  check(approvals.sources[a.src] && official.test(approvals.sources[a.src].url), `${name}: no official source`);
  check(a.src !== "fda" || /\d{4}$/.test(a.date || ""), `${name}: FDA notice without a date`);
  for (const id of a.hideIf || []) check(markerIds.includes(id), `${name}: unknown marker in hideIf`);
  for (const id of a.except || []) check(ref.cancers.some((c) => c.id === id), `${name}: unknown cancer in except`);
  for (const rule of banned.slice(1)) check(!rule.test(a.need.en), `${name}: "${a.need.en.match(rule)?.[0]}" is not allowed`);
  for (const time of a.times || []) {
    check(time.months === null || (time.months >= 1 && time.months <= 60), `${name}: unlikely number of months`);
    check(["grew", "response"].includes(time.kind), `${name}: unknown kind of time`);
    check(/^https:\/\/www\.(accessdata\.)?fda\.gov\//.test(time.url), `${name}: the time has no FDA source`);
    check(!time.of || (time.of.en && time.of.hi), `${name}: note on the time missing in one language`);
  }
  // Words in the condition must agree with the data that filters it.
  if (/no EGFR/.test(a.need.en)) check(a.hideIf?.includes("egfr") && a.hideIf.includes("alk"), `${name}: says no EGFR change but is not hidden for one`);
  if (/HER2 negative|Triple negative/.test(a.need.en)) check(a.hideIf?.includes("her2"), `${name}: needs HER2 negative but is not hidden for HER2 positive`);
  if (a.line === 1) check(!/, after (?!first)|^After/.test(a.need.en), `${name}: first line, but the condition mentions earlier treatment`);
  if (a.line > 1) check(/after/i.test(a.need.en), `${name}: later line, but no earlier treatment is named`);
});
const seen = new Set();
for (const cancer of cancers) for (const a of ref.markers) for (const ra of a.results) for (const b of ref.markers) for (const rb of b.results) {
  const picks = { [a.id]: ra, [b.id]: rb };
  const { byLine } = engine.matchApprovals(ref, approvals, { cancer, picks });
  for (const item of Object.values(byLine).flat()) {
    seen.add(item.id);
    check(item.marker === "" || (item.results || ["found"]).includes(picks[item.marker]), `${item.drug}: shown without its marker result`);
    check(!(item.hideIf || []).some((id) => picks[id] === "found"), `${item.drug}: shown although a result rules it out`);
  }
}
check(seen.size === approvals.list.length, `${approvals.list.length - seen.size} approval(s) can never be shown`);

/* 5d. How long a treatment worked is hidden until the reader asks, and clearing hides it again. */
const app = read("js/app.js");
check(/times: false,\s+\/\/ show how long/.test(app) && /own: \[\], times: false,/.test(app), "how long treatments worked must be hidden at the start");
check(!/overall survival|median OS/i.test(read("js/approvals.js").replace(/\/\*[\s\S]*?\*\//g, "")), "approvals.js must not hold overall survival figures");

/* 5d2. No medicine is ever ticked for the family, and nothing is shared before they have seen the text. */
check(/const treatmentOn = \(a\) => Boolean\(state\.ticks\[a\.id\]\);/.test(app), "a medicine must go on the page only when the family ticks it");
check((app.match(/navigator\.share\(/g) || []).length === 1 && /navigator\.share\(\{ text \}\)/.test(app) && /const text = \$\("share-text"\)\.value;/.test(app), "only the text shown in the share window may be shared");
check(/CDSCO/.test(strings.en.fdaNote) && /CDSCO/.test(strings.hi.fdaNote), "the US list must say that India approves medicines separately");

/* 5e. The suggestion never skips a must-have. */
const mustIds = ref.doctorChecks.filter((c) => c.must).map((c) => c.id), allIds = ref.doctorChecks.map((c) => c.id);
check(mustIds.length === 2 && new Set(allIds).size === allIds.length, "doctorChecks: two must-haves and no repeated id");
const subsets = Array.from({ length: 2 ** allIds.length }, (_, n) => allIds.filter((_, i) => n >> i & 1));
for (const a of subsets) for (const b of [null, ...subsets]) {
  const r = engine.compareDoctors([{ name: "A", passed: a }, ...(b ? [{ name: "B", passed: b }] : [])], ref.doctorChecks);
  const best = r.best === "A" ? a : b;
  const ready = (list) => mustIds.every((id) => list.includes(id));
  check(["start", "must", "few", "tie", "clear"].includes(r.kind), `suggestion: unknown kind ${r.kind}`);
  if (["clear", "tie", "few"].includes(r.kind)) check(ready(best), "suggestion backs a doctor without the must-haves");
  if (r.kind === "clear") check(best.length > allIds.length / 2, "suggestion backs a doctor who meets half the checks or fewer");
  if (r.other) check(ready(r.other === "A" ? a : b), "second opinion suggested from a doctor without the must-haves");
  for (const lang of ref.languages) check(strings[lang].suggest[r.kind], `no ${lang} text for suggestion "${r.kind}"`);
}
for (const kind of Object.keys(strings.en.suggest)) check((strings.en.suggest[kind].match(/\{\w+\}/g) || []).sort().join() === (strings.hi.suggest[kind].match(/\{\w+\}/g) || []).sort().join(), `suggest.${kind}: placeholders differ between languages`);
for (const [key, text] of Object.entries(strings.en)) if (typeof text === "string") check((text.match(/\{\w+\}/g) || []).sort().join() === (strings.hi[key].match(/\{\w+\}/g) || []).sort().join(), `strings ${key}: placeholders differ between languages`);

/* 5g. Hospital-website doctors: complete, from official pages, and no stars kept. */
const officialHospital = /^https:\/\/(aiio\.asterhospitals\.in|www\.narayanahealth\.org|kmio\.karnataka\.gov\.in)\//;
for (const city of book.cities) {
  check(city.pins.every((p) => /^\d{3}$/.test(p)) && city.names.every((n) => n === n.toLowerCase()), `${city.id}: names in small letters and three-digit PIN starts`);
  check(officialHospital.test(city.alsoAsk.url), `${city.id}: alsoAsk is not an official page`);
  for (const [id, h] of Object.entries(city.hospitals)) check(h.name && officialHospital.test(h.page) && (!h.phone || /^\d{11}$/.test(h.phone)) && city.doctors.some((d) => d.at.includes(id)), `${id}: incomplete hospital`);
  check(new Set(city.doctors.map((d) => d.name)).size === city.doctors.length, `${city.id}: a doctor is listed twice`);
  for (const d of city.doctors) {
    check(/^(Prof\. )?Dr\. \S/.test(d.name) && d.at.length && d.at.every((id) => city.hospitals[id]), `${d.name}: name or hospital`);
    check(d.skills.length && d.skills.every((id) => ref.expertise[id]) && ref.posts[d.post], `${d.name}: unknown skill or post`);
    check(d.years === undefined || (d.years >= 1 && d.years <= 60), `${d.name}: unlikely years`);
    check(!("rating" in d) && !("reviews" in d) && !("review" in d), `${d.name}: Google does not allow keeping stars or reviews`);
  }
}

/* 5j. Hospitals by country: complete rows, no repeats, a sensible order, and no stray links. */
const knownCountry = new Intl.DisplayNames(["en"], { type: "region" });
for (const [country, rows] of Object.entries(hospitals.countries)) {
  check(knownCountry.of(country) !== country && rows.length >= 3, `hospitals ${country}: unknown country or fewer than three`);
  check(new Set(rows.map((r) => `${r[0]}|${r[1]}`)).size === rows.length, `hospitals ${country}: one is listed twice`);
  for (const [name, city, link, trials, papers, by] of rows) {
    check(name && city && !/ \((India|United States)\)/.test(name), `hospitals ${country}: name or city missing (${name})`);
    check(link === "" || /^https?:\/\/[\w.-]+\.[a-z]{2,}([/:?#]|$)/i.test(link), `${name}: odd link ${link}`);
    check(trials >= 1 && papers >= 0 && by.length <= hospitals.cancers.length && by.every((n) => n >= 0 && n <= trials), `${name}: trial numbers do not add up`);
  }
  for (const cancer of ["", ...hospitals.cancers, "child"]) {
    const ranked = engine.rankHospitals(hospitals, country, cancer);
    check(ranked.length === rows.length && ranked.every((h, i) => !i || ranked[i - 1].score >= h.score) && ranked.every((h) => h.score >= 0 && h.score <= 1), `hospitals ${country} ${cancer}: wrong order`);
    const best = ranked[0], most = Math.max(...ranked.map((h) => h.trials));
    check(best.trials >= most / 20, `hospitals ${country} ${cancer}: a hospital with hardly any trials comes first (${best.name})`);
  }
}
check(!/idclasamericas|kghvisakhapatnam|bjmc\.org/.test(read("js/hospitals.js")), "hospitals.js: links to a website that was taken over by strangers");
check(hospitals.cancers.every((id) => id in engine.CANCER_WORDS), "hospitals.js: unknown type of cancer");
check(engine.rankHospitals(hospitals, "IN", "")[0].city === "Mumbai" && !engine.rankHospitals(hospitals, "NP", "").length, "hospitals: India or a country without a list");
check(hospitals.countries.IN.every((r) => r[6] > 6 && r[6] < 37 && r[7] > 68 && r[7] < 98), "hospitals: a position outside India");
for (const [name, pin, lat, lng] of [["Jaipur", "", 26.9, 75.8], ["bangalore", "560077", 13, 77.6], ["जयपुर", "", 26.9, 75.8], ["A small village", "480551", 22.1, 79.2], ["Aurangabad", "824101", 24.7, 84.4]]) {
  const found = engine.findPlace(towns, name, pin);
  check(found && Math.abs(found.lat - lat) < 0.7 && Math.abs(found.lng - lng) < 0.7, `distance: ${name} ${pin} is in the wrong place`);
}
check(engine.findPlace(towns, "Nowhere at all", "") === null, "distance: an unknown place must stay unknown");
check(Math.abs(engine.kmBetween({ lat: 19.07, lng: 72.88 }, { lat: 28.65, lng: 77.23 }) - 1153) < 15, "distance: Mumbai to Delhi is wrong");

/* 5h. Reading a Google listing: person or not, no praise in the name, right expertise. */
const listing = (name, extra = {}) => engine.readDoctor({ name, type: "Doctor", address: "12, Sample Hospital, Main Road", rating: 4.8, reviews: 20, ...extra });
for (const [text, want] of [
  ["Dr A Example - Best Head and Neck Cancer Surgeon in Town", ["Dr A Example", "headneck,surgical"]], ["Dr. B Example - Radiation Oncologist", ["Dr. B Example", "radiation"]],
  ["Dr C Example -Medical Oncologist, City Hospital", ["Dr C Example", "medical"]], ["Big Cancer Hospital | Dr. D Example (Oncologist) 25+ years", ["Dr. D Example", "general"]],
  ["Dr E Example Senior Breast Cancer Specialist", ["Dr E Example", "breast"]], ["Dr. F Example Onco Surgeon", ["Dr. F Example", "surgical"]]
]) { const d = listing(text); check(d && d.name === want[0] && d.skills.join() === want[1], `listing read wrongly: ${text} -> ${d && `${d.name} / ${d.skills}`}`); }
for (const text of ["Dr Example’s Cancer Centre", "Big Cancer Hospital", "Dr G Example - Pathology Lab", "Dr H Example Ayurveda Cancer Clinic", "Dr I Example, Dentist"]) check(listing(text) === null, `not a cancer doctor, but listed: ${text}`);
check(listing("Big Cancer Hospital | Dr. D Example (Oncologist) 25+ years").years === 25 && listing("Big Cancer Hospital | Dr. D Example (Oncologist)").hospitals[0].name === "Big Cancer Hospital", "years or hospital not read from the listing");

/* 5i. The top five, for every cancer: right field, medicine seats, stars after fit, unknown years never punished. */
const finderCancers = ["", ...ref.cancers, ...ref.moreCancers].map((c) => c.id || "");
check(finderCancers.slice(1).sort().join() === Object.keys(engine.CANCER_WORDS).sort().join(), "finder cancers and search words differ");
const near = { place: "Bangalore", pin: "560077", country: "IN" };
check(engine.knownCity(book, near) && engine.knownCity(book, { place: "Thanisandra", pin: "560077", country: "IN" }) && engine.knownCity(book, { place: "बेंगलुरु", pin: "", country: "IN" }), "Bengaluru not recognised");
check(!engine.knownCity(book, { place: "Pune", pin: "411001", country: "IN" }) && !engine.knownCity(book, { place: "Bangalore", pin: "", country: "US" }), "another city treated as Bengaluru");
for (const cancer of finderCancers) {
  const { top, more } = engine.topDoctors(engine.joinDoctors([], engine.knownCity(book, near)), cancer);
  check(top.length >= (cancer === "child" ? 2 : 5) && top.length <= 5, `${cancer || "any"}: ${top.length} doctors at the top`);
  check(cancer === "child" || !top.some((d) => d.skills.join() === "children"), `${cancer || "any"}: a children's doctor for an adult`);
  if (!["blood", "child"].includes(cancer)) check(top.filter((d) => d.skills.includes("medical")).length >= 2, `${cancer || "any"}: fewer than two medical oncologists`);
  const field = { breast: "breast", ovarian: "gynae", endometrial: "gynae", cervical: "gynae", headneck: "headneck", thyroid: "headneck", lung: "lung", colorectal: "gi", stomach: "gi", pancreatic: "gi", liver: "gi", prostate: "uro", bladder: "uro" }[cancer];
  if (!["blood", "child"].includes(cancer)) check(!top.some((d) => ["breast", "gynae", "headneck"].some((id) => d.skills.includes(id)) && !d.skills.includes(field)), `${cancer || "any"}: a specialist in another cancer in the top five`);
  if (cancer === "lung") check(![...top, ...more].some((d) => ["gynae", "headneck", "blood"].includes(d.skills.join())), "lung: a doctor from another field");
  if (cancer === "child") check([...top, ...more].every((d) => d.skills.includes("children")), "child: not a children's cancer doctor");
}
const person = (name, skills, extra = {}) => ({ name, skills, hospitals: [], ...extra });
const order = (list, cancer) => engine.topDoctors(list, cancer).top.map((d) => d.name).join();
check(order([person("Dr A", ["surgical"], { rating: 5, reviews: 900 }), person("Dr B", ["breast"], { rating: 4.1, reviews: 50 })], "breast") === "Dr B,Dr A", "stars must not beat the right field");
check(order([person("Dr A", ["breast"], { rating: 5, reviews: 1 }), person("Dr B", ["breast"], { rating: 4.7, reviews: 300 })], "breast") === "Dr B,Dr A", "one review must not beat hundreds");
check(order([person("Dr A", ["breast"], { years: 5, post: "associate" }), person("Dr B", ["breast"], { post: "head" })], "breast") === "Dr B,Dr A", "a stated 5 years must not beat a head of department");
check(order([person("Dr A", ["breast"], { rating: 2, reviews: 200 }), person("Dr B", ["breast"])], "breast") === "Dr B,Dr A", "poor stars must not beat no stars");
const joined = engine.joinDoctors([listing("Dr C N Patil - Best Medical Oncologist"), listing("Dr C N Patil - Best Medical Oncologist")], engine.knownCity(book, near));
check(joined.length === book.cities[0].doctors.length && joined[0].reviews === 20 && joined[0].years === 20 && joined[0].hospitals.length === 3, "the same doctor from Google and from the hospital must become one");

/* 5f. The server function: right question to Google, nothing extra, refuses anything odd. */
const { onRequestPost } = await import("../functions/api/oncologists.js");
const home = "https://site.example";
let sent = null;
const google = (answer) => { globalThis.fetch = async (url, options) => { sent = { url, options }; if (answer instanceof Error) throw answer; return answer; }; };
const ask = async (body, { env = { GOOGLE_PLACES_KEY: "test-key" }, origin = home } = {}) => {
  sent = null;
  const answer = await onRequestPost({ env, request: new Request(`${home}/api/oncologists`, { method: "POST", headers: origin ? { Origin: origin } : {}, body: typeof body === "string" ? body : JSON.stringify(body) }) });
  return { status: answer.status, text: await answer.text(), store: answer.headers.get("Cache-Control") };
};
const good = { what: "doctor", cancer: "breast", place: "Chhindwara", pin: "480001", country: "IN" };
google(Response.json({ places: [{ id: "x", displayName: { text: "Test Cancer Hospital" }, rating: 4.5, userRatingCount: 10, reviews: [{ rating: 5, text: { text: "Kind and clear." }, relativePublishTimeDescription: "a month ago", authorAttribution: { displayName: "A Reader" } }, { text: { text: "Second" } }] }, { id: "y", businessStatus: "CLOSED_PERMANENTLY", displayName: { text: "Closed" } }] }));
let got = await ask({ ...good, picks: { egfr: "found" }, own: "secret question" });
check(JSON.parse(got.text).places[0].review.text === "Kind and clear." && /places\.reviews/.test(sent.options.headers["X-Goog-FieldMask"]), "function: top review missing");
check(got.status === 200 && JSON.parse(got.text).places.length === 1 && got.store === "no-store", "function: wrong answer for a normal question");
check(JSON.parse(sent.options.body).textQuery === engine.placeQuery({ ...good, country: "India" }), "function and page ask Google different questions");
check(!/egfr|secret/.test(sent.options.body + sent.url), "function: passes report choices on to Google");
for (const cancer of finderCancers) { google(Response.json({})); await ask({ ...good, cancer }); check(JSON.parse(sent.options.body).textQuery === engine.placeQuery({ ...good, cancer, country: "India" }), `function and page ask Google different questions about ${cancer || "any cancer"}`); }
await ask({ ...good, what: "hospital" }); check(JSON.parse(sent.options.body).textQuery.startsWith("cancer hospital near") && !/reviews/.test(sent.options.headers["X-Goog-FieldMask"]), "function: a hospital search needs no cancer type and no reviews");
check(!got.text.includes("test-key"), "function: shows the Google key");
for (const [name, body] of Object.entries({ "no place": { ...good, place: "" }, "long place": { ...good, place: "a".repeat(81) }, "odd letters": { ...good, place: "x<script>" }, "odd country": { ...good, country: "India" }, "odd what": { ...good, what: "toString" }, "odd cancer": { ...good, cancer: "constructor" }, "free text as cancer": { ...good, cancer: "EGFR lung" }, "not JSON": "{", "null": "null", "huge": { ...good, extra: "a".repeat(2000) } })) {
  check((await ask(body)).status === 400 && !sent, `function: accepts ${name}`);
}
for (const name of ["छिंदवाड़ा", "St. John's", "Tiruchirappalli (Trichy)", "ಮೈಸೂರು"]) { google(Response.json({})); check((await ask({ ...good, place: name, pin: "" })).status === 200, `function: refuses the place "${name}"`); }
check((await ask(good, { env: {} })).status === 501 && !sent, "function: without a key it must answer 501 and not call Google");
check((await ask(good, { origin: "https://other.example" })).status === 403 && (await ask(good, { origin: null })).status === 403 && !sent, "function: answers other sites");
google(new Response("no", { status: 403 })); check((await ask(good)).status === 502, "function: a refusal from Google must become 502");
google(new Error("offline")); check((await ask(good)).status === 502, "function: a lost connection must become 502");

/* 6. Only finder.js can send anything, it never sees the report choices, and nothing is saved. */
const bare = (file) => read(file).replace(/\/\*[\s\S]*?\*\//g, "");
const finder = bare("js/finder.js");
check((finder.match(/fetch\(/g) || []).length === 1 && finder.includes('fetch("/api/oncologists"') && finder.includes("JSON.stringify(asked)"), "finder.js: may only send the place, to this site");
check(!/\bstate\b|picks|\$\("(?:cancer|markers|own|questions)"\)/.test(finder), "finder.js touches the report choices");
check(/RQ_FINDER\(\{ el, \$, t, tr, put, lang: \(\) => state\.lang, ref, engine, book: window\.RQ_DOCTORS, hospitals: window\.RQ_HOSPITALS, towns: window\.RQ_TOWNS, shortSources, sourceLink, longDate \}\)/.test(app), "app.js gives the finder more than it needs");
check((app.match(/finder\.\w+\([^)]*\)/g) || []).every((call) => ["finder.drawFixed()", "finder.reset()", "finder.suggest(state.cancer)"].includes(call)), "app.js tells the finder more than the type of cancer");
let depth = 0, broken = false;
for (const line of bare("styles.css").split("\n")) { if (depth > 0 && /^@media/.test(line)) broken = true; depth += (line.match(/{/g) || []).length - (line.match(/}/g) || []).length; if (depth < 0) broken = true; }
check(!broken && depth === 0, "styles.css: a bracket is missing, so later rules are ignored");
for (const file of ["index.html", "styles.css"]) check(!/data:/.test(read(file)), `${file}: pictures inside the file are blocked by the security rule`);
const googlePages = [...finder.matchAll(/https?:\/\/[^\s"'`$?]+/g)].map((m) => m[0]);
for (const url of googlePages) check(/^https:\/\/(www\.google\.com\/maps|policies\.google\.com\/|rankings\.newsweek\.com\/)/.test(url), `finder.js: unexpected address ${url}`);
const code = ["js/reference.js", "js/terms.js", "js/situations.js", "js/approvals.js", "js/doctors.js", "js/strings.js", "js/engine.js", "js/app.js", "js/guide-text.js", "js/guide.js", "js/tribute.js", "js/hospitals.js", "js/towns.js", "js/visit.js", "index.html"].map(bare).join("\n") + finder.replace('fetch("/api/oncologists"', "");
for (const word of ["fetch(", "XMLHttpRequest", "WebSocket", "EventSource", "sendBeacon", "localStorage", "sessionStorage", "indexedDB", "document.cookie", "innerHTML", "insertAdjacentHTML", "eval("]) check(!code.includes(word), `site code uses ${word}`);
check(!/(?:src|href)="(?:https?:)?\/\//.test(read("index.html")), "index.html loads something from another site");
check(!/url\((?:"|')?https?:|@import/.test(read("styles.css")), "styles.css loads something from another site");
const worker = bare("sw.js");
check(/url\.origin !== location\.origin/.test(worker) && /startsWith\("\/api\/"\)/.test(worker) && !/https?:/.test(worker), "sw.js: may only keep this site's own files, never the answers from Google");
for (const file of [...worker.matchAll(/"([\w./-]+\.(?:js|css|html|svg|woff2|webmanifest|png))"/g)].map((m) => m[1])) check(existsSync(path.join(site, file)), `sw.js keeps a file that does not exist: ${file}`);
for (const [, file] of read("index.html").matchAll(/(?:src|href)="([\w./-]+\.\w+)"/g)) check(existsSync(path.join(site, file)) && (worker.includes(`"${file}"`) || file === "sw.js"), `${file}: missing, or not kept for use without internet`);
const rule = read("_headers").match(/Content-Security-Policy: (.*)/)[1];
check(/default-src 'none'/.test(rule) && /connect-src 'self';/.test(rule) && /frame-src https:\/\/www\.google\.com;/.test(rule) && /img-src 'self' https:\/\/lh3\.googleusercontent\.com;/.test(rule) && !/\*|unsafe/.test(rule), "_headers allows more than this site and the Google map");

if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ${[...new Set(problems)].slice(0, 40).join("\n- ")}`);
  process.exit(1);
}
console.log(`All good: ${approvals.list.length} approvals, ${checks.toLocaleString("en")} checks, ${lists.toLocaleString("en")} question lists, ${Object.values(hospitals.countries).flat().length} hospitals in ${Object.keys(hospitals.countries).length} countries, ${ref.markers.length} markers, ${words.list.length} report words, ${situations.list.length} situations, ${ref.cancers.length} cancer types, ${ref.languages.length} languages.`);
if (!ref.clinicianReview.done) console.log("Reminder: no clinician has reviewed guide-text.js, reference.js, terms.js, situations.js or approvals.js yet.");
