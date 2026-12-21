/*
  Sumer: the oncologist finder, a page of its own.

  This is the only file that can send anything. It sends what the reader fills in
  on the finder form (place, type of cancer), and only after they press the button.
  The hospitals (hospitals.js), the distances (towns.js) and the doctors we already
  know (doctors.js) are on the page itself and need no network.
  Where it goes:
  - to Google Maps, as the address of the map frame and of the "Open" link
  - to /api/oncologists on this site (functions/api/oncologists.js), which asks
    Google for places with ratings, if a Google key has been set up there
  It is told the type of cancer picked on the question page, to fill in its own
  form. It is never given the mutations or questions, so it cannot send them.
*/
(function (root) {
  "use strict";

  // Optional. With a key from Google (Maps Embed API, limited to your site) the
  // map uses Google's official address. Without one it uses the older address
  // that needs no key, which Google does not document and could switch off.
  const MAPS_EMBED_KEY = "";

  const COUNTRIES = ("AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ " +
    "DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ " +
    "LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW " +
    "SA SB SC SD SE SG SH SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW").split(" ");
  const countryName = (code, lang) => new Intl.DisplayNames([lang], { type: "region" }).of(code);

  const LAST = ["surgical", "radiation"];   // shown after the cancer a doctor focuses on
  const HOSPITALS_SHOWN = 10;
  const MOST_COMPARED = 3;
  const LONGEST_WAIT = 8000;   // milliseconds to wait for Google

  root.RQ_FINDER = function ({ el, $, t, tr, put, lang, ref, engine, book, hospitals, towns, shortSources, sourceLink, longDate }) {
    let asked = null;       // { what, cancer, place, pin, country }
    let list = "";          // "", "busy", "off", "error" or "done"
    let view = null;        // the search the doctors list is about, same shape as `asked`
    let found = null;       // the doctors in it: { top, more, focus, live, city }, or null
    let showMore = false;
    let shown = "hospitals"; // which of the two lists is open: "hospitals" or "doctors"
    let nearFirst = false;  // hospitals: nearest first instead of best supported first
    let allHospitals = false;
    let shownHospitals = new Set();
    let mapBlocked = false;
    let turn = 0;           // ignores a slow answer to an older search
    let names = [];         // shortlist, up to three
    let ticks = {};         // "check id|name" -> true
    let said = "";
    let ownCancer = false;  // true once the reader chooses a cancer on this page

    const outside = (href, text, id) => el("a", { href, target: "_blank", rel: "noopener noreferrer", title: t("openNew"), ...(id ? { id } : {}) }, text);

    /* ---------- where Google gets the place ---------- */

    const query = () => engine.placeQuery({ ...asked, country: countryName(asked.country, "en") });
    const openAddress = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query())}`;
    const frameAddress = () => (MAPS_EMBED_KEY
      ? `https://www.google.com/maps/embed/v1/search?key=${MAPS_EMBED_KEY}&language=${lang()}&q=${encodeURIComponent(query())}`
      : `https://www.google.com/maps?output=embed&hl=${lang()}&q=${encodeURIComponent(query())}`);

    async function askForList() {
      if (!/^https?:$/.test(location.protocol)) return "off";
      try {
        const answer = await fetch("/api/oncologists", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(asked), signal: AbortSignal.timeout(LONGEST_WAIT) });
        if (answer.ok) return (await answer.json()).places || [];
        return answer.status === 502 ? "error" : "off";   // off: no key set up, or no such address
      } catch (problem) {
        return problem && problem.name === "TimeoutError" ? "error" : "off";
      }
    }

    // What the form says now. Nothing is sent.
    const readForm = () => ({ what: "doctor", cancer: $("find-cancer").value, place: $("find-place").value.trim(), pin: $("find-pin").value.trim(), country: $("find-country").value });

    // The top five for a search: hospital websites, joined with Google when it answered.
    function lookUp(search, answer) {
      const live = Array.isArray(answer);
      const city = engine.knownCity(book, search);
      const result = engine.topDoctors(engine.joinDoctors(live ? answer.map(engine.readDoctor).filter(Boolean) : [], city), search.cancer);
      return result.top.length ? { ...result, live, city } : null;
    }

    // Shows the doctors we already know, as soon as the page opens or the form changes.
    function preview() {
      view = readForm();
      found = view.place ? lookUp(view) : null;
      showMore = false;
      shownHospitals = new Set();
      $("top-said").textContent = "";
      drawTop();
      drawHospitals();
    }

    const sameSearch = (a, b) => Boolean(a && b) && JSON.stringify(a) === JSON.stringify(b);

    async function find(e) {
      e.preventDefault();
      const next = readForm();
      if (!next.place) {
        $("find-said").textContent = t("placeMissing");
        return $("find-place").focus();
      }
      asked = next;
      list = "busy";
      shown = "doctors";
      preview();
      mapBlocked = false;
      const mine = ++turn;
      $("map").replaceChildren(el("iframe", { src: frameAddress(), title: put(t("mapTitle"), { place: asked.place }), referrerPolicy: MAPS_EMBED_KEY ? "strict-origin-when-cross-origin" : "no-referrer" }));
      draw();
      const early = Boolean(found);
      if (early) openDoctors();             // do not make the family wait for Google
      const answer = await askForList();
      if (mine !== turn) return;
      list = Array.isArray(answer) ? "done" : answer;
      if (sameSearch(view, asked) && Array.isArray(answer)) found = lookUp(asked, answer);
      draw();
      if ($("doctors").open) drawBox();
      else if (found && !early && sameSearch(view, asked)) openDoctors();
    }

    /* ---------- the doctors, on the page and in the window ---------- */

    const cancerOf = (id) => [...ref.cancers, ...ref.moreCancers].find((c) => c.id === id);
    const placeText = () => `${[view.place, view.pin].filter(Boolean).join(" ")}, ${countryName(view.country, lang())}`;
    const searchFor = (d) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([d.name, (d.hospitals[0] || {}).name, view.place].filter(Boolean).join(" "))}`;
    const googlePage = (url, instead) => (/^https:\/\/(maps|www)\.google\.com\//.test(url || "") ? url : instead);

    function drawWorkplaces(d) {
      if (!d.hospitals.length) return el("p", { className: "where" }, put(t("hospitalNone"), { address: d.address || "" }));
      return el("ul", { className: "where" }, ...d.hospitals.map((h) => el("li", {},
        el("b", { lang: "en" }, h.name),
        h.phone ? el("a", { href: `tel:${h.phone}` }, put(t("callText"), { phone: h.phone })) : null,
        h.page ? outside(h.page, t("hospitalPage")) : null,
        !h.page && d.address ? el("span", { lang: "en" }, d.address) : null)));
    }

    function drawReview(d) {
      if (!d.review) return el("p", { className: "src" }, t("reviewNone"));
      const r = d.review;
      const photo = /^https:\/\/lh3\.googleusercontent\.com\//.test(r.photo) ? el("img", { src: r.photo, alt: "", width: 28, height: 28, referrerPolicy: "no-referrer" }) : null;
      return el("div", { className: "review-text" },
        el("p", { className: "by" }, photo, outside(googlePage(r.authorLink, searchFor(d)), put(t("reviewBy"), { author: r.author, when: r.when }))),
        el("blockquote", {}, r.text),
        outside(googlePage(r.link, googlePage(d.link, searchFor(d))), t("readReview")));
    }

    // `at` is "" in the window and "top-" on the page, so that ids stay unique.
    function redraw() { drawTop(); if ($("doctors").open) drawBox(); }

    function drawDoctor(at, d, i) {
      const open = shownHospitals.has(d.name);
      const added = names.includes(d.name);
      const cell = (label, ...inside) => el("td", { "data-label": label }, el("div", {}, ...inside));
      const stars = d.reviews ? el("p", { className: "stars" }, put(t("starsShort"), { r: d.rating.toFixed(1), n: d.reviews.toLocaleString("en-IN") })) : d.live ? el("p", { className: "src" }, t("starsNone")) : outside(searchFor(d), t("seeOnGoogle"));
      return el("tr", {},
        el("th", { scope: "row" },
          el("span", { className: "who", lang: "en" }, `${i + 1}. ${d.name}`),
          el("span", { className: "skill" }, [...d.skills].sort((a, b) => LAST.includes(a) - LAST.includes(b)).map((id) => tr(ref.expertise[id])).join("; ")),
          el("span", { className: "row-buttons" },
            el("button", { type: "button", id: `${at}hospital-${i}`, className: "plain", "aria-expanded": String(open), onclick: () => { if (open) shownHospitals.delete(d.name); else shownHospitals.add(d.name); redraw(); } }, t(open ? "hideHospital" : "showHospital")),
            el("button", { type: "button", id: `${at}compare-${i}`, className: "plain", disabled: added, onclick: () => { const ok = add(d.name); $(at ? "top-said" : "doctors-said").textContent = ok ? put(t("topAdded"), { name: d.name }) : t("compareFull"); redraw(); if (ok) $(`${at}hospital-${i}`).focus({ preventScroll: true }); } }, t(added ? "compareAdded" : "compareAdd"))),
          open ? drawWorkplaces(d) : null),
        cell(t("colExperience"),
          d.years ? el("p", { className: "years" }, put(t("yearsText"), { n: d.years })) : null,
          d.post ? el("p", {}, tr(ref.posts[d.post])) : null,
          d.training ? el("p", { className: "src", lang: "en" }, d.training) : null,
          d.years ? null : el("p", { className: "src" }, t("yearsNone"))),
        cell(t(found.live ? "colStars" : "colStarsLink"), stars),
        found.live ? cell(t("colReview"), drawReview(d)) : null);
    }

    const topHeading = () => t(!found || found.top.length === 5 ? "topTitle" : "topTitleFew");
    const topSubject = () => { const cancer = cancerOf(view.cancer); return `${cancer ? tr(cancer.name) : t("anyCancer")} | ${placeText()}`; };

    // The table and the notes under it.
    function doctorsTable(at) {
      const cancer = cancerOf(view.cancer);
      const { top, more, live, city } = found;
      const rows = showMore ? [...top, ...more] : top;
      const heads = ["colDoctor", "colExperience", live ? "colStars" : "colStarsLink", ...(live ? ["colReview"] : [])];
      return [
        el("p", { className: "limit" }, t("topLimit")),
        cancer && !found.focus ? el("p", { className: "unmatched" }, put(t("topNoFocus"), { cancer: tr(cancer.inline || cancer.name) })) : "",
        el("table", { className: live ? "doctors live" : "doctors" },
          el("thead", {}, el("tr", {}, ...heads.map((key) => el("th", { scope: "col" }, t(key))))),
          el("tbody", {}, ...rows.map((d, i) => drawDoctor(at, d, i)))),
        more.length ? el("button", { type: "button", id: `${at}doctors-more`, className: "plain", onclick: () => { showMore = !showMore; redraw(); } }, showMore ? t("topLess") : put(t("topMore"), { n: more.length })) : "",
        el("div", { className: "fda-notes" },
          el("button", { type: "button", id: `${at}doctors-checks`, onclick: () => { $("doctors").close(); $("compare-title").scrollIntoView(); } }, t("topChecks")),
          el("p", {}, cancer && found.focus ? `${t("topFirst")} ` : "", ["blood", "child"].includes(view.cancer) ? "" : `${tr(ref.topNote)} `, t(live ? "topOrderLive" : "topOrderKnown")),
          shortSources(ref.topNote.sources),
          city && city.alsoAsk ? el("p", {}, put(t("alsoAsk"), { name: city.alsoAsk.name }), " ", outside(city.alsoAsk.url, t("openSite"))) : null,
          city ? el("p", { className: "src" }, isOld() ? put(t("topStale"), { date: longDate(book.checked) }) : put(t("topFrom"), { from: city.from, date: longDate(book.checked) })) : null,
          live ? el("p", { className: "src" }, t("reviewNotice")) : null,
          live ? googleNotice() : null)].filter(Boolean);
    }

    // Redraws one part and keeps the keyboard where it was.
    function keepFocus(work) {
      const focused = document.activeElement && document.activeElement.id;
      work();
      if (focused && $(focused) && document.activeElement !== $(focused)) $(focused).focus({ preventScroll: true });
    }

    function drawBox() {
      if (!found) return;
      keepFocus(() => {
        $("doctors-title").textContent = topHeading();
        $("doctors-for").textContent = topSubject();
        $("doctors-body").replaceChildren(...doctorsTable(""));
      });
    }

    // The list on the page. Without names it says what to do next.
    function drawTop() {
      const pressed = sameSearch(view, asked);
      const place = view.place;
      const message = !place ? t("topNoPlace") : !pressed ? put(t("topWaiting"), { place }) : list === "busy" ? t("listBusy") : t(list === "error" ? "listError" : "noNames");
      keepFocus(() => {
        $("top-title").textContent = topHeading();
        $("top-for").textContent = found ? topSubject() : "";
        $("top-body").replaceChildren(...(found
          ? [pressed && list === "busy" && /^https?:$/.test(location.protocol) ? el("p", { className: "note" }, t("topAsking")) : "", ...doctorsTable("top-")]
          : [el("p", { id: "top-none" }, put(message, { place })),
            ...book.cities.map((city) => el("button", { type: "button", id: `top-city-${city.id}`, className: "plain", onclick: () => showCity(city) }, put(t("topCity"), { city: tr(city.name) })))]));
      });
    }

    function showCity(city) {
      $("find-place").value = tr(city.name);
      $("find-pin").value = "";
      $("find-country").value = city.country;
      shown = "doctors";
      preview();
      draw();
      $("top-title").focus();
    }

    /* ---------- the ten cancer hospitals of the country ---------- */

    const roundKm = (km) => (km < 15 ? Math.max(1, Math.round(km)) : km < 100 ? Math.round(km / 5) * 5 : Math.round(km / 10) * 10);

    function drawHospital(h, i) {
      const added = names.includes(h.name);
      const cancer = cancerOf(view.cancer);
      const maps = (words) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([words, h.name, h.city].filter(Boolean).join(" "))}`;
      return el("li", {},
        el("div", { className: "hospital" },
          el("h3", { lang: "en" }, h.name),
          el("p", {}, el("span", { lang: "en" }, h.city), h.km === undefined ? null : el("b", { className: "km" }, put(t("hospKm"), { n: roundKm(h.km).toLocaleString("en-IN"), place: view.place }))),
          el("p", { className: "measure" }, put(t(h.trials === 1 ? "hospTrial" : "hospTrials"), { n: h.trials.toLocaleString("en-IN") }), h.own && cancer ? `, ${put(t("hospOwn"), { n: h.own.toLocaleString("en-IN"), cancer: tr(cancer.inline || cancer.name) })}` : ""),
          el("p", { className: "hospital-links" },
            h.site ? outside(h.site, t("hospSite")) : null,
            outside(maps(""), t("hospMap")),
            outside(maps("oncologist"), t("hospDoctors")))),
        el("button", { type: "button", className: "plain", id: `hosp-compare-${i}`, disabled: added, "aria-label": `${t("compareAdd")}: ${h.name}`, onclick: () => { const ok = add(h.name); $("hosp-said").textContent = ok ? put(t("topAdded"), { name: h.name }) : t("compareFull"); drawHospitals(); } }, t(added ? "compareAdded" : "compareAdd")));
    }

    function drawHospitals() {
      const country = countryName(view.country, lang());
      const inCountry = lang() === "en" && /^(US|GB|AE|NL|PH|CZ|CF|CD|CG|DO|MV|SC|KY|KM|BS|GM|MH|SB|FK|FO|IM|TC|VG|VI|MP|CC)$/.test(view.country) ? `the ${country}` : country;
      const ranked = engine.rankHospitals(hospitals, view.country, view.cancer);
      const here = view.country === "IN" && (view.place || view.pin) ? engine.findPlace(towns, view.place, view.pin) : null;
      if (here) for (const h of ranked) if (h.lat) h.km = engine.kmBetween(here, h);
      if (!here) nearFirst = false;
      const rows = nearFirst ? ranked.filter((h) => h.km !== undefined).sort((a, b) => a.km - b.km) : ranked;
      const n = Math.min(HOSPITALS_SHOWN, rows.length);
      const visible = allHospitals ? rows : rows.slice(0, HOSPITALS_SHOWN);
      const cancer = cancerOf(view.cancer);
      const way = (id, near, text) => el("button", { type: "button", id, "aria-pressed": String(nearFirst === near), onclick: () => { nearFirst = near; drawHospitals(); } }, t(text));
      const stale = (Date.now() - new Date(`${hospitals.checked}T00:00:00`)) / 864e5 > hospitals.staleAfterDays;
      $("to-hospitals").textContent = rows.length ? put(t("jumpHospitals"), { n }) : t("jumpHospitalsNone");
      $("to-doctors").textContent = found ? put(t("jumpDoctors"), { n: found.top.length }) : t("jumpDoctorsNone");
      $("lists").dataset.show = shown;
      $("to-hospitals").setAttribute("aria-pressed", String(shown === "hospitals"));
      $("to-doctors").setAttribute("aria-pressed", String(shown === "doctors"));
      keepFocus(() => {
        $("hosp-title").textContent = put(t(!rows.length ? "hospTitleNone" : nearFirst ? "hospTitleNear" : "hospTitle"), { n, country: inCountry, place: view.place || view.pin });
        $("hosp-for").textContent = rows.length ? (cancer ? tr(cancer.name) : t("anyCancer")) : "";
        $("hosp-body").replaceChildren(...(rows.length ? [
          el("p", { className: "limit" }, t(nearFirst ? "hospNearLimit" : "hospLimit")),
          ranked[0].trials < 30 ? el("p", { className: "unmatched" }, t("hospRough")) : "",
          view.cancer === "child" ? el("p", { className: "unmatched" }, t("hospChild")) : "",
          here ? el("div", { className: "two-ways", role: "group", "aria-label": t("hospOrder") }, way("hosp-best", false, "hospBest"), way("hosp-near", true, "hospNear"))
            : view.country === "IN" ? el("p", { className: "note" }, t("hospTypeTown")) : "",
          el("ol", { id: "hosp-list" }, ...visible.map(drawHospital)),
          rows.length > HOSPITALS_SHOWN ? el("button", { type: "button", id: "hosp-more", className: "plain", onclick: () => { allHospitals = !allHospitals; drawHospitals(); } }, allHospitals ? put(t("hospLess"), { n: HOSPITALS_SHOWN }) : put(t("hospMore"), { n: rows.length - HOSPITALS_SHOWN })) : "",
          el("details", { className: "how" }, el("summary", {}, t("hospHow")),
            el("p", {}, t("hospHowText")), el("p", {}, tr(ref.hospitalNote)), shortSources([...ref.hospitalNote.sources, "ctgov", "openalex", "ror", ...(here ? ["geonames"] : [])]),
            el("p", { className: "src" }, put(t(stale ? "hospStale" : "hospDate"), { date: longDate(hospitals.trialsDate) })),
            el("p", {}, `${t("hospOther")} `, outside("https://rankings.newsweek.com/worlds-best-specialized-hospitals-2027/oncology", t("hospOtherLink"))))
        ] : [
          el("p", {}, put(t("hospNone"), { country: inCountry })),
          el("p", { className: "open-maps" }, outside(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`cancer hospital ${countryName(view.country, "en")}`)}`, put(t("hospNoneMap"), { country: inCountry }))),
          el("button", { type: "button", id: "hosp-india", className: "plain", onclick: () => { $("find-country").value = "IN"; preview(); draw(); $("hosp-title").focus(); } }, t("hospIndia"))
        ]));
      });
    }

    const isOld = () => (Date.now() - new Date(`${book.checked}T00:00:00`)) / 864e5 > book.staleAfterDays;

    function openDoctors() {
      $("doctors-said").textContent = "";
      drawBox();
      if (!$("doctors").open) $("doctors").showModal();
      $("doctors").scrollTop = 0;
    }

    /* ---------- results ---------- */

    const drawResults = () => [
      el("h2", {}, put(t("mapTitle"), { place: asked.place })),
      el("p", { className: "open-maps" }, outside(openAddress(), t("openMaps"), "open-maps"))
    ];

    const googleNotice = () => el("p", { className: "src" }, `${t("googleNotice")} `,
      outside("https://policies.google.com/terms", t("googleTerms")), ", ", outside("https://policies.google.com/privacy", t("googlePrivacy")));

    /* ---------- shortlist and suggestion ---------- */

    function add(name) {
      const clean = name.trim().slice(0, 80);
      said = "";
      if (clean && !names.includes(clean)) {
        if (names.length >= MOST_COMPARED) said = t("compareFull");
        else names.push(clean);
      }
      draw();
      return !said;
    }

    function remove(name) {
      names = names.filter((n) => n !== name);
      for (const key of Object.keys(ticks)) if (key.endsWith(`|${name}`)) delete ticks[key];
      said = "";
      draw();
      $("compare-name").focus();
    }

    function suggestion() {
      const result = engine.compareDoctors(names.map((name) => ({ name, passed: ref.doctorChecks.filter((c) => ticks[`${c.id}|${name}`]).map((c) => c.id) })), ref.doctorChecks);
      const total = ref.doctorChecks.length;
      const main = put(t("suggest")[result.kind], {
        a: result.best, b: result.other, n: result.count, total,
        missing: result.missing.map((c) => tr(c.name)).join("; ")
      });
      const parts = [el("h2", {}, t("suggestTitle")), el("p", { className: "pick-me" }, main)];
      if (result.kind === "clear" && result.other) parts.push(el("p", {}, put(t("suggestSecond"), { b: result.other })));
      parts.push(el("p", { className: "src" }, t("suggestNote")));
      return parts;
    }

    function drawChecks() {
      const india = $("find-country").value === "IN";
      return ref.doctorChecks.map((c, i) => el("li", {},
        el("div", {},
          el("b", {}, tr(c.name)), c.must ? el("mark", {}, t("mustTag")) : null,
          el("p", {}, tr(c.ask)),
          india && c.india ? el("p", {}, `${t("checkHere")}: `, sourceLink(c.india)) : null),
        names.length ? el("div", { className: "ticks", role: "group", "aria-label": tr(c.name) }, ...names.map((name, j) =>
          el("label", {},
            el("input", { type: "checkbox", id: `tick-${i}-${j}`, checked: Boolean(ticks[`${c.id}|${name}`]), onchange: (e) => { ticks[`${c.id}|${name}`] = e.target.checked; draw(); } }),
            el("span", {}, name)))) : null));
    }

    /* ---------- drawing ---------- */

    function draw() {
      const focused = document.activeElement && document.activeElement.id;
      $("find-out").hidden = !asked;
      drawTop();
      drawHospitals();
      if (asked) {
        $("find-list").replaceChildren(...drawResults(), googleNotice());
        $("map").hidden = mapBlocked;
        $("map-blocked").hidden = !mapBlocked;
      }
      $("india-help").hidden = $("find-country").value !== "IN";
      $("compared").replaceChildren(...names.map((name) => el("li", {}, el("span", {}, name),
        el("button", { type: "button", className: "plain", "aria-label": put(t("compareRemove"), { name }), onclick: () => remove(name) }, t("ownRemove")))));
      $("compare-said").textContent = said;
      $("checks").replaceChildren(...drawChecks());
      $("suggestion").hidden = !names.length;
      $("suggestion").replaceChildren(...(names.length ? suggestion() : []));
      if (focused && $(focused) && document.activeElement !== $(focused)) $(focused).focus({ preventScroll: true });
    }

    // Everything that changes only with the language.
    function drawFixed() {
      const chosen = $("find-country").value || "IN";
      const sorted = COUNTRIES.map((code) => [code, countryName(code, lang())]).sort((a, b) => a[1].localeCompare(b[1], lang()));
      $("find-country").replaceChildren(...sorted.map(([code, name]) => el("option", { value: code, selected: code === chosen }, name)));
      const cancer = $("find-cancer").value;
      $("find-cancer").replaceChildren(el("option", { value: "", selected: !cancer }, t("anyCancer")),
        ...[...ref.cancers, ...ref.moreCancers].map((c) => el("option", { value: c.id, selected: c.id === cancer }, tr(c.name))));
      $("find-said").textContent = "";
      $("step-one-why").replaceChildren(tr(ref.findNote), " ", shortSources(ref.findNote.sources));
      $("ratings-note").replaceChildren(el("p", {}, tr(ref.ratingsNote)), shortSources(ref.ratingsNote.sources));
      $("india-links").replaceChildren(...["ncgMembers", "pmjay"].map((id) => el("li", {}, sourceLink(id), el("small", {}, tr(ref.indiaLinkNotes[id])))));
      $("check-sources").replaceChildren(shortSources([...new Set(ref.doctorChecks.flatMap((c) => c.sources))]));
      if (view) draw();
      else { preview(); draw(); }
    }

    // Called when the page opens, with the cancer picked on the question page.
    function suggest(cancer) {
      if (ownCancer || !cancerOf(cancer) || $("find-cancer").value === cancer) return;
      $("find-cancer").value = cancer;
      preview();
    }

    function reset() {
      turn++;
      ownCancer = false;
      asked = null; list = ""; found = null; names = []; ticks = {}; said = "";
      $("find-form").reset();
      $("find-country").value = "IN";
      nearFirst = false; allHospitals = false; shown = "hospitals";
      $("find-said").textContent = "";
      $("map").replaceChildren();
      preview();
      draw();
    }

    // A click and not "submit": some places that host a copy of this page block forms. Enter clicks it too.
    $("find").addEventListener("click", find);
    $("find-place").addEventListener("input", () => { $("find-said").textContent = ""; preview(); });
    $("find-pin").addEventListener("input", preview);
    $("find-country").addEventListener("change", () => { preview(); draw(); });
    $("find-cancer").addEventListener("change", () => { ownCancer = true; preview(); });
    $("to-hospitals").addEventListener("click", () => { shown = "hospitals"; drawHospitals(); });
    $("to-doctors").addEventListener("click", () => { shown = "doctors"; drawHospitals(); });
    $("doctors-close").addEventListener("click", () => $("doctors").close());
    $("doctors").addEventListener("click", (e) => { if (e.target === $("doctors")) $("doctors").close(); });
    $("doctors").addEventListener("close", () => { $("top-title").focus({ preventScroll: true }); });
    $("compare-add").addEventListener("click", (e) => {
      e.preventDefault();
      if (add($("compare-name").value)) $("compare-name").value = "";
    });
    // Some places that host a copy of this page do not allow the map frame.
    document.addEventListener("securitypolicyviolation", (e) => {
      if (/^(frame|child|default)-src/.test(e.effectiveDirective || e.violatedDirective) && /google/.test(e.blockedURI) && asked) { mapBlocked = true; draw(); }
    });

    return { drawFixed, reset, suggest };
  };
})(typeof window === "undefined" ? globalThis : window);
