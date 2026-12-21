/*
  Sumer: the page for the doctor's room. One ticked question at a time, in large
  letters, with room for the answer.
  Answers stay in memory. They leave the device only when the reader presses
  "Send" and picks where to, or prints them.
*/
(function (root) {
  "use strict";

  root.RQ_VISIT = function ({ el, $, t, put, questions, openPage, limits, example }) {
    let at = 0;           // which question is on the card; past the last one shows the summary
    let answers = {};     // question id -> what the doctor said
    let asked = {};       // question id -> true
    let awake = null;     // keeps the screen on while this page is open

    const done = () => questions().filter((q) => asked[q.id]).length;
    const answered = () => Object.values(answers).some((text) => text.trim());

    function go(to) {
      at = Math.max(0, Math.min(to, questions().length));
      draw();
      $("visit-card").scrollIntoView({ block: "nearest" });
      ($("visit-question") || $("visit-done")).focus({ preventScroll: true });
    }

    function drawCard() {
      const all = questions();
      if (!all.length) return [el("p", {}, t("visitEmpty")), el("button", { type: "button", id: "visit-pick", onclick: (e) => openPage("report", e) }, t("goQuestions"))];
      if (at >= all.length) return [
        el("h2", { id: "visit-done", tabIndex: -1 }, put(t("visitDone"), { n: done(), all: all.length })),
        el("p", {}, t(done() < all.length ? "visitLeft" : "visitNext")),
        el("div", { className: "actions" }, el("button", { type: "button", id: "visit-again", className: "plain", onclick: () => go(Math.max(0, all.findIndex((q) => !asked[q.id]))) }, t(done() < all.length ? "visitToOpen" : "visitFirst")))
      ];
      const q = all[at];
      return [
        el("p", { className: "place" }, put(t("visitOf"), { n: at + 1, all: all.length }), el("progress", { max: all.length, value: at + 1, "aria-hidden": "true" })),
        el("p", { className: "part" }, q.part),
        el("p", { id: "visit-question", tabIndex: -1 }, q.text),
        q.english ? el("p", { className: "for-doctor", lang: "en" }, q.english) : null,
        el("label", { className: "field", htmlFor: "visit-answer" }, t("visitAnswer")),
        el("textarea", { id: "visit-answer", rows: 4, value: answers[q.id] || "", oninput: (e) => { answers[q.id] = e.target.value; if (e.target.value.trim()) asked[q.id] = true; drawAll(); } }),
        el("div", { className: "actions" },
          el("button", { type: "button", id: "visit-next", onclick: () => { asked[q.id] = true; go(at + 1); } }, t("visitAsked")),
          el("button", { type: "button", id: "visit-skip", className: "plain", onclick: () => go(at + 1) }, t("visitSkip")),
          at ? el("button", { type: "button", id: "visit-back", className: "plain", onclick: () => go(at - 1) }, t("visitBack")) : null)
      ].filter(Boolean);
    }

    function drawAll() {
      $("visit-all").replaceChildren(...questions().map((q, i) => el("li", { className: asked[q.id] ? "asked" : "" },
        el("button", { type: "button", id: `visit-go-${i}`, "aria-current": i === at ? "true" : "false", onclick: () => go(i) }, q.text),
        asked[q.id] ? el("small", {}, (answers[q.id] || "").trim() || t("visitWasAsked")) : null)));
      $("visit-warning").hidden = !answered();
      $("visit-example").hidden = !example();
      drawPaper();
    }

    function drawPaper() {
      const blank = (label) => el("div", {}, el("dt", {}, label), el("dd", {}));
      $("visit-paper").replaceChildren(
        el("h2", {}, t("visitPaper")),
        example() ? el("p", { className: "example-note" }, t("exampleNote")) : "",
        el("dl", { className: "blanks" }, blank(t("printDoctor")), blank(t("printDate"))),
        el("ol", {}, ...questions().map((q) => el("li", {}, el("b", {}, q.text), q.english ? el("em", { lang: "en" }, q.english) : null, el("p", {}, (answers[q.id] || "").trim())))),
        el("p", { className: "fine" }, limits()));
    }

    function draw() {
      if (at > questions().length) at = questions().length;
      $("visit-card").replaceChildren(...drawCard());
      drawAll();
    }

    function asText() {
      const lines = [t("visitPaper"), ...(example() ? [t("exampleNote")] : [])];
      for (const q of questions()) lines.push("", `${asked[q.id] ? "✓" : "–"} ${q.text}`, ...((answers[q.id] || "").trim() ? [`   ${answers[q.id].trim()}`] : []));
      return lines.concat("", limits()).join("\n");
    }

    // The screen must not go dark while the doctor is talking.
    async function keepAwake(on) {
      try {
        if (on && !awake && navigator.wakeLock) awake = await navigator.wakeLock.request("screen");
        else if (!on && awake) { await awake.release(); awake = null; }
      } catch { awake = null; }
    }
    document.addEventListener("visibilitychange", () => { if (awake && awake.released) { awake = null; if (document.body.dataset.page === "visit") keepAwake(true); } });

    // Closing the page would lose the notes, so the browser asks first.
    addEventListener("beforeunload", (e) => { if (answered()) e.preventDefault(); });

    return { draw, asText, keepAwake, reset() { at = 0; answers = {}; asked = {}; draw(); } };
  };
})(typeof window === "undefined" ? globalThis : window);
