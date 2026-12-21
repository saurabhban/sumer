/*
  Sumer: where the family is now. Picking one adds questions that fit, and a
  short "what helps now". It is kept in memory only and never guessed from
  anything else: choosing "advanced" says nothing about a stage.

  `guide`: family guide stages (guide-text.js) that go with it. When `line` or
  `now` is missing here, the page uses the first guide stage's text instead.
  `about`: one question built from the words picked on the page ({m}).
  `groups`: which kinds of words to show first (terms.js groups).

  Rules (tests/check.mjs enforces them): every text has every language, every
  question ends with a question mark, every point lists its source, and there
  is no prognosis, no promise and no order to start or stop a treatment.
*/
(function (root) {
  "use strict";

  root.RQ_SITUATIONS = {
    list: [
      {
        id: "waiting",
        name: { en: "Waiting for a biopsy or test results", hi: "बायोप्सी या जाँच के नतीजों का इंतज़ार" },
        line: { en: "Waiting is often the hardest part. A test being done does not mean the answer is cancer: tests are how doctors find out.", hi: "इंतज़ार अक्सर सबसे मुश्किल होता है। जाँच होने का मतलब यह नहीं कि नतीजा कैंसर ही है: जाँच से ही डॉक्टर पता लगाते हैं।" },
        now: [
          { en: "Ask when each result is expected and who will explain it. A pathology report usually reaches the doctor within about ten days. Ask whether extra tests will add time.", hi: "पूछिए कि हर नतीजा कब तक आएगा और कौन समझाएगा। पैथोलॉजी रिपोर्ट आमतौर पर लगभग दस दिन में डॉक्टर तक पहुँच जाती है। पूछिए कि क्या और जाँचों से समय बढ़ेगा।" },
          { en: "Keep one folder with a copy of every report, scan and test.", hi: "एक फ़ाइल बनाइए, जिसमें हर रिपोर्ट, स्कैन और जाँच की कॉपी हो।" },
          { en: "Write questions down as they come, so they are ready for the appointment.", hi: "जो सवाल मन में आएँ, उन्हें लिखते जाइए, ताकि मुलाकात के समय तैयार रहें।" }
        ],
        guide: [],
        groups: ["report", "stains", "scans"],
        ask: [
          { en: "When will the results be ready, and who will explain them to us?", hi: "नतीजे कब तक आएँगे, और हमें कौन समझाएगा?" },
          { en: "Will extra tests, such as stains or gene tests, be done on the sample, and how long will they take?", hi: "क्या नमूने पर और जाँचें होंगी, जैसे स्टेन या जीन की जाँच, और उनमें कितना समय लगेगा?" },
          { en: "Was enough tissue taken for all the tests that may be needed?", hi: "क्या उन सभी जाँचों के लिए काफ़ी टिश्यू लिया गया जिनकी ज़रूरत पड़ सकती है?" },
          { en: "Should we book the follow-up appointment now, so the results are discussed soon?", hi: "क्या हम अगली मुलाकात अभी तय कर लें, ताकि नतीजों पर जल्दी बात हो सके?" },
          { en: "Can we have a copy of every report when it is ready?", hi: "क्या हर रिपोर्ट तैयार होने पर हमें उसकी कॉपी मिल सकती है?" }
        ],
        about: { en: "When the results come back, will you go through these with us: {m}?", hi: "नतीजे आने पर क्या आप इन्हें हमारे साथ बैठकर समझाएँगे: {m}?" },
        sources: ["tumorBoard", "testing", "caregiverFile", "treatAsk"]
      },
      {
        id: "diagnosed",
        name: { en: "We have just been told it is cancer", hi: "अभी-अभी पता चला है कि कैंसर है" },
        guide: ["report"],
        groups: ["report", "stains", "genes"],
        ask: [
          { en: "What type of cancer is it exactly, and where did it start?", hi: "यह ठीक किस प्रकार का कैंसर है, और कहाँ से शुरू हुआ?" },
          { en: "Is the diagnosis certain, or are more tests needed?", hi: "क्या डायग्नोसिस पक्की है, या और जाँचें चाहिए?" },
          { en: "Has the stage been worked out yet? If not, which tests are still needed?", hi: "क्या स्टेज तय हो गई है? अगर नहीं, तो कौन सी जाँचें बाकी हैं?" },
          { en: "Which specialists will be involved, and who will lead the care?", hi: "किन विशेषज्ञों की ज़रूरत होगी, और देखभाल की ज़िम्मेदारी किसकी होगी?" },
          { en: "Should the tumour be tested for gene changes or other biomarkers?", hi: "क्या ट्यूमर की जीन के बदलाव या दूसरे बायोमार्कर के लिए जाँच होनी चाहिए?" }
        ],
        about: { en: "In simple words, what do these words in the report mean: {m}?", hi: "आसान शब्दों में, रिपोर्ट के इन शब्दों का क्या मतलब है: {m}?" },
        sources: ["tumorBoard", "staging", "testing", "treatAsk"]
      },
      {
        id: "consult",
        name: { en: "Preparing for the oncologist’s appointment", hi: "कैंसर डॉक्टर से मुलाकात की तैयारी" },
        guide: ["visit"],
        groups: ["genes", "report", "stains"],
        ask: [
          { en: "What is the aim of the treatment you suggest?", hi: "आप जो इलाज सुझा रहे हैं, उसका मक़सद क्या है?" },
          { en: "What are the options, and what are the main benefits and risks of each?", hi: "क्या-क्या विकल्प हैं, और हर एक के मुख्य फ़ायदे और जोखिम क्या हैं?" },
          { en: "What happens if we wait, or choose a different option?", hi: "अगर हम रुकें, या कोई दूसरा विकल्प चुनें, तो क्या होगा?" },
          { en: "How soon does treatment need to start?", hi: "इलाज कितनी जल्दी शुरू होना चाहिए?" },
          { en: "Who do we call with a problem at night or at the weekend?", hi: "रात में या छुट्टी के दिन कोई दिक्कत हो, तो किसे फ़ोन करें?" },
          { en: "When is the next review, and what will it check?", hi: "अगली जाँच-मुलाकात कब है, और उसमें क्या देखा जाएगा?" }
        ],
        about: { en: "How do these results affect the options you are considering: {m}?", hi: "आप जिन विकल्पों पर विचार कर रहे हैं, उन पर इन नतीजों का क्या असर है: {m}?" },
        sources: ["treatAsk", "talk"]
      },
      {
        id: "treatment",
        name: { en: "Treatment has started", hi: "इलाज शुरू हो गया है" },
        guide: ["treatment"],
        groups: ["course", "scans"],
        ask: [
          { en: "How will we know whether the treatment is working, and when is the next scan or test?", hi: "हमें कैसे पता चलेगा कि इलाज असर कर रहा है, और अगला स्कैन या जाँच कब है?" },
          { en: "Which side effects should we report straight away, and which can wait for the next visit?", hi: "किन साइड इफ़ेक्ट के बारे में तुरंत बताना है, और कौन से अगली मुलाकात तक रुक सकते हैं?" },
          { en: "Are there any medicines, herbal remedies or foods to avoid during this treatment?", hi: "क्या इस इलाज के दौरान किसी दवा, जड़ी-बूटी या खाने से बचना है?" },
          { en: "If there is a fever at night, who do we call, and where do we go?", hi: "अगर रात में बुखार आए, तो किसे फ़ोन करें और कहाँ जाएँ?" },
          { en: "What should we note down at home before the next visit?", hi: "अगली मुलाकात से पहले हमें घर पर क्या-क्या लिखकर रखना चाहिए?" }
        ],
        about: { en: "Do you still look at these results when you check how the treatment is going: {m}?", hi: "इलाज का असर देखते समय क्या आप अब भी इन नतीजों को देखते हैं: {m}?" },
        sources: ["chemoBook", "infection", "treatAsk"]
      },
      {
        id: "advanced",
        name: { en: "Advanced cancer, or comfort matters most now", hi: "कैंसर बढ़ चुका है, या अब आराम सबसे ज़रूरी है" },
        line: { en: "Care does not stop when one treatment stops. Palliative care can help at any point, alongside cancer treatment, and choosing this does not say anything about the stage.", hi: "एक इलाज रुकने से देखभाल नहीं रुकती। पैलिएटिव केयर किसी भी समय, कैंसर के इलाज के साथ मदद कर सकती है। यह चुनने से स्टेज के बारे में कुछ तय नहीं होता।" },
        now: [
          { en: "Ask to meet the palliative care team. They help with pain, breathlessness, sleep and worry, alongside other treatment.", hi: "पैलिएटिव केयर टीम से मिलने के लिए कहिए। वे दूसरे इलाज के साथ-साथ दर्द, साँस, नींद और चिंता में मदद करते हैं।" },
          { en: "Ask the patient what matters most to them now, and let that guide the plan.", hi: "मरीज़ से पूछिए कि अभी उनके लिए सबसे ज़रूरी क्या है, और उसी के हिसाब से योजना बनाइए।" },
          { en: "Ask who to call at night, and what help there is for care at home.", hi: "पूछिए कि रात में किसे फ़ोन करना है, और घर पर देखभाल के लिए क्या मदद मिल सकती है।" }
        ],
        guide: ["change", "comfort"],
        groups: ["course", "scans"],
        ask: [
          { en: "What is the main aim of care now?", hi: "अब देखभाल का मुख्य मक़सद क्या है?" },
          { en: "What can be done for pain, breathlessness, sleep and worry?", hi: "दर्द, साँस की तकलीफ़, नींद और चिंता के लिए क्या किया जा सकता है?" },
          { en: "Is there a palliative care team we can meet, and how do we reach them?", hi: "क्या कोई पैलिएटिव केयर टीम है जिससे हम मिल सकें, और उन तक कैसे पहुँचें?" },
          { en: "What help is there for care at home, and who do we call at night?", hi: "घर पर देखभाल के लिए क्या मदद है, और रात में किसे फ़ोन करें?" },
          { en: "How can we make sure the patient’s own wishes guide the decisions?", hi: "हम कैसे पक्का करें कि फ़ैसले मरीज़ की अपनी इच्छा से हों?" },
          { en: "Are there other options to think about now, including a clinical trial?", hi: "क्या अभी सोचने के लिए दूसरे विकल्प हैं, क्लिनिकल ट्रायल भी?" }
        ],
        about: { en: "Do these results still matter for the choices we have now: {m}?", hi: "हमारे सामने अभी जो विकल्प हैं, क्या उनके लिए ये नतीजे अब भी मायने रखते हैं: {m}?" },
        sources: ["palliative", "metastatic", "careChoices", "careAtHome"]
      },
      {
        id: "caregiver",
        name: { en: "I am caring for someone with cancer", hi: "मैं कैंसर से जूझ रहे किसी अपने की देखभाल कर रहा/रही हूँ" },
        line: { en: "Caring for someone is hard work. You can support their choices without having to carry every decision alone.", hi: "किसी की देखभाल करना मेहनत का काम है। आप उनके फ़ैसलों में साथ दे सकते हैं, बिना हर फ़ैसले का बोझ अकेले उठाए।" },
        now: [
          { en: "Ask the patient how much they want to know, and who they want to be told.", hi: "मरीज़ से पूछिए कि वे कितना जानना चाहते हैं, और किसे बताना चाहते हैं।" },
          { en: "If the patient wants, go to appointments together. One person listens while the other writes.", hi: "अगर मरीज़ चाहें, तो मुलाकात पर साथ जाइए। एक सुने और दूसरा लिखे।" },
          { en: "Look after yourself too: sleep, food, and someone to talk to.", hi: "अपना भी ध्यान रखिए: नींद, खाना, और कोई जिससे बात कर सकें।" }
        ],
        guide: ["visit"],
        groups: ["report", "course"],
        ask: [
          { en: "Can I have copies of the reports and the care plan, if the patient agrees?", hi: "अगर मरीज़ राज़ी हों, तो क्या मुझे रिपोर्ट और देखभाल की योजना की कॉपी मिल सकती है?" },
          { en: "What should I watch for at home, and when should I call you?", hi: "घर पर मुझे किन बातों पर नज़र रखनी है, और आपको कब फ़ोन करना है?" },
          { en: "How can I best support the patient at appointments without speaking for them?", hi: "मुलाकात के समय मैं मरीज़ की तरफ़ से बोले बिना उनका सबसे अच्छा साथ कैसे दूँ?" },
          { en: "Is there support for carers, such as counselling, support groups or practical help?", hi: "क्या देखभाल करने वालों के लिए कोई मदद है, जैसे काउंसलिंग, सहायता समूह या रोज़ के कामों में मदद?" }
        ],
        about: { en: "How can I help the patient understand what these words mean: {m}?", hi: "मैं मरीज़ को इन शब्दों का मतलब समझने में कैसे मदद करूँ: {m}?" },
        sources: ["caregiver", "caregiverFile", "talk", "advancedBook"]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
