/*
  Sumer: draws the family guide. The words are in guide-text.js.
  What the reader picks here stays in memory. Nothing is sent or saved.
*/
(function (root) {
  "use strict";

  root.RQ_GUIDE_PAGE = function ({ el, $, t, tr, put, guide, engine, ref, shortSources, sourceLink, openPage, report, reviewText }) {
    let stage = "", treatment = "";

    const list = (items) => el("ul", {}, ...items.map((item) => el("li", {}, tr(item))));
    const block = (title, ...inside) => el("div", {}, el("h3", {}, title), ...inside);
    const sourcesOf = (...groups) => shortSources([...new Set(groups.flat().flatMap((g) => g.sources || []))]);

    // One row of big choices. Works like radio buttons.
    const choices = (name, items, chosen, onpick) => el("div", { className: "choices", role: "radiogroup", "aria-label": t(name) }, ...items.map((item) =>
      el("label", {},
        el("input", { type: "radio", name, id: `${name}-${item.id}`, checked: item.id === chosen, onchange: () => onpick(item.id) }),
        el("span", {}, tr(item.name)))));

    function drawUrgent() {
      const { now, call, notes } = guide.urgent;
      $("urgent-lists").replaceChildren(
        block(t("urgentNow"), list(now), el("p", { className: "dial" }, el("a", { href: "tel:112" }, t("dial112")))),
        block(t("urgentCall"), list(call)));
      $("urgent-notes").replaceChildren(...notes.map((n) => el("p", {}, tr(n))), sourcesOf(now, call, notes));
    }

    function drawStage() {
      const s = guide.stages.find((one) => one.id === stage);
      $("stage-pick").replaceChildren(choices("stageTitle", guide.stages, stage, (id) => { stage = id; draw(); }));
      $("stage").replaceChildren(...(s ? [
        el("p", { className: "kind" }, tr(s.line)),
        el("div", { className: "three" },
          block(t("stageNow"), list(s.now)),
          block(t("stageWait"), list(s.wait)),
          block(t("stageSay"), ...s.say.map((line) => el("div", { className: "say" }, el("p", { className: "src" }, t(line.to === "patient" ? "toPatient" : "toDoctor")), el("blockquote", {}, tr(line)))))),
        s.id === "report" || s.id === "visit" ? el("div", { className: "actions" },
          el("button", { type: "button", id: "guide-find", onclick: (e) => openPage("find", e) }, t("navFind")),
          el("button", { type: "button", id: "guide-ask", className: "plain", onclick: (e) => openPage("report", e) }, t("goQuestions"))) : null,
        s.id === "treatment" ? el("p", {}, t("stageTreatmentNext")) : null,
        sourcesOf(s)
      ].filter(Boolean) : [el("p", { className: "note" }, t("stagePick"))]));
    }

    // Ties the guide to what was ticked on the landing page.
    function drawOurs() {
      const { cancer, groups, first, words = [], situation } = report();
      const known = cancer || groups.length || words.length || situation;
      const top = (situation ? situation.questions : first).slice(0, 3);
      $("ours").replaceChildren(...(known ? [
        el("p", {}, el("b", {}, [situation ? tr(situation.item.name) : "", cancer ? tr(cancer.name) : "", ...groups.map((g) => `${g.marker.label}: ${tr(g.label)}`), ...words.map((w) => w.term.name.en)].filter(Boolean).join(" | "))),
        el("p", {}, t("oursAsk")),
        el("ul", {}, ...top.map((q) => el("li", {}, tr(q.text))))
      ] : [el("p", {}, t("oursNone"))]),
      el("button", { type: "button", id: "ours-open", className: "plain", onclick: (e) => openPage("report", e) }, t("goQuestions")));
    }

    function drawTreatment() {
      const k = guide.treatments.find((one) => one.id === treatment);
      $("treatment-pick").replaceChildren(choices("treatmentTitle", guide.treatments, treatment, (id) => { treatment = id; draw(); }));
      $("treatment").replaceChildren(...(k ? [
        el("div", { className: "three" },
          block(t("treatmentCommon"), el("p", {}, tr(k.common))),
          block(t("treatmentCall"), list(k.call)),
          block(t("treatmentTip"), el("p", {}, tr(k.tip)))),
        sourcesOf(k)
      ] : [el("p", { className: "note" }, t("treatmentPick"))]));
    }

    const answers = (id, items) => $(id).replaceChildren(...items.map((item) => el("details", {},
      el("summary", {}, tr(item.q)), el("p", {}, tr(item.a)), shortSources(item.sources))));

    const lines = () => guide.lines.map((l) => el("li", {},
      el("b", {}, tr(l.name)), el("a", { href: `tel:${l.tel}` }, l.shown || l.tel), el("span", {}, tr(l.text)), el("span", { className: "src" }, sourceLink(l.source, t("lineSource")))));

    // The sheet for the fridge. Hidden on screen, the only thing that prints from this page.
    function drawSheet() {
      const { now, call, notes } = guide.urgent;
      const blank = (label) => el("div", {}, el("dt", {}, label), el("dd", {}));
      $("home-sheet").replaceChildren(
        el("h2", {}, t("sheetHome")),
        el("dl", { className: "blanks" }, blank(t("homeName")), blank(t("homeCancer"))),
        el("dl", { className: "blanks" }, blank(t("homeTreatment")), blank(t("homeAllergy"))),
        el("dl", { className: "blanks" }, blank(t("homeDay")), blank(t("homeNight"))),
        el("h3", {}, t("urgentNow")), el("p", {}, t("homeAmbulance")), list(now),
        el("h3", {}, t("urgentCall")), list(call),
        ...notes.map((n) => el("p", {}, tr(n))),
        el("p", { className: "fine" }, `${t("limits")} ${reviewText()} ${t("homeAskTeam")}`));
    }

    function draw() {
      const focused = document.activeElement && document.activeElement.id;
      drawStage(); drawOurs(); drawTreatment();
      if (focused && $(focused) && document.activeElement !== $(focused)) $(focused).focus({ preventScroll: true });
    }

    function drawFixed() {
      drawUrgent();
      answers("talking", guide.talking);
      answers("worries", guide.worries);
      $("you").replaceChildren(el("p", {}, tr(guide.you.text)), el("p", {}, tr(guide.you.signs)), el("p", { className: "crisis" }, tr(guide.you.crisis)), shortSources(guide.you.sources));
      $("lines").replaceChildren(...lines());
      drawSheet();
      draw();
    }

    // Opens the guide at the stage that matches the situation picked on the landing page.
    const choose = (id) => { if (guide.stages.some((s) => s.id === id)) { stage = id; draw(); } };

    return { drawFixed, draw, choose, reset() { stage = ""; treatment = ""; draw(); } };
  };
})(typeof window === "undefined" ? globalThis : window);
