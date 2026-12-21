/*
  Sumer: cancer doctors copied from hospital websites.

  Used when the live Google list is off, and to add experience and hospital to
  it when it is on. One block per city. Only official hospital pages count as a
  source: booking portals sell places in their lists.

  Rules (tests/check.mjs enforces them):
  - `skills` come from the speciality field on the hospital's page. Ids are the
    keys of `expertise` in reference.js.
  - `post` comes from the job title there: head (heads or leads a department or
    unit), senior, advisor, consultant or associate.
  - `years` only when the hospital states it. Leave it out otherwise; never guess.
  - `training` is the qualification the hospital shows, when it shows one.
  - No stars or reviews here. Google does not allow keeping them.
  Doctors move. Recheck every three months and update `checked`.
*/
(function (root) {
  "use strict";
  const ASTER = "https://aiio.asterhospitals.in/doctors";
  const NARAYANA = "https://www.narayanahealth.org/ocaapp/doctors/undefined/cancer-care";

  root.RQ_DOCTORS = {
    checked: "2026-12-21",
    staleAfterDays: 90,
    cities: [
      {
        id: "bengaluru",
        name: { en: "Bengaluru", hi: "बेंगलुरु" },
        country: "IN",
        names: ["bangalore", "bengaluru", "बेंगलुरु", "बैंगलोर", "बंगलौर", "ಬೆಂಗಳೂರು"],
        pins: ["560"],
        from: "Aster, Narayana Health",
        hospitals: {
          asterCmi: { name: "Aster CMI Hospital, Hebbal", phone: "08043420100", page: ASTER },
          asterRv: { name: "Aster RV Hospital", phone: "08066040400", page: ASTER },
          asterWhitefield: { name: "Aster Whitefield Hospital", phone: "08045108888", page: ASTER },
          mazumdar: { name: "Mazumdar Shaw Medical Centre (Narayana Health)", page: NARAYANA },
          narayanaHsr: { name: "Narayana Multispeciality Hospital, HSR", page: NARAYANA }
        },
        // Worth a call, but no doctors list recent enough to copy.
        alsoAsk: { name: "Kidwai Memorial Institute of Oncology", url: "https://kmio.karnataka.gov.in/" },
        doctors: [
          { name: "Prof. Dr. Somashekhar S P", post: "head", skills: ["surgical", "gynae", "breast"], training: "MS, MCh (Onco), FRCS Edinburgh", at: ["asterCmi", "asterWhitefield", "asterRv"] },
          { name: "Dr. Anoop P", post: "senior", skills: ["blood", "children"], years: 18, at: ["asterCmi", "asterRv", "asterWhitefield"] },
          { name: "Dr. Ashwin K R", post: "head", skills: ["surgical", "gynae"], years: 15, at: ["asterCmi", "asterWhitefield"] },
          { name: "Dr. Raghuram CP", post: "senior", skills: ["children"], years: 20, training: "MD, MRCPCH, CCT, FRCP", at: ["asterCmi", "asterRv", "asterWhitefield"] },
          { name: "Dr. Rohit Kumar C", post: "consultant", skills: ["surgical", "breast"], training: "MS (General Surgery), DrNB (Surgical Oncology)", at: ["asterWhitefield"] },
          { name: "Dr. Poovamma C U", post: "head", skills: ["surgical", "breast"], at: ["asterCmi"] },
          { name: "Dr. Darshan Patil", post: "head", skills: ["surgical", "breast"], at: ["asterCmi", "asterRv"] },
          { name: "Dr. C N Patil", post: "head", skills: ["medical", "blood"], years: 20, training: "MD, DM", at: ["asterCmi", "asterWhitefield", "asterRv"] },
          { name: "Dr. Vijay K Ahuja", post: "advisor", skills: ["gynae"], years: 40, training: "MD (OBG)", at: ["asterCmi"] },
          { name: "Dr. Vaishnavi Joshi", post: "consultant", skills: ["medical", "blood"], training: "MD, DNB, MRCP (SCE) (UK)", at: ["asterCmi"] },
          { name: "Dr. Elvis P. Joseph", post: "associate", skills: ["surgical", "breast"], years: 5, at: ["asterCmi"] },
          { name: "Dr. Kushal Agrawal", post: "head", skills: ["surgical"], at: ["asterWhitefield", "asterCmi", "asterRv"] },
          { name: "Dr. Sharat Damodar", post: "head", skills: ["blood"], training: "DNB and MD (General Medicine), DM (Clinical Haematology)", at: ["mazumdar", "narayanaHsr"] },
          { name: "Dr. Akshita Singh", post: "senior", skills: ["surgical", "breast"], training: "DNB (General Surgery), FEBS (Breast Surgery)", at: ["mazumdar", "narayanaHsr"] },
          { name: "Dr. Saurabha Kumar", post: "head", skills: ["radiation"], training: "MD (Radiation Oncology)", at: ["mazumdar"] },
          { name: "Dr. Rohit Raghunath Ranade", post: "head", skills: ["gynae"], training: "MS (Obstetrics & Gynaecology), MCh (Gynaecological Oncology)", at: ["narayanaHsr"] },
          { name: "Dr. Naveen B S", post: "consultant", skills: ["headneck"], training: "MDS, Fellowship (Head & Neck Surgical Oncology)", at: ["mazumdar"] },
          { name: "Dr. Nidhi Tandon", post: "head", skills: ["medical"], training: "MD (General Medicine), DM (Medical Oncology)", at: ["mazumdar", "narayanaHsr"] },
          { name: "Dr. Shilpa Prabhu", post: "senior", skills: ["blood"], training: "MD (Pathology), DrNB (Clinical Haematology)", at: ["mazumdar"] },
          { name: "Dr. Shruthi Dhevi R S", post: "consultant", skills: ["gynae"], training: "MS (Obstetrics & Gynaecology)", at: ["narayanaHsr", "mazumdar"] },
          { name: "Dr. Srikamakshi Kothandaraman", post: "consultant", skills: ["headneck"], training: "MS (General Surgery), Fellowship (Head & Neck Surgical Oncology)", at: ["mazumdar"] },
          { name: "Dr. Vijay Pillai", post: "senior", skills: ["headneck"], training: "MDS, Fellowship (Head & Neck Surgical Oncology)", at: ["mazumdar"] },
          { name: "Dr. Trupti C Kolur", post: "consultant", skills: ["headneck"], training: "MDS, Fellowship (Oral Oncology)", at: ["mazumdar"] }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
