/*
  Sumer: words that appear in biopsy, pathology, scan and treatment reports, explained.

  Each entry says what a word generally means, what it does NOT establish on its
  own, why doctors look at it, and questions to ask. It never says what a word
  means for one person. Only the treating team can do that.

  Rules (tests/check.mjs enforces them):
  - Every entry cites at least one source: `nci` (NCI Dictionary of Cancer Terms
    pages, by their address name) or `sources` (ids from reference.js).
  - Every text has every language.
  - No medicine names, no survival or outcome statements, no advice.
  - Questions are questions. They end with a question mark.

  `checked`: the day every entry was compared with its sources. A clinician has
  not reviewed this file yet (see clinicianReview in reference.js).
*/
(function (root) {
  "use strict";

  root.RQ_TERMS = {
    checked: "2026-12-21",
    dictionary: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/",

    groups: [
      { id: "genes", name: { en: "Gene tests", hi: "जीन की जाँच" } },
      { id: "report", name: { en: "Biopsy and pathology", hi: "बायोप्सी और पैथोलॉजी" } },
      { id: "stains", name: { en: "Stains (IHC)", hi: "स्टेन (IHC)" } },
      { id: "scans", name: { en: "Scans", hi: "स्कैन" } },
      { id: "course", name: { en: "Stage and treatment", hi: "स्टेज और इलाज" } }
    ],

    list: [
      /* ---------- biopsy and pathology report ---------- */
      {
        id: "histopath", group: "report",
        name: { en: "Histopathology report", hi: "हिस्टोपैथोलॉजी रिपोर्ट" },
        aka: "HPE, histopathology, histology, biopsy report, surgical pathology, gross description, microscopic description, impression, final diagnosis",
        plain: {
          en: "The report written by a pathologist, a doctor who examines tissue under a microscope. It usually says where the sample came from, how it looked to the eye (gross description), what was seen under the microscope, and the final diagnosis.",
          hi: "यह रिपोर्ट पैथोलॉजिस्ट लिखते हैं, यानी वे डॉक्टर जो माइक्रोस्कोप से टिश्यू (ऊतक) की जाँच करते हैं। इसमें आमतौर पर लिखा होता है कि नमूना कहाँ से लिया गया, आँख से देखने पर कैसा था (ग्रॉस डिस्क्रिप्शन), माइक्रोस्कोप में क्या दिखा, और आख़िरी डायग्नोसिस।"
        },
        alone: {
          en: "It is one part of the picture. Working out the stage and the treatment plan usually also needs scans, blood tests and the cancer team’s review.",
          hi: "यह पूरी तस्वीर का एक हिस्सा है। स्टेज और इलाज की योजना के लिए आमतौर पर स्कैन, खून की जाँच और कैंसर टीम की राय भी चाहिए।"
        },
        why: {
          en: "It is usually the report that confirms whether a growth is cancer, and which type.",
          hi: "आमतौर पर यही रिपोर्ट पक्का करती है कि गाँठ कैंसर है या नहीं, और किस प्रकार का।"
        },
        ask: [
          { en: "Could you take us through the final diagnosis in this report, in simple words?", hi: "क्या आप इस रिपोर्ट की आख़िरी डायग्नोसिस आसान शब्दों में समझा सकते हैं?" },
          { en: "Is anything in the report uncertain, or still waiting for extra tests?", hi: "क्या रिपोर्ट में कुछ पक्का नहीं है, या किसी और जाँच का इंतज़ार है?" }
        ],
        nci: ["histopathology", "pathologist"], sources: ["tumorBoard", "staging"]
      },
      {
        id: "biopsy", group: "report",
        name: { en: "Biopsy", hi: "बायोप्सी" },
        aka: "FNA, FNAC, fine needle aspiration, core biopsy, trucut, tru-cut, incisional, excisional, endoscopic biopsy, colonoscopic biopsy, cytology",
        plain: {
          en: "Taking out a small piece of tissue, or some cells, so that a pathologist can examine them. It can be done with a needle, during an endoscopy or colonoscopy, or in an operation that removes a whole lump.",
          hi: "टिश्यू का छोटा टुकड़ा या कुछ कोशिकाएँ निकालना, ताकि पैथोलॉजिस्ट उनकी जाँच कर सकें। यह सुई से, एंडोस्कोपी या कोलोनोस्कोपी के दौरान, या पूरी गाँठ निकालने वाले ऑपरेशन में किया जा सकता है।"
        },
        alone: {
          en: "A biopsy shows what the sampled tissue is. It usually cannot show how far the cancer has spread or whether lymph nodes are involved.",
          hi: "बायोप्सी से पता चलता है कि लिया गया टिश्यू क्या है। आमतौर पर इससे यह पता नहीं चलता कि कैंसर कितना फैला है, या लिम्फ नोड तक पहुँचा है या नहीं।"
        },
        why: {
          en: "In most cases doctors need a tissue sample to know for sure whether a growth is cancer, and which type.",
          hi: "ज़्यादातर मामलों में डॉक्टरों को पक्का जानने के लिए टिश्यू का नमूना चाहिए कि गाँठ कैंसर है या नहीं, और किस प्रकार का।"
        },
        ask: [
          { en: "What kind of biopsy was it, and was enough tissue taken for all the tests needed?", hi: "यह किस तरह की बायोप्सी थी, और क्या सभी ज़रूरी जाँचों के लिए काफ़ी टिश्यू लिया गया?" },
          { en: "Will more tests, such as stains or gene tests, be done on this sample?", hi: "क्या इस नमूने पर और जाँचें होंगी, जैसे स्टेन या जीन की जाँच?" }
        ],
        nci: ["biopsy", "fine-needle-aspiration-biopsy", "core-biopsy"], sources: ["tumorBoard", "tumorGrade", "acsColon", "testing"]
      },
      {
        id: "malignant", group: "report",
        name: { en: "Malignant / benign", hi: "मैलिग्नेंट / बिनाइन" },
        aka: "malignant, malignancy, benign, non-malignant, neoplasm, neoplastic, tumour, tumor, growth",
        plain: {
          en: "Malignant means cancer: cells that grow out of control and can spread. Benign means not cancer: a growth that may get bigger but does not spread to other parts of the body. Neoplasm is a general word for a growth and can be either.",
          hi: "मैलिग्नेंट का मतलब कैंसर: ऐसी कोशिकाएँ जो बेकाबू होकर बढ़ती हैं और फैल सकती हैं। बिनाइन का मतलब कैंसर नहीं: ऐसी गाँठ जो बड़ी हो सकती है, पर शरीर के दूसरे हिस्सों में नहीं फैलती। नियोप्लाज़्म किसी भी गाँठ के लिए आम शब्द है, यह दोनों में से कुछ भी हो सकता है।"
        },
        alone: {
          en: "These words say what the cells are. They do not say how much cancer there is or where it has reached.",
          hi: "ये शब्द बताते हैं कि कोशिकाएँ किस तरह की हैं। ये नहीं बताते कि कैंसर कितना है या कहाँ तक पहुँचा है।"
        },
        why: {
          en: "It is the first thing the report settles: whether the growth is cancer.",
          hi: "रिपोर्ट सबसे पहले यही तय करती है: गाँठ कैंसर है या नहीं।"
        },
        ask: [
          { en: "Is this growth definitely malignant, or is there any doubt?", hi: "क्या यह गाँठ पक्के तौर पर मैलिग्नेंट है, या कोई शक है?" }
        ],
        nci: ["malignant", "benign", "neoplasm"], sources: []
      },
      {
        id: "carcinoma", group: "report",
        name: { en: "Carcinoma", hi: "कार्सिनोमा" },
        aka: "carcinoma, ca, cancer",
        plain: {
          en: "Cancer that starts in the skin or in the tissues that line or cover internal organs. The words around it, such as adeno- or squamous cell, say which kind of lining cell it started in.",
          hi: "ऐसा कैंसर जो त्वचा में, या शरीर के अंदरूनी अंगों को ढकने वाली परत में शुरू होता है। इसके साथ लिखे शब्द, जैसे एडेनो या स्क्वैमस सेल, बताते हैं कि यह किस तरह की परत वाली कोशिका से शुरू हुआ।"
        },
        alone: {
          en: "The type of carcinoma does not tell the stage or the right treatment by itself.",
          hi: "सिर्फ़ कार्सिनोमा का प्रकार जानने से स्टेज या सही इलाज पता नहीं चलता।"
        },
        why: {
          en: "The exact type helps decide which tests come next and which treatments are considered.",
          hi: "सही प्रकार जानने से तय होता है कि आगे कौन सी जाँचें होंगी और किन इलाजों पर विचार होगा।"
        },
        ask: [
          { en: "Which exact type of carcinoma is it, and where did it start?", hi: "यह ठीक किस प्रकार का कार्सिनोमा है, और कहाँ से शुरू हुआ?" }
        ],
        nci: ["carcinoma"], sources: ["tumorBoard"]
      },
      {
        id: "adeno", group: "report",
        name: { en: "Adenocarcinoma", hi: "एडेनोकार्सिनोमा" },
        aka: "adenocarcinoma, adeno ca, mucinous, signet ring, glandular",
        plain: {
          en: "Cancer that starts in gland cells, the cells that make mucus, digestive juices and other fluids. Most cancers of the breast, lung, food pipe, stomach, bowel, pancreas, prostate and womb are adenocarcinomas.",
          hi: "ऐसा कैंसर जो ग्रंथि वाली कोशिकाओं में शुरू होता है, यानी वे कोशिकाएँ जो बलगम, पाचन रस और दूसरे द्रव बनाती हैं। स्तन, फेफड़े, खाने की नली, पेट, बड़ी आंत, अग्न्याशय, प्रोस्टेट और बच्चेदानी के ज़्यादातर कैंसर एडेनोकार्सिनोमा होते हैं।"
        },
        alone: {
          en: "The same word is used for cancers of many organs. It names the type of cell, not how far the cancer has spread.",
          hi: "यही शब्द कई अंगों के कैंसर के लिए इस्तेमाल होता है। यह कोशिका का प्रकार बताता है, यह नहीं कि कैंसर कितना फैला है।"
        },
        why: {
          en: "The cell type, together with where the cancer started, guides the next tests and the treatment plan.",
          hi: "कोशिका का प्रकार और कैंसर कहाँ से शुरू हुआ, ये दोनों मिलकर आगे की जाँच और इलाज की योजना तय करते हैं।"
        },
        ask: [
          { en: "Do you know where this adenocarcinoma started, or are more tests needed to find out?", hi: "क्या आपको पता है कि यह एडेनोकार्सिनोमा कहाँ से शुरू हुआ, या यह जानने के लिए और जाँचें चाहिए?" },
          { en: "Should the tissue be tested further, for example with stains or gene tests?", hi: "क्या टिश्यू की और जाँच होनी चाहिए, जैसे स्टेन या जीन की जाँच?" }
        ],
        nci: ["adenocarcinoma"], sources: ["unknownPrimary"]
      },
      {
        id: "squamous", group: "report",
        name: { en: "Squamous cell carcinoma", hi: "स्क्वैमस सेल कार्सिनोमा" },
        aka: "SCC, squamous, epidermoid, keratinising, keratinizing",
        plain: {
          en: "Cancer that starts in squamous cells: thin, flat cells on the surface of the skin and in the lining of parts such as the mouth and throat, the airways, the food pipe, the cervix and the anus.",
          hi: "ऐसा कैंसर जो स्क्वैमस कोशिकाओं में शुरू होता है: पतली, चपटी कोशिकाएँ जो त्वचा की सतह पर और मुँह-गले, साँस की नलियों, खाने की नली, बच्चेदानी के मुँह और गुदा जैसे हिस्सों की परत में होती हैं।"
        },
        alone: {
          en: "The name gives the type of cell, not the stage or how far the cancer has spread.",
          hi: "यह नाम कोशिका का प्रकार बताता है, स्टेज या कैंसर कितना फैला है, यह नहीं।"
        },
        why: {
          en: "The cell type helps the team choose the next tests and the treatments to consider.",
          hi: "कोशिका का प्रकार जानने से टीम आगे की जाँच और इलाज के विकल्प चुनती है।"
        },
        ask: [
          { en: "Where did this squamous cell carcinoma start, and has that been confirmed?", hi: "यह स्क्वैमस सेल कार्सिनोमा कहाँ से शुरू हुआ, और क्या यह पक्का हो गया है?" }
        ],
        nci: ["squamous-cell-carcinoma"], sources: []
      },
      {
        id: "insitu", group: "report",
        name: { en: "Carcinoma in situ", hi: "कार्सिनोमा इन सीटू" },
        aka: "in situ, CIS, DCIS, Tis, stage 0, pre-invasive, preinvasive, non-invasive, noninvasive",
        plain: {
          en: "Abnormal cells that look like cancer cells but are found only in the layer where they formed. They have not grown into the tissue around them.",
          hi: "ऐसी असामान्य कोशिकाएँ जो कैंसर कोशिकाओं जैसी दिखती हैं, पर सिर्फ़ उसी परत में हैं जहाँ बनीं। वे आसपास के टिश्यू में नहीं बढ़ी हैं।"
        },
        alone: {
          en: "It does not mean nothing needs to be done. Over time, some in situ changes can become cancer that grows into nearby tissue.",
          hi: "इसका मतलब यह नहीं कि कुछ करने की ज़रूरत नहीं। समय के साथ कुछ इन सीटू बदलाव ऐसा कैंसर बन सकते हैं जो आसपास के टिश्यू में बढ़े।"
        },
        why: {
          en: "It sits at the earliest end of the staging scale, often called stage 0, which shapes what the doctors consider.",
          hi: "यह स्टेज के पैमाने में सबसे शुरुआती है, जिसे अक्सर स्टेज 0 कहते हैं। इससे तय होता है कि डॉक्टर किन विकल्पों पर विचार करेंगे।"
        },
        ask: [
          { en: "Is all of the change in situ, or was any invasive cancer seen?", hi: "क्या पूरा बदलाव इन सीटू है, या कहीं इनवेसिव कैंसर भी दिखा?" },
          { en: "What do you suggest for an in situ change like this one?", hi: "ऐसे इन सीटू बदलाव के लिए आप क्या सुझाते हैं?" }
        ],
        nci: ["carcinoma-in-situ"], sources: ["staging"]
      },
      {
        id: "invasive", group: "report",
        name: { en: "Invasive / infiltrating", hi: "इनवेसिव / इनफ़िल्ट्रेटिंग" },
        aka: "invasive, infiltrating, invasion, invades, IDC, infiltrating ductal, depth of invasion",
        plain: {
          en: "The cancer has grown beyond the layer where it started, into the healthy tissue around it.",
          hi: "कैंसर उस परत से आगे, जहाँ वह शुरू हुआ था, आसपास के स्वस्थ टिश्यू में बढ़ गया है।"
        },
        alone: {
          en: "Invasive does not mean the cancer has spread to distant parts of the body. That is a separate question, answered with scans and other tests.",
          hi: "इनवेसिव का मतलब यह नहीं कि कैंसर शरीर के दूर के हिस्सों में फैल गया है। यह अलग सवाल है, जिसका जवाब स्कैन और दूसरी जाँचों से मिलता है।"
        },
        why: {
          en: "It separates an invasive cancer from in situ changes, and how far the tumour has grown into nearby tissue is part of the stage.",
          hi: "इससे इनवेसिव कैंसर और इन सीटू बदलाव में फ़र्क होता है। ट्यूमर आसपास के टिश्यू में कितना बढ़ा है, यह स्टेज का हिस्सा है।"
        },
        ask: [
          { en: "How deep has the cancer grown, and does the report say?", hi: "कैंसर कितना गहरा बढ़ा है, और क्या रिपोर्ट में यह लिखा है?" }
        ],
        nci: ["invasive-cancer"], sources: ["staging"]
      },
      {
        id: "dysplasia", group: "report",
        name: { en: "Dysplasia", hi: "डिस्प्लेज़िया" },
        aka: "dysplasia, low-grade dysplasia, high-grade dysplasia, mild, moderate, severe, atypia, atypical",
        plain: {
          en: "Abnormal cells in a tissue that are not cancer, but may sometimes turn into cancer. It can be mild, moderate or severe, depending on how abnormal the cells look and how much tissue is affected.",
          hi: "टिश्यू में असामान्य कोशिकाएँ जो कैंसर नहीं हैं, पर कभी-कभी कैंसर बन सकती हैं। कोशिकाएँ कितनी असामान्य दिखती हैं और कितना टिश्यू प्रभावित है, इसके हिसाब से यह हल्का, मध्यम या गंभीर हो सकता है।"
        },
        alone: {
          en: "Dysplasia is not cancer. It does not say whether cancer is present somewhere else.",
          hi: "डिस्प्लेज़िया कैंसर नहीं है। इससे यह पता नहीं चलता कि कहीं और कैंसर है या नहीं।"
        },
        why: {
          en: "How severe it is helps doctors decide what to do next.",
          hi: "यह कितना गंभीर है, इससे डॉक्टर आगे का कदम तय करते हैं।"
        },
        ask: [
          { en: "Is this mild, moderate or severe dysplasia, and what do you suggest we do about it?", hi: "यह हल्का, मध्यम या गंभीर डिस्प्लेज़िया है, और आप इसके लिए क्या सुझाते हैं?" },
          { en: "Was any cancer seen in the sample, or only dysplasia?", hi: "क्या नमूने में कहीं कैंसर दिखा, या सिर्फ़ डिस्प्लेज़िया?" }
        ],
        nci: ["dysplasia"], sources: []
      },
      {
        id: "differentiation", group: "report",
        name: { en: "Well / moderately / poorly differentiated", hi: "वेल / मॉडरेटली / पुअरली डिफ़रेंशिएटेड" },
        aka: "differentiation, differentiated, well differentiated, moderately differentiated, poorly differentiated, undifferentiated, anaplastic",
        plain: {
          en: "How much the cancer cells look like the normal cells they came from. Well differentiated cells look more like normal cells. Poorly differentiated or undifferentiated cells look less like them, and tend to grow and spread faster.",
          hi: "कैंसर कोशिकाएँ अपनी मूल सामान्य कोशिकाओं जैसी कितनी दिखती हैं। वेल डिफ़रेंशिएटेड कोशिकाएँ सामान्य कोशिकाओं जैसी ज़्यादा दिखती हैं। पुअरली डिफ़रेंशिएटेड या अनडिफ़रेंशिएटेड कोशिकाएँ कम मिलती-जुलती हैं, और आमतौर पर तेज़ी से बढ़ती और फैलती हैं।"
        },
        alone: {
          en: "Differentiation is not the stage. It describes how the cells look, not how big the cancer is or how far it has spread.",
          hi: "डिफ़रेंशिएशन स्टेज नहीं है। यह बताता है कि कोशिकाएँ कैसी दिखती हैं, यह नहीं कि कैंसर कितना बड़ा है या कितना फैला है।"
        },
        why: {
          en: "It is one of several things doctors weigh, with the stage and other results, when they plan treatment.",
          hi: "इलाज की योजना बनाते समय डॉक्टर स्टेज और दूसरे नतीजों के साथ इसे भी देखते हैं।"
        },
        ask: [
          { en: "What does the differentiation in this report mean, alongside the other results?", hi: "दूसरे नतीजों के साथ देखें, तो इस रिपोर्ट में लिखे डिफ़रेंशिएशन का क्या मतलब है?" }
        ],
        nci: ["differentiation", "well-differentiated", "undifferentiated"], sources: ["tumorGrade", "acsColon"]
      },
      {
        id: "grade", group: "report",
        name: { en: "Grade", hi: "ग्रेड" },
        aka: "grade, G1, G2, G3, G4, GX, low grade, high grade, Gleason, Nottingham, ISUP, WHO grade",
        plain: {
          en: "A number or word for how abnormal the cancer cells look under the microscope. Low-grade cells (for example G1) look closer to normal. High-grade cells (G3 or G4) look more abnormal and are likely to grow faster. Each cancer type has its own grading system.",
          hi: "माइक्रोस्कोप में कैंसर कोशिकाएँ कितनी असामान्य दिखती हैं, इसके लिए एक नंबर या शब्द। लो ग्रेड (जैसे G1) कोशिकाएँ सामान्य के ज़्यादा क़रीब दिखती हैं। हाई ग्रेड (G3 या G4) कोशिकाएँ ज़्यादा असामान्य दिखती हैं और तेज़ी से बढ़ सकती हैं। हर कैंसर का ग्रेड देने का अपना तरीका होता है।"
        },
        alone: {
          en: "Grade is not the same as stage. It does not tell how large the cancer is or how far it has spread.",
          hi: "ग्रेड और स्टेज एक चीज़ नहीं हैं। ग्रेड से यह पता नहीं चलता कि कैंसर कितना बड़ा है या कितना फैला है।"
        },
        why: {
          en: "Doctors use the grade, together with the stage and other results, to plan treatment.",
          hi: "डॉक्टर ग्रेड को स्टेज और दूसरे नतीजों के साथ मिलाकर इलाज की योजना बनाते हैं।"
        },
        ask: [
          { en: "What grade is this, and which grading system does the report use?", hi: "यह कौन सा ग्रेड है, और रिपोर्ट में ग्रेड देने का कौन सा तरीका इस्तेमाल हुआ है?" },
          { en: "How does the grade fit with the other results when you plan treatment?", hi: "इलाज की योजना बनाते समय ग्रेड दूसरे नतीजों के साथ कैसे मेल खाता है?" }
        ],
        nci: ["grade"], sources: ["tumorGrade"]
      },
      {
        id: "margins", group: "report",
        name: { en: "Margins", hi: "मार्जिन (किनारे)" },
        aka: "margin, margins, resection margin, surgical margin, clear margin, free margin, negative margin, positive margin, involved margin, close margin, R0, R1, R2, CRM",
        plain: {
          en: "The edge of the tissue removed in an operation. Negative or clear margins mean no cancer cells were found at the edge. Positive or involved margins mean cancer cells reached the edge, which suggests some cancer may have been left behind.",
          hi: "ऑपरेशन में निकाले गए टिश्यू का किनारा। नेगेटिव या क्लियर मार्जिन का मतलब किनारे पर कैंसर कोशिकाएँ नहीं मिलीं। पॉज़िटिव या इन्वॉल्व्ड मार्जिन का मतलब कैंसर कोशिकाएँ किनारे तक पहुँचीं, यानी हो सकता है कुछ कैंसर अंदर रह गया हो।"
        },
        alone: {
          en: "A margin result is about the edge of the removed tissue only. It does not tell whether the cancer has spread elsewhere in the body.",
          hi: "मार्जिन का नतीजा सिर्फ़ निकाले गए टिश्यू के किनारे के बारे में है। इससे यह पता नहीं चलता कि कैंसर शरीर में कहीं और फैला है या नहीं।"
        },
        why: {
          en: "It tells the team whether the cancer appears to have been fully removed at that spot.",
          hi: "इससे टीम को पता चलता है कि उस जगह से कैंसर पूरा निकला हुआ लगता है या नहीं।"
        },
        ask: [
          { en: "Were the margins clear, and how close was the cancer to the edge?", hi: "क्या मार्जिन क्लियर थे, और कैंसर किनारे के कितने पास था?" },
          { en: "If a margin is involved or close, what does that mean for the next step?", hi: "अगर कोई मार्जिन इन्वॉल्व्ड है या बहुत पास है, तो अगले कदम के लिए इसका क्या मतलब है?" }
        ],
        nci: ["margin"], sources: ["tumorBoard"]
      },
      {
        id: "nodes", group: "report",
        name: { en: "Lymph nodes", hi: "लिम्फ नोड (लसीका ग्रंथि)" },
        aka: "lymph node, lymph nodes, nodes, LN, nodes positive, nodal, node negative, sentinel node, lymph node dissection, pN, N0, N1, N2",
        plain: {
          en: "Small bean-shaped glands that are part of the immune system. When they are removed in an operation, the report often says how many were found and how many contained cancer, for example “2 of 15 lymph nodes positive”.",
          hi: "सेम के दाने जैसी छोटी ग्रंथियाँ, जो शरीर की रक्षा प्रणाली का हिस्सा हैं। ऑपरेशन में निकाले जाने पर रिपोर्ट में अक्सर लिखा होता है कि कितने मिले और कितनों में कैंसर था, जैसे “15 में से 2 लिम्फ नोड पॉज़िटिव”।"
        },
        alone: {
          en: "A biopsy of the main tumour cannot show whether lymph nodes are involved. And the node result is one part of the stage, not all of it.",
          hi: "मुख्य ट्यूमर की बायोप्सी से यह पता नहीं चलता कि लिम्फ नोड में कैंसर है या नहीं। और लिम्फ नोड का नतीजा स्टेज का एक हिस्सा है, पूरी स्टेज नहीं।"
        },
        why: {
          en: "Whether nearby lymph nodes contain cancer is part of the stage. It is the N in the TNM system.",
          hi: "आसपास के लिम्फ नोड में कैंसर है या नहीं, यह स्टेज का हिस्सा है। TNM में यही N है।"
        },
        ask: [
          { en: "How many lymph nodes were checked, and did any contain cancer?", hi: "कितने लिम्फ नोड जाँचे गए, और क्या किसी में कैंसर मिला?" },
          { en: "What do the lymph node results mean for the stage?", hi: "लिम्फ नोड के नतीजों का स्टेज के लिए क्या मतलब है?" }
        ],
        nci: ["lymph-node", "lymph-node-dissection", "sentinel-lymph-node-biopsy"], sources: ["staging", "acsColon"]
      },
      {
        id: "lvi", group: "report",
        name: { en: "Lymphovascular invasion (LVI)", hi: "लिम्फोवैस्कुलर इनवेज़न (LVI)" },
        aka: "LVI, LVSI, lymphovascular, lymphatic invasion, vascular invasion, venous invasion, angiolymphatic, V1, L1",
        plain: {
          en: "Cancer cells were seen inside small blood vessels or lymph vessels in the sample.",
          hi: "नमूने में कैंसर कोशिकाएँ छोटी ख़ून की नलियों या लसीका नलियों के अंदर दिखीं।"
        },
        alone: {
          en: "It does not mean the cancer has spread. It means there is a higher chance that it could.",
          hi: "इसका मतलब यह नहीं कि कैंसर फैल गया है। इसका मतलब है कि फैलने की संभावना ज़्यादा है।"
        },
        why: {
          en: "It may affect which treatments are suggested after surgery.",
          hi: "इससे ऑपरेशन के बाद सुझाए जाने वाले इलाज पर असर पड़ सकता है।"
        },
        ask: [
          { en: "The report mentions lymphovascular invasion. How does that affect the plan?", hi: "रिपोर्ट में लिम्फोवैस्कुलर इनवेज़न लिखा है। इससे योजना पर क्या असर पड़ता है?" }
        ],
        nci: [], sources: ["acsColon"]
      },
      {
        id: "pni", group: "report",
        name: { en: "Perineural invasion (PNI)", hi: "पेरिन्यूरल इनवेज़न (PNI)" },
        aka: "PNI, perineural, nerve invasion, Pn1",
        plain: {
          en: "Cancer cells were seen around or along a small nerve in the sample.",
          hi: "नमूने में कैंसर कोशिकाएँ किसी छोटी नस के आसपास या उसके साथ-साथ दिखीं।"
        },
        alone: {
          en: "On its own it does not mean the cancer has spread. Doctors read it together with the other results in the report.",
          hi: "सिर्फ़ इससे यह मतलब नहीं निकलता कि कैंसर फैल गया है। डॉक्टर इसे रिपोर्ट के दूसरे नतीजों के साथ पढ़ते हैं।"
        },
        why: {
          en: "In some cancers it can affect the treatment options.",
          hi: "कुछ कैंसरों में इससे इलाज के विकल्पों पर असर पड़ सकता है।"
        },
        ask: [
          { en: "What does perineural invasion mean in this cancer, and does it change anything?", hi: "इस कैंसर में पेरिन्यूरल इनवेज़न का क्या मतलब है, और क्या इससे कुछ बदलता है?" }
        ],
        nci: ["perineural"], sources: ["acsProstate"]
      },
      {
        id: "necrosis", group: "report",
        name: { en: "Necrosis", hi: "नेक्रोसिस" },
        aka: "necrosis, necrotic, tumour necrosis, tumor necrosis",
        plain: {
          en: "Tissue that has died. A pathologist may note areas of dead cells within a tumour.",
          hi: "ऐसा टिश्यू जो मर चुका है। पैथोलॉजिस्ट ट्यूमर के अंदर मरी हुई कोशिकाओं वाले हिस्से लिख सकते हैं।"
        },
        alone: {
          en: "Necrosis is not a diagnosis on its own. It is read together with the rest of the report.",
          hi: "सिर्फ़ नेक्रोसिस से कोई डायग्नोसिस नहीं बनता। इसे बाकी रिपोर्ट के साथ पढ़ा जाता है।"
        },
        why: {
          en: "It is one of the features a pathologist may describe. Ask what it means in this particular report.",
          hi: "यह उन बातों में से एक है जो पैथोलॉजिस्ट लिख सकते हैं। पूछिए कि इस रिपोर्ट में इसका क्या मतलब है।"
        },
        ask: [
          { en: "The report mentions necrosis. What does it mean in this case?", hi: "रिपोर्ट में नेक्रोसिस लिखा है। इस मामले में इसका क्या मतलब है?" }
        ],
        nci: ["necrosis"], sources: []
      },

      /* ---------- stains (immunohistochemistry) ---------- */
      {
        id: "ihc", group: "stains",
        name: { en: "Immunohistochemistry (IHC)", hi: "इम्यूनोहिस्टोकेमिस्ट्री (IHC)" },
        aka: "IHC, immunohistochemistry, immunostain, immuno stain, stain, staining, positive, negative, panel",
        plain: {
          en: "A lab test that uses special stains to show whether certain proteins (markers) are present in the tissue. Each marker is reported as positive or negative, and sometimes as a percentage or a score.",
          hi: "लैब की ऐसी जाँच जिसमें खास स्टेन से देखा जाता है कि टिश्यू में कुछ खास प्रोटीन (मार्कर) हैं या नहीं। हर मार्कर का नतीजा पॉज़िटिव या नेगेटिव लिखा जाता है, कभी-कभी प्रतिशत या स्कोर में।"
        },
        alone: {
          en: "What a stain result means depends on the cancer type and the tissue. It is read together with what is seen under the microscope.",
          hi: "किसी स्टेन के नतीजे का मतलब कैंसर के प्रकार और टिश्यू पर निर्भर करता है। इसे माइक्रोस्कोप में दिखी बातों के साथ पढ़ा जाता है।"
        },
        why: {
          en: "It helps confirm the type of cancer and can help tell different cancers apart. Some results, such as hormone receptors or HER2 in breast cancer, also guide treatment.",
          hi: "इससे कैंसर का प्रकार पक्का करने और अलग-अलग कैंसरों में फ़र्क करने में मदद मिलती है। कुछ नतीजे, जैसे स्तन कैंसर में हार्मोन रिसेप्टर या HER2, इलाज तय करने में भी काम आते हैं।"
        },
        ask: [
          { en: "Which stains were done, and what did they show when read together?", hi: "कौन से स्टेन किए गए, और सबको मिलाकर देखें तो क्या पता चला?" }
        ],
        nci: ["immunohistochemistry"], sources: ["unknownPrimary", "breastPdq"]
      },
      {
        id: "erpr", group: "stains",
        name: { en: "ER / PR (hormone receptors)", hi: "ER / PR (हार्मोन रिसेप्टर)" },
        aka: "ER, PR, PgR, oestrogen receptor, estrogen receptor, progesterone receptor, hormone receptor, HR positive, HR negative, Allred, H-score",
        plain: {
          en: "Proteins in some cancer cells that the hormones oestrogen (ER) and progesterone (PR) can attach to. A positive result means the cancer cells have these receptors, so hormones may help the cancer grow. Reports may give a percentage or a score.",
          hi: "कुछ कैंसर कोशिकाओं में ऐसे प्रोटीन जिनसे हार्मोन एस्ट्रोजन (ER) और प्रोजेस्टेरोन (PR) जुड़ सकते हैं। पॉज़िटिव नतीजे का मतलब है कि कैंसर कोशिकाओं में ये रिसेप्टर हैं, यानी हार्मोन कैंसर को बढ़ने में मदद कर सकते हैं। रिपोर्ट में प्रतिशत या स्कोर लिखा हो सकता है।"
        },
        alone: {
          en: "What the result means depends on the cancer type. It is read together with HER2 and the other results.",
          hi: "नतीजे का मतलब कैंसर के प्रकार पर निर्भर करता है। इसे HER2 और दूसरे नतीजों के साथ पढ़ा जाता है।"
        },
        why: {
          en: "In breast cancer, hormone receptor results help doctors decide whether hormone therapy could be part of treatment.",
          hi: "स्तन कैंसर में हार्मोन रिसेप्टर के नतीजों से डॉक्टर तय करते हैं कि हार्मोन थेरेपी इलाज का हिस्सा हो सकती है या नहीं।"
        },
        ask: [
          { en: "What were the ER and PR results, as percentages or scores?", hi: "ER और PR के नतीजे प्रतिशत या स्कोर में क्या थे?" },
          { en: "Does the hormone receptor result change which treatments you are considering?", hi: "क्या हार्मोन रिसेप्टर के नतीजे से उन इलाजों पर असर पड़ता है जिन पर आप विचार कर रहे हैं?" }
        ],
        nci: ["estrogen-receptor", "progesterone-receptor", "hormone-receptor-test"], sources: ["breastPdq"]
      },
      {
        id: "ki67", group: "stains",
        name: { en: "Ki-67", hi: "Ki-67 (कोशिकाओं के बँटने का सूचक)" },
        aka: "Ki-67, Ki67, MIB-1, MIB1, proliferation index, Ki-67 index, Ki-67 score",
        plain: {
          en: "A protein found only in cells that are dividing. The Ki-67 index is the share of cancer cells that show it, as a sign of how fast the cells are dividing. A high index means many cells are dividing quickly.",
          hi: "एक प्रोटीन जो सिर्फ़ बँटती हुई कोशिकाओं में मिलता है। Ki-67 इंडेक्स बताता है कि कितने प्रतिशत कैंसर कोशिकाओं में यह है, यानी कोशिकाएँ कितनी तेज़ी से बँट रही हैं। ज़्यादा इंडेक्स का मतलब है कि बहुत सी कोशिकाएँ तेज़ी से बँट रही हैं।"
        },
        alone: {
          en: "It is one result among many. Doctors read it alongside the grade and the other findings.",
          hi: "यह कई नतीजों में से एक है। डॉक्टर इसे ग्रेड और दूसरी बातों के साथ पढ़ते हैं।"
        },
        why: {
          en: "In some cancers, such as breast cancer, it may help doctors judge how the cancer could respond to certain treatments.",
          hi: "कुछ कैंसरों में, जैसे स्तन कैंसर, इससे डॉक्टरों को यह समझने में मदद मिल सकती है कि कैंसर कुछ इलाजों पर कैसा असर दिखा सकता है।"
        },
        ask: [
          { en: "What was the Ki-67 result, and how much weight do you give it in this cancer?", hi: "Ki-67 का नतीजा क्या था, और इस कैंसर में आप इसे कितना महत्व देते हैं?" }
        ],
        nci: ["ki-67-proliferation-index"], sources: []
      },
      {
        id: "panel", group: "stains",
        name: { en: "Stains such as CK7, CK20, TTF-1, CDX2, p40, PAX8", hi: "CK7, CK20, TTF-1, CDX2, p40, PAX8 जैसे स्टेन" },
        aka: "CK7, CK20, TTF1, TTF-1, CDX2, CDX-2, p40, p63, PAX8, PAX-8, GATA3, SATB2, synaptophysin, chromogranin, cytokeratin, CK, AE1/AE3, pan-CK",
        plain: {
          en: "Stains that help the pathologist work out what kind of cells the cancer is made of, and sometimes which organ it started in. Each one is reported as positive or negative.",
          hi: "ऐसे स्टेन जिनसे पैथोलॉजिस्ट समझते हैं कि कैंसर किस तरह की कोशिकाओं से बना है, और कभी-कभी यह भी कि किस अंग से शुरू हुआ। हर एक का नतीजा पॉज़िटिव या नेगेटिव लिखा जाता है।"
        },
        alone: {
          en: "No single stain names the cancer. The pathologist interprets the pattern across several stains together with how the cells look.",
          hi: "कोई एक स्टेन अकेले कैंसर का नाम तय नहीं करता। पैथोलॉजिस्ट कई स्टेन के नतीजों और कोशिकाओं की बनावट को मिलाकर समझते हैं।"
        },
        why: {
          en: "When cancer is found in a place it may have spread to, these stains can help show where it started.",
          hi: "जब कैंसर ऐसी जगह मिले जहाँ वह शायद फैलकर पहुँचा हो, तो ये स्टेन यह समझने में मदद कर सकते हैं कि वह कहाँ से शुरू हुआ।"
        },
        ask: [
          { en: "What did the stains show about where the cancer started?", hi: "स्टेन से यह क्या पता चला कि कैंसर कहाँ से शुरू हुआ?" },
          { en: "Is the pathologist sure, or would more stains or a second review help?", hi: "क्या पैथोलॉजिस्ट को पक्का यकीन है, या और स्टेन या दूसरी राय से मदद मिलेगी?" }
        ],
        nci: ["immunohistochemistry", "cytokeratin", "carcinoma-of-unknown-primary"], sources: ["unknownPrimary"]
      },

      /* ---------- gene test words ---------- */
      {
        id: "biomarker", group: "genes",
        name: { en: "Biomarker", hi: "बायोमार्कर" },
        aka: "biomarker, biomarker test, molecular test, molecular report, tumour marker, tumor marker, marker",
        plain: {
          en: "Something in tissue, blood or another body fluid that a lab can measure, such as a gene change or a protein. In cancer, biomarker tests look for features of the tumour that can help with diagnosis or with choosing treatment.",
          hi: "टिश्यू, ख़ून या शरीर के किसी द्रव में ऐसी चीज़ जिसे लैब माप सके, जैसे जीन में बदलाव या कोई प्रोटीन। कैंसर में बायोमार्कर जाँच ट्यूमर की ऐसी बातें ढूँढती है जो डायग्नोसिस या इलाज चुनने में मदद कर सकें।"
        },
        alone: {
          en: "A biomarker result is one piece of information. Whether it matters depends on the cancer type and the exact result.",
          hi: "बायोमार्कर का नतीजा जानकारी का एक हिस्सा है। यह कितना मायने रखता है, यह कैंसर के प्रकार और सटीक नतीजे पर निर्भर करता है।"
        },
        why: {
          en: "Some biomarkers can be matched to treatments that target them. Others help confirm the type of cancer.",
          hi: "कुछ बायोमार्कर के लिए खास उन्हें निशाना बनाने वाले इलाज होते हैं। कुछ से कैंसर का प्रकार पक्का करने में मदद मिलती है।"
        },
        ask: [
          { en: "Which biomarkers were tested, and which of them matter for this cancer?", hi: "कौन से बायोमार्कर जाँचे गए, और इस कैंसर के लिए उनमें से कौन से मायने रखते हैं?" }
        ],
        nci: ["biomarker", "tumor-marker"], sources: ["testing"]
      },
      {
        id: "mutation", group: "genes",
        name: { en: "Mutation / variant", hi: "म्यूटेशन / वैरिएंट" },
        aka: "mutation, mutated, variant, pathogenic, likely pathogenic, alteration, SNV, point mutation, deletion, insertion, exon, somatic, germline",
        plain: {
          en: "A change in the DNA of a cell. In a tumour report, a mutation or variant is a change found in a gene of the cancer cells. Reports may say whether the change is known to be harmful (pathogenic), or its meaning is uncertain.",
          hi: "कोशिका के DNA में बदलाव। ट्यूमर की रिपोर्ट में म्यूटेशन या वैरिएंट का मतलब है कैंसर कोशिकाओं के किसी जीन में मिला बदलाव। रिपोर्ट में लिखा हो सकता है कि यह बदलाव नुकसानदेह माना जाता है (पैथोजेनिक), या इसका मतलब अभी साफ़ नहीं है।"
        },
        alone: {
          en: "A change that arose in the cancer cells is not passed on in families. A change present in every cell from birth can be. A tumour report alone may not say which it is.",
          hi: "जो बदलाव सिर्फ़ कैंसर कोशिकाओं में आया, वह परिवार में आगे नहीं जाता। जो बदलाव जन्म से हर कोशिका में हो, वह जा सकता है। सिर्फ़ ट्यूमर की रिपोर्ट से शायद यह पता न चले कि कौन सा है।"
        },
        why: {
          en: "Some changes can be matched to medicines that target them, and some suggest that certain medicines are unlikely to work.",
          hi: "कुछ बदलावों के लिए उन्हें निशाना बनाने वाली दवाएँ होती हैं, और कुछ बदलाव बताते हैं कि कुछ दवाओं के असर की संभावना कम है।"
        },
        ask: [
          { en: "Is this change in the cancer only, or could it be inherited?", hi: "क्या यह बदलाव सिर्फ़ कैंसर में है, या यह विरासत में मिला हो सकता है?" },
          { en: "Is this change known to matter, or is its meaning still uncertain?", hi: "क्या यह बदलाव मायने रखने वाला माना जाता है, या इसका मतलब अभी साफ़ नहीं है?" }
        ],
        nci: ["mutation"], sources: ["testing", "markers"]
      },
      {
        id: "amplification", group: "genes",
        name: { en: "Amplification", hi: "एम्प्लिफ़िकेशन" },
        aka: "amplification, amplified, gene amplification, copy number, CNV, copy number gain, FISH, ISH, SISH, CISH",
        plain: {
          en: "Extra copies of a gene in the cancer cells. With more copies, the cells may make more of the protein that the gene codes for.",
          hi: "कैंसर कोशिकाओं में किसी जीन की ज़्यादा कॉपियाँ। ज़्यादा कॉपियों से कोशिकाएँ उस जीन का प्रोटीन ज़्यादा बना सकती हैं।"
        },
        alone: {
          en: "Whether it matters depends on which gene is amplified and in which cancer.",
          hi: "यह मायने रखता है या नहीं, यह इस पर निर्भर है कि कौन सा जीन और किस कैंसर में।"
        },
        why: {
          en: "Some amplifications, such as HER2, can be matched to medicines that target them.",
          hi: "कुछ एम्प्लिफ़िकेशन, जैसे HER2, के लिए उन्हें निशाना बनाने वाली दवाएँ होती हैं।"
        },
        ask: [
          { en: "Which gene is amplified, and does it matter for treatment in this cancer?", hi: "किस जीन का एम्प्लिफ़िकेशन है, और क्या इस कैंसर के इलाज के लिए यह मायने रखता है?" }
        ],
        nci: ["gene-amplification"], sources: ["markers", "breast"]
      },
      {
        id: "fusion", group: "genes",
        name: { en: "Fusion / rearrangement", hi: "फ़्यूज़न / रीअरेंजमेंट" },
        aka: "fusion, gene fusion, fusion gene, rearrangement, rearranged, translocation",
        plain: {
          en: "A gene made when parts of two different genes join, for example when part of one chromosome moves to another. Some fusion genes can help a cancer develop.",
          hi: "ऐसा जीन जो दो अलग जीनों के हिस्से जुड़ने से बनता है, जैसे जब एक क्रोमोसोम का हिस्सा दूसरे पर चला जाए। कुछ फ़्यूज़न जीन कैंसर बनने में मदद कर सकते हैं।"
        },
        alone: {
          en: "The exact genes involved matter. Some fusions have medicines that target them and some do not.",
          hi: "कौन से जीन जुड़े हैं, यह मायने रखता है। कुछ फ़्यूज़न के लिए उन्हें निशाना बनाने वाली दवाएँ हैं, कुछ के लिए नहीं।"
        },
        why: {
          en: "Fusions such as ALK, ROS1 or NTRK can be targets for treatment in some cancers.",
          hi: "कुछ कैंसरों में ALK, ROS1 या NTRK जैसे फ़्यूज़न इलाज का निशाना हो सकते हैं।"
        },
        ask: [
          { en: "Which two genes are joined, and is there a treatment that targets this fusion?", hi: "कौन से दो जीन जुड़े हैं, और क्या इस फ़्यूज़न को निशाना बनाने वाला कोई इलाज है?" }
        ],
        nci: ["fusion-gene"], sources: ["alkTerm", "ntrkTerm"]
      },
      {
        id: "ngs", group: "genes",
        name: { en: "NGS (next-generation sequencing)", hi: "NGS (नेक्स्ट-जनरेशन सीक्वेंसिंग)" },
        aka: "NGS, next generation sequencing, gene panel, comprehensive genomic profiling, CGP, tumour profiling, tumor profiling, molecular profiling, sequencing",
        plain: {
          en: "A lab method that reads many genes at once, from a tumour sample or from blood, to look for changes.",
          hi: "लैब का ऐसा तरीका जो ट्यूमर के नमूने या ख़ून से एक साथ कई जीन पढ़ता है, ताकि बदलाव ढूँढे जा सकें।"
        },
        alone: {
          en: "A result of “not detected” is only about the genes and changes this particular test was designed to look for.",
          hi: "“नहीं मिला” का नतीजा सिर्फ़ उन्हीं जीनों और बदलावों के बारे में है जिन्हें यह जाँच ढूँढने के लिए बनी थी।"
        },
        why: {
          en: "Testing many genes together can find changes that would be missed by testing one gene at a time.",
          hi: "कई जीन एक साथ जाँचने से ऐसे बदलाव मिल सकते हैं जो एक-एक जीन की जाँच में छूट जाते।"
        },
        ask: [
          { en: "Which genes did the panel cover, and was anything important left out?", hi: "पैनल में कौन से जीन शामिल थे, और क्या कुछ ज़रूरी छूट गया?" },
          { en: "Was the test done on tissue or on blood?", hi: "जाँच टिश्यू पर हुई या ख़ून पर?" }
        ],
        nci: ["next-generation-sequencing"], sources: ["testing"]
      },
      {
        id: "liquid", group: "genes",
        name: { en: "Liquid biopsy", hi: "लिक्विड बायोप्सी" },
        aka: "liquid biopsy, ctDNA, cfDNA, circulating tumour DNA, circulating tumor DNA, blood-based test, plasma test",
        plain: {
          en: "A test on blood or another body fluid that looks for cancer cells, or for small pieces of DNA or other material released by the cancer.",
          hi: "ख़ून या शरीर के किसी द्रव की जाँच, जो कैंसर कोशिकाएँ, या कैंसर से निकले DNA के छोटे टुकड़े या दूसरी चीज़ें ढूँढती है।"
        },
        alone: {
          en: "It is read together with the tissue results and the scans.",
          hi: "इसे टिश्यू की जाँच और स्कैन के नतीजों के साथ पढ़ा जाता है।"
        },
        why: {
          en: "It may be used when a tissue biopsy is hard to get safely, and samples can be repeated over time.",
          hi: "जब सुरक्षित तरीके से टिश्यू की बायोप्सी लेना मुश्किल हो, तब इसका इस्तेमाल हो सकता है, और समय-समय पर दोबारा नमूना लिया जा सकता है।"
        },
        ask: [
          { en: "Is a blood test enough here, or is a tissue test also needed?", hi: "क्या यहाँ ख़ून की जाँच काफ़ी है, या टिश्यू की जाँच भी चाहिए?" }
        ],
        nci: ["liquid-biopsy"], sources: ["testing"]
      },

      /* ---------- scans ---------- */
      {
        id: "ct", group: "scans",
        name: { en: "CT scan", hi: "CT स्कैन" },
        aka: "CT, CECT, NCCT, contrast CT, computed tomography, CAT scan, HRCT, CT chest, CT abdomen",
        plain: {
          en: "A scan that uses X-rays and a computer to make detailed pictures of the inside of the body, taken from different angles. A dye (contrast) may be given to make some areas show up more clearly.",
          hi: "ऐसा स्कैन जो X-ray और कंप्यूटर से शरीर के अंदर की अलग-अलग कोणों से बारीक तस्वीरें बनाता है। कुछ हिस्सों को साफ़ दिखाने के लिए डाई (कॉन्ट्रास्ट) दी जा सकती है।"
        },
        alone: {
          en: "A CT can show a lump or a change, but usually cannot say for certain whether it is cancer. That often needs a biopsy.",
          hi: "CT में गाँठ या बदलाव दिख सकता है, पर आमतौर पर यह पक्का नहीं कह सकता कि वह कैंसर है या नहीं। इसके लिए अक्सर बायोप्सी चाहिए।"
        },
        why: {
          en: "It helps doctors find disease, plan treatment and check how well treatment is working.",
          hi: "इससे डॉक्टरों को बीमारी पहचानने, इलाज की योजना बनाने और इलाज का असर देखने में मदद मिलती है।"
        },
        ask: [
          { en: "What did the scan show, and what does the radiologist’s impression mean in simple words?", hi: "स्कैन में क्या दिखा, और रेडियोलॉजिस्ट के इम्प्रेशन का आसान शब्दों में क्या मतलब है?" },
          { en: "Is this scan being compared with an earlier one?", hi: "क्या इस स्कैन की तुलना किसी पुराने स्कैन से की गई है?" }
        ],
        nci: ["ct-scan"], sources: ["tumorGrade"]
      },
      {
        id: "mri", group: "scans",
        name: { en: "MRI", hi: "MRI (एमआरआई स्कैन)" },
        aka: "MRI, magnetic resonance, MR, contrast MRI, gadolinium",
        plain: {
          en: "A scan that uses a powerful magnet, radio waves and a computer to make detailed pictures. It is especially useful for the brain and spinal cord, bones and joints, soft tissues, and organs in the pelvis and abdomen.",
          hi: "ऐसा स्कैन जो ताक़तवर चुंबक, रेडियो तरंगों और कंप्यूटर से बारीक तस्वीरें बनाता है। यह ख़ासकर दिमाग़ और रीढ़ की हड्डी, हड्डियों और जोड़ों, नरम टिश्यू, और पेट व पेड़ू के अंगों के लिए काम का है।"
        },
        alone: {
          en: "Like other scans, an MRI usually cannot say for certain whether an area is cancer without a biopsy.",
          hi: "दूसरे स्कैन की तरह, MRI भी आमतौर पर बायोप्सी के बिना पक्का नहीं कह सकता कि कोई हिस्सा कैंसर है या नहीं।"
        },
        why: {
          en: "It helps doctors find disease, plan treatment and check how well treatment is working.",
          hi: "इससे डॉक्टरों को बीमारी पहचानने, इलाज की योजना बनाने और इलाज का असर देखने में मदद मिलती है।"
        },
        ask: [
          { en: "Why was an MRI chosen, and what did it add to the other scans?", hi: "MRI क्यों चुना गया, और इससे दूसरे स्कैन के मुकाबले क्या नया पता चला?" }
        ],
        nci: ["mri"], sources: ["tumorGrade"]
      },
      {
        id: "petct", group: "scans",
        name: { en: "PET-CT scan", hi: "PET-CT स्कैन" },
        aka: "PET, PET-CT, PET CT, PETCT, FDG, FDG-PET, positron emission tomography, whole body PET",
        plain: {
          en: "A scan that combines a PET scan with a CT. A small amount of radioactive sugar is injected. Cancer cells often take up more sugar than normal cells, so they can show up as bright areas.",
          hi: "ऐसा स्कैन जिसमें PET और CT एक साथ होते हैं। थोड़ी सी रेडियोएक्टिव शुगर इंजेक्शन से दी जाती है। कैंसर कोशिकाएँ अक्सर सामान्य कोशिकाओं से ज़्यादा शुगर लेती हैं, इसलिए वे चमकीले हिस्सों की तरह दिख सकती हैं।"
        },
        alone: {
          en: "Bright areas are not always cancer. Infection and inflammation can also light up, and some slow-growing cancers may not.",
          hi: "हर चमकीला हिस्सा कैंसर नहीं होता। इन्फ़ेक्शन और सूजन भी चमक सकते हैं, और कुछ धीरे बढ़ने वाले कैंसर शायद न चमकें।"
        },
        why: {
          en: "It helps doctors look for cancer in different parts of the body, and check how it is responding to treatment.",
          hi: "इससे डॉक्टर शरीर के अलग-अलग हिस्सों में कैंसर ढूँढते हैं, और देखते हैं कि इलाज का असर कैसा है।"
        },
        ask: [
          { en: "Which areas lit up, and do any of them need a biopsy to be sure?", hi: "कौन से हिस्से चमके, और क्या पक्का करने के लिए किसी की बायोप्सी चाहिए?" },
          { en: "How does this PET-CT compare with the earlier scans?", hi: "यह PET-CT पहले के स्कैन से कैसे अलग है?" }
        ],
        nci: ["pet-ct-scan", "pet-scan"], sources: ["suvReview"]
      },
      {
        id: "suv", group: "scans",
        name: { en: "SUV (standardised uptake value)", hi: "SUV (स्टैंडर्डाइज़्ड अपटेक वैल्यू)" },
        aka: "SUV, SUVmax, SUV max, FDG avid, avid, uptake, hypermetabolic, metabolically active, increased uptake",
        plain: {
          en: "A number on a PET-CT report for how much of the radioactive sugar an area took up. A higher SUV means the area is using more sugar.",
          hi: "PET-CT रिपोर्ट में एक नंबर, जो बताता है कि किसी हिस्से ने कितनी रेडियोएक्टिव शुगर ली। ज़्यादा SUV का मतलब है कि वह हिस्सा ज़्यादा शुगर इस्तेमाल कर रहा है।"
        },
        alone: {
          en: "An SUV number does not prove cancer. Inflammation and infection can give high values, and the number can vary with the scanner, the timing of the scan and blood sugar.",
          hi: "SUV का नंबर कैंसर साबित नहीं करता। सूजन और इन्फ़ेक्शन से भी यह ज़्यादा आ सकता है, और यह नंबर स्कैनर, स्कैन के समय और ख़ून की शुगर के साथ बदल सकता है।"
        },
        why: {
          en: "Doctors compare SUV values between scans, along with other findings, when they check how treatment is working.",
          hi: "इलाज का असर देखते समय डॉक्टर दूसरी बातों के साथ अलग-अलग स्कैन के SUV की तुलना करते हैं।"
        },
        ask: [
          { en: "What do the SUV numbers mean here, and are they being compared with an earlier scan?", hi: "यहाँ SUV के नंबरों का क्या मतलब है, और क्या इनकी तुलना पहले के स्कैन से हो रही है?" }
        ],
        nci: ["pet-scan"], sources: ["suvReview"]
      },
      {
        id: "usg", group: "scans",
        name: { en: "Ultrasound", hi: "अल्ट्रासाउंड" },
        aka: "ultrasound, USG, sonography, sonogram, ultrasonography, Doppler, EUS, endoscopic ultrasound, guided biopsy",
        plain: {
          en: "A scan that uses sound waves to make pictures of organs and tissues on a screen. It is also used to guide a needle during a biopsy.",
          hi: "ऐसा स्कैन जो आवाज़ की तरंगों से अंगों और टिश्यू की तस्वीरें स्क्रीन पर बनाता है। बायोप्सी के दौरान सुई को सही जगह ले जाने में भी इसका इस्तेमाल होता है।"
        },
        alone: {
          en: "An ultrasound can show that something is there, but usually not for certain whether it is cancer.",
          hi: "अल्ट्रासाउंड से पता चल सकता है कि कुछ है, पर आमतौर पर यह पक्का नहीं कि वह कैंसर है या नहीं।"
        },
        why: {
          en: "It helps doctors look at organs and lumps, and guide a biopsy needle.",
          hi: "इससे डॉक्टर अंगों और गाँठों को देखते हैं, और बायोप्सी की सुई को सही जगह ले जाते हैं।"
        },
        ask: [
          { en: "Does anything seen on the ultrasound need another scan or a biopsy?", hi: "क्या अल्ट्रासाउंड में दिखी किसी चीज़ के लिए दूसरा स्कैन या बायोप्सी चाहिए?" }
        ],
        nci: ["ultrasound"], sources: ["tumorGrade"]
      },
      {
        id: "bonescan", group: "scans",
        name: { en: "Bone scan", hi: "बोन स्कैन" },
        aka: "bone scan, bone scintigraphy, whole body bone scan, skeletal scintigraphy, hot spot",
        plain: {
          en: "A scan in which a very small amount of radioactive material is injected into a vein. It collects in the bones, and a special camera shows areas of damage or unusual activity.",
          hi: "ऐसा स्कैन जिसमें बहुत थोड़ा रेडियोएक्टिव पदार्थ नस में दिया जाता है। यह हड्डियों में जमा होता है, और एक खास कैमरा नुकसान या असामान्य हलचल वाले हिस्से दिखाता है।"
        },
        alone: {
          en: "Areas that show up can also come from a fracture, an infection or other bone problems, not only cancer.",
          hi: "जो हिस्से दिखते हैं, वे हड्डी टूटने, इन्फ़ेक्शन या हड्डी की दूसरी दिक्कतों से भी हो सकते हैं, सिर्फ़ कैंसर से नहीं।"
        },
        why: {
          en: "It is used to check whether cancer may have reached the bones.",
          hi: "इससे देखा जाता है कि कहीं कैंसर हड्डियों तक तो नहीं पहुँचा।"
        },
        ask: [
          { en: "Do any areas on the bone scan need more tests to be sure what they are?", hi: "क्या बोन स्कैन के किसी हिस्से के लिए और जाँच चाहिए, ताकि पक्का हो सके कि वह क्या है?" }
        ],
        nci: ["bone-scan"], sources: []
      },
      {
        id: "contrast", group: "scans",
        name: { en: "Contrast", hi: "कॉन्ट्रास्ट (डाई)" },
        aka: "contrast, contrast-enhanced, enhancing, enhancement, dye, IV contrast, oral contrast, gadolinium",
        plain: {
          en: "A dye or other substance, given by injection, by mouth or as an enema, that helps some areas show up more clearly on a scan.",
          hi: "डाई या कोई दूसरा पदार्थ, जो इंजेक्शन, मुँह से या एनीमा से दिया जाता है, ताकि स्कैन में कुछ हिस्से ज़्यादा साफ़ दिखें।"
        },
        alone: {
          en: "Contrast is a way of taking the picture, not a result. What matters is what the radiologist saw.",
          hi: "कॉन्ट्रास्ट तस्वीर लेने का तरीका है, नतीजा नहीं। ज़रूरी यह है कि रेडियोलॉजिस्ट को क्या दिखा।"
        },
        why: {
          en: "It helps the radiologist see abnormal areas more clearly.",
          hi: "इससे रेडियोलॉजिस्ट को असामान्य हिस्से ज़्यादा साफ़ दिखते हैं।"
        },
        ask: [
          { en: "Why is contrast being used for this scan, and is there anything we should tell the team before it is given?", hi: "इस स्कैन के लिए कॉन्ट्रास्ट क्यों दिया जा रहा है, और देने से पहले क्या हमें टीम को कुछ बताना चाहिए?" }
        ],
        nci: ["contrast-material"], sources: []
      },
      {
        id: "lesion", group: "scans",
        name: { en: "Lesion / mass", hi: "लीज़न / मास (गाँठ)" },
        aka: "lesion, lesions, mass, SOL, space occupying lesion, growth, lump, opacity, density, focal lesion, hypodense, hyperdense",
        plain: {
          en: "General words for an area that looks abnormal on a scan or in an examination. A lesion or mass may be cancer, but it may also be something else, such as a cyst, an infection or a growth that is not cancer.",
          hi: "स्कैन या जाँच में असामान्य दिखने वाले हिस्से के लिए आम शब्द। लीज़न या मास कैंसर हो सकता है, पर कुछ और भी हो सकता है, जैसे सिस्ट, इन्फ़ेक्शन या ऐसी गाँठ जो कैंसर नहीं है।"
        },
        alone: {
          en: "These words describe what the scan shows, not what the area is. Finding that out usually needs more tests or a biopsy.",
          hi: "ये शब्द बताते हैं कि स्कैन में क्या दिखा, यह नहीं कि वह हिस्सा क्या है। यह जानने के लिए आमतौर पर और जाँच या बायोप्सी चाहिए।"
        },
        why: {
          en: "Its size, shape and position help the team decide what to check next.",
          hi: "इसका आकार, बनावट और जगह देखकर टीम तय करती है कि आगे क्या जाँचना है।"
        },
        ask: [
          { en: "What could this lesion be, and which test would tell us for sure?", hi: "यह लीज़न क्या हो सकता है, और कौन सी जाँच पक्का बताएगी?" }
        ],
        nci: ["lesion", "mass"], sources: ["tumorGrade"]
      },
      {
        id: "nodule", group: "scans",
        name: { en: "Nodule", hi: "नोड्यूल (छोटी गाँठ)" },
        aka: "nodule, nodules, nodular, pulmonary nodule, lung nodule, thyroid nodule",
        plain: {
          en: "A small growth or lump, which may be cancer or may not be.",
          hi: "छोटी गाँठ, जो कैंसर हो भी सकती है और नहीं भी।"
        },
        alone: {
          en: "The word nodule on its own does not say whether it is cancer.",
          hi: "सिर्फ़ नोड्यूल शब्द से यह पता नहीं चलता कि वह कैंसर है या नहीं।"
        },
        why: {
          en: "Doctors may suggest a repeat scan or a biopsy to find out more.",
          hi: "ज़्यादा जानने के लिए डॉक्टर दोबारा स्कैन या बायोप्सी का सुझाव दे सकते हैं।"
        },
        ask: [
          { en: "How big is the nodule, and does it need a biopsy or a repeat scan?", hi: "नोड्यूल कितना बड़ा है, और क्या इसकी बायोप्सी या दोबारा स्कैन चाहिए?" }
        ],
        nci: ["nodule"], sources: ["tumorGrade"]
      },
      {
        id: "lymphadenopathy", group: "scans",
        name: { en: "Lymphadenopathy (enlarged lymph nodes)", hi: "लिम्फ़ेडेनोपैथी (बढ़े हुए लिम्फ नोड)" },
        aka: "lymphadenopathy, enlarged nodes, enlarged lymph nodes, prominent nodes, adenopathy, nodal enlargement",
        plain: {
          en: "Lymph nodes that are swollen or larger than usual on a scan or in an examination.",
          hi: "ऐसे लिम्फ नोड जो स्कैन या जाँच में सूजे हुए या सामान्य से बड़े दिखें।"
        },
        alone: {
          en: "The most common cause of swollen lymph nodes is infection, though cancer can also cause it. A scan alone usually cannot say which.",
          hi: "लिम्फ नोड सूजने की सबसे आम वजह इन्फ़ेक्शन है, हालाँकि कैंसर से भी ऐसा हो सकता है। आमतौर पर सिर्फ़ स्कैन से यह पता नहीं चलता कि वजह क्या है।"
        },
        why: {
          en: "Doctors check the lymph nodes when working out how far a cancer has grown or spread.",
          hi: "कैंसर कितना बढ़ा या फैला है, यह समझने के लिए डॉक्टर लिम्फ नोड की जाँच करते हैं।"
        },
        ask: [
          { en: "Do the enlarged lymph nodes need a biopsy to find out the cause?", hi: "क्या बढ़े हुए लिम्फ नोड की वजह जानने के लिए बायोप्सी चाहिए?" }
        ],
        nci: ["lymphadenopathy"], sources: ["lymphCruk"]
      },

      /* ---------- stage and treatment ---------- */
      {
        id: "primary", group: "course",
        name: { en: "Primary tumour", hi: "प्राइमरी ट्यूमर (मूल ट्यूमर)" },
        aka: "primary, primary tumour, primary tumor, primary site, primary cancer, origin, unknown primary, CUP",
        plain: {
          en: "The place where the cancer first started. If cancer spreads, the new tumours are still the same type of cancer. For example, breast cancer that spreads to the lung is still breast cancer, not lung cancer.",
          hi: "वह जगह जहाँ कैंसर सबसे पहले शुरू हुआ। अगर कैंसर फैले, तो नए ट्यूमर भी उसी प्रकार के कैंसर होते हैं। जैसे, स्तन का कैंसर फेफड़े में फैले तो वह स्तन का कैंसर ही रहता है, फेफड़े का नहीं।"
        },
        alone: {
          en: "Knowing where the cancer started does not by itself say whether it has spread.",
          hi: "कैंसर कहाँ से शुरू हुआ, सिर्फ़ यह जानने से पता नहीं चलता कि वह फैला है या नहीं।"
        },
        why: {
          en: "Treatment depends on the type of primary cancer, even when the cancer is found somewhere else.",
          hi: "कैंसर कहीं और मिले, तब भी इलाज मूल कैंसर के प्रकार पर निर्भर करता है।"
        },
        ask: [
          { en: "Do you know for sure where the cancer started?", hi: "क्या आपको पक्का पता है कि कैंसर कहाँ से शुरू हुआ?" }
        ],
        nci: ["primary-tumor"], sources: ["metastatic"]
      },
      {
        id: "metastasis", group: "course",
        name: { en: "Metastasis / metastatic", hi: "मेटास्टेसिस / मेटास्टैटिक (फैलाव)" },
        aka: "metastasis, metastases, mets, metastatic, secondary, secondaries, deposits, spread, stage 4, stage IV, M1, suspicious for metastasis",
        plain: {
          en: "Cancer that has spread from where it started to another part of the body, such as the liver, lungs, bones or brain. The cancer in the new place is still the same type as the original one.",
          hi: "ऐसा कैंसर जो अपनी शुरुआती जगह से शरीर के किसी दूसरे हिस्से में फैल गया हो, जैसे लिवर, फेफड़े, हड्डियाँ या दिमाग़। नई जगह पर भी कैंसर उसी प्रकार का रहता है।"
        },
        alone: {
          en: "On a scan report, words such as “suspicious for” or “possible” mean the radiologist is not certain. Ask whether it has been confirmed.",
          hi: "स्कैन रिपोर्ट में “suspicious for” या “possible” जैसे शब्दों का मतलब है कि रेडियोलॉजिस्ट को पक्का यकीन नहीं है। पूछिए कि क्या यह पक्का हो गया है।"
        },
        why: {
          en: "Whether and where the cancer has spread is part of the stage, which the team uses to plan treatment. Palliative care can be given at any point alongside it.",
          hi: "कैंसर फैला है या नहीं, और कहाँ, यह स्टेज का हिस्सा है, जिससे टीम इलाज की योजना बनाती है। इसके साथ किसी भी समय पैलिएटिव केयर दी जा सकती है।"
        },
        ask: [
          { en: "Has the spread been confirmed, or is it still suspected?", hi: "क्या फैलाव पक्का हो गया है, या अभी सिर्फ़ शक है?" },
          { en: "What is the aim of treatment now?", hi: "अब इलाज का मक़सद क्या है?" }
        ],
        nci: ["metastasis", "metastatic"], sources: ["metastatic", "staging", "tumorGrade"]
      },
      {
        id: "locally", group: "course",
        name: { en: "Locally advanced", hi: "लोकली एडवांस्ड" },
        aka: "locally advanced, locoregional, regional, stage 3, stage III",
        plain: {
          en: "Cancer that has spread from where it started into nearby tissue or lymph nodes.",
          hi: "ऐसा कैंसर जो अपनी शुरुआती जगह से आसपास के टिश्यू या लिम्फ नोड तक फैल गया हो।"
        },
        alone: {
          en: "It describes the extent of the cancer in general words. The exact stage depends on the cancer type and the full results.",
          hi: "यह आम शब्दों में बताता है कि कैंसर कितना है। सही स्टेज कैंसर के प्रकार और सभी नतीजों पर निर्भर करती है।"
        },
        why: {
          en: "The team uses the extent of the cancer, with the exact stage, to plan the treatments and their order.",
          hi: "टीम कैंसर के फैलाव और सही स्टेज के आधार पर इलाज और उनका क्रम तय करती है।"
        },
        ask: [
          { en: "What exact stage is it, and what is the plan for treating it?", hi: "ठीक कौन सी स्टेज है, और इलाज की योजना क्या है?" }
        ],
        nci: ["locally-advanced-cancer"], sources: ["staging"]
      },
      {
        id: "stage", group: "course",
        name: { en: "Stage / TNM", hi: "स्टेज / TNM" },
        aka: "stage, staging, TNM, pTNM, cTNM, ypTNM, T1, T2, T3, T4, N0, N1, N2, M0, M1, stage I, stage II, stage III, stage IV, AJCC",
        plain: {
          en: "Stage describes how much cancer there is and where it has reached. In the TNM system, T is the size and growth of the main tumour, N is spread to nearby lymph nodes, and M is spread to distant parts of the body. Higher numbers mean more cancer.",
          hi: "स्टेज बताती है कि कैंसर कितना है और कहाँ तक पहुँचा है। TNM में T मुख्य ट्यूमर का आकार और बढ़ाव है, N आसपास के लिम्फ नोड तक फैलाव है, और M शरीर के दूर के हिस्सों तक फैलाव है। बड़े नंबर का मतलब ज़्यादा कैंसर।"
        },
        alone: {
          en: "This tool cannot work out a stage. The stage is set by the cancer team from all the results: pathology, scans and other tests.",
          hi: "यह टूल स्टेज तय नहीं कर सकता। स्टेज कैंसर टीम सभी नतीजों से तय करती है: पैथोलॉजी, स्कैन और दूसरी जाँचें।"
        },
        why: {
          en: "Stage is one of the main things doctors use to plan treatment.",
          hi: "इलाज की योजना बनाने में स्टेज सबसे ज़रूरी बातों में से एक है।"
        },
        ask: [
          { en: "What stage is the cancer, and which results was that based on?", hi: "कैंसर कौन सी स्टेज में है, और यह किन नतीजों के आधार पर तय हुआ?" },
          { en: "Is the staging complete, or are more tests needed?", hi: "क्या स्टेज तय हो गई है, या और जाँचें चाहिए?" }
        ],
        nci: ["stage", "tnm-staging-system"], sources: ["staging"]
      },
      {
        id: "recurrence", group: "course",
        name: { en: "Recurrence", hi: "रिकरेंस (कैंसर लौटना)" },
        aka: "recurrence, recurrent, relapse, relapsed, came back, local recurrence",
        plain: {
          en: "Cancer that has come back after a time when it could not be found. It may come back in the same place or somewhere else in the body.",
          hi: "ऐसा कैंसर जो कुछ समय तक न दिखने के बाद लौट आया हो। यह उसी जगह या शरीर में कहीं और लौट सकता है।"
        },
        alone: {
          en: "A change on a scan is not always a recurrence. It may need more tests to confirm.",
          hi: "स्कैन में हर बदलाव कैंसर का लौटना नहीं होता। पक्का करने के लिए और जाँच चाहिए हो सकती है।"
        },
        why: {
          en: "If cancer comes back, the team looks at the options again, and the cancer may be tested again because it can change over time.",
          hi: "अगर कैंसर लौटे, तो टीम विकल्पों को फिर से देखती है, और कैंसर की दोबारा जाँच हो सकती है क्योंकि समय के साथ यह बदल सकता है।"
        },
        ask: [
          { en: "Has the recurrence been confirmed, and should the cancer be tested again?", hi: "क्या कैंसर का लौटना पक्का हो गया है, और क्या इसकी दोबारा जाँच होनी चाहिए?" }
        ],
        nci: ["recurrence"], sources: ["targeted"]
      },
      {
        id: "remission", group: "course",
        name: { en: "Remission", hi: "रेमिशन" },
        aka: "remission, partial remission, complete remission, NED, no evidence of disease",
        plain: {
          en: "When signs and symptoms of cancer go down (partial remission) or disappear (complete remission).",
          hi: "जब कैंसर के लक्षण और निशान कम हो जाएँ (पार्शियल रेमिशन) या ग़ायब हो जाएँ (कम्प्लीट रेमिशन)।"
        },
        alone: {
          en: "Complete remission means no signs of cancer can be found. Cancer may still be in the body, so it does not always mean the cancer has gone for good.",
          hi: "कम्प्लीट रेमिशन का मतलब है कि कैंसर का कोई निशान नहीं मिल रहा। फिर भी शरीर में कैंसर रह सकता है, इसलिए इसका मतलब हमेशा यह नहीं कि कैंसर हमेशा के लिए चला गया।"
        },
        why: {
          en: "It describes how the cancer has responded to treatment.",
          hi: "इससे पता चलता है कि कैंसर पर इलाज का कैसा असर हुआ।"
        },
        ask: [
          { en: "Is this a partial or a complete remission, and how will we keep checking?", hi: "यह पार्शियल रेमिशन है या कम्प्लीट, और आगे जाँच कैसे होती रहेगी?" }
        ],
        nci: ["remission"], sources: []
      },
      {
        id: "response", group: "course",
        name: { en: "Response to treatment (CR, PR, SD, PD)", hi: "इलाज का असर (CR, PR, SD, PD)" },
        aka: "complete response, partial response, stable disease, progressive disease, progression, CR, PR, SD, PD, RECIST, responding, interval decrease, interval increase, regression",
        plain: {
          en: "Words used when scans are compared before and during treatment. Complete response (CR): all signs of cancer have gone. Partial response (PR): the cancer has shrunk. Stable disease (SD): no clear change. Progressive disease (PD): the cancer has grown or spread. RECIST is a standard set of rules for measuring this.",
          hi: "इलाज से पहले और इलाज के दौरान के स्कैन की तुलना में इस्तेमाल होने वाले शब्द। कम्प्लीट रिस्पॉन्स (CR): कैंसर के सारे निशान चले गए। पार्शियल रिस्पॉन्स (PR): कैंसर छोटा हुआ। स्टेबल डिज़ीज़ (SD): कोई साफ़ बदलाव नहीं। प्रोग्रेसिव डिज़ीज़ (PD): कैंसर बढ़ा या फैला। RECIST इसे मापने के तय नियम हैं।"
        },
        alone: {
          en: "One scan is a snapshot. A complete response does not always mean the cancer has gone for good.",
          hi: "एक स्कैन सिर्फ़ उस समय की तस्वीर है। कम्प्लीट रिस्पॉन्स का मतलब हमेशा यह नहीं कि कैंसर हमेशा के लिए चला गया।"
        },
        why: {
          en: "They are a standard way to describe how well a treatment is working.",
          hi: "इलाज कितना असर कर रहा है, यह बताने का यह तय तरीका है।"
        },
        ask: [
          { en: "What do the scans show compared with before treatment, in simple words?", hi: "इलाज से पहले के मुकाबले स्कैन में आसान शब्दों में क्या दिखा?" },
          { en: "Does this result change the plan?", hi: "क्या इस नतीजे से योजना बदलती है?" }
        ],
        nci: ["recist", "complete-response", "partial-response", "stable-disease", "progressive-disease"], sources: []
      },
      {
        id: "resection", group: "course",
        name: { en: "Resection (surgery)", hi: "रिसेक्शन (ऑपरेशन)" },
        aka: "resection, resected, excision, excised, ectomy, hemicolectomy, colectomy, mastectomy, lobectomy, gastrectomy, Whipple, operation, surgery, specimen",
        plain: {
          en: "An operation to remove tissue, or part or all of an organ. The removed tissue goes to the pathologist, whose report describes the cancer, the margins and the lymph nodes.",
          hi: "टिश्यू, या किसी अंग का हिस्सा या पूरा अंग निकालने का ऑपरेशन। निकाला गया टिश्यू पैथोलॉजिस्ट के पास जाता है, जिनकी रिपोर्ट में कैंसर, मार्जिन और लिम्फ नोड के बारे में लिखा होता है।"
        },
        alone: {
          en: "Removing the tumour does not always mean no more treatment is needed. Treatment after surgery is sometimes given to lower the chance that the cancer comes back.",
          hi: "ट्यूमर निकल जाने का मतलब हमेशा यह नहीं कि आगे इलाज की ज़रूरत नहीं। कभी-कभी कैंसर लौटने की संभावना कम करने के लिए ऑपरेशन के बाद भी इलाज दिया जाता है।"
        },
        why: {
          en: "The report on the removed tissue is often the most detailed picture of the cancer.",
          hi: "निकाले गए टिश्यू की रिपोर्ट अक्सर कैंसर की सबसे पूरी तस्वीर देती है।"
        },
        ask: [
          { en: "Was all of the tumour removed, according to the report?", hi: "रिपोर्ट के हिसाब से, क्या पूरा ट्यूमर निकल गया?" },
          { en: "Is any treatment suggested after the operation, and why?", hi: "क्या ऑपरेशन के बाद कोई इलाज सुझाया गया है, और क्यों?" }
        ],
        nci: ["resection", "surgery", "adjuvant-therapy"], sources: ["tumorBoard"]
      },
      {
        id: "adjuvant", group: "course",
        name: { en: "Adjuvant / neoadjuvant", hi: "एडजुवेंट / नियोएडजुवेंट" },
        aka: "adjuvant, neoadjuvant, neo-adjuvant, NACT, post-operative, postoperative, pre-operative, preoperative, before surgery, after surgery",
        plain: {
          en: "Neoadjuvant treatment is given before the main treatment, which is usually surgery, often to shrink the tumour. Adjuvant treatment is given after the main treatment, to lower the chance that the cancer comes back.",
          hi: "नियोएडजुवेंट इलाज मुख्य इलाज से पहले दिया जाता है, जो आमतौर पर ऑपरेशन होता है, अक्सर ट्यूमर को छोटा करने के लिए। एडजुवेंट इलाज मुख्य इलाज के बाद दिया जाता है, ताकि कैंसर लौटने की संभावना कम हो।"
        },
        alone: {
          en: "These words describe when a treatment is given and why, not which treatment it is.",
          hi: "ये शब्द बताते हैं कि इलाज कब और क्यों दिया जाता है, यह नहीं कि कौन सा इलाज।"
        },
        why: {
          en: "They help you understand where a treatment fits in the overall plan.",
          hi: "इनसे समझ आता है कि कोई इलाज पूरी योजना में कहाँ आता है।"
        },
        ask: [
          { en: "Is this treatment given before or after surgery, and what is it meant to do?", hi: "यह इलाज ऑपरेशन से पहले दिया जा रहा है या बाद में, और इसका मक़सद क्या है?" }
        ],
        nci: ["adjuvant-therapy", "neoadjuvant-therapy"], sources: []
      },
      {
        id: "chemo", group: "course",
        name: { en: "Chemotherapy", hi: "कीमोथेरेपी" },
        aka: "chemotherapy, chemo, cycle, cycles, regimen, infusion, oral chemotherapy",
        plain: {
          en: "Treatment with medicines that stop cancer cells from growing, by killing them or stopping them from dividing. It can be given by mouth, by injection or as a drip, often in cycles of treatment followed by rest.",
          hi: "ऐसी दवाओं से इलाज जो कैंसर कोशिकाओं को बढ़ने से रोकती हैं, उन्हें मारकर या उनका बँटना रोककर। यह मुँह से, इंजेक्शन से या ड्रिप से दी जा सकती है, अक्सर साइकिल में: कुछ दिन इलाज, फिर आराम।"
        },
        alone: {
          en: "Chemotherapy is a group of many different medicines. What is true of one may not be true of another.",
          hi: "कीमोथेरेपी कई अलग-अलग दवाओं का समूह है। जो बात एक पर लागू हो, ज़रूरी नहीं कि दूसरी पर भी हो।"
        },
        why: {
          en: "Knowing its aim, schedule and side effects helps the family prepare and know when to call the team.",
          hi: "इसका मक़सद, समय-सारणी और साइड इफ़ेक्ट जानने से परिवार तैयार रहता है और जानता है कि टीम को कब फ़ोन करना है।"
        },
        ask: [
          { en: "What is this chemotherapy meant to do, and how will we know if it is working?", hi: "इस कीमोथेरेपी का मक़सद क्या है, और हमें कैसे पता चलेगा कि यह असर कर रही है?" },
          { en: "Which side effects should we call about straight away?", hi: "किन साइड इफ़ेक्ट पर हमें तुरंत फ़ोन करना चाहिए?" }
        ],
        nci: ["chemotherapy"], sources: ["chemoPage", "chemoBook"]
      },
      {
        id: "radio", group: "course",
        name: { en: "Radiotherapy", hi: "रेडियोथेरेपी (सिकाई)" },
        aka: "radiotherapy, radiation, radiation therapy, RT, EBRT, IMRT, SBRT, brachytherapy, fractions, Gy",
        plain: {
          en: "Treatment that uses high-energy rays, such as X-rays or protons, to kill cancer cells and shrink tumours. It usually comes from a machine outside the body, and sometimes from radioactive material placed inside the body near the cancer.",
          hi: "ऐसा इलाज जो X-ray या प्रोटॉन जैसी तेज़ किरणों से कैंसर कोशिकाओं को मारता है और ट्यूमर को छोटा करता है। यह आमतौर पर शरीर के बाहर की मशीन से दिया जाता है, और कभी-कभी कैंसर के पास शरीर के अंदर रखे रेडियोएक्टिव पदार्थ से।"
        },
        alone: {
          en: "Radiotherapy can be given for different aims, such as treating the cancer or easing a symptom like pain. Ask which aim applies.",
          hi: "रेडियोथेरेपी अलग-अलग मक़सद से दी जा सकती है, जैसे कैंसर का इलाज या दर्द जैसे लक्षण में राहत। पूछिए कि यहाँ मक़सद कौन सा है।"
        },
        why: {
          en: "Knowing the aim and the number of sessions helps the family plan.",
          hi: "मक़सद और कितने सेशन होंगे, यह जानने से परिवार योजना बना पाता है।"
        },
        ask: [
          { en: "What is the radiotherapy meant to do, and how many sessions are planned?", hi: "रेडियोथेरेपी का मक़सद क्या है, और कितने सेशन तय हैं?" },
          { en: "Which side effects should we expect, and which should we report?", hi: "किन साइड इफ़ेक्ट की उम्मीद रखें, और किनके बारे में बताना ज़रूरी है?" }
        ],
        nci: ["radiation-therapy"], sources: ["radiation", "painPage"]
      },
      {
        id: "palliativecare", group: "course",
        name: { en: "Palliative care", hi: "पैलिएटिव केयर" },
        aka: "palliative, palliative care, supportive care, symptom control, comfort care, palliation",
        plain: {
          en: "Care that eases symptoms such as pain, breathlessness and worry, and supports the whole family. It can start at any stage of illness and can go alongside cancer treatment.",
          hi: "ऐसी देखभाल जो दर्द, साँस की तकलीफ़ और चिंता जैसे लक्षणों में राहत देती है, और पूरे परिवार का साथ देती है। यह बीमारी की किसी भी स्टेज पर शुरू हो सकती है और कैंसर के इलाज के साथ चल सकती है।"
        },
        alone: {
          en: "Palliative care does not mean that cancer treatment has stopped or that nothing else can be done.",
          hi: "पैलिएटिव केयर का मतलब यह नहीं कि कैंसर का इलाज रुक गया है या अब कुछ नहीं किया जा सकता।"
        },
        why: {
          en: "Good symptom relief and support help the patient and the family at every stage.",
          hi: "लक्षणों में अच्छी राहत और साथ से हर स्टेज पर मरीज़ और परिवार को मदद मिलती है।"
        },
        ask: [
          { en: "Can we meet the palliative care team now, alongside the cancer treatment?", hi: "क्या हम कैंसर के इलाज के साथ-साथ अभी पैलिएटिव केयर टीम से मिल सकते हैं?" }
        ],
        nci: ["palliative-care"], sources: ["palliative", "metastatic"]
      },
      {
        id: "tumourboard", group: "course",
        name: { en: "Tumour board (MDT)", hi: "ट्यूमर बोर्ड (MDT)" },
        aka: "tumour board, tumor board, MDT, multidisciplinary team, multi-disciplinary, MDM, joint clinic",
        plain: {
          en: "A meeting where different cancer specialists, such as surgeons, oncologists, pathologists and radiologists, review a case together and discuss a treatment plan.",
          hi: "एक बैठक जिसमें अलग-अलग कैंसर विशेषज्ञ, जैसे सर्जन, ऑन्कोलॉजिस्ट, पैथोलॉजिस्ट और रेडियोलॉजिस्ट, मिलकर एक केस देखते हैं और इलाज की योजना पर बात करते हैं।"
        },
        alone: {
          en: "Not every case is discussed this way. It is reasonable to ask whether this one was.",
          hi: "हर केस पर इस तरह बात नहीं होती। यह पूछना ठीक है कि क्या इस केस पर हुई।"
        },
        why: {
          en: "Several specialists looking at the same results can help with new and complex cases.",
          hi: "जब कई विशेषज्ञ एक ही नतीजे देखते हैं, तो नए और मुश्किल मामलों में मदद मिलती है।"
        },
        ask: [
          { en: "Has the case been discussed at a tumour board, and what did they suggest?", hi: "क्या इस केस पर ट्यूमर बोर्ड में बात हुई, और उन्होंने क्या सुझाया?" }
        ],
        nci: ["tumor-board-review"], sources: []
      },
      {
        id: "secondopinion", group: "course",
        name: { en: "Second opinion", hi: "दूसरी राय (सेकंड ओपिनियन)" },
        aka: "second opinion, review of slides, slide review, pathology review, block review",
        plain: {
          en: "The view of another doctor, who reviews the records and reports. A second pathology opinion means another pathologist looks at the same slides or tissue blocks.",
          hi: "किसी दूसरे डॉक्टर की राय, जो रिकॉर्ड और रिपोर्ट देखते हैं। पैथोलॉजी में दूसरी राय का मतलब है कि कोई दूसरे पैथोलॉजिस्ट वही स्लाइड या टिश्यू ब्लॉक देखें।"
        },
        alone: {
          en: "A second opinion may confirm or question the first diagnosis or plan, and may add information or other options.",
          hi: "दूसरी राय पहली डायग्नोसिस या योजना को पक्का कर सकती है या उस पर सवाल उठा सकती है, और नई जानकारी या दूसरे विकल्प दे सकती है।"
        },
        why: {
          en: "Families can ask for one, including for the pathology slides.",
          hi: "परिवार इसके लिए कह सकते हैं, पैथोलॉजी की स्लाइड के लिए भी।"
        },
        ask: [
          { en: "Would a second opinion on the slides or the plan be useful, and how do we arrange it?", hi: "क्या स्लाइड या योजना पर दूसरी राय काम की होगी, और इसका इंतज़ाम कैसे करें?" }
        ],
        nci: ["second-opinion"], sources: ["tumorBoard", "findcare"]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
