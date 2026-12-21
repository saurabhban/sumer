/*
  Sumer: FDA-approved treatments, by line.

  Medical content. A clinician must check every entry before this goes public,
  and again every three months. The page warns readers once `checked` is over
  90 days old.

  Scope: approvals for cancer that has spread, come back or cannot be removed.
  Not complete. FDA notices were read for Jan 2023 to 10 Dec 2026, and National
  Cancer Institute drug pages for some older approvals.

  Fields
    cancer   id from reference.js, or "any" for approvals that cover any solid tumour
    except   cancers where a more specific entry replaces an "any" entry
    marker   id from reference.js, or "" when no marker is needed
    results  marker results it is shown for (default: found)
    hideIf   markers that rule it out when they are found
    line     1 = the approval says first treatment
             2 = after earlier treatment
             3 = after two or more earlier treatments
             0 = the approval does not name a line
    drug     generic names, in English
    need     the condition in the approval, in plain words
    src      id from `sources` below
    date     date of the FDA notice, when that is the source
    early    true for "accelerated approval" (granted early, still being confirmed)
    times    how long it worked in the trial behind the approval, from FDA documents
               months  the median, or null when it was not reached
               kind    "grew"     = progression-free survival (everyone in the group)
                       "response" = duration of response (only people whose cancer shrank)
               of      which form of the treatment or which group, when it matters
             Never add overall survival here. Entries with no figure say so on the page.

  Left out on purpose
    gedatolisib: the FDA notice and the NCI drug page disagree on PIK3CA status.
*/
(function (root) {
  "use strict";

  const NCI = "https://www.cancer.gov/about-cancer/treatment/drugs/";

  root.RQ_APPROVALS = {
    checked: "2026-12-21",
    staleAfterDays: 90,

    sources: {
      fda: { name: "FDA notice", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/oncology-cancerhematologic-malignancies-approval-notifications" },
      any: { name: "NCI, any-tumour approvals", url: "https://www.cancer.gov/about-cancer/treatment/types/agnostic-cancer-therapies-hp-pdq" },
      lung: { name: "NCI, lung cancer", url: "https://www.cancer.gov/types/lung/research" },
      stomach: { name: "NCI, stomach cancer", url: "https://www.cancer.gov/types/stomach/hp/stomach-treatment-pdq" },
      tdxdBreast: { name: "NCI, HER2 breast cancer", url: "https://www.cancer.gov/news-events/cancer-currents-blog/2021/enhertu-her2-metastatic-breast-cancer" },
      abiraterone: { name: "NCI drug page", url: NCI + "abirateroneacetate" },
      enzalutamide: { name: "NCI drug page", url: NCI + "enzalutamide" },
      docetaxel: { name: "NCI drug page", url: NCI + "docetaxel" },
      cabazitaxel: { name: "NCI drug page", url: NCI + "cabazitaxel" },
      atezolizumab: { name: "NCI drug page", url: NCI + "atezolizumab" },
      lenvatinib: { name: "NCI drug page", url: NCI + "lenvatinibmesylate" },
      durvalumab: { name: "NCI drug page", url: NCI + "durvalumab" },
      sorafenib: { name: "NCI drug page", url: NCI + "sorafenibtosylate" },
      cabozantinib: { name: "NCI drug page", url: NCI + "cabozantinib-s-malate" },
      ramucirumab: { name: "NCI drug page", url: NCI + "ramucirumab" },
      ribociclib: { name: "NCI drug page", url: NCI + "ribociclib" },
      palbociclib: { name: "NCI drug page", url: NCI + "palbociclib" },
      sacituzumab: { name: "NCI drug page", url: NCI + "sacituzumabgovitecan-hziy" },
      panitumumab: { name: "NCI drug page", url: NCI + "panitumumab" },
      cetuximab: { name: "NCI drug page", url: NCI + "cetuximab" },
      bevacizumab: { name: "NCI drug page", url: NCI + "bevacizumab" },
      tdxd: { name: "NCI drug page", url: NCI + "famtrastuzumabderuxtecan-nxki" },
      osimertinib: { name: "NCI drug page", url: NCI + "osimertinib" },
      cemiplimab: { name: "NCI drug page", url: NCI + "cemiplimab-rwlc" },
      alectinib: { name: "NCI drug page", url: NCI + "alectinib" },
      brigatinib: { name: "NCI drug page", url: NCI + "brigatinib" },
      lorlatinib: { name: "NCI drug page", url: NCI + "lorlatinib" },
      dabrafenib: { name: "NCI drug page", url: NCI + "dabrafenib" },
      encorafenib: { name: "NCI drug page", url: NCI + "encorafenib" },
      pembrolizumab: { name: "NCI drug page", url: NCI + "pembrolizumab" },
      nivolumab: { name: "NCI drug page", url: NCI + "nivolumab" },
      olaparib: { name: "NCI drug page", url: NCI + "olaparib" },
      alpelisib: { name: "NCI drug page", url: NCI + "alpelisib" },
      trastuzumab: { name: "NCI drug page", url: NCI + "trastuzumab" },
      tdm1: { name: "NCI drug page", url: NCI + "ado-trastuzumab-emtansine" },
      tucatinib: { name: "NCI drug page", url: NCI + "tucatinib" }
    },

    list: [
      /* ---- Lung ---- */
      { cancer: "lung", marker: "egfr", line: 1, drug: "osimertinib, alone or with pemetrexed and platinum chemotherapy", need: { en: "EGFR exon 19 deletion or L858R", hi: "EGFR में exon 19 deletion या L858R बदलाव" }, src: "osimertinib", times: [{ months: 25.5, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-osimertinib-chemotherapy-egfr-mutated-non-small-cell-lung-cancer", of: { en: "With chemotherapy", hi: "कीमोथेरेपी के साथ" } }, { months: 16.7, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-osimertinib-chemotherapy-egfr-mutated-non-small-cell-lung-cancer", of: { en: "Alone", hi: "सिर्फ़ यही दवा" } }] },
      { cancer: "lung", marker: "egfr", line: 1, drug: "amivantamab with lazertinib", need: { en: "EGFR exon 19 deletion or L858R", hi: "EGFR में exon 19 deletion या L858R बदलाव" }, src: "fda", date: "19 Aug 2024", times: [{ months: 23.7, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-lazertinib-amivantamab-vmjw-non-small-lung-cancer" }] },
      { cancer: "lung", marker: "egfr", line: 1, drug: "amivantamab with carboplatin and pemetrexed", need: { en: "EGFR exon 20 insertion", hi: "EGFR में exon 20 insertion बदलाव" }, src: "fda", date: "1 Mar 2024", times: [{ months: 11.4, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-amivantamab-vmjw-egfr-exon-20-insertion-mutated-non-small-cell-lung-cancer-indications" }] },
      { cancer: "lung", marker: "egfr", line: 2, drug: "amivantamab with carboplatin and pemetrexed", need: { en: "EGFR exon 19 deletion or L858R, after a medicine that targets EGFR", hi: "EGFR में exon 19 deletion या L858R बदलाव, EGFR को निशाना बनाने वाली दवा के बाद" }, src: "fda", date: "19 Sep 2024", times: [{ months: 6.9, kind: "response", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/761210s010lbl.pdf" }] },
      { cancer: "lung", marker: "egfr", line: 2, drug: "sunvozertinib", need: { en: "EGFR exon 20 insertion, after platinum chemotherapy", hi: "EGFR में exon 20 insertion बदलाव, प्लैटिनम कीमोथेरेपी के बाद" }, src: "fda", date: "2 Jul 2025", early: true, times: [{ months: 11.1, kind: "response", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/219839Orig1s000MultidisciplineR.pdf" }] },
      { cancer: "lung", marker: "egfr", line: 3, drug: "datopotamab deruxtecan", need: { en: "An EGFR change, after both an EGFR medicine and platinum chemotherapy", hi: "EGFR में बदलाव, EGFR की दवा और प्लैटिनम कीमोथेरेपी दोनों के बाद" }, src: "fda", date: "23 Jun 2025", early: true, times: [{ months: 6.5, kind: "response", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/761464Orig1s000MultidisciplineR.pdf" }] },
      { cancer: "lung", marker: "alk", line: 1, drug: "ensartinib", need: { en: "ALK positive, with no ALK medicine before", hi: "ALK पॉज़िटिव, पहले ALK की कोई दवा न ली हो" }, src: "fda", date: "18 Dec 2024", times: [{ months: 25.8, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-ensartinib-alk-positive-locally-advanced-or-metastatic-non-small-cell-lung-cancer" }] },
      { cancer: "lung", marker: "alk", line: 0, drug: "alectinib", need: { en: "ALK positive", hi: "ALK पॉज़िटिव" }, src: "alectinib" },
      { cancer: "lung", marker: "alk", line: 0, drug: "brigatinib", need: { en: "ALK positive", hi: "ALK पॉज़िटिव" }, src: "brigatinib" },
      { cancer: "lung", marker: "alk", line: 0, drug: "lorlatinib", need: { en: "ALK positive", hi: "ALK पॉज़िटिव" }, src: "lorlatinib" },
      { cancer: "lung", marker: "alk", line: 2, drug: "neladalkib", need: { en: "ALK positive, after alectinib, or after two or more ALK medicines and platinum chemotherapy", hi: "ALK पॉज़िटिव, alectinib के बाद, या ALK की दो या ज़्यादा दवाओं और प्लैटिनम कीमोथेरेपी के बाद" }, src: "fda", date: "17 Nov 2026", early: true },
      { cancer: "lung", marker: "ros1", line: 0, drug: "taletrectinib", need: { en: "ROS1 positive", hi: "ROS1 पॉज़िटिव" }, src: "fda", date: "11 Jun 2025", times: [{ months: null, kind: "response", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/219713Orig1s000RiskR.pdf", of: { en: "With no ROS1 medicine before", hi: "पहले ROS1 की कोई दवा न ली हो" } }, { months: 13.2, kind: "response", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/219713Orig1s000RiskR.pdf", of: { en: "After a ROS1 medicine", hi: "ROS1 की दवा के बाद" } }] },
      { cancer: "lung", marker: "ros1", line: 0, drug: "repotrectinib", need: { en: "ROS1 positive", hi: "ROS1 पॉज़िटिव" }, src: "fda", date: "15 Nov 2023", times: [{ months: 34.1, kind: "response", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-repotrectinib-ros1-positive-non-small-cell-lung-cancer", of: { en: "With no ROS1 medicine before", hi: "पहले ROS1 की कोई दवा न ली हो" } }, { months: 14.8, kind: "response", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-repotrectinib-ros1-positive-non-small-cell-lung-cancer", of: { en: "After a ROS1 medicine", hi: "ROS1 की दवा के बाद" } }] },
      { cancer: "lung", marker: "ros1", line: 2, drug: "zidesamtinib", need: { en: "ROS1 positive, after at least one ROS1 medicine", hi: "ROS1 पॉज़िटिव, ROS1 की कम से कम एक दवा के बाद" }, src: "fda", date: "22 Jul 2026", times: [{ months: 22.0, kind: "response", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2026/220185Orig1s000MultidisciplineR.pdf" }] },
      { cancer: "lung", marker: "kras", line: 2, drug: "sotorasib or adagrasib", need: { en: "KRAS G12C only, after immunotherapy or chemotherapy has stopped working", hi: "सिर्फ़ KRAS G12C बदलाव, जब इम्यूनोथेरेपी या कीमोथेरेपी असर करना बंद कर दे" }, src: "lung" },
      { cancer: "lung", marker: "braf", line: 0, drug: "encorafenib with binimetinib", need: { en: "BRAF V600E", hi: "BRAF V600E बदलाव" }, src: "fda", date: "11 Oct 2023" },
      { cancer: "lung", marker: "braf", line: 0, drug: "dabrafenib with trametinib", need: { en: "BRAF V600E", hi: "BRAF V600E बदलाव" }, src: "dabrafenib" },
      { cancer: "lung", marker: "her2", line: 0, drug: "zongertinib", need: { en: "A HER2 gene change (not only a high protein level), non-squamous type", hi: "HER2 जीन में बदलाव (सिर्फ़ ज़्यादा प्रोटीन नहीं), नॉन-स्क्वैमस प्रकार" }, src: "fda", date: "26 Feb 2026", early: true },
      { cancer: "lung", marker: "her2", line: 0, drug: "sevabertinib", need: { en: "A HER2 gene change (not only a high protein level), non-squamous type", hi: "HER2 जीन में बदलाव (सिर्फ़ ज़्यादा प्रोटीन नहीं), नॉन-स्क्वैमस प्रकार" }, src: "fda", date: "9 Sep 2026", early: true, times: [{ months: 9.2, kind: "response", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-accelerated-approval-sevabertinib-non-squamous-non-small-cell-lung-cancer", of: { en: "After earlier treatment", hi: "पहले हुए इलाज के बाद" } }] },
      { cancer: "lung", marker: "pdl1", hideIf: ["egfr", "alk"], line: 1, drug: "pembrolizumab", need: { en: "PD-L1 positive, with no EGFR or ALK change", hi: "PD-L1 पॉज़िटिव, EGFR या ALK में बदलाव न हो" }, src: "pembrolizumab" },
      { cancer: "lung", marker: "pdl1", hideIf: ["egfr", "alk", "ros1"], line: 1, drug: "cemiplimab", need: { en: "PD-L1 positive, with no EGFR, ALK or ROS1 change", hi: "PD-L1 पॉज़िटिव, EGFR, ALK या ROS1 में बदलाव न हो" }, src: "cemiplimab" },
      { cancer: "lung", marker: "pdl1", hideIf: ["egfr", "alk"], line: 1, drug: "nivolumab with ipilimumab", need: { en: "PD-L1 positive, with no EGFR or ALK change", hi: "PD-L1 पॉज़िटिव, EGFR या ALK में बदलाव न हो" }, src: "nivolumab", times: [{ months: 5.1, kind: "grew", url: "https://www.fda.gov/drugs/drug-approvals-and-databases/fda-approves-nivolumab-plus-ipilimumab-first-line-mnsclc-pd-l1-tumor-expression-1" }] },
      { cancer: "lung", marker: "pdl1", line: 2, drug: "pembrolizumab", need: { en: "PD-L1 positive, after platinum chemotherapy. With an EGFR or ALK change, a medicine for that change must come first", hi: "PD-L1 पॉज़िटिव, प्लैटिनम कीमोथेरेपी के बाद। EGFR या ALK में बदलाव हो, तो पहले उसकी दवा" }, src: "pembrolizumab" },
      { cancer: "lung", marker: "", hideIf: ["egfr", "alk"], line: 1, drug: "pembrolizumab with pemetrexed and platinum chemotherapy", need: { en: "Non-squamous type, with no EGFR or ALK change", hi: "नॉन-स्क्वैमस प्रकार, EGFR या ALK में बदलाव न हो" }, src: "pembrolizumab" },
      { cancer: "lung", marker: "", line: 2, drug: "nivolumab", need: { en: "After platinum chemotherapy. With an EGFR or ALK change, a medicine for that change must come first", hi: "प्लैटिनम कीमोथेरेपी के बाद। EGFR या ALK में बदलाव हो, तो पहले उसकी दवा" }, src: "nivolumab" },

      /* ---- Breast ---- */
      { cancer: "breast", marker: "her2", line: 1, drug: "trastuzumab deruxtecan with pertuzumab", need: { en: "HER2 positive", hi: "HER2 पॉज़िटिव" }, src: "fda", date: "15 Dec 2025", times: [{ months: 40.7, kind: "grew", url: "https://www.fda.gov/drugs/drug-approvals-and-databases/fda-approves-fam-trastuzumab-deruxtecan-nxki-pertuzumab-unresectable-or-metastatic-her2-positive" }] },
      { cancer: "breast", marker: "her2", line: 1, drug: "trastuzumab with paclitaxel", need: { en: "HER2 positive", hi: "HER2 पॉज़िटिव" }, src: "trastuzumab" },
      { cancer: "breast", marker: "her2", line: 1, drug: "tucatinib with trastuzumab and pertuzumab", need: { en: "HER2 positive, to keep control after the first round of treatment", hi: "HER2 पॉज़िटिव, इलाज के पहले दौर के बाद काबू बनाए रखने के लिए" }, src: "fda", date: "7 Oct 2026", times: [{ months: 24.9, kind: "grew", url: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-tucatinib-trastuzumab-and-pertuzumab-maintenance-treatment-her2-positive-breast-cancer" }] },
      { cancer: "breast", marker: "her2", line: 2, drug: "trastuzumab deruxtecan", need: { en: "HER2 positive, after a medicine that targets HER2", hi: "HER2 पॉज़िटिव, HER2 को निशाना बनाने वाली दवा के बाद" }, src: "tdxdBreast" },
      { cancer: "breast", marker: "her2", line: 2, drug: "tucatinib with trastuzumab and capecitabine", need: { en: "HER2 positive, after at least one HER2 treatment for cancer that has spread", hi: "HER2 पॉज़िटिव, फैल चुके कैंसर के लिए HER2 के कम से कम एक इलाज के बाद" }, src: "tucatinib", times: [{ months: 7.8, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-tucatinib-patients-her2-positive-metastatic-breast-cancer" }] },
      { cancer: "breast", marker: "her2", line: 2, drug: "ado-trastuzumab emtansine", need: { en: "HER2 positive, after trastuzumab and a taxane", hi: "HER2 पॉज़िटिव, trastuzumab और taxane के बाद" }, src: "tdm1" },
      { cancer: "breast", marker: "her2", results: ["low"], line: 2, drug: "trastuzumab deruxtecan", need: { en: "HER2-low and hormone receptor positive, after hormone treatment for cancer that has spread", hi: "HER2-लो और हार्मोन रिसेप्टर पॉज़िटिव, फैल चुके कैंसर के हार्मोन इलाज के बाद" }, src: "fda", date: "27 Jan 2025", times: [{ months: 13.2, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-fam-trastuzumab-deruxtecan-nxki-unresectable-or-metastatic-hr-positive-her2-low-or-her2" }] },
      { cancer: "breast", marker: "brca", hideIf: ["her2"], line: 2, drug: "olaparib", need: { en: "Inherited BRCA change and HER2 negative, after chemotherapy", hi: "आनुवंशिक BRCA बदलाव और HER2 नेगेटिव, कीमोथेरेपी के बाद" }, src: "olaparib", times: [{ months: 7.0, kind: "grew", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/208558s031lbl.pdf" }] },
      { cancer: "breast", marker: "pik3ca", hideIf: ["her2"], line: 0, drug: "inavolisib with palbociclib and fulvestrant", need: { en: "Hormone receptor positive and HER2 negative, when cancer came back during or after hormone treatment given after surgery", hi: "हार्मोन रिसेप्टर पॉज़िटिव और HER2 नेगेटिव, जब सर्जरी के बाद वाले हार्मोन इलाज के दौरान या बाद में कैंसर लौट आए" }, src: "fda", date: "10 Oct 2024", times: [{ months: 15.0, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-inavolisib-palbociclib-and-fulvestrant-endocrine-resistant-pik3ca-mutated-hr-positive" }] },
      { cancer: "breast", marker: "pik3ca", hideIf: ["her2"], line: 2, drug: "capivasertib with fulvestrant", need: { en: "Hormone receptor positive and HER2 negative, after hormone treatment", hi: "हार्मोन रिसेप्टर पॉज़िटिव और HER2 नेगेटिव, हार्मोन इलाज के बाद" }, src: "fda", date: "16 Nov 2023", times: [{ months: 7.3, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-capivasertib-fulvestrant-breast-cancer" }] },
      { cancer: "breast", marker: "pik3ca", hideIf: ["her2"], line: 2, drug: "alpelisib with fulvestrant", need: { en: "Hormone receptor positive and HER2 negative, after hormone treatment", hi: "हार्मोन रिसेप्टर पॉज़िटिव और HER2 नेगेटिव, हार्मोन इलाज के बाद" }, src: "alpelisib", times: [{ months: 11.0, kind: "grew", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2019/212526Orig1s000MultidisciplineR.pdf" }] },
      { cancer: "breast", marker: "pdl1", hideIf: ["her2"], line: 0, drug: "pembrolizumab with chemotherapy", need: { en: "Triple negative and PD-L1 positive", hi: "ट्रिपल नेगेटिव और PD-L1 पॉज़िटिव" }, src: "pembrolizumab" },
      { cancer: "breast", marker: "pdl1", results: ["found", "notfound"], hideIf: ["her2"], line: 1, drug: "sacituzumab govitecan, with or without pembrolizumab", need: { en: "Triple negative", hi: "ट्रिपल नेगेटिव" }, src: "fda", date: "24 Jun 2026", times: [{ months: 11.2, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-sacituzumab-govitecan-hziy-monotherapy-and-combination-pembrolizumab-first-line", of: { en: "With pembrolizumab", hi: "pembrolizumab के साथ" } }, { months: 9.7, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-sacituzumab-govitecan-hziy-monotherapy-and-combination-pembrolizumab-first-line", of: { en: "Alone", hi: "सिर्फ़ यही दवा" } }] },
      { cancer: "breast", marker: "pdl1", results: ["notfound"], hideIf: ["her2"], line: 0, drug: "datopotamab deruxtecan", need: { en: "Triple negative, when immunotherapy is not suitable", hi: "ट्रिपल नेगेटिव, जब इम्यूनोथेरेपी ठीक न हो" }, src: "fda", date: "22 May 2026" },

      /* ---- Bowel ---- */
      { cancer: "colorectal", marker: "braf", line: 0, drug: "encorafenib with cetuximab and fluorouracil chemotherapy", need: { en: "BRAF V600E", hi: "BRAF V600E बदलाव" }, src: "fda", date: "24 Feb 2026" },
      { cancer: "colorectal", marker: "braf", line: 2, drug: "encorafenib with cetuximab", need: { en: "BRAF V600E, after earlier treatment", hi: "BRAF V600E बदलाव, पहले हुए इलाज के बाद" }, src: "encorafenib" },
      { cancer: "colorectal", marker: "kras", line: 3, drug: "sotorasib with panitumumab", need: { en: "KRAS G12C only, after fluoropyrimidine, oxaliplatin and irinotecan chemotherapy", hi: "सिर्फ़ KRAS G12C बदलाव, fluoropyrimidine, oxaliplatin और irinotecan कीमोथेरेपी के बाद" }, src: "fda", date: "16 Jan 2025", times: [{ months: 5.6, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-sotorasib-panitumumab-kras-g12c-mutated-colorectal-cancer" }] },
      { cancer: "colorectal", marker: "kras", line: 3, drug: "adagrasib with cetuximab", need: { en: "KRAS G12C only, after fluoropyrimidine, oxaliplatin and irinotecan chemotherapy", hi: "सिर्फ़ KRAS G12C बदलाव, fluoropyrimidine, oxaliplatin और irinotecan कीमोथेरेपी के बाद" }, src: "fda", date: "21 Jun 2024", early: true },
      { cancer: "colorectal", marker: "msi", line: 0, drug: "pembrolizumab", need: { en: "MSI-High or dMMR", hi: "MSI-High या dMMR" }, src: "pembrolizumab" },
      { cancer: "colorectal", marker: "msi", line: 0, drug: "nivolumab with ipilimumab", need: { en: "MSI-High or dMMR", hi: "MSI-High या dMMR" }, src: "fda", date: "8 Apr 2025", times: [{ months: null, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-nivolumab-ipilimumab-unresectable-or-metastatic-msi-h-or-dmmr-colorectal-cancer" }] },
      { cancer: "colorectal", marker: "msi", line: 3, drug: "nivolumab", need: { en: "MSI-High or dMMR, after fluoropyrimidine, oxaliplatin and irinotecan chemotherapy", hi: "MSI-High या dMMR, fluoropyrimidine, oxaliplatin और irinotecan कीमोथेरेपी के बाद" }, src: "nivolumab" },
      { cancer: "colorectal", marker: "her2", hideIf: ["kras"], line: 3, drug: "tucatinib with trastuzumab", need: { en: "HER2 positive with no RAS change, after fluoropyrimidine, oxaliplatin and irinotecan chemotherapy", hi: "HER2 पॉज़िटिव और RAS में बदलाव न हो, fluoropyrimidine, oxaliplatin और irinotecan कीमोथेरेपी के बाद" }, src: "fda", date: "19 Jan 2023", early: true },
      { cancer: "colorectal", marker: "", line: 3, drug: "trifluridine and tipiracil with bevacizumab", need: { en: "After several earlier treatments", hi: "पहले हुए कई इलाजों के बाद" }, src: "fda", date: "2 Aug 2023" },
      { cancer: "colorectal", marker: "", line: 3, drug: "fruquintinib", need: { en: "After several earlier treatments", hi: "पहले हुए कई इलाजों के बाद" }, src: "fda", date: "8 Nov 2023" },

      /* ---- Stomach ---- */
      { cancer: "stomach", marker: "her2", line: 1, drug: "zanidatamab with tislelizumab and chemotherapy", need: { en: "HER2 positive", hi: "HER2 पॉज़िटिव" }, src: "fda", date: "25 Aug 2026", times: [{ months: 12.4, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-zanidatamab-hrii-and-tislelizumab-jsgr-her2-positive-gastric-gastroesophageal-junction" }] },
      { cancer: "stomach", marker: "her2", line: 1, drug: "pembrolizumab with trastuzumab and chemotherapy", need: { en: "HER2 positive and PD-L1 positive (CPS 1 or more)", hi: "HER2 पॉज़िटिव और PD-L1 पॉज़िटिव (CPS 1 या ज़्यादा)" }, src: "fda", date: "19 Mar 2025", times: [{ months: 10.9, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-pembrolizumab-her2-positive-gastric-or-gastroesophageal-junction-adenocarcinoma" }] },
      { cancer: "stomach", marker: "her2", line: 1, drug: "trastuzumab with chemotherapy", need: { en: "HER2 positive", hi: "HER2 पॉज़िटिव" }, src: "stomach" },
      { cancer: "stomach", marker: "her2", line: 2, drug: "trastuzumab deruxtecan", need: { en: "HER2 positive, after treatment with trastuzumab", hi: "HER2 पॉज़िटिव, trastuzumab वाले इलाज के बाद" }, src: "tdxd", times: [{ months: 5.6, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-fam-trastuzumab-deruxtecan-nxki-her2-positive-gastric-adenocarcinomas" }] },
      { cancer: "stomach", marker: "pdl1", line: 0, drug: "nivolumab with chemotherapy", need: { en: "PD-L1 positive", hi: "PD-L1 पॉज़िटिव" }, src: "nivolumab" },
      { cancer: "stomach", marker: "", hideIf: ["her2"], line: 1, drug: "pembrolizumab with chemotherapy", need: { en: "HER2 negative", hi: "HER2 नेगेटिव" }, src: "fda", date: "16 Nov 2023", times: [{ months: 6.9, kind: "grew", url: "https://www.fda.gov/drugs/cancer-approvals/fda-approves-pembrolizumab-chemotherapy-her2-negative-gastric-or-gastroesophageal-junction" }] },

      /* ---- Ovary, womb, cervix ---- */
      { cancer: "ovarian", marker: "brca", line: 1, drug: "olaparib, alone or with bevacizumab", need: { en: "BRCA change, to keep control after first platinum chemotherapy has worked", hi: "BRCA बदलाव, पहली प्लैटिनम कीमोथेरेपी के असर के बाद काबू बनाए रखने के लिए" }, src: "olaparib" },
      { cancer: "ovarian", marker: "pdl1", line: 2, drug: "pembrolizumab with paclitaxel, with or without bevacizumab", need: { en: "PD-L1 positive (CPS 1 or more) and platinum no longer works, after one or two earlier treatments", hi: "PD-L1 पॉज़िटिव (CPS 1 या ज़्यादा) और प्लैटिनम असर न करे, एक या दो इलाजों के बाद" }, src: "fda", date: "10 Feb 2026", times: [{ months: 8.3, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-pembrolizumab-paclitaxel-platinum-resistant-epithelial-ovarian-fallopian-tube-or" }] },
      { cancer: "ovarian", marker: "", line: 2, drug: "relacorilant with nab-paclitaxel", need: { en: "Platinum no longer works, after one to three earlier treatments including bevacizumab", hi: "प्लैटिनम असर न करे, bevacizumab समेत एक से तीन इलाजों के बाद" }, src: "fda", date: "25 Mar 2026", times: [{ months: 6.5, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-relacorilant-nab-paclitaxel-platinum-resistant-epithelial-ovarian-fallopian-tube-or" }] },
      { cancer: "endometrial", marker: "msi", line: 0, drug: "durvalumab with carboplatin and paclitaxel", need: { en: "Cancer that is dMMR", hi: "dMMR वाला कैंसर" }, src: "fda", date: "14 Jun 2024" },
      { cancer: "endometrial", marker: "msi", line: 2, drug: "dostarlimab", need: { en: "dMMR, after platinum chemotherapy", hi: "dMMR, प्लैटिनम कीमोथेरेपी के बाद" }, src: "fda", date: "9 Feb 2023" },
      { cancer: "endometrial", marker: "msi", line: 2, drug: "pembrolizumab", need: { en: "MSI-High or dMMR, after earlier treatment", hi: "MSI-High या dMMR, पहले हुए इलाज के बाद" }, src: "pembrolizumab" },
      { cancer: "endometrial", marker: "msi", results: ["notfound"], line: 2, drug: "pembrolizumab with lenvatinib", need: { en: "Not MSI-High or dMMR, after earlier treatment", hi: "MSI-High या dMMR न हो, पहले हुए इलाज के बाद" }, src: "pembrolizumab" },
      { cancer: "endometrial", marker: "", line: 0, drug: "pembrolizumab or dostarlimab, with carboplatin and paclitaxel", need: { en: "Advanced cancer, or cancer that has come back", hi: "बढ़ा हुआ कैंसर, या लौट आया कैंसर" }, src: "fda", date: "17 Jun 2024 and 1 Aug 2024", times: [{ months: 11.8, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-expands-endometrial-cancer-indication-dostarlimab-gxly-chemotherapy", of: { en: "Dostarlimab combination", hi: "dostarlimab वाला इलाज" } }, { months: 11.1, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-pembrolizumab-chemotherapy-primary-advanced-or-recurrent-endometrial-carcinoma", of: { en: "Pembrolizumab combination, cancer that is not dMMR", hi: "pembrolizumab वाला इलाज, जब कैंसर dMMR न हो" } }] },
      { cancer: "cervical", marker: "pdl1", line: 0, drug: "pembrolizumab with chemotherapy, with or without bevacizumab", need: { en: "PD-L1 positive", hi: "PD-L1 पॉज़िटिव" }, src: "pembrolizumab", times: [{ months: 10.4, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-pembrolizumab-combination-first-line-treatment-cervical-cancer" }] },
      { cancer: "cervical", marker: "pdl1", line: 2, drug: "pembrolizumab", need: { en: "PD-L1 positive, after chemotherapy", hi: "PD-L1 पॉज़िटिव, कीमोथेरेपी के बाद" }, src: "pembrolizumab" },
      { cancer: "cervical", marker: "", line: 2, drug: "tisotumab vedotin", need: { en: "After chemotherapy", hi: "कीमोथेरेपी के बाद" }, src: "fda", date: "29 Apr 2024", times: [{ months: 4.2, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-tisotumab-vedotin-tftv-recurrent-or-metastatic-cervical-cancer" }] },

      /* ---- Prostate, pancreas ---- */
      { cancer: "prostate", marker: "brca", line: 0, drug: "olaparib with abiraterone", need: { en: "BRCA change, when hormone-lowering treatment no longer works", hi: "BRCA बदलाव, जब हार्मोन घटाने वाला इलाज असर न करे" }, src: "fda", date: "31 May 2023" },
      { cancer: "prostate", marker: "brca", line: 0, drug: "niraparib with abiraterone", need: { en: "BRCA change when hormone-lowering treatment no longer works, or BRCA2 change while it still works", hi: "BRCA बदलाव, जब हार्मोन घटाने वाला इलाज असर न करे, या BRCA2 बदलाव, जब वह असर कर रहा हो" }, src: "fda", date: "11 Aug 2023 and 12 Dec 2025" },
      { cancer: "prostate", marker: "brca", line: 0, drug: "talazoparib with enzalutamide", need: { en: "A change in BRCA or a related DNA repair gene", hi: "BRCA या DNA की मरम्मत वाले किसी संबंधित जीन में बदलाव" }, src: "fda", date: "20 Jun 2023", times: [{ months: null, kind: "grew", url: "https://www.fda.gov/drugs/drug-approvals-and-databases/fda-approves-talazoparib-enzalutamide-hrr-gene-mutated-metastatic-castration-resistant-prostate" }] },
      { cancer: "prostate", marker: "brca", line: 2, drug: "rucaparib", need: { en: "BRCA change, after a newer hormone medicine", hi: "BRCA बदलाव, नई पीढ़ी की हार्मोन दवा के बाद" }, src: "fda", date: "17 Dec 2025", times: [{ months: 11.2, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-grants-regular-approval-rucaparib-metastatic-castration-resistant-prostate-cancer" }] },
      { cancer: "prostate", marker: "brca", line: 2, drug: "olaparib", need: { en: "Change in certain DNA repair genes, after enzalutamide or abiraterone", hi: "DNA की मरम्मत वाले कुछ जीनों में बदलाव, enzalutamide या abiraterone के बाद" }, src: "olaparib", times: [{ months: 7.4, kind: "grew", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/208558s031lbl.pdf" }] },
      { cancer: "pancreatic", marker: "brca", line: 1, drug: "olaparib", need: { en: "Inherited BRCA change, to keep control after first platinum chemotherapy", hi: "आनुवंशिक BRCA बदलाव, पहली प्लैटिनम कीमोथेरेपी के बाद काबू बनाए रखने के लिए" }, src: "olaparib", times: [{ months: 7.4, kind: "grew", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/208558s031lbl.pdf" }] },
      { cancer: "pancreatic", marker: "", line: 1, drug: "irinotecan liposome with oxaliplatin, fluorouracil and leucovorin", need: { en: "Cancer that has spread", hi: "फैल चुका कैंसर" }, src: "fda", date: "13 Feb 2024", times: [{ months: 7.4, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-irinotecan-liposome-first-line-treatment-metastatic-pancreatic-adenocarcinoma" }] },
      { cancer: "pancreatic", marker: "", line: 2, drug: "daraxonrasib", need: { en: "After at least one earlier treatment, or when combination chemotherapy is not suitable", hi: "कम से कम एक इलाज के बाद, या जब कई दवाओं वाली कीमोथेरेपी ठीक न हो" }, src: "fda", date: "26 Aug 2026", times: [{ months: 7.2, kind: "grew", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2026/220910Orig1s000MultidisciplineR.pdf" }] },

      /* ---- Head and neck, thyroid, bladder, liver, melanoma ---- */
      { cancer: "headneck", marker: "pdl1", line: 1, drug: "pembrolizumab", need: { en: "PD-L1 positive", hi: "PD-L1 पॉज़िटिव" }, src: "pembrolizumab" },
      { cancer: "headneck", marker: "", line: 1, drug: "pembrolizumab with platinum chemotherapy and fluorouracil", need: { en: "Squamous cell type", hi: "स्क्वैमस सेल प्रकार" }, src: "pembrolizumab" },
      { cancer: "headneck", marker: "", line: 2, drug: "nivolumab or pembrolizumab", need: { en: "Squamous cell type, after platinum chemotherapy", hi: "स्क्वैमस सेल प्रकार, प्लैटिनम कीमोथेरेपी के बाद" }, src: "nivolumab" },
      { cancer: "headneck", marker: "", line: 3, drug: "amivantamab with hyaluronidase", need: { en: "Squamous cell type, not HPV-related throat cancer, after both platinum chemotherapy and immunotherapy", hi: "स्क्वैमस सेल प्रकार, HPV से जुड़ा गले का कैंसर न हो, प्लैटिनम कीमोथेरेपी और इम्यूनोथेरेपी दोनों के बाद" }, src: "fda", date: "5 Nov 2026", early: true },
      { cancer: "thyroid", marker: "braf", line: 0, drug: "dabrafenib with trametinib", need: { en: "Anaplastic thyroid cancer with BRAF V600E", hi: "एनाप्लास्टिक थायरॉइड कैंसर, BRAF V600E बदलाव के साथ" }, src: "dabrafenib" },
      { cancer: "bladder", marker: "", line: 0, drug: "enfortumab vedotin with pembrolizumab", need: { en: "Cancer that has spread", hi: "फैल चुका कैंसर" }, src: "fda", date: "15 Dec 2023", times: [{ months: 12.5, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-enfortumab-vedotin-ejfv-pembrolizumab-locally-advanced-or-metastatic-urothelial-cancer" }] },
      { cancer: "bladder", marker: "", line: 1, drug: "nivolumab with cisplatin and gemcitabine", need: { en: "Cancer that has spread", hi: "फैल चुका कैंसर" }, src: "fda", date: "6 Mar 2024" },
      { cancer: "bladder", marker: "", line: 2, drug: "nivolumab", need: { en: "After platinum chemotherapy", hi: "प्लैटिनम कीमोथेरेपी के बाद" }, src: "nivolumab" },
      { cancer: "liver", marker: "", line: 1, drug: "nivolumab with ipilimumab", need: { en: "Hepatocellular type", hi: "हेपैटोसेल्युलर प्रकार" }, src: "fda", date: "11 Apr 2025" },
      { cancer: "liver", marker: "", line: 2, drug: "nivolumab with ipilimumab", need: { en: "Hepatocellular type, after sorafenib", hi: "हेपैटोसेल्युलर प्रकार, sorafenib के बाद" }, src: "nivolumab" },
      { cancer: "melanoma", marker: "braf", line: 0, drug: "dabrafenib with trametinib", need: { en: "A BRAF V600 change", hi: "BRAF V600 बदलाव" }, src: "dabrafenib" },
      { cancer: "melanoma", marker: "braf", line: 0, drug: "encorafenib with binimetinib", need: { en: "A BRAF V600 change", hi: "BRAF V600 बदलाव" }, src: "encorafenib", times: [{ months: 14.9, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-encorafenib-and-binimetinib-combination-unresectable-or-metastatic-melanoma-braf" }] },
      { cancer: "melanoma", marker: "", line: 0, drug: "nivolumab, alone or with ipilimumab", need: { en: "Cancer that has spread", hi: "फैल चुका कैंसर" }, src: "nivolumab" },
      { cancer: "melanoma", marker: "", line: 0, drug: "pembrolizumab", need: { en: "Cancer that has spread", hi: "फैल चुका कैंसर" }, src: "pembrolizumab" },
      { cancer: "melanoma", marker: "", line: 2, drug: "vusolimogene oderparepvec with nivolumab", need: { en: "After immunotherapy that blocks PD-1", hi: "PD-1 को रोकने वाली इम्यूनोथेरेपी के बाद" }, src: "fda", date: "6 Aug 2026", early: true },
      { cancer: "melanoma", marker: "", line: 2, drug: "lifileucel", need: { en: "After immunotherapy that blocks PD-1, and after a BRAF medicine if BRAF V600 is changed", hi: "PD-1 को रोकने वाली इम्यूनोथेरेपी के बाद, और BRAF V600 में बदलाव हो तो BRAF की दवा के बाद" }, src: "fda", date: "16 Feb 2024", early: true },

      /* ---- Treatments that need no marker, or a negative one ---- */
      { cancer: "prostate", marker: "", line: 0, drug: "abiraterone with prednisone", need: { en: "Cancer that has spread", hi: "फैल चुका कैंसर" }, src: "abiraterone" },
      { cancer: "prostate", marker: "", line: 0, drug: "enzalutamide", need: { en: "Cancer that has spread, or no longer responds to hormone-lowering treatment", hi: "फैल चुका कैंसर, या जिस पर हार्मोन घटाने वाला इलाज असर न करे" }, src: "enzalutamide" },
      { cancer: "prostate", marker: "", line: 0, drug: "darolutamide", need: { en: "Cancer that has spread and still responds to hormone-lowering treatment", hi: "फैल चुका कैंसर, जिस पर हार्मोन घटाने वाला इलाज अब भी असर कर रहा हो" }, src: "fda", date: "3 Jun 2025", times: [{ months: null, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-darolutamide-metastatic-castration-sensitive-prostate-cancer" }] },
      { cancer: "prostate", marker: "", line: 0, drug: "docetaxel", need: { en: "Cancer that has spread and no longer responds to hormone-lowering treatment", hi: "फैल चुका कैंसर, जिस पर हार्मोन घटाने वाला इलाज असर न करे" }, src: "docetaxel" },
      { cancer: "prostate", marker: "", line: 2, drug: "cabazitaxel with prednisone", need: { en: "Hormone-lowering treatment no longer works, after chemotherapy that included docetaxel", hi: "हार्मोन घटाने वाला इलाज असर न करे, docetaxel वाली कीमोथेरेपी के बाद" }, src: "cabazitaxel" },
      { cancer: "prostate", marker: "", line: 2, drug: "lutetium Lu 177 vipivotide tetraxetan", need: { en: "PSMA positive on a scan, after a newer hormone medicine", hi: "स्कैन में PSMA पॉज़िटिव, नई पीढ़ी की हार्मोन दवा के बाद" }, src: "fda", date: "28 Mar 2025" },
      { cancer: "liver", marker: "", line: 1, drug: "atezolizumab with bevacizumab", need: { en: "Hepatocellular type, with no earlier drug treatment", hi: "हेपैटोसेल्युलर प्रकार, पहले दवा वाला इलाज न हुआ हो" }, src: "atezolizumab" },
      { cancer: "liver", marker: "", line: 1, drug: "lenvatinib", need: { en: "Hepatocellular type", hi: "हेपैटोसेल्युलर प्रकार" }, src: "lenvatinib" },
      { cancer: "liver", marker: "", line: 0, drug: "durvalumab with tremelimumab", need: { en: "Hepatocellular type", hi: "हेपैटोसेल्युलर प्रकार" }, src: "durvalumab" },
      { cancer: "liver", marker: "", line: 0, drug: "sorafenib", need: { en: "Hepatocellular type", hi: "हेपैटोसेल्युलर प्रकार" }, src: "sorafenib" },
      { cancer: "liver", marker: "", line: 2, drug: "cabozantinib or regorafenib", need: { en: "Hepatocellular type, after sorafenib", hi: "हेपैटोसेल्युलर प्रकार, sorafenib के बाद" }, src: "cabozantinib", times: [{ months: 5.2, kind: "grew", url: "https://www.fda.gov/drugs/fda-approves-cabozantinib-hepatocellular-carcinoma", of: { en: "Cabozantinib", hi: "cabozantinib" } }] },
      { cancer: "liver", marker: "", line: 2, drug: "ramucirumab", need: { en: "Hepatocellular type with a high AFP blood test, after sorafenib", hi: "हेपैटोसेल्युलर प्रकार, खून में AFP ज़्यादा, sorafenib के बाद" }, src: "ramucirumab" },
      { cancer: "stomach", marker: "", line: 2, drug: "ramucirumab, with or without chemotherapy", need: { en: "After earlier chemotherapy", hi: "पहले हुई कीमोथेरेपी के बाद" }, src: "stomach" },
      { cancer: "stomach", marker: "", line: 3, drug: "trifluridine and tipiracil", need: { en: "After earlier treatments", hi: "पहले हुए इलाजों के बाद" }, src: "stomach" },
      { cancer: "breast", marker: "", hideIf: ["her2"], line: 1, drug: "ribociclib or palbociclib, with an aromatase inhibitor", need: { en: "Hormone receptor positive and HER2 negative, with no hormone treatment for this cancer yet", hi: "हार्मोन रिसेप्टर पॉज़िटिव और HER2 नेगेटिव, इस कैंसर के लिए अब तक हार्मोन इलाज न हुआ हो" }, src: "ribociclib", times: [{ months: 27.6, kind: "grew", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2019/207103Orig1s008.pdf", of: { en: "Palbociclib with letrozole", hi: "palbociclib, letrozole के साथ" } }] },
      { cancer: "breast", marker: "", hideIf: ["her2"], line: 2, drug: "palbociclib with fulvestrant", need: { en: "Hormone receptor positive and HER2 negative, after hormone treatment", hi: "हार्मोन रिसेप्टर पॉज़िटिव और HER2 नेगेटिव, हार्मोन इलाज के बाद" }, src: "palbociclib", times: [{ months: 9.5, kind: "grew", url: "https://www.fda.gov/drugs/informationondrugs/approveddrugs/ucm487080.htm" }] },
      { cancer: "breast", marker: "", hideIf: ["her2"], line: 3, drug: "sacituzumab govitecan", need: { en: "Hormone receptor positive and HER2 negative, after hormone treatment and at least two other drug treatments", hi: "हार्मोन रिसेप्टर पॉज़िटिव और HER2 नेगेटिव, हार्मोन इलाज और कम से कम दो और दवा वाले इलाजों के बाद" }, src: "sacituzumab", times: [{ months: 5.5, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-sacituzumab-govitecan-hziy-hr-positive-breast-cancer" }] },
      { cancer: "thyroid", marker: "", line: 0, drug: "lenvatinib or sorafenib", need: { en: "When radioactive iodine did not work", hi: "जब रेडियोएक्टिव आयोडीन ने असर न किया हो" }, src: "lenvatinib" },
      { cancer: "thyroid", marker: "", line: 2, drug: "cabozantinib", need: { en: "Differentiated type, after a medicine that blocks VEGF, when radioactive iodine is not an option", hi: "डिफ़रेंशिएटेड प्रकार, VEGF को रोकने वाली दवा के बाद, जब रेडियोएक्टिव आयोडीन न दी जा सके" }, src: "cabozantinib", times: [{ months: 11.0, kind: "grew", url: "https://www.fda.gov/drugs/resources-information-approved-drugs/fda-approves-cabozantinib-differentiated-thyroid-cancer" }] },
      { cancer: "colorectal", marker: "kras", results: ["notfound"], line: 1, drug: "panitumumab with FOLFOX chemotherapy", need: { en: "No RAS change", hi: "RAS में बदलाव न हो" }, src: "panitumumab" },
      { cancer: "colorectal", marker: "kras", results: ["notfound"], line: 1, drug: "cetuximab with FOLFIRI chemotherapy", need: { en: "No KRAS change, and the EGFR protein is present", hi: "KRAS में बदलाव न हो, और EGFR प्रोटीन मौजूद हो" }, src: "cetuximab" },
      { cancer: "colorectal", marker: "kras", results: ["notfound"], line: 3, drug: "panitumumab", need: { en: "No RAS change, after fluoropyrimidine, oxaliplatin and irinotecan chemotherapy", hi: "RAS में बदलाव न हो, fluoropyrimidine, oxaliplatin और irinotecan कीमोथेरेपी के बाद" }, src: "panitumumab" },
      { cancer: "colorectal", marker: "", line: 1, drug: "bevacizumab with fluorouracil chemotherapy", need: { en: "Cancer that has spread", hi: "फैल चुका कैंसर" }, src: "bevacizumab" },
      { cancer: "colorectal", marker: "", line: 2, drug: "ramucirumab with FOLFIRI chemotherapy", need: { en: "After bevacizumab, oxaliplatin and a fluoropyrimidine", hi: "bevacizumab, oxaliplatin और fluoropyrimidine के बाद" }, src: "ramucirumab" },
      { cancer: "lung", marker: "", line: 2, drug: "docetaxel", need: { en: "After platinum chemotherapy", hi: "प्लैटिनम कीमोथेरेपी के बाद" }, src: "docetaxel" },
      { cancer: "melanoma", marker: "braf", line: 0, drug: "atezolizumab with cobimetinib and vemurafenib", need: { en: "A BRAF V600 change", hi: "BRAF V600 बदलाव" }, src: "atezolizumab" },

      /* ---- Any solid tumour ---- */
      { cancer: "any", except: ["colorectal", "endometrial"], marker: "msi", line: 2, drug: "pembrolizumab or dostarlimab", need: { en: "MSI-High or dMMR, after earlier treatment, when there is no better choice", hi: "MSI-High या dMMR, पहले हुए इलाज के बाद, जब कोई बेहतर विकल्प न हो" }, src: "any" },
      { cancer: "any", marker: "tmb", line: 2, drug: "pembrolizumab", need: { en: "High TMB by the FDA’s current cut-off, after earlier treatment, when there is no better choice", hi: "FDA की मौजूदा सीमा के हिसाब से ज़्यादा TMB, पहले हुए इलाज के बाद, जब कोई बेहतर विकल्प न हो" }, src: "fda", date: "16 Oct 2026" },
      { cancer: "any", marker: "ntrk", line: 2, drug: "larotrectinib, entrectinib or repotrectinib", need: { en: "NTRK fusion, after earlier treatment or when there is no good alternative", hi: "NTRK फ़्यूज़न, पहले हुए इलाज के बाद या जब कोई अच्छा विकल्प न हो" }, src: "any" },
      { cancer: "any", except: ["lung", "melanoma", "thyroid", "colorectal"], marker: "braf", line: 2, drug: "dabrafenib with trametinib", need: { en: "BRAF V600E, after earlier treatment, when there is no better choice", hi: "BRAF V600E बदलाव, पहले हुए इलाज के बाद, जब कोई बेहतर विकल्प न हो" }, src: "any", early: true },
      { cancer: "any", except: ["breast", "stomach"], marker: "her2", line: 2, drug: "trastuzumab deruxtecan", need: { en: "Strongly HER2 positive (IHC 3+), after earlier treatment, when there is no better choice", hi: "HER2 बहुत पॉज़िटिव (IHC 3+), पहले हुए इलाज के बाद, जब कोई बेहतर विकल्प न हो" }, src: "any", early: true }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
