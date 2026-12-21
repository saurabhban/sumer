/*
  Sumer: turns the chosen findings into a question list.
  Pure functions: no page access, no network, no storage. tests/check.mjs runs
  the same code over every combination.
*/
(function (root) {
  "use strict";

  function joinNames(names, joinWord) {
    if (names.length < 2) return names.join("");
    return names.slice(0, -1).join(", ") + joinWord + names[names.length - 1];
  }

  // Fill {m} and {cancer} in every language at once, so a question carries all its translations.
  function fill(ref, text, markers, cancer) {
    const out = {};
    for (const lang of ref.languages) {
      out[lang] = text[lang]
        .replaceAll("{m}", joinNames(markers.map((k) => k.label), ref.joinWord[lang]))
        .replaceAll("{cancer}", cancer ? cancer.inline[lang] : "");
    }
    return out;
  }

  function isListed(marker, cancerId) {
    return marker.cancers === "any" || marker.cancers.includes(cancerId);
  }

  // Markers named for this cancer come first, then those tested in any cancer.
  function orderMarkers(ref, cancerId) {
    if (!ref.cancers.some((c) => c.id === cancerId)) return { often: [], others: ref.markers };
    const named = ref.markers.filter((k) => k.cancers !== "any" && k.cancers.includes(cancerId));
    const any = ref.markers.filter((k) => k.cancers === "any");
    return {
      often: named.concat(any),
      others: ref.markers.filter((k) => !named.includes(k) && !any.includes(k))
    };
  }

  function resultLabel(ref, marker, result) {
    return (marker.resultLabels && marker.resultLabels[result]) || ref.resultLabels[result];
  }

  // The words picked from terms.js, in the order of that file.
  function pickedTerms(more, state) {
    const chosen = state.terms || {};
    return more.terms ? more.terms.list.filter((w) => chosen[w.id]) : [];
  }

  // Questions for where the family is now, and one about the words they picked.
  function situationQuestions(ref, state, more, cancer, picked) {
    const item = more.situations && state.situation ? more.situations.list.find((s) => s.id === state.situation) : null;
    if (!item) return null;
    const questions = item.ask.map((q, i) => ({ id: `sit-${item.id}-${i}`, on: true, text: fill(ref, q, [], cancer) }));
    const words = picked.map((p) => p.marker).concat(pickedTerms(more, state).map((w) => ({ label: w.name.en })));
    if (words.length && item.about) questions.push({ id: `sit-${item.id}-about`, on: true, text: fill(ref, item.about, words, cancer) });
    return { item, questions };
  }

  /*
    state: { cancer: string, picks: { markerId: resultId }, situation?: string, terms?: { termId: true } }
    more:  { terms: RQ_TERMS, situations: RQ_SITUATIONS }, both optional
    returns { first, groups, words, situation, lines, family, practical }, each question { id, on, tag, text: {lang: string} }
    With no situation and no words, the list is exactly what it was before those existed.
  */
  function buildQuestions(ref, state, more = {}) {
    const cancer = ref.cancers.find((c) => c.id === state.cancer) || null;
    const picked = ref.markers
      .filter((k) => state.picks[k.id])
      .map((marker) => ({ marker, result: state.picks[marker.id] }));
    const situation = situationQuestions(ref, state, more, cancer, picked);
    const words = pickedTerms(more, state).map((term) => ({
      term,
      questions: term.ask.map((q, i) => ({ id: `term-${term.id}-${i}`, on: true, text: fill(ref, q, [], cancer) }))
    }));

    const markersWith = (test) => picked.filter(test).map((p) => p.marker);
    const present = (p) => p.result === "found" || p.result === "low";

    const unsure = markersWith((p) => p.result === "unsure");
    const targeted = markersWith((p) => present(p) && p.marker.route === "targeted");
    const immune = markersWith((p) => present(p) && p.marker.route === "immune");
    const inherited = markersWith((p) => p.result === "found" && p.marker.inherit);

    const first = [];
    const addFirst = (id, text, markers = []) => first.push({ id: "first-" + id, on: true, text: fill(ref, text, markers, cancer) });
    const addFor = (id, markers) => {
      if (markers.length) addFirst(id, ref.firstAsk[id][markers.length > 1 ? "many" : "one"], markers);
    };

    if (!picked.length) {
      addFirst("nothingPicked", ref.firstAsk.nothingPicked);
    }
    addFor("targeted", targeted);
    addFor("immune", immune);
    addFor("inherited", inherited);
    addFor("unsure", unsure);
    if (!targeted.length && !immune.length) addFirst("whichTherapy", ref.firstAsk.whichTherapy);

    // Keep the opening list short: with 4 or more already, this one moves to the last section.
    const togetherFirst = first.length < 4;
    if (togetherFirst) addFirst("together", ref.firstAsk.together);
    addFirst("trials", ref.firstAsk.trials);

    const groups = picked.map(({ marker, result }) => {
      const list = ((marker.ask && marker.ask[result]) || ref.generalAsk[result] || []).slice();
      if (cancer && present({ result }) && !isListed(marker, cancer.id)) list.push(ref.unlistedAsk);
      return {
        marker,
        result,
        label: resultLabel(ref, marker, result),
        questions: list.map((q, i) => ({ id: `${marker.id}-${result}-${i}`, on: true, text: fill(ref, q, [marker], cancer) }))
      };
    });

    const plain = (prefix) => (q) => ({ id: `${prefix}-${q.id}`, on: q.on, tag: q.tag, text: fill(ref, q, [], cancer) });
    const lines = ref.linesAsk.map(plain("lines"));
    const family = ref.familyAsk.filter((q) => !(q.unlessInherited && inherited.length)).map(plain("family"));
    const practical = ref.practicalAsk.map(plain("practical"));
    if (!togetherFirst) practical.unshift({ id: "practical-together", on: true, text: fill(ref, ref.firstAsk.together, [], cancer) });

    // With a situation picked, its questions come first. The opening questions about
    // gene results stay only when gene results were picked.
    const opening = situation && !picked.length ? [] : first;
    const seen = new Set();
    const once = (list) => list.filter((q) => !seen.has(q.text.en) && seen.add(q.text.en));
    if (situation) situation.questions = once(situation.questions);
    const keptFirst = once(opening);
    for (const g of groups) g.questions = once(g.questions);
    for (const w of words) w.questions = once(w.questions);

    return { cancer, first: keptFirst, groups, words, situation, lines: once(lines), family: once(family), practical: once(practical) };
  }

  // Words to type into a trial register, in English: one line per marker that was found.
  function trialSearches(ref, state) {
    const cancer = ref.cancers.find((c) => c.id === state.cancer);
    if (!cancer) return [];
    const found = ref.markers.filter((k) => ["found", "low"].includes(state.picks[k.id]));
    return found.length ? found.map((k) => `${cancer.inline.en} ${k.search || k.label}`) : [cancer.inline.en];
  }

  /*
    Approvals that fit the chosen cancer and results. An entry shows only if its
    marker result was picked, and never if a found marker rules it out.
    Returns { byLine: {1: [], 2: [], 3: [], 0: []}, unmatched: [markers found with no entry] }
  */
  function matchApprovals(ref, approvals, state) {
    const known = ref.cancers.some((c) => c.id === state.cancer);
    const found = (id) => ["found", "low"].includes(state.picks[id]);
    const fits = (a) =>
      (a.cancer === "any" ? !(a.except || []).includes(state.cancer) : a.cancer === state.cancer) &&
      (a.marker === "" ? known : (a.results || ["found"]).includes(state.picks[a.marker])) &&
      !(a.hideIf || []).some((id) => state.picks[id] === "found");
    const byLine = { 1: [], 2: [], 3: [], 0: [] };
    const matched = new Set();
    approvals.list.forEach((a, i) => {
      if (!fits(a)) return;
      byLine[a.line].push({ ...a, id: `fda-${i}` });
      matched.add(a.marker);
    });
    // Marker matches first, then treatments that need no marker.
    for (const line of Object.keys(byLine)) byLine[line].sort((a, b) => (a.marker === "") - (b.marker === ""));
    return { byLine, unmatched: ref.markers.filter((k) => found(k.id) && !matched.has(k.id)) };
  }

  /* ---------- finding a doctor ---------- */

  // Words sent to Google. functions/api/oncologists.js has the same list.
  const CANCER_WORDS = {
    lung: "lung cancer", breast: "breast cancer", colorectal: "colorectal cancer", stomach: "stomach cancer", ovarian: "ovarian cancer",
    endometrial: "uterine cancer", cervical: "cervical cancer", prostate: "prostate cancer", pancreatic: "pancreatic cancer",
    headneck: "head and neck cancer", thyroid: "thyroid cancer", bladder: "bladder cancer", liver: "liver cancer", melanoma: "melanoma skin cancer",
    blood: "blood cancer", child: "childhood cancer"
  };
  const lookFor = (what, cancer) => (what === "hospital" ? "cancer hospital" : cancer ? `${CANCER_WORDS[cancer]} oncologist` : "medical oncologist");
  const placeQuery = ({ what, cancer, place, pin, country }) => `${lookFor(what, cancer)} near ${[place, pin].filter(Boolean).join(" ")}, ${country}`;

  // Google mixes labs, general hospitals and other clinics into a search for an
  // oncologist, often with more stars. Keep only listings that say cancer care.
  const SAYS_CANCER = /cancer|onco|tumou?r/i;
  const OTHER_MEDICINE = /ayurved|hom(?:o)?eopath|naturopath|\bunani\b|\bsiddha\b|herbal/i;
  const LAB_OR_SHOP = /patholog|diagnostic|\blabs?\b|laborator|pharmac|chemist|medical store/i;
  const TREATS = /hospital|oncolog|treatment|clinic/i;
  const isCancerCare = (p) => {
    const text = `${p.name} ${p.type}`;
    return SAYS_CANCER.test(text) && !OTHER_MEDICINE.test(text) && (!LAB_OR_SHOP.test(text) || TREATS.test(text));
  };

  // Stars, pulled towards 4.0 when there are few reviews, so that one happy
  // visitor cannot outrank hundreds. No reviews counts as 4.0.
  const fairStars = (p) => ((p.rating || 0) * (p.reviews || 0) + 4 * 20) / ((p.reviews || 0) + 20);

  /* ---------- hospitals of one country ---------- */

  /*
    Order: half from cancer trials running there, half from cancer research
    published there, each compared with the leader in that country. The square
    root keeps one very large centre from flattening the rest. With a type of
    cancer, its own trials count for up to half of the score, and for less where
    there are few: one trial must not lift a small hospital over a large centre.
  */
  function rankHospitals(book, country, cancer) {
    const at = book.cancers.indexOf(cancer);
    const rows = (book.countries[country] || []).map(([name, city, site, trials, papers, by, lat, lng]) => (
      { name, city, site, trials, papers, own: at < 0 ? 0 : by[at] || 0, lat, lng }));
    const most = (key) => Math.max(1, ...rows.map((r) => r[key]));
    const top = { trials: most("trials"), papers: most("papers"), own: most("own") };
    const share = (r, key) => Math.sqrt(r[key] / top[key]);
    const weight = rows.some((r) => r.own > 0) ? Math.min(0.5, top.own / 40) : 0;
    for (const r of rows) {
      r.score = (1 - weight) * (share(r, "trials") + share(r, "papers")) / 2 + weight * share(r, "own");
    }
    return rows.sort((a, b) => b.score - a.score || b.trials - a.trials || a.name.localeCompare(b.name));
  }

  // Where a typed place is, from the list in towns.js. The PIN code decides between
  // towns of the same name, and stands in for a village that is not in the list.
  const plain = (text) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  let index = null;
  function findPlace(book, place, pin) {
    if (!index) {
      index = new Map();
      for (const entry of book.towns.split(";")) {
        const [names, lat, lng] = entry.split(",");
        for (const name of names.split("|")) index.set(plain(name), [...(index.get(plain(name)) || []), { lat: Number(lat), lng: Number(lng) }]);
      }
    }
    const area = /^\d{6}$/.test(pin) && book.pins.split(";").map((p) => p.split(",")).find((p) => p[0] === pin.slice(0, 3));
    const near = area ? { lat: Number(area[1]), lng: Number(area[2]) } : null;
    const same = index.get(plain(place)) || [];
    if (!near || !same.length) return same[0] || near;   // the biggest town comes first
    const closest = same.reduce((a, b) => (kmBetween(b, near) < kmBetween(a, near) ? b : a));
    return kmBetween(closest, near) < 150 ? closest : near;
  }

  function kmBetween(a, b) {
    const rad = Math.PI / 180, half = (x) => Math.sin(x * rad / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(half(b.lat - a.lat) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * half(b.lng - a.lng)));
  }

  /* ---------- top five doctors for one cancer in one place ---------- */

  // What a listing says about the doctor. Praise such as "best" is ignored.
  const SKILL_WORDS = {
    children: /p(?:a)?ediatric|child/i, blood: /ha?emat|blood|leuk|lymphom|bone marrow|\bbmt\b/i, breast: /breast/i, gynae: /gyna?ec|ovar|cervi|uter/i,
    headneck: /head\s*(?:and|&|n)?\s*neck|\boral\b|mouth|thyroid|\bent\b/i, lung: /lung|thoracic/i, gi: /gastro|\bgi\b|colorectal|colon|liver|hepat|pancrea|stomach/i,
    uro: /\buro|prostat|bladder|kidney/i, radiation: /radiation|radiother/i, surgical: /surg|robotic/i, medical: /medical onco|chemother|immunother|targeted therap/i
  };
  const readSkills = (text) => {
    const found = Object.keys(SKILL_WORDS).filter((id) => SKILL_WORDS[id].test(text));
    return found.length ? found : ["general"];
  };

  const PLACE_WORDS = /hospital|cent(?:er|re)\b|clinic|institute|medical college|nursing home/i;
  const NOT_NAME = /\s+(?:best|top|leading|senior|consultant|chief|cancer|onco|medical|surgical|radiation|breast|head|gyna?ec|p(?:a)?ediatric|ha?emat|uro|robotic|chemo|specialist|doctor|clinic|hospital|in\s)/i;

  // Turns one Google listing into a doctor, or null when it is not a person.
  function readDoctor(p) {
    if (!isCancerCare(p)) return null;
    const parts = p.name.split(/\s+[-–—:]+\s*|\s*[|,(•\/]\s*|[-–—:]\s+/).map((s) => s.replace(/[)\s]+$/, "").trim()).filter(Boolean);
    const own = parts.find((s) => /^(?:prof\.?\s*)?dr\b\.?/i.test(s) && !/\bdr\.?\s+[\w. ]+[’']s\b/i.test(s));
    if (!own) return null;
    const cut = own.search(NOT_NAME);
    const name = (cut > 4 ? own.slice(0, cut) : own).slice(0, 60).trim();
    if (name.replace(/^(?:prof\.?\s*)?dr\.?/i, "").trim().length < 3) return null;
    const hospital = parts.find((s) => s !== own && PLACE_WORDS.test(s)) || (p.address || "").split(",").map((s) => s.trim()).find((s) => PLACE_WORDS.test(s) && !/^(?:near|opp|behind|beside)/i.test(s));
    const years = p.name.match(/(\d{1,2})\s*\+?\s*(?:years|yrs)/i);
    return { name, skills: readSkills(`${p.name} ${p.type}`), years: years ? Number(years[1]) : undefined, hospitals: hospital ? [{ name: hospital }] : [], address: p.address, rating: p.rating, reviews: p.reviews, review: p.review, link: p.link, live: true };
  }

  const nameKey = (name) => name.toLowerCase().replace(/\b(?:prof|dr)\b\.?/g, "").replace(/[^\p{L}\p{M}]/gu, "");

  // The city block that covers a place, by name or by the start of the PIN code.
  function knownCity(book, { place, pin, country }) {
    const said = place.toLowerCase();
    return book.cities.find((c) => c.country === country && (c.names.some((n) => said.includes(n)) || c.pins.some((p) => /^\d{6}$/.test(pin) && pin.startsWith(p))));
  }

  // Live Google doctors and hospital-website doctors as one list, each person once.
  function joinDoctors(live, city) {
    const known = city ? city.doctors.map((d) => ({ ...d, hospitals: d.at.map((id) => city.hospitals[id]) })) : [];
    const out = [];
    for (const d of live) if (!out.some((o) => nameKey(o.name) === nameKey(d.name))) out.push({ ...d });
    for (const d of known) {
      const same = out.find((o) => nameKey(o.name) === nameKey(d.name));
      if (same) Object.assign(same, { name: d.name, skills: d.skills, post: d.post, years: d.years || same.years, training: d.training, hospitals: d.hospitals });
      else out.push(d);
    }
    return out;
  }

  const FOCUS = {
    breast: "breast", ovarian: "gynae", endometrial: "gynae", cervical: "gynae", headneck: "headneck", thyroid: "headneck", lung: "lung",
    colorectal: "gi", stomach: "gi", pancreatic: "gi", liver: "gi", prostate: "uro", bladder: "uro", blood: "blood", child: "children"
  };

  // 3 names this cancer as a focus, 2 medical oncologist, 1 surgeon, radiation or
  // general cancer doctor, 0.5 the same but with another cancer as their focus,
  // 0 works on something else (left out).
  const FIELDS = [...new Set(Object.values(FOCUS))];
  function fit(d, cancer) {
    const has = (id) => d.skills.includes(id);
    if (has(FOCUS[cancer])) return 3;
    if (cancer === "child") return 0;
    if (has("medical")) return 2;
    if (cancer === "blood") return 0;
    if (has("surgical") || has("radiation") || has("general")) return d.skills.some((id) => FIELDS.includes(id)) ? 0.5 : 1;
    return !cancer && d.skills.some((id) => id !== "children") ? 0.5 : 0;
  }

  /*
    The five to see first. Order: fit, then fair stars, then the post the hospital
    gives them, then years of experience from 10 up, then name. An unknown post
    counts as consultant. Unknown years never push anyone down. Two of the five are medical oncologists when there
    are any, because a molecular report is mostly about medicines.
    Returns { top, more, focus: does anyone name this cancer as a focus }
  */
  const TOP = 5, MEDICINE_SEATS = 2;
  const RANK = { head: 3, advisor: 2, senior: 2, consultant: 1, associate: 0 };
  const rank = (d) => RANK[d.post] ?? 1;
  const longYears = (d) => (d.years >= 10 ? d.years : 0);
  function topDoctors(doctors, cancer) {
    const order = doctors.map((d) => ({ ...d, fit: fit(d, cancer) })).filter((d) => d.fit > 0)
      .sort((a, b) => b.fit - a.fit || fairStars(b) - fairStars(a) || rank(b) - rank(a) || longYears(b) - longYears(a) || nameKey(a.name).localeCompare(nameKey(b.name)));
    const medical = order.filter((d) => d.skills.includes("medical"));
    const seats = cancer === "blood" || cancer === "child" ? [] : medical.slice(0, MEDICINE_SEATS);
    const picked = new Set(seats);
    for (const d of order) if (picked.size < TOP) picked.add(d);
    return { top: order.filter((d) => picked.has(d)), more: order.filter((d) => !picked.has(d)), focus: !FOCUS[cancer] || order.some((d) => d.fit === 3) };
  }

  /*
    Turns the family's ticks into one suggestion. Must-have checks count first.
    people: [{ name, passed: [check ids] }]
    kind: start (nothing ticked), must (a must-have is missing), few (half the
    checks or fewer), tie, clear
  */
  function compareDoctors(people, checks) {
    const must = checks.filter((c) => c.must);
    const has = (p, list) => list.filter((c) => p.passed.includes(c.id)).length;
    const sorted = [...people].sort((a, b) => has(b, must) - has(a, must) || has(b, checks) - has(a, checks));
    const [top, next] = sorted;
    const count = top ? has(top, checks) : 0;
    const out = (kind, extra = {}) => ({ kind, best: top?.name, other: undefined, count, missing: [], ...extra });
    if (!count) return out("start");
    const missing = must.filter((c) => !top.passed.includes(c.id));
    if (missing.length) return out("must", { missing });
    if (count * 2 <= checks.length) return out("few");
    const ready = next && has(next, must) === must.length ? next.name : undefined;
    if (ready && has(next, checks) === count) return out("tie", { other: ready });
    return out("clear", { other: ready });
  }

  root.RQ_ENGINE = { buildQuestions, matchApprovals, trialSearches, orderMarkers, resultLabel, isListed, CANCER_WORDS, placeQuery, rankHospitals, findPlace, kmBetween, readDoctor, knownCity, joinDoctors, topDoctors, compareDoctors };
})(typeof window !== "undefined" ? window : globalThis);
