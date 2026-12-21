/*
  Sumer: medical reference file.

  Medical content is here and in approvals.js (FDA-approved treatments). A
  clinician or translator can review both without reading any other code.

  Rules (tests/check.mjs enforces them):
  - Every explanation lists at least one source id from `sources`.
  - Every text has every language listed in `languages`.
  - No medicine names, no survival or outcome statements, no advice.
  - Questions are questions. They end with a question mark.

  Placeholders: {m} = marker name or names, {cancer} = cancer type in a sentence.
*/
(function (root) {
  "use strict";

  root.RQ_REFERENCE = {
    version: "0.1.0",
    sourcesLookedUp: "2026-12-21",

    // Set `done` to true only after a clinician has checked every line below.
    // Until then the site shows a "not yet checked" notice.
    clinicianReview: { done: false, by: "", date: "" },

    languages: ["en", "hi"],
    joinWord: { en: " and ", hi: " और " },

    sources: {
      infection: {
        publisher: "US National Cancer Institute",
        title: "Infection and Neutropenia during Cancer Treatment",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/infection",
        dated: ""
      },
      chemoBook: {
        publisher: "US National Cancer Institute",
        title: "Chemotherapy and You",
        url: "https://www.cancer.gov/publications/patient-education/chemotherapy-and-you.pdf",
        dated: ""
      },
      bleeding: {
        publisher: "US National Cancer Institute",
        title: "Bleeding, Bruising, and Cancer Treatment",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/bleeding-bruising",
        dated: ""
      },
      organs: {
        publisher: "US National Cancer Institute",
        title: "Organ-Related Inflammation and Immunotherapy",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/organ-inflammation",
        dated: ""
      },
      immuneEffects: {
        publisher: "US National Cancer Institute",
        title: "Immunotherapy Side Effects",
        url: "https://www.cancer.gov/about-cancer/treatment/types/immunotherapy/side-effects",
        dated: ""
      },
      skin: {
        publisher: "US National Cancer Institute",
        title: "Skin and Nail Changes during Cancer Treatment",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/skin-nail-changes",
        dated: ""
      },
      radiation: {
        publisher: "US National Cancer Institute",
        title: "Radiation Therapy Side Effects",
        url: "https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/side-effects",
        dated: ""
      },
      chestVein: {
        publisher: "US National Cancer Institute",
        title: "Cardiopulmonary Syndromes (PDQ), health professional version",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/cardiopulmonary-hp-pdq",
        dated: ""
      },
      spine: {
        publisher: "Cancer Research UK",
        title: "Spinal cord compression and cancer",
        url: "https://www.cancerresearchuk.org/about-cancer/coping-with-cancer/coping-physically/spinal/what-spinal-cord-compression-is",
        dated: ""
      },
      palliative: {
        publisher: "US National Cancer Institute",
        title: "Palliative Care in Cancer",
        url: "https://www.cancer.gov/about-cancer/advanced-cancer/care-choices/palliative-care-fact-sheet",
        dated: ""
      },
      careChoices: {
        publisher: "US National Cancer Institute",
        title: "Choices for Care with Advanced Cancer",
        url: "https://www.cancer.gov/about-cancer/advanced-cancer/care-choices",
        dated: ""
      },
      careAtHome: {
        publisher: "US National Cancer Institute",
        title: "End-of-Life Care for People Who Have Cancer",
        url: "https://www.cancer.gov/about-cancer/advanced-cancer/care-choices/care-fact-sheet",
        dated: ""
      },
      advancedBook: {
        publisher: "US National Cancer Institute",
        title: "Coping with Advanced Cancer",
        url: "https://www.cancer.gov/publications/patient-education/advancedcancer.pdf",
        dated: ""
      },
      painBook: {
        publisher: "US National Cancer Institute",
        title: "Cancer Pain Control",
        url: "https://www.cancer.gov/publications/patient-education/paincontrol.pdf",
        dated: ""
      },
      painPage: {
        publisher: "US National Cancer Institute",
        title: "Pain and Cancer Treatment",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/pain",
        dated: ""
      },
      painLeaflet: {
        publisher: "US National Cancer Institute",
        title: "Cancer Pain (PDQ), patient version",
        url: "https://www.cancer.gov/about-cancer/treatment/side-effects/pain/pain-pdq",
        dated: ""
      },
      myths: {
        publisher: "US National Cancer Institute",
        title: "Common Cancer Myths and Misconceptions",
        url: "https://www.cancer.gov/about-cancer/causes-prevention/risk/myths",
        dated: ""
      },
      childTalk: {
        publisher: "US National Cancer Institute",
        title: "Talking to Children about Your Cancer",
        url: "https://www.cancer.gov/about-cancer/coping/adjusting-to-cancer/talk-to-children",
        dated: ""
      },
      treatAsk: {
        publisher: "US National Cancer Institute",
        title: "Questions to Ask Your Doctor about Treatment",
        url: "https://www.cancer.gov/about-cancer/treatment/questions",
        dated: ""
      },
      emergency112: {
        publisher: "Government of India",
        title: "Emergency number 112",
        url: "https://112.gov.in/about",
        dated: ""
      },
      teleManas: {
        publisher: "Ministry of Health and Family Welfare, India",
        title: "Tele-MANAS",
        url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1866498",
        dated: ""
      },
      saathSaath: {
        publisher: "Indian Association of Palliative Care",
        title: "Saath-Saath helpline",
        url: "https://www.palliativecare.in/saath-saath-helpline-launched-by-consortium-of-indian-palliative-care-organisations/",
        dated: ""
      },
      researchActive: {
        publisher: "Gut (medical journal)",
        title: "High hospital research participation and improved colorectal cancer outcomes in England",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5256392/",
        dated: "20 Oct 2016"
      },
      openalex: {
        publisher: "OpenAlex",
        title: "Open catalogue of research papers",
        url: "https://openalex.org/",
        dated: ""
      },
      ror: {
        publisher: "Research Organization Registry",
        title: "Open register of hospitals and research organisations",
        url: "https://ror.org/",
        dated: ""
      },
      geonames: {
        publisher: "GeoNames",
        title: "Towns and postal codes (CC BY 4.0)",
        url: "https://www.geonames.org/",
        dated: ""
      },
      findcare: {
        publisher: "US National Cancer Institute",
        title: "Finding Cancer Care",
        url: "https://www.cancer.gov/about-cancer/managing-care/finding-cancer-care",
        dated: ""
      },
      talk: {
        publisher: "US National Cancer Institute",
        title: "Talking with Your Health Care Team",
        url: "https://www.cancer.gov/about-cancer/coping/adjusting-to-cancer/talk-with-doctors",
        dated: ""
      },
      tumorBoard: {
        publisher: "US National Cancer Institute",
        title: "Pathology Reports",
        url: "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/pathology-reports-fact-sheet",
        dated: ""
      },
      secondDoctor: {
        publisher: "US National Cancer Institute",
        title: "Lip and Oral Cavity Cancer Treatment (section on second opinions)",
        url: "https://www.cancer.gov/types/head-and-neck/patient/adult/lip-mouth-treatment-pdq",
        dated: ""
      },
      caregiver: {
        publisher: "US National Cancer Institute",
        title: "Support for Cancer Caregivers: Caring for the Caregiver",
        url: "https://www.cancer.gov/publications/patient-education/caring-for-the-caregiver.pdf",
        dated: ""
      },
      caregiverFile: {
        publisher: "US National Cancer Institute",
        title: "When Someone You Love Is Being Treated for Cancer",
        url: "https://www.cancer.gov/publications/patient-education/when-someone-you-love-is-treated.pdf",
        dated: ""
      },
      medicalOncologist: {
        publisher: "US National Cancer Institute",
        title: "Dictionary of Cancer Terms: medical oncologist",
        url: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/medical-oncologist",
        dated: ""
      },
      ratings: {
        publisher: "Journal of the American Medical Informatics Association",
        title: "Online physician ratings fail to predict actual performance on measures of quality, value, and peer review",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7646854",
        dated: ""
      },
      nmc: {
        publisher: "National Medical Commission, India",
        title: "Indian Medical Register",
        url: "https://nmc.org.in/information-desk/indian-medical-register",
        dated: ""
      },
      ncgMembers: {
        publisher: "National Cancer Grid, India",
        title: "National Cancer Grid: member hospitals by state",
        url: "https://www.ncgindia.org/hospitals-and-institutions/members",
        dated: ""
      },
      pmjay: {
        publisher: "National Health Authority, India",
        title: "Find a PM-JAY (Ayushman) hospital",
        url: "https://hospitals.pmjay.gov.in/Search",
        dated: ""
      },
      testing: {
        publisher: "US National Cancer Institute",
        title: "Biomarker Testing for Cancer Treatment",
        url: "https://www.cancer.gov/about-cancer/treatment/types/biomarker-testing-cancer-treatment",
        dated: "14 Dec 2021"
      },
      markers: {
        publisher: "US National Cancer Institute",
        title: "Tumor Marker Tests in Common Use",
        url: "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-list",
        dated: "7 Dec 2023"
      },
      targeted: {
        publisher: "US National Cancer Institute",
        title: "Targeted Therapy to Treat Cancer",
        url: "https://www.cancer.gov/about-cancer/treatment/types/targeted-therapies",
        dated: ""
      },
      checkpoint: {
        publisher: "US National Cancer Institute",
        title: "Immune Checkpoint Inhibitors",
        url: "https://www.cancer.gov/about-cancer/treatment/types/immunotherapy/checkpoint-inhibitors",
        dated: ""
      },
      brca: {
        publisher: "US National Cancer Institute",
        title: "BRCA fact sheet",
        url: "https://www.cancer.gov/about-cancer/causes-prevention/genetics/brca-fact-sheet",
        dated: "19 Jul 2024"
      },
      lung: {
        publisher: "US National Cancer Institute",
        title: "Advances in Lung Cancer Research",
        url: "https://www.cancer.gov/types/lung/research",
        dated: "1 Nov 2024"
      },
      melanoma: {
        publisher: "US National Cancer Institute",
        title: "Advances in Melanoma and Other Skin Cancers Research",
        url: "https://www.cancer.gov/types/skin/research",
        dated: ""
      },
      breast: {
        publisher: "US National Cancer Institute",
        title: "Tests for Breast Cancer Biomarkers",
        url: "https://www.cancer.gov/types/breast/diagnosis/breast-cancer-biomarker-tests",
        dated: "2 Dec 2025"
      },
      breastPdq: {
        publisher: "US National Cancer Institute",
        title: "Breast Cancer Treatment (PDQ), health professional version",
        url: "https://www.cancer.gov/types/breast/hp/breast-treatment-pdq",
        dated: ""
      },
      colonPdq: {
        publisher: "US National Cancer Institute",
        title: "Colon Cancer Treatment (PDQ), health professional version",
        url: "https://www.cancer.gov/types/colorectal/hp/colon-treatment-pdq",
        dated: ""
      },
      agnosticPdq: {
        publisher: "US National Cancer Institute",
        title: "Agnostic Cancer Therapies (PDQ), health professional version",
        url: "https://www.cancer.gov/about-cancer/treatment/types/agnostic-cancer-therapies-hp-pdq",
        dated: ""
      },
      egfrTerm: {
        publisher: "US National Cancer Institute",
        title: "Dictionary: ERBB1 (EGFR) gene",
        url: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/erbb1-gene",
        dated: ""
      },
      alkTerm: {
        publisher: "US National Cancer Institute",
        title: "Dictionary: ALK positive",
        url: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/anaplastic-lymphoma-kinase-positive",
        dated: ""
      },
      ntrkTerm: {
        publisher: "US National Cancer Institute",
        title: "Dictionary: NTRK gene fusion",
        url: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/neurotrophic-tyrosine-receptor-kinase-gene-fusion",
        dated: ""
      },
      tp53News: {
        publisher: "US National Cancer Institute",
        title: "Cancer Currents: research news on TP53",
        url: "https://www.cancer.gov/news-events/cancer-currents-blog/2024/lonsurf-talzenna-cancer-tp53-mutations",
        dated: "4 Apr 2024"
      },
      lfs: {
        publisher: "US National Cancer Institute",
        title: "Li-Fraumeni Syndrome Study",
        url: "https://dceg.cancer.gov/research/what-we-study/li-fraumeni-syndrome-study",
        dated: ""
      },
      primaryTerm: {
        publisher: "US National Cancer Institute",
        title: "Dictionary: primary treatment (first-line therapy)",
        url: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/primary-treatment",
        dated: ""
      },
      lungPdq: {
        publisher: "US National Cancer Institute",
        title: "Non-Small Cell Lung Cancer Treatment (PDQ), health professional version",
        url: "https://www.cancer.gov/types/lung/hp/non-small-cell-lung-treatment-pdq",
        dated: ""
      },
      nccn: {
        publisher: "NCCN, a group of US cancer centres",
        title: "Guidelines for Patients (free)",
        url: "https://www.nccn.org/patientguidelines",
        dated: ""
      },
      nccnLines: {
        publisher: "NCCN, a group of US cancer centres",
        title: "Guidelines for Patients: Pancreatic Cancer (explains first and second line)",
        url: "https://www.nccn.org/patients/guidelines/content/PDF/pancreatic-patient.pdf",
        dated: "2026"
      },
      ncg: {
        publisher: "Network of cancer centres in India",
        title: "National Cancer Grid",
        url: "https://tmc.gov.in/ncg",
        dated: ""
      },
      fda: {
        publisher: "US Food and Drug Administration",
        title: "Cancer medicine approval notices",
        url: "https://www.fda.gov/drugs/resources-information-approved-drugs/oncology-cancerhematologic-malignancies-approval-notifications",
        dated: ""
      },
      ctgov: {
        publisher: "US National Library of Medicine",
        title: "ClinicalTrials.gov",
        url: "https://clinicaltrials.gov/",
        dated: ""
      },
      trialsAu: {
        publisher: "Cancer Australia",
        title: "Clinical trials",
        url: "https://www.canceraustralia.gov.au/impacted-cancer/treatment/clinical-trials",
        dated: ""
      },
      ctri: {
        publisher: "ICMR, India",
        title: "Clinical Trials Registry - India (CTRI)",
        url: "https://ctri.nic.in/Clinicaltrials/advancesearchmain.php",
        dated: ""
      },

      // Used by the words in terms.js and the situations in situations.js.
      nciDict: {
        publisher: "US National Cancer Institute",
        title: "NCI Dictionary of Cancer Terms",
        url: "https://www.cancer.gov/publications/dictionaries/cancer-terms",
        dated: ""
      },
      tumorGrade: {
        publisher: "US National Cancer Institute",
        title: "Tumor Grade",
        url: "https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-grade",
        dated: ""
      },
      staging: {
        publisher: "US National Cancer Institute",
        title: "Cancer Staging",
        url: "https://www.cancer.gov/about-cancer/diagnosis-staging/staging",
        dated: ""
      },
      metastatic: {
        publisher: "US National Cancer Institute",
        title: "Metastatic Cancer: When Cancer Spreads",
        url: "https://www.cancer.gov/types/metastatic-cancer",
        dated: ""
      },
      unknownPrimary: {
        publisher: "US National Cancer Institute",
        title: "Carcinoma of Unknown Primary Treatment (PDQ), patient version",
        url: "https://www.cancer.gov/types/unknown-primary/patient/unknown-primary-treatment-pdq",
        dated: ""
      },
      chemoPage: {
        publisher: "US National Cancer Institute",
        title: "Chemotherapy to Treat Cancer",
        url: "https://www.cancer.gov/about-cancer/treatment/types/chemotherapy",
        dated: ""
      },
      acsColon: {
        publisher: "American Cancer Society",
        title: "Your Colon or Rectal Pathology Report: Invasive Adenocarcinoma",
        url: "https://www.cancer.org/cancer/diagnosis-staging/tests/understanding-your-pathology-report/colon-pathology/invasive-adenocarcinoma-of-the-colon.html",
        dated: "7 Jul 2023"
      },
      acsProstate: {
        publisher: "American Cancer Society",
        title: "Your Prostate Pathology Report: Cancer (Adenocarcinoma)",
        url: "https://www.cancer.org/cancer/diagnosis-staging/tests/understanding-your-pathology-report/prostate-pathology/prostate-cancer-pathology.html",
        dated: "13 Nov 2026"
      },
      lymphCruk: {
        publisher: "Cancer Research UK",
        title: "The lymphatic system and cancer",
        url: "https://www.cancerresearchuk.org/about-cancer/what-is-cancer/body-systems-and-cancer/the-lymphatic-system-and-cancer",
        dated: ""
      },
      suvReview: {
        publisher: "PubMed Central (Seminars in Ultrasound, CT and MRI)",
        title: "PET/CT Standardized Uptake Values (SUVs) in Clinical Practice and Assessing Response to Therapy, Kinahan and Fletcher, 2010",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3026294/",
        dated: "2010"
      }
    },

    // `name` is the menu label. `inline` is the form used inside a sentence.
    // `treatment` is the National Cancer Institute page to read about the usual treatment.
    cancers: [
      { id: "lung", name: { en: "Lung cancer (non-small cell)", hi: "फेफड़ों का कैंसर (नॉन-स्मॉल सेल)" }, inline: { en: "non-small cell lung cancer", hi: "फेफड़ों के कैंसर" },
        treatment: [{ title: "Non-Small Cell Lung Cancer Treatment", url: "https://www.cancer.gov/types/lung/patient/non-small-cell-lung-treatment-pdq" }] },
      { id: "breast", name: { en: "Breast cancer", hi: "स्तन का कैंसर" }, inline: { en: "breast cancer", hi: "स्तन के कैंसर" },
        treatment: [{ title: "Breast Cancer", url: "https://www.cancer.gov/types/breast" }] },
      { id: "colorectal", name: { en: "Bowel cancer (colon or rectum)", hi: "बड़ी आंत या मलाशय का कैंसर" }, inline: { en: "bowel cancer", hi: "बड़ी आंत या मलाशय के कैंसर" },
        treatment: [{ title: "Colon Cancer Treatment", url: "https://www.cancer.gov/types/colorectal/patient/colon-treatment-pdq" }, { title: "Rectal Cancer Treatment", url: "https://www.cancer.gov/types/colorectal/patient/rectal-treatment-pdq" }] },
      { id: "stomach", name: { en: "Stomach cancer", hi: "पेट का कैंसर" }, inline: { en: "stomach cancer", hi: "पेट के कैंसर" },
        treatment: [{ title: "Stomach Cancer Treatment", url: "https://www.cancer.gov/types/stomach/treatment" }] },
      { id: "ovarian", name: { en: "Ovarian cancer", hi: "अंडाशय का कैंसर" }, inline: { en: "ovarian cancer", hi: "अंडाशय के कैंसर" },
        treatment: [{ title: "Ovarian Cancer Treatment", url: "https://www.cancer.gov/types/ovarian/treatment" }] },
      { id: "endometrial", name: { en: "Womb cancer (endometrial)", hi: "बच्चेदानी का कैंसर (एंडोमेट्रियल)" }, inline: { en: "womb cancer", hi: "बच्चेदानी के कैंसर" },
        treatment: [{ title: "Uterine Cancer", url: "https://www.cancer.gov/types/uterine" }] },
      { id: "cervical", name: { en: "Cervical cancer", hi: "बच्चेदानी के मुँह का कैंसर" }, inline: { en: "cervical cancer", hi: "बच्चेदानी के मुँह के कैंसर" },
        treatment: [{ title: "Cervical Cancer Treatment", url: "https://www.cancer.gov/types/cervical/treatment" }] },
      { id: "prostate", name: { en: "Prostate cancer", hi: "प्रोस्टेट का कैंसर" }, inline: { en: "prostate cancer", hi: "प्रोस्टेट के कैंसर" },
        treatment: [{ title: "Prostate Cancer Treatment", url: "https://www.cancer.gov/types/prostate/patient/prostate-treatment-pdq" }] },
      { id: "pancreatic", name: { en: "Pancreatic cancer", hi: "अग्न्याशय (पैंक्रियाज़) का कैंसर" }, inline: { en: "pancreatic cancer", hi: "अग्न्याशय के कैंसर" },
        treatment: [{ title: "Pancreatic Cancer", url: "https://www.cancer.gov/types/pancreatic" }] },
      { id: "headneck", name: { en: "Head and neck cancer", hi: "सिर और गले का कैंसर" }, inline: { en: "head and neck cancer", hi: "सिर और गले के कैंसर" },
        treatment: [{ title: "Treatment summaries for every adult cancer", url: "https://www.cancer.gov/publications/pdq/information-summaries/adult-treatment" }] },
      { id: "thyroid", name: { en: "Thyroid cancer", hi: "थायरॉइड का कैंसर" }, inline: { en: "thyroid cancer", hi: "थायरॉइड के कैंसर" },
        treatment: [{ title: "Thyroid Cancer Treatment", url: "https://www.cancer.gov/types/thyroid/treatment" }] },
      { id: "bladder", name: { en: "Bladder cancer", hi: "पेशाब की थैली का कैंसर" }, inline: { en: "bladder cancer", hi: "पेशाब की थैली के कैंसर" },
        treatment: [{ title: "Bladder Cancer Treatment", url: "https://www.cancer.gov/types/bladder/treatment" }] },
      { id: "liver", name: { en: "Liver cancer", hi: "लिवर का कैंसर" }, inline: { en: "liver cancer", hi: "लिवर के कैंसर" },
        treatment: [{ title: "Liver Cancer Treatment", url: "https://www.cancer.gov/types/liver/what-is-liver-cancer/treatment" }] },
      { id: "melanoma", name: { en: "Melanoma (skin)", hi: "मेलेनोमा (त्वचा का कैंसर)" }, inline: { en: "melanoma", hi: "मेलेनोमा" },
        treatment: [{ title: "Melanoma Treatment", url: "https://www.cancer.gov/types/skin/patient/melanoma-treatment-pdq" }] }
    ],

    /*
      markers
        route:    "targeted", "immune" or "none". Decides which opening question it joins.
        inherit:  true if the result can point to an inherited change.
        cancers:  cancer types the NCI list names for this marker, or "any".
        search:   the word to type in a trial register, when it differs from the label.
        results:  what the report can say, in the order shown.
        ask:      questions for each result.
    */
    markers: [
      {
        id: "egfr", label: "EGFR", aka: "ERBB1, HER1", route: "targeted",
        cancers: ["lung", "colorectal"], results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "EGFR is a gene that makes a protein involved in cell growth. In some cancers this gene is changed. Some of these changes can be matched to medicines that target EGFR.",
          hi: "EGFR एक जीन है। इससे बनने वाला प्रोटीन कोशिकाओं के बढ़ने में भूमिका निभाता है। कुछ कैंसरों में यह जीन बदल जाता है। इनमें से कुछ बदलावों के लिए EGFR को निशाना बनाने वाली दवाएँ होती हैं।"
        },
        sources: ["egfrTerm", "testing"],
        ask: {
          found: [
            { en: "Which exact EGFR change is it, and does the type affect which medicines could suit?", hi: "EGFR में ठीक कौन-सा बदलाव है, और क्या इसके प्रकार से दवा का चुनाव बदलता है?" }
          ]
        }
      },
      {
        id: "alk", label: "ALK", aka: "ALK rearrangement, ALK fusion", route: "targeted",
        cancers: ["lung"], results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "ALK is a gene that helps control cell growth. If it is rearranged, or makes too much protein, cancer cells may grow faster. There are medicines that target ALK.",
          hi: "ALK एक जीन है जो कोशिकाओं के बढ़ने को काबू में रखने में मदद करता है। इसकी बनावट बदल जाए या यह ज़्यादा प्रोटीन बनाए, तो कैंसर कोशिकाएँ तेज़ी से बढ़ सकती हैं। ALK को निशाना बनाने वाली दवाएँ मौजूद हैं।"
        },
        sources: ["alkTerm", "lung"],
        ask: {
          found: [
            { en: "Is the ALK result certain, or does it need a second test to confirm it?", hi: "क्या ALK का नतीजा पक्का है, या पुष्टि के लिए दूसरी जाँच चाहिए?" }
          ]
        }
      },
      {
        id: "ros1", label: "ROS1", aka: "ROS1 rearrangement, ROS1 fusion", route: "targeted",
        cancers: ["lung"], results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "ROS1 is a gene whose protein helps send growth signals in cells. A small number of people with non-small cell lung cancer have a rearranged ROS1 gene. There are medicines that target it.",
          hi: "ROS1 एक जीन है। इसका प्रोटीन कोशिकाओं को बढ़ने के संकेत भेजने में मदद करता है। नॉन-स्मॉल सेल फेफड़ों के कैंसर वाले कुछ ही लोगों में इस जीन की बनावट बदली हुई मिलती है। इसे निशाना बनाने वाली दवाएँ मौजूद हैं।"
        },
        sources: ["lung", "markers"],
        ask: {
          found: [
            { en: "Is the ROS1 result certain, or does it need a second test to confirm it?", hi: "क्या ROS1 का नतीजा पक्का है, या पुष्टि के लिए दूसरी जाँच चाहिए?" }
          ]
        }
      },
      {
        id: "kras", label: "KRAS", aka: "K-RAS, KRAS G12C", route: "targeted",
        cancers: ["colorectal", "lung"], results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "KRAS is a gene that is changed in some bowel and lung cancers, among others. The exact change matters. Some have a matched medicine, and some mean that certain other medicines are not expected to work.",
          hi: "KRAS एक जीन है जो बड़ी आंत, फेफड़ों और कुछ दूसरे कैंसरों में बदला हुआ मिल सकता है। बदलाव का सटीक प्रकार मायने रखता है। कुछ बदलावों के लिए खास दवा होती है, और कुछ में कुछ दूसरी दवाओं के असर की उम्मीद नहीं होती।"
        },
        sources: ["markers", "lung", "colonPdq"],
        ask: {
          found: [
            { en: "Which exact KRAS change is it (for example, G12C), and does that matter for treatment?", hi: "KRAS में ठीक कौन-सा बदलाव है (जैसे G12C), और क्या इलाज के लिए यह मायने रखता है?" },
            { en: "Does the KRAS result mean that some medicines are unlikely to help?", hi: "क्या KRAS के नतीजे का मतलब है कि कुछ दवाओं से फ़ायदा होने की संभावना कम है?" }
          ]
        }
      },
      {
        id: "braf", label: "BRAF", aka: "BRAF V600, V600E", route: "targeted",
        cancers: ["melanoma", "thyroid", "colorectal", "lung", "ovarian"], results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "BRAF is a gene whose protein helps send growth signals in cells. A change called V600 is seen in some melanomas and in some thyroid, bowel, lung and other cancers. There are medicines that target it.",
          hi: "BRAF एक जीन है। इसका प्रोटीन कोशिकाओं को बढ़ने के संकेत भेजने में मदद करता है। V600 नाम का बदलाव कुछ मेलेनोमा में और थायरॉइड, बड़ी आंत, फेफड़ों व कुछ दूसरे कैंसरों में मिलता है। इसे निशाना बनाने वाली दवाएँ मौजूद हैं।"
        },
        sources: ["lung", "markers", "melanoma"],
        ask: {
          found: [
            { en: "Is this the BRAF change called V600, or a different type? What does the type mean for us?", hi: "क्या यह BRAF का V600 वाला बदलाव है या कोई और प्रकार? हमारे लिए इसका क्या मतलब है?" }
          ]
        }
      },
      {
        id: "her2", label: "HER2", aka: "ERBB2, HER2/neu", route: "targeted",
        cancers: ["breast", "stomach", "ovarian", "bladder", "pancreatic", "lung"], results: ["found", "low", "notfound", "unsure"],
        resultLabels: {
          found: { en: "Positive, or a change found", hi: "पॉज़िटिव, या बदलाव मिला" },
          low: { en: "Low", hi: "कम (Low)" },
          notfound: { en: "Negative", hi: "नेगेटिव" }
        },
        explain: {
          en: "HER2 is a protein that helps control how cells grow. Some cancers have too much of it. The HER2 result helps doctors decide whether medicines that target HER2 could help.",
          hi: "HER2 एक प्रोटीन है जो कोशिकाओं के बढ़ने को काबू में रखने में मदद करता है। कुछ कैंसरों में यह बहुत ज़्यादा होता है। HER2 के नतीजे से डॉक्टर तय करते हैं कि HER2 को निशाना बनाने वाली दवाएँ मदद कर सकती हैं या नहीं।"
        },
        sources: ["breast", "markers"],
        ask: {
          found: [
            { en: "How was HER2 measured, and is the result clear or borderline?", hi: "HER2 को कैसे मापा गया, और नतीजा साफ़ है या सीमा पर है?" }
          ],
          low: [
            { en: "How is HER2-low different from HER2-positive when you choose a treatment?", hi: "इलाज चुनते समय HER2-लो और HER2-पॉज़िटिव में क्या फ़र्क है?" }
          ],
          notfound: [
            { en: "HER2 is negative. Could it be HER2-low, and would that make a difference?", hi: "HER2 नेगेटिव है। क्या यह HER2-लो हो सकता है, और क्या उससे कोई फ़र्क पड़ेगा?" }
          ]
        }
      },
      {
        id: "brca", label: "BRCA1 / BRCA2", search: "BRCA", aka: "BRCA, gBRCA, sBRCA", route: "targeted", inherit: true,
        cancers: ["breast", "ovarian", "pancreatic", "prostate"], results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "BRCA1 and BRCA2 are genes that help repair damaged DNA. A harmful change can be inherited from a parent, or can happen only in the cancer. A blood or saliva test can show which. The result can also guide treatment.",
          hi: "BRCA1 और BRCA2 ऐसे जीन हैं जो खराब हुए DNA की मरम्मत में मदद करते हैं। इनमें नुकसानदेह बदलाव माता या पिता से मिला हो सकता है, या सिर्फ़ कैंसर में हुआ हो सकता है। खून या लार की जाँच से यह पता चल सकता है। यह नतीजा इलाज चुनने में भी मदद कर सकता है।"
        },
        sources: ["brca", "markers"],
        ask: {
          found: [
            { en: "Is this BRCA change only in the cancer, or do we need a blood or saliva test to check if it is inherited?", hi: "क्या BRCA का यह बदलाव सिर्फ़ कैंसर में है, या यह आनुवंशिक है या नहीं, यह जानने के लिए खून या लार की जाँच चाहिए?" }
          ],
          notfound: [
            { en: "No BRCA change was found in this test. Is a separate test for inherited changes still worth doing?", hi: "इस जाँच में BRCA का बदलाव नहीं मिला। क्या आनुवंशिक बदलावों की अलग जाँच फिर भी करानी चाहिए?" }
          ]
        }
      },
      {
        id: "pik3ca", label: "PIK3CA", aka: "PI3K", route: "targeted",
        cancers: ["breast", "colorectal", "lung", "ovarian"], results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "PIK3CA is a gene that is changed in some breast cancers and in some other cancers. For certain breast cancers with this change there are medicines that target it.",
          hi: "PIK3CA एक जीन है जो कुछ स्तन कैंसरों और कुछ दूसरे कैंसरों में बदला हुआ मिलता है। इस बदलाव वाले कुछ स्तन कैंसरों के लिए इसे निशाना बनाने वाली दवाएँ मौजूद हैं।"
        },
        sources: ["breastPdq", "markers"],
        ask: {
          found: [
            { en: "Does the PIK3CA change affect treatment now, or could it matter at a later stage?", hi: "क्या PIK3CA का बदलाव अभी के इलाज पर असर डालता है, या आगे चलकर मायने रख सकता है?" }
          ]
        }
      },
      {
        // Route "none": TP53 is very common and is not a routine target for medicines,
        // so a TP53 result must not lead to "could a targeted therapy be an option?".
        // Recheck in 2027: a medicine for one TP53 change (Y220C) was in late trials in Dec 2026.
        id: "tp53", label: "TP53", aka: "p53, tumour protein p53", route: "none",
        cancers: "any", results: ["found", "vus", "notfound", "unsure"],
        resultLabels: {
          found: { en: "A change, or abnormal p53", hi: "बदलाव मिला, या p53 असामान्य" },
          notfound: { en: "No change, or wild-type", hi: "बदलाव नहीं, या wild-type (सामान्य)" }
        },
        explain: {
          en: "TP53 is a gene that helps stop cells growing out of control. Changes in it are very common: about half of all tumours have one. In a few families the change is inherited, and can cause a rare condition called Li-Fraumeni syndrome.",
          hi: "TP53 एक जीन है जो कोशिकाओं को बेकाबू बढ़ने से रोकने में मदद करता है। इसमें बदलाव बहुत आम है: लगभग आधे ट्यूमरों में यह मिलता है। कुछ ही परिवारों में यह बदलाव आनुवंशिक होता है, और उससे ली-फ्रॉमेनी सिंड्रोम नाम की दुर्लभ स्थिति हो सकती है।"
        },
        sources: ["tp53News", "lfs"],
        ask: {
          found: [
            { en: "Does the TP53 change affect which treatments we can choose?", hi: "क्या TP53 के बदलाव से इलाज के विकल्पों पर असर पड़ता है?" },
            { en: "Which exact TP53 change is it, and is there a clinical trial for it?", hi: "TP53 में ठीक कौन-सा बदलाव है, और क्या उसके लिए कोई क्लिनिकल ट्रायल है?" },
            { en: "Should we be checked for Li-Fraumeni syndrome, the rare inherited form?", hi: "क्या हमें ली-फ्रॉमेनी सिंड्रोम, यानी इसके दुर्लभ आनुवंशिक रूप, की जाँच करानी चाहिए?" }
          ],
          notfound: [
            { en: "No TP53 change was found. Does that matter for this cancer?", hi: "TP53 में बदलाव नहीं मिला। क्या इस कैंसर में यह बात मायने रखती है?" }
          ]
        }
      },
      {
        id: "ntrk", label: "NTRK", aka: "NTRK1, NTRK2, NTRK3, TRK fusion", route: "targeted",
        cancers: "any", results: ["found", "vus", "notfound", "unsure"],
        explain: {
          en: "An NTRK fusion happens when part of an NTRK gene joins another gene. This makes abnormal proteins that may cause cancer cells to grow. The result can help guide treatment in many types of cancer.",
          hi: "NTRK फ़्यूज़न तब होता है जब NTRK जीन का एक हिस्सा किसी दूसरे जीन से जुड़ जाता है। इससे असामान्य प्रोटीन बनते हैं, जो कैंसर कोशिकाओं को बढ़ा सकते हैं। यह नतीजा कई तरह के कैंसरों में इलाज चुनने में मदद कर सकता है।"
        },
        sources: ["ntrkTerm", "markers"],
        ask: {
          found: [
            { en: "Is this an NTRK fusion or a different kind of NTRK change, and does that matter?", hi: "क्या यह NTRK फ़्यूज़न है या NTRK का कोई और बदलाव, और क्या इससे फ़र्क पड़ता है?" }
          ]
        }
      },
      {
        id: "pdl1", label: "PD-L1", aka: "TPS, CPS, CD274", route: "immune",
        cancers: ["lung", "breast", "stomach", "headneck", "cervical", "bladder", "liver"], results: ["found", "notfound", "unsure"],
        resultLabels: {
          found: { en: "Positive, or a score above 0", hi: "पॉज़िटिव, या स्कोर 0 से ऊपर" },
          notfound: { en: "Negative, or a score of 0", hi: "नेगेटिव, या स्कोर 0" }
        },
        explain: {
          en: "PD-L1 is a protein on some cancer cells. It can act as an “off” signal that stops immune cells from attacking. The result helps doctors decide whether immunotherapy could be suitable.",
          hi: "PD-L1 कुछ कैंसर कोशिकाओं पर मिलने वाला प्रोटीन है। यह शरीर की रक्षा करने वाली कोशिकाओं को “रुको” का संकेत देकर हमला करने से रोक सकता है। इस नतीजे से डॉक्टर तय करते हैं कि इम्यूनोथेरेपी ठीक रहेगी या नहीं।"
        },
        sources: ["checkpoint", "markers"],
        ask: {
          found: [
            { en: "What is the PD-L1 score, and what does that number mean for this type of cancer?", hi: "PD-L1 का स्कोर कितना है, और इस तरह के कैंसर में उस संख्या का क्या मतलब है?" }
          ],
          notfound: [
            { en: "PD-L1 is negative. Is immunotherapy still possible?", hi: "PD-L1 नेगेटिव है। क्या इम्यूनोथेरेपी फिर भी हो सकती है?" }
          ]
        }
      },
      {
        id: "msi", label: "MSI / MMR", search: "MSI-High", aka: "MSI-H, MSS, dMMR, pMMR", route: "immune", inherit: true,
        cancers: "any", results: ["found", "notfound", "unsure"],
        resultLabels: {
          found: { en: "MSI-High or dMMR", hi: "MSI-High या dMMR" },
          notfound: { en: "MSS, MSI-Low or pMMR", hi: "MSS, MSI-Low या pMMR" }
        },
        explain: {
          en: "These tests check whether cancer cells can fix mistakes made when DNA is copied. MSI-High or dMMR means they cannot do this well. It can guide the use of immunotherapy, and it can be a sign of an inherited condition called Lynch syndrome.",
          hi: "ये जाँचें देखती हैं कि DNA की नकल बनते समय हुई गलतियों को कैंसर कोशिकाएँ सुधार पाती हैं या नहीं। MSI-High या dMMR का मतलब है कि वे ठीक से नहीं सुधार पातीं। इससे इम्यूनोथेरेपी के बारे में फ़ैसले में मदद मिल सकती है। यह लिंच सिंड्रोम नाम की आनुवंशिक स्थिति का संकेत भी हो सकता है।"
        },
        sources: ["agnosticPdq", "checkpoint", "markers"],
        ask: {
          found: [
            { en: "Does this result mean we should be checked for Lynch syndrome?", hi: "क्या इस नतीजे का मतलब है कि लिंच सिंड्रोम की जाँच करानी चाहिए?" }
          ],
          notfound: [
            { en: "The report says MSS, MSI-Low or pMMR. What does that mean for immunotherapy?", hi: "रिपोर्ट में MSS, MSI-Low या pMMR लिखा है। इम्यूनोथेरेपी के लिए इसका क्या मतलब है?" }
          ]
        }
      },
      {
        id: "tmb", label: "TMB", search: "TMB-High", aka: "Tumour mutational burden, mut/Mb", route: "immune",
        cancers: "any", results: ["found", "notfound", "unsure"],
        resultLabels: {
          found: { en: "High", hi: "ज़्यादा (High)" },
          notfound: { en: "Low", hi: "कम (Low)" }
        },
        explain: {
          en: "TMB is the number of genetic changes in a cancer. It can help show whether a type of immunotherapy called a checkpoint inhibitor may work.",
          hi: "TMB बताता है कि कैंसर में कितने जीन बदलाव हैं। इससे यह समझने में मदद मिल सकती है कि चेकपॉइंट इनहिबिटर नाम की इम्यूनोथेरेपी काम कर सकती है या नहीं।"
        },
        sources: ["testing", "markers"],
        ask: {
          found: [
            { en: "What is the TMB number, and is it counted as high for this type of cancer?", hi: "TMB की संख्या कितनी है, और क्या इस तरह के कैंसर में इसे ज़्यादा माना जाता है?" }
          ],
          notfound: [
            { en: "TMB is low. Does that change anything about immunotherapy?", hi: "TMB कम है। क्या इससे इम्यूनोथेरेपी के बारे में कुछ बदलता है?" }
          ]
        }
      }
    ],

    // Used when a marker has no label of its own for a result.
    resultLabels: {
      found: { en: "A change was found", hi: "बदलाव मिला" },
      vus: { en: "Uncertain significance (VUS)", hi: "मतलब साफ़ नहीं (VUS)" },
      notfound: { en: "No change found", hi: "बदलाव नहीं मिला" },
      unsure: { en: "I can’t tell", hi: "समझ नहीं आ रहा" }
    },

    // Used when a marker has no question of its own for a result.
    generalAsk: {
      notfound: [
        { en: "No {m} change was found. Does that rule out any treatment, or point to another one?", hi: "{m} में बदलाव नहीं मिला। क्या इससे कोई इलाज हट जाता है, या किसी दूसरे इलाज की ओर इशारा मिलता है?" }
      ],
      vus: [
        { en: "The {m} change is of uncertain significance. If its meaning becomes clear later, how will we be told?", hi: "{m} के बदलाव का मतलब अभी साफ़ नहीं है। आगे चलकर साफ़ हुआ, तो हमें कैसे बताया जाएगा?" }
      ]
    },

    // Added when a change was found and the marker is not on the NCI list for this cancer.
    unlistedAsk: { en: "How much is known about {m} in {cancer}?", hi: "{cancer} में {m} के बारे में कितनी जानकारी है?" },

    // The short "ask these first" list. engine.js picks which ones apply.
    firstAsk: {
      unsure: {
        one: { en: "Can you show us the result for {m} in the report and explain it in simple words?", hi: "क्या आप रिपोर्ट में {m} का नतीजा दिखाकर उसे आसान शब्दों में समझा सकते हैं?" },
        many: { en: "Can you show us the results for {m} in the report and explain them in simple words?", hi: "क्या आप रिपोर्ट में {m} के नतीजे दिखाकर उन्हें आसान शब्दों में समझा सकते हैं?" }
      },
      targeted: {
        one: { en: "Does the {m} result mean a targeted therapy could be an option?", hi: "क्या {m} के नतीजे का मतलब है कि टारगेटेड थेरेपी एक विकल्प हो सकती है?" },
        many: { en: "Do the {m} results mean a targeted therapy could be an option?", hi: "क्या {m} के नतीजों का मतलब है कि टारगेटेड थेरेपी एक विकल्प हो सकती है?" }
      },
      immune: {
        one: { en: "What does the {m} result tell us about immunotherapy?", hi: "{m} का नतीजा इम्यूनोथेरेपी के बारे में क्या बताता है?" },
        many: { en: "What do the {m} results tell us about immunotherapy?", hi: "{m} के नतीजे इम्यूनोथेरेपी के बारे में क्या बताते हैं?" }
      },
      inherited: {
        one: { en: "Could the {m} result be inherited, and should our family be tested too?", hi: "क्या {m} के नतीजे के पीछे कोई आनुवंशिक (परिवार से मिला) कारण हो सकता है, और क्या परिवार की भी जाँच होनी चाहिए?" },
        many: { en: "Could the {m} results be inherited, and should our family be tested too?", hi: "क्या {m} के नतीजों के पीछे कोई आनुवंशिक (परिवार से मिला) कारण हो सकता है, और क्या परिवार की भी जाँच होनी चाहिए?" }
      },
      nothingPicked: { en: "What did the molecular tests look for, and what did they find?", hi: "मॉलिक्यूलर जाँच में क्या देखा गया, और क्या मिला?" },
      whichTherapy: { en: "Do the results point to a targeted therapy or immunotherapy?", hi: "क्या नतीजे टारगेटेड थेरेपी या इम्यूनोथेरेपी की ओर इशारा करते हैं?" },
      together: { en: "Taking all the results together, what treatment do you suggest, and why?", hi: "सभी नतीजों को मिलाकर आप कौन-सा इलाज सुझाते हैं, और क्यों?" },
      trials: { en: "Are there clinical trials we could join, here or in another city?", hi: "क्या कोई क्लिनिकल ट्रायल है जिसमें हम शामिल हो सकें, यहाँ या किसी दूसरे शहर में?" }
    },

    // Treatment lines: questions only. The medicines are in approvals.js.
    linesNote: {
      en: "First line is the first treatment given. Second line is used if that does not work or stops working. Third line comes after that. A clinical trial can be an option at the first line too, not only later.",
      hi: "पहली लाइन यानी सबसे पहले दिया जाने वाला इलाज। वह काम न करे या असर करना बंद कर दे, तो दूसरी लाइन का इलाज दिया जाता है। उसके बाद तीसरी लाइन आती है। क्लिनिकल ट्रायल सिर्फ़ बाद में नहीं, पहली लाइन में भी विकल्प हो सकता है।",
      sources: ["primaryTerm", "nccnLines", "lungPdq"]
    },
    linesAsk: [
      { id: "stage", on: true, en: "What stage is the cancer, and what is the aim of the treatment?", hi: "कैंसर किस स्टेज में है, और इलाज का मकसद क्या है?" },
      { id: "line1", on: true, tag: { en: "First line", hi: "पहली लाइन" }, en: "What is the usual first treatment for this cancer with these results?", hi: "इन नतीजों के साथ इस कैंसर का आम तौर पर पहला इलाज क्या होता है?" },
      { id: "line2", on: true, tag: { en: "Second line", hi: "दूसरी लाइन" }, en: "If the first treatment does not work or stops working, what usually comes next?", hi: "अगर पहला इलाज काम न करे या असर करना बंद कर दे, तो आम तौर पर आगे क्या दिया जाता है?" },
      { id: "retest", on: false, tag: { en: "Second line", hi: "दूसरी लाइन" }, en: "Would the cancer be tested again before the treatment is changed?", hi: "क्या इलाज बदलने से पहले कैंसर की फिर से जाँच होगी?" },
      { id: "line3", on: true, tag: { en: "Third line", hi: "तीसरी लाइन" }, en: "What are the options after that, if we ever need them?", hi: "अगर कभी उसके बाद भी इलाज की ज़रूरत पड़े, तो क्या विकल्प हैं?" },
      { id: "howlong", on: true, tag: { en: "How long", hi: "कितने समय तक" }, en: "How long does this treatment usually keep working for people in our situation?", hi: "हमारी जैसी स्थिति में यह इलाज आम तौर पर कितने समय तक असर करता रहता है?" },
      { id: "trialtime", on: true, tag: { en: "Clinical trials", hi: "क्लिनिकल ट्रायल" }, en: "At which line could a trial suit us, and could starting treatment now stop us joining one later?", hi: "किस लाइन पर ट्रायल हमारे लिए ठीक रहेगा, और क्या अभी इलाज शुरू करने से बाद में ट्रायल में शामिल होने में रुकावट आ सकती है?" },
      { id: "approved", on: true, tag: { en: "Approval", hi: "मंज़ूरी" }, en: "Is the medicine you suggest approved for this cancer at this line, by CDSCO in India or the FDA in the US?", hi: "आप जो दवा सुझा रहे हैं, क्या वह इस कैंसर में इस लाइन के लिए मंज़ूर है, भारत में CDSCO से या अमेरिका में FDA से?" }
    ],
    guidelineNote: {
      en: "Expert groups write guidelines that set out the usual order of treatment. Regulators such as the FDA approve medicines, sometimes for one line only. The order for one person also depends on the stage, their health and the treatments they have had. Read these to prepare, and ask the oncologist how they apply to you.",
      hi: "इलाज का आम क्रम विशेषज्ञों के समूह अपनी गाइडलाइन में लिखते हैं। FDA जैसी संस्थाएँ दवाओं को मंज़ूरी देती हैं, कभी-कभी सिर्फ़ किसी एक लाइन के लिए। किसी एक व्यक्ति के लिए क्रम स्टेज, सेहत और पहले हुए इलाज पर भी निर्भर करता है। तैयारी के लिए इन्हें पढ़िए, और डॉक्टर से पूछिए कि ये आप पर कैसे लागू होते हैं।",
      sources: ["nccn", "fda"]
    },
    allTreatmentPages: { title: "Treatment summaries for every adult cancer", url: "https://www.cancer.gov/publications/pdq/information-summaries/adult-treatment" },
    guidelineLinks: ["nccn", "ncg", "fda"],

    // `on: false` means offered, but not ticked at the start, to keep the page short.
    familyAsk: [
      { id: "somatic", unlessInherited: true, on: true, en: "Is any change in this report inherited, or is it only in the cancer?", hi: "क्या इस रिपोर्ट का कोई बदलाव आनुवंशिक है, या सिर्फ़ कैंसर में है?" },
      { id: "counsellor", on: true, en: "Can you refer us to a genetic counsellor before any family testing?", hi: "परिवार की जाँच से पहले क्या आप हमें जेनेटिक काउंसलर के पास भेज सकते हैं?" },
      { id: "relatives", on: false, en: "If a change is inherited, which relatives should we tell?", hi: "अगर कोई बदलाव आनुवंशिक है, तो हमें किन रिश्तेदारों को बताना चाहिए?" }
    ],

    practicalAsk: [
      { id: "missing", on: true, en: "Have all the tests that matter for this cancer been done, or is something still missing?", hi: "क्या इस कैंसर के लिए ज़रूरी सभी जाँचें हो गई हैं, या कुछ बाकी है?" },
      { id: "cost", on: true, en: "If a medicine matches the results, can we get it here, what will it cost, and is there a generic, a biosimilar or a patient support programme?", hi: "अगर नतीजों से मेल खाती कोई दवा है, तो क्या वह यहाँ मिल सकती है, उसका खर्च कितना होगा, और क्या कोई जेनेरिक, बायोसिमिलर या मरीज़ों की मदद का प्रोग्राम है?" },
      { id: "cover", on: true, en: "Will insurance or a government scheme cover the tests and treatment?", hi: "क्या बीमा या कोई सरकारी योजना जाँच और इलाज का खर्च उठाएगी?" },
      { id: "effects", on: true, en: "What side effects should we watch for, and who do we call?", hi: "किन साइड इफ़ेक्ट पर ध्यान रखें, और ज़रूरत पड़ने पर किसे फ़ोन करें?" },
      { id: "decide", on: true, en: "How soon do we need to decide?", hi: "हमें कितनी जल्दी फ़ैसला लेना है?" },
      { id: "sample", on: false, en: "Was there enough cancer in the sample for a reliable result?", hi: "क्या नमूने में भरोसेमंद नतीजे के लिए पर्याप्त कैंसर कोशिकाएँ थीं?" },
      { id: "copy", on: false, en: "Can we have a copy of the full report?", hi: "क्या हमें पूरी रिपोर्ट की कॉपी मिल सकती है?" },
      { id: "second", on: false, en: "Would a second opinion help in our case?", hi: "क्या हमारे मामले में दूसरे डॉक्टर की राय लेना फ़ायदेमंद होगा?" }
    ],

    familyNote: {
      en: "Tumour tests mainly look for changes that happened during a person’s life. Those cannot be passed on. Sometimes a test finds a change that may be inherited, and then another test may be needed to confirm it.",
      hi: "ट्यूमर की जाँच मुख्य रूप से ऐसे बदलाव देखती है जो जीवन के दौरान हुए। वे बच्चों में नहीं जाते। कभी-कभी जाँच में ऐसा बदलाव मिलता है जो आनुवंशिक हो सकता है। तब उसे पक्का करने के लिए दूसरी जाँच की ज़रूरत पड़ सकती है।",
      sources: ["testing"]
    },

    /* ---------- steps for the family ---------- */

    findNote: {
      en: "Who treats the cancer matters a great deal. See who is near you first, then check each one before you decide.",
      hi: "कैंसर का इलाज कौन करता है, यह बहुत मायने रखता है। पहले देखिए कि आपके पास कौन है, फिर तय करने से पहले हर डॉक्टर को परखिए।",
      sources: ["findcare"]
    },
    ratingsNote: {
      en: "Google stars show how people felt about a visit. A US study of 78 specialists found that online ratings did not match the measured quality of care. Use stars to make a shortlist, not to choose.",
      hi: "गूगल के स्टार बताते हैं कि लोगों को वहाँ कैसा लगा। अमेरिका में 78 विशेषज्ञ डॉक्टरों पर हुए अध्ययन में ऑनलाइन रेटिंग और इलाज की मापी गई गुणवत्ता में मेल नहीं मिला। स्टार से छोटी सूची बनाइए, आख़िरी फ़ैसला नहीं।",
      sources: ["ratings"]
    },
    indiaLinkNotes: {
      ncgMembers: { en: "Useful when your town has no cancer centre. Choose your state there, then “Cancer Centres / Units”.", hi: "आपके शहर में कैंसर सेंटर न हो, तो काम आएगा। वहाँ अपना राज्य चुनिए, फिर “Cancer Centres / Units”।" },
      pmjay: { en: "Hospitals that take the Ayushman card. Choose your state and district there.", hi: "आयुष्मान कार्ड लेने वाले अस्पताल। वहाँ अपना राज्य और ज़िला चुनिए।" }
    },

    // Shown in the finder besides the cancers above.
    moreCancers: [
      { id: "blood", name: { en: "Blood cancer", hi: "ब्लड कैंसर" } },
      { id: "child", name: { en: "Cancer in a child", hi: "बच्चे का कैंसर" } }
    ],
    // What a doctor works on. Keys match `skills` in doctors.js and engine.js.
    expertise: {
      medical: { en: "Medical oncologist (cancer medicines)", hi: "मेडिकल ऑन्कोलॉजिस्ट (कैंसर की दवाएँ)" },
      surgical: { en: "Cancer surgery", hi: "कैंसर की सर्जरी" },
      radiation: { en: "Radiation treatment", hi: "रेडिएशन से इलाज" },
      breast: { en: "Breast cancer", hi: "स्तन का कैंसर" },
      gynae: { en: "Womb, ovary and cervical cancer", hi: "बच्चेदानी और अंडाशय के कैंसर" },
      headneck: { en: "Head and neck cancer", hi: "सिर और गले का कैंसर" },
      lung: { en: "Lung and chest cancer", hi: "फेफड़े और छाती का कैंसर" },
      gi: { en: "Stomach, bowel, liver and pancreas cancer", hi: "पेट, आंत, लिवर और पैंक्रियास का कैंसर" },
      uro: { en: "Prostate, bladder and kidney cancer", hi: "प्रोस्टेट, पेशाब की थैली और किडनी का कैंसर" },
      blood: { en: "Blood cancer and bone marrow transplant", hi: "ब्लड कैंसर और बोन मैरो ट्रांसप्लांट" },
      children: { en: "Cancer in children", hi: "बच्चों का कैंसर" },
      general: { en: "Cancer doctor (kind not stated)", hi: "कैंसर डॉक्टर (प्रकार नहीं लिखा)" }
    },
    posts: {
      head: { en: "Heads or leads the department", hi: "विभाग के प्रमुख या लीड" },
      advisor: { en: "Senior advisor", hi: "सीनियर एडवाइज़र" },
      senior: { en: "Senior consultant", hi: "सीनियर कंसल्टेंट" },
      consultant: { en: "Consultant", hi: "कंसल्टेंट" },
      associate: { en: "Associate consultant", hi: "एसोसिएट कंसल्टेंट" }
    },
    // Why hospitals are ordered by research activity.
    hospitalNote: {
      en: "Why trials and research? In a study of about 210,000 people with bowel cancer in England, people did better in hospitals that took part in more research, even when they were not in a study themselves. Hospitals with trials can also offer newer treatments.",
      hi: "ट्रायल और रिसर्च क्यों? इंग्लैंड में आँत के कैंसर के करीब 2,10,000 मरीज़ों के एक अध्ययन में, ज़्यादा रिसर्च करने वाले अस्पतालों के मरीज़ों के नतीजे बेहतर रहे, भले ही वे ख़ुद किसी अध्ययन में न हों। ट्रायल वाले अस्पताल नए इलाज भी दे सकते हैं।",
      sources: ["researchActive"]
    },
    topNote: {
      en: "At least two are medical oncologists, where we have them. They treat with medicines, which is what a molecular report is mostly about, and they often coordinate the whole treatment.",
      hi: "जहाँ मिलें, वहाँ कम से कम दो मेडिकल ऑन्कोलॉजिस्ट हैं: वे दवाओं से इलाज करते हैं, और मॉलिक्यूलर रिपोर्ट ज़्यादातर दवाओं से ही जुड़ी होती है। अक्सर पूरे इलाज का तालमेल भी वही रखते हैं।",
      sources: ["medicalOncologist"]
    },

    // `must`: the suggestion never backs a doctor until these are ticked.
    // `india`: a public list where the answer can be checked in India.
    doctorChecks: [
      {
        id: "trained", must: true, india: "nmc", sources: ["findcare", "nmc"],
        name: { en: "Registered, and trained in cancer care", hi: "रजिस्टर्ड डॉक्टर, कैंसर के इलाज की ट्रेनिंग के साथ" },
        ask: { en: "Ask for the registration number and the cancer qualification. In India that can be DM (Medical Oncology).", hi: "रजिस्ट्रेशन नंबर और कैंसर की डिग्री पूछिए। भारत में यह DM (Medical Oncology) हो सकती है।" }
      },
      {
        id: "often", must: true, sources: ["findcare"],
        name: { en: "Treats this type of cancer often", hi: "इस तरह के कैंसर का इलाज अक्सर करते हैं" },
        ask: { en: "Ask: how many people with this cancer do you treat in a year?", hi: "पूछिए: आप एक साल में इस कैंसर के कितने मरीज़ों का इलाज करते हैं?" }
      },
      {
        id: "team", sources: ["tumorBoard"],
        name: { en: "Plans treatment with a team", hi: "टीम के साथ मिलकर इलाज तय करते हैं" },
        ask: { en: "Ask: will a tumour board, where different cancer specialists plan together, look at this case?", hi: "पूछिए: क्या ट्यूमर बोर्ड, यानी कैंसर के अलग-अलग विशेषज्ञों की टीम, इस मामले को देखेगी?" }
      },
      {
        id: "centre", india: "ncgMembers", sources: ["findcare", "ncgMembers"],
        name: { en: "Works at a recognised cancer centre", hi: "मान्यता वाले कैंसर अस्पताल में काम करते हैं" },
        ask: { en: "Ask which body has approved or accredited the hospital.", hi: "पूछिए कि अस्पताल को किस संस्था से मान्यता मिली है।" }
      },
      {
        id: "clear", sources: ["findcare"],
        name: { en: "Explains clearly and welcomes questions", hi: "साफ़ समझाते हैं और सवाल पूछने देते हैं" },
        ask: { en: "After the first visit, ask yourselves: did we understand, and were we heard?", hi: "पहली मुलाकात के बाद सोचिए: क्या हमें बात समझ आई, और क्या हमारी बात सुनी गई?" }
      },
      {
        id: "reach", india: "pmjay", sources: ["findcare"],
        name: { en: "Within reach for regular visits", hi: "बार-बार जाना हमारे लिए मुमकिन है" },
        ask: { en: "Check the travel, the cost, and whether your insurance or government scheme is accepted.", hi: "सफ़र और खर्च देखिए, और यह भी कि आपका बीमा या सरकारी योजना वहाँ चलती है या नहीं।" }
      }
    ],

    // Steps 2 onwards. Step 1 is the oncologist finder.
    familySteps: [
      {
        name: { en: "Put the papers in one folder", hi: "सारे कागज़ एक फ़ाइल में रखिए" },
        text: { en: "Pathology and molecular reports, scans, blood tests and a list of current medicines. A second doctor may also want the tissue slides.", hi: "पैथोलॉजी और मॉलिक्यूलर रिपोर्ट, स्कैन, खून की जाँच और अभी चल रही दवाओं की सूची। दूसरे डॉक्टर टिश्यू की स्लाइड भी माँग सकते हैं।" },
        sources: ["caregiverFile", "secondDoctor"]
      },
      {
        name: { en: "Make your question list", hi: "सवालों की सूची बनाइए" },
        text: { en: "Tick the words from the report on this page. The most important questions come first.", hi: "रिपोर्ट के शब्दों पर इसी पेज पर निशान लगाइए। सबसे ज़रूरी सवाल सबसे ऊपर आएँगे।" },
        go: "pick-title"
      },
      {
        name: { en: "Go to the visit together", hi: "मुलाकात में साथ जाइए" },
        text: { en: "One person can listen while another writes. Ask if you may record. Before you leave, get the name and number of someone to call.", hi: "एक व्यक्ति सुने और दूसरा लिखे। पूछिए कि क्या रिकॉर्ड कर सकते हैं। निकलने से पहले किसी का नाम और नंबर ले लीजिए, जिनसे बाद में बात हो सके।" },
        sources: ["talk"]
      },
      {
        name: { en: "Ask about a second opinion", hi: "दूसरे डॉक्टर की राय के बारे में पूछिए" },
        text: { en: "It is common, and most doctors welcome it. It is usually done before treatment starts, so ask how long it is safe to wait.", hi: "यह आम बात है और ज़्यादातर डॉक्टर इसका बुरा नहीं मानते। यह अक्सर इलाज शुरू होने से पहले होता है, इसलिए पूछिए कि कितना रुकना ठीक है।" },
        sources: ["findcare"]
      },
      {
        name: { en: "Sort out the cost early", hi: "खर्च की बात शुरू में ही कर लीजिए" },
        text: { en: "Ask the billing office for an estimate, and the hospital’s social worker about financial help.", hi: "बिलिंग ऑफ़िस से खर्च का अंदाज़ा लीजिए, और अस्पताल के सोशल वर्कर से आर्थिक मदद के बारे में पूछिए।" },
        sources: ["findcare"]
      },
      {
        name: { en: "Share the work, and look after yourself", hi: "काम बाँटिए, और अपना भी ख़याल रखिए" },
        text: { en: "Let others help with cooking, driving and errands. Keep up your own checkups, meals and rest.", hi: "खाना बनाने, आने-जाने और बाहर के कामों में दूसरों की मदद लीजिए। अपनी जाँच, खाने और आराम का भी ध्यान रखिए।" },
        sources: ["caregiver"]
      }
    ],

    glossary: [
      {
        term: { en: "Targeted therapy", hi: "टारगेटेड थेरेपी" },
        text: { en: "Treatment aimed at a specific target found on or in the cancer cells. The cancer is often tested first to see if it has the target.", hi: "ऐसा इलाज जो कैंसर कोशिकाओं में मिले किसी खास निशाने पर काम करता है। अक्सर पहले जाँच होती है कि कैंसर में वह निशाना है या नहीं।" },
        sources: ["targeted"]
      },
      {
        term: { en: "Immunotherapy", hi: "इम्यूनोथेरेपी" },
        text: { en: "Treatment that uses the body’s own immune system. Checkpoint inhibitors are one type. They block an “off” signal so that immune cells can attack the cancer.", hi: "ऐसा इलाज जो शरीर की अपनी रक्षा प्रणाली का इस्तेमाल करता है। चेकपॉइंट इनहिबिटर इसका एक प्रकार है। यह “रुको” के संकेत को रोकता है, ताकि रक्षा करने वाली कोशिकाएँ कैंसर पर हमला कर सकें।" },
        sources: ["checkpoint"]
      },
      {
        term: { en: "Clinical trial", hi: "क्लिनिकल ट्रायल" },
        text: { en: "A research study that tests ways to improve people’s health, such as a new treatment. Some cancer trials choose people by their biomarkers.", hi: "ऐसा शोध अध्ययन जिसमें सेहत सुधारने के तरीके, जैसे नया इलाज, परखे जाते हैं। कैंसर के कुछ ट्रायल में लोगों को उनके बायोमार्कर के आधार पर चुना जाता है।" },
        sources: ["trialsAu", "testing"]
      },
      {
        term: { en: "Uncertain significance (VUS)", hi: "VUS (मतलब साफ़ नहीं)" },
        text: { en: "The lab saw a change but does not know what effect it has. Changes like this are not used to decide on treatment.", hi: "लैब को बदलाव दिखा, पर उसका असर अभी पता नहीं है। ऐसे बदलावों के आधार पर इलाज तय नहीं किया जाता।" },
        sources: ["testing"]
      },
      {
        term: { en: "Genetic counsellor", hi: "जेनेटिक काउंसलर" },
        text: { en: "A trained person who explains what a genetic test could mean for you and your family. Counselling is usually recommended before the test.", hi: "प्रशिक्षित व्यक्ति जो समझाते हैं कि जेनेटिक जाँच का आपके और परिवार के लिए क्या मतलब हो सकता है। आम तौर पर जाँच से पहले उनसे मिलने की सलाह दी जाती है।" },
        sources: ["brca", "testing"]
      }
    ],

    // Quotes are out of copyright and were checked against the work named.
    // The Hindi is our own translation. Avoid quotes that promise a cure, praise
    // enduring pain, or call illness a battle someone can lose.
    support: [
      {
        who: { en: "For the patient", hi: "मरीज़ के लिए" },
        quote: { en: "Let me not pray to be sheltered from dangers but to be fearless in facing them.", hi: "मेरी प्रार्थना खतरों से बचने की नहीं, निडर होकर उनका सामना करने की हो।" },
        by: { en: "Rabindranath Tagore, Fruit-Gathering, 1916", hi: "रवीन्द्रनाथ टैगोर, Fruit-Gathering, 1916" },
        plain: { en: "You do not have to understand everything today. One question at a time is enough.", hi: "आज ही सब कुछ समझ लेना ज़रूरी नहीं। एक बार में एक सवाल काफ़ी है।" }
      },
      {
        who: { en: "For the family", hi: "परिवार के लिए" },
        quote: { en: "What do we live for, if it is not to make life less difficult to each other?", hi: "हम जीते किसलिए हैं, अगर एक-दूसरे का जीवन थोड़ा आसान बनाने के लिए नहीं?" },
        by: { en: "George Eliot, Middlemarch, 1872", hi: "जॉर्ज एलियट, Middlemarch, 1872" },
        plain: { en: "Going along, holding the file and writing down the answers is real help.", hi: "साथ जाना, फ़ाइल संभालना और जवाब लिखना भी बड़ी मदद है।" }
      },
      {
        who: { en: "For all of you", hi: "आप सबके लिए" },
        quote: { en: "Although the world is full of suffering, it is full also of the overcoming of it.", hi: "दुनिया दुख से भरी है, पर उस दुख से पार पाने की मिसालों से भी भरी है।" },
        by: { en: "Helen Keller, Optimism, 1903", hi: "हेलेन केलर, Optimism, 1903" },
        plain: { en: "If the days feel too heavy, tell the doctor or nurse. That is part of care too.", hi: "मन बहुत भारी लगे, तो डॉक्टर या नर्स को बताइए। यह भी इलाज का हिस्सा है।" }
      }
    ],

    trialLinks: ["ctri", "ctgov", "trialsAu"],

    // Made up. Never replace this with a real patient's results.
    example: { cancer: "lung", picks: { egfr: "found", pdl1: "found", kras: "notfound" } }
  };
})(typeof window !== "undefined" ? window : globalThis);
