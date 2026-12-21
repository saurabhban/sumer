/*
  Cloudflare Pages Function: POST /api/oncologists

  Asks Google Places for cancer doctors or hospitals near a place, and returns
  only what the page shows. The Google key stays here, on the server.

  In:  { what: "doctor" | "hospital", cancer: "breast" (or ""), place, pin, country: "IN" }
  Out: { places: [{ id, name, address, rating, reviews, type, link, review }] }
       review: the first one Google returns ("most relevant"), for doctors only

  It stores nothing and logs nothing. Google's terms do not allow keeping names,
  addresses or ratings, so do not add a cache.
  Without the secret GOOGLE_PLACES_KEY it answers 501, and the page falls back
  to the map and the "Open in Google Maps" link.
*/
const GOOGLE = "https://places.googleapis.com/v1/places:searchText";
const FIELDS = ["id", "displayName", "formattedAddress", "rating", "userRatingCount", "primaryTypeDisplayName", "googleMapsUri", "businessStatus"];
const WHAT = ["doctor", "hospital"];
const CANCER = {
  lung: "lung cancer", breast: "breast cancer", colorectal: "colorectal cancer", stomach: "stomach cancer", ovarian: "ovarian cancer",
  endometrial: "uterine cancer", cervical: "cervical cancer", prostate: "prostate cancer", pancreatic: "pancreatic cancer",
  headneck: "head and neck cancer", thyroid: "thyroid cancer", bladder: "bladder cancer", liver: "liver cancer", melanoma: "melanoma skin cancer",
  blood: "blood cancer", child: "childhood cancer"
};
const lookFor = (what, cancer) => (what === "hospital" ? "cancer hospital" : cancer ? `${CANCER[cancer]} oncologist` : "medical oncologist");

const reply = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
});

// Letters, marks, digits and simple punctuation only.
const clean = (value, most) => (typeof value === "string" && value.length <= most && /^[\p{L}\p{M}\p{N} .,'()\/-]*$/u.test(value) ? value.trim() : null);

function firstReview(reviews) {
  const r = reviews?.find((one) => one.text?.text);
  return r && {
    text: r.text.text, stars: r.rating, when: r.relativePublishTimeDescription || "",
    author: r.authorAttribution?.displayName || "", authorLink: r.authorAttribution?.uri || "", photo: r.authorAttribution?.photoUri || "",
    link: r.googleMapsUri || ""
  };
}

export async function onRequestPost({ request, env }) {
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, { error: "This address only answers its own site." });
  if (!env.GOOGLE_PLACES_KEY) return reply(501, { error: "No Google key has been set up." });

  let asked;
  try {
    const text = await request.text();
    asked = text.length > 1000 ? {} : JSON.parse(text);
  } catch {
    asked = {};
  }
  const place = clean(asked?.place, 80);
  const pin = clean(asked?.pin ?? "", 12);
  if (!place || pin === null || !WHAT.includes(asked.what) || (asked.cancer && !Object.hasOwn(CANCER, asked.cancer)) || !/^[A-Z]{2}$/.test(asked.country)) return reply(400, { error: "Check the place." });

  const country = new Intl.DisplayNames(["en"], { type: "region" }).of(asked.country);
  try {
    const answer = await fetch(GOOGLE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": env.GOOGLE_PLACES_KEY,
        "X-Goog-FieldMask": (asked.what === "doctor" ? [...FIELDS, "reviews"] : FIELDS).map((f) => `places.${f}`).join(",")
      },
      body: JSON.stringify({ textQuery: `${lookFor(asked.what, asked.cancer)} near ${[place, pin].filter(Boolean).join(" ")}, ${country}`, regionCode: asked.country, languageCode: "en", pageSize: 20 }),
      signal: AbortSignal.timeout(8000)
    });
    if (!answer.ok) return reply(502, { error: "Google did not answer." });
    const { places = [] } = await answer.json();
    return reply(200, {
      places: places.filter((p) => p.businessStatus !== "CLOSED_PERMANENTLY").map((p) => ({
        id: p.id,
        name: p.displayName?.text || "",
        address: p.formattedAddress || "",
        rating: p.rating || 0,
        reviews: p.userRatingCount || 0,
        type: p.primaryTypeDisplayName?.text || "",
        link: p.googleMapsUri || "",
        review: firstReview(p.reviews)
      }))
    });
  } catch {
    return reply(502, { error: "Google did not answer." });
  }
}
