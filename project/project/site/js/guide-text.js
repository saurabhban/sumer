/*
  Sumer: the family guide. All its words, in both languages.

  Written in the calm, plain way a good cancer doctor talks with a family. It is
  not from a real doctor and must never say or suggest that it is. A clinician
  should check every line, above all `urgent` and `treatments`.

  Rules (tests/check.mjs enforces them): every medical point lists its source
  (ids from reference.js), every text has every language, and there is no
  prognosis, no promise and no order to start or stop a treatment.
*/
(function (root) {
  "use strict";

  root.RQ_GUIDE = {
    // The two lists that matter most. They also print as the sheet for the fridge.
    urgent: {
      now: [
        { en: "Trouble breathing, or chest pain", hi: "साँस लेने में तकलीफ़, या सीने में दर्द", sources: ["chemoBook", "organs"] },
        { en: "New weakness or numbness in the legs, trouble walking, or losing control of urine or stool", hi: "टाँगों में नई कमज़ोरी या सुन्नपन, चलने में दिक्कत, या पेशाब-मल पर काबू न रहना", sources: ["spine"] },
        { en: "Sudden confusion, very hard to wake, or a fit (seizure)", hi: "अचानक भ्रम, जगाने पर भी न जागना, या दौरा पड़ना", sources: ["bleeding", "chemoBook", "organs"] },
        { en: "Bleeding that does not stop after a few minutes, or black or bloody stools", hi: "कुछ मिनट बाद भी खून बहना न रुके, या मल काला या खून वाला हो", sources: ["bleeding", "chemoBook"] }
      ],
      call: [
        { en: "Fever of 38 °C (100.5 °F) or more, or shivering. Call at once, even at night. During treatment an infection can turn serious fast", hi: "38 °C (100.5 °F) या ज़्यादा बुखार, या कँपकँपी। रात हो तब भी तुरंत फ़ोन कीजिए। इलाज के दौरान इन्फ़ेक्शन जल्दी गंभीर हो सकता है", sources: ["infection", "chemoBook"] },
        { en: "New back or neck pain, or back pain that is getting worse", hi: "पीठ या गर्दन में नया दर्द, या पीठ का दर्द बढ़ता जाए", sources: ["spine"] },
        { en: "Vomiting for more than a day, or not able to keep drinks down", hi: "एक दिन से ज़्यादा उल्टी, या पानी भी पेट में न टिके", sources: ["chemoBook"] },
        { en: "Diarrhoea for more than 24 hours, or with pain or cramps", hi: "24 घंटे से ज़्यादा दस्त, या साथ में दर्द या मरोड़", sources: ["chemoBook"] },
        { en: "Pain that the given medicine does not control", hi: "दर्द, जो दी गई दवा से काबू में न आए", sources: ["careAtHome"] },
        { en: "Swelling of the face, neck or arms", hi: "चेहरे, गर्दन या बाँहों में सूजन", sources: ["chestVein"] }
      ],
      // Shown under both lists.
      notes: [
        { en: "Cannot reach the cancer team? Go to the hospital emergency department. Tell them first that the patient has cancer and which treatment they are on.", hi: "कैंसर टीम से बात न हो पाए, तो अस्पताल की इमरजेंसी में जाइए। वहाँ सबसे पहले बताइए कि मरीज़ को कैंसर है और कौन सा इलाज चल रहा है।", sources: ["organs"] },
        { en: "Ask the team before giving any medicine for fever. It can hide the sign they need to see.", hi: "बुखार की कोई भी दवा देने से पहले टीम से पूछिए। दवा उस लक्षण को छिपा सकती है जो उन्हें देखना ज़रूरी है।", sources: ["chemoBook"] }
      ]
    },

    // Where the family is now. `say`: `to` is "patient" or "doctor".
    stages: [
      {
        id: "report",
        name: { en: "We just got the report", hi: "रिपोर्ट अभी मिली है" },
        line: { en: "A report like this is full of words nobody has explained to you. Feeling lost right now is normal.", hi: "ऐसी रिपोर्ट में बहुत से शब्द होते हैं जो किसी ने आपको समझाए नहीं। इस समय उलझन होना बिल्कुल स्वाभाविक है।" },
        now: [
          { en: "Ask the patient how much they want to know, and who they want beside them.", hi: "मरीज़ से पूछिए कि वे कितना जानना चाहते हैं, और किसे अपने साथ रखना चाहते हैं।" },
          { en: "Start one folder with a copy of every report and test.", hi: "एक फ़ाइल बनाइए, जिसमें हर रिपोर्ट और जाँच की कॉपी हो।" },
          { en: "Book an oncologist and make your question list.", hi: "कैंसर डॉक्टर से समय लीजिए और सवालों की सूची बनाइए।" }
        ],
        wait: [
          { en: "Understanding every gene and number. That is the oncologist’s job to explain.", hi: "हर जीन और संख्या को समझना। यह समझाना डॉक्टर का काम है।" },
          { en: "Telling every relative today.", hi: "आज ही सब रिश्तेदारों को बताना।" }
        ],
        say: [
          { to: "patient", en: "This is hard to talk about. Whenever you want to talk, or just sit together, I am here.", hi: "इस पर बात करना मुश्किल है। जब भी बात करने का मन हो, या बस साथ बैठना हो, मैं यहीं हूँ।" },
          { to: "doctor", en: "How soon do we need to decide?", hi: "हमें कितनी जल्दी फ़ैसला लेना है?" }
        ],
        sources: ["advancedBook", "caregiverFile"]
      },
      {
        id: "visit",
        name: { en: "We are about to see the oncologist", hi: "हम डॉक्टर से मिलने वाले हैं" },
        line: { en: "It is hard to take in everything in one visit. Plan for that, and you will come home with what you need.", hi: "एक ही मुलाकात में सब कुछ याद रखना मुश्किल होता है। पहले से तैयारी कर लीजिए, तो ज़रूरी बातें लेकर घर लौटेंगे।" },
        now: [
          { en: "Take one more person. One listens while the other writes.", hi: "एक और व्यक्ति को साथ ले जाइए। एक सुने और दूसरा लिखे।" },
          { en: "Put these first: What stage is it? What is the aim of the treatment? When does it need to start?", hi: "ये सवाल सबसे ऊपर रखिए: कौन सी स्टेज है? इलाज का मक़सद क्या है? इलाज कब शुरू होना चाहिए?" },
          { en: "Bring the folder and a list of every medicine, including herbal ones, and tell them about other illnesses and allergies.", hi: "फ़ाइल और हर दवा की सूची साथ रखिए, जड़ी-बूटी वाली भी। दूसरी बीमारियाँ और एलर्जी भी बताइए।" }
        ],
        wait: [
          { en: "Saying yes to everything on the first day. You can ask how long it is safe to think.", hi: "पहले ही दिन हर बात पर हाँ कहना। आप पूछ सकते हैं कि सोचने के लिए कितना रुकना ठीक है।" },
          { en: "Remembering it all. Ask if you may record.", hi: "सब कुछ याद रखना। पूछिए कि क्या रिकॉर्ड कर सकते हैं।" }
        ],
        say: [
          { to: "doctor", en: "Could you explain that once more, in simpler words?", hi: "क्या आप इसे एक बार और, आसान शब्दों में समझा सकते हैं?" },
          { to: "doctor", en: "Who do we call at night or on a Sunday?", hi: "रात में या रविवार को हम किसे फ़ोन करें?" }
        ],
        sources: ["talk", "treatAsk", "caregiverFile", "myths"]
      },
      {
        id: "treatment",
        name: { en: "Treatment has started", hi: "इलाज शुरू हो गया है" },
        line: { en: "Your eyes at home matter now. You often see a problem before the hospital does.", hi: "अब घर पर आपकी नज़र बहुत काम की है। कई बार दिक्कत अस्पताल से पहले आपको दिखती है।" },
        now: [
          { en: "Print the warning signs and put them where everyone can see them, with day and night numbers.", hi: "ख़तरे के लक्षणों वाला पन्ना छापकर ऐसी जगह लगाइए जहाँ सब देख सकें। उस पर दिन और रात के नंबर लिखिए।" },
          { en: "Keep a thermometer at home. Ask how often to check, especially during chemotherapy.", hi: "घर में थर्मामीटर रखिए। पूछिए कि बुखार कितनी बार नापना है, ख़ासकर कीमोथेरेपी के दौरान।" },
          { en: "Offer small meals five or six times a day. It is easier than three big ones.", hi: "दिन में पाँच-छह बार थोड़ा-थोड़ा खाना दीजिए। तीन बार भरपेट खाने से यह आसान है।" },
          { en: "Write down each side effect and when it came, and take the notes to every visit.", hi: "हर साइड इफ़ेक्ट और उसका समय लिखिए, और यह हर मुलाकात में साथ ले जाइए।" }
        ],
        wait: [
          { en: "A tidy house and visitors.", hi: "घर की सजावट और मेहमान।" },
          { en: "Comparing with other patients. The same treatment can feel different to each person.", hi: "दूसरे मरीज़ों से तुलना। एक ही इलाज हर व्यक्ति पर अलग असर कर सकता है।" }
        ],
        say: [
          { to: "patient", en: "What was the hardest part of today?", hi: "आज का सबसे मुश्किल हिस्सा क्या था?" },
          { to: "doctor", en: "This side effect is making daily life hard. What can be done about it?", hi: "इस साइड इफ़ेक्ट से रोज़ का जीवन मुश्किल हो रहा है। इसके लिए क्या किया जा सकता है?" }
        ],
        sources: ["chemoBook", "immuneEffects"]
      },
      {
        id: "change",
        name: { en: "The treatment stopped working, or the cancer came back", hi: "इलाज असर नहीं कर रहा, या कैंसर लौट आया है" },
        line: { en: "This is one of the hardest days. It is nobody’s fault, and it does not mean anyone did not try hard enough.", hi: "यह सबसे मुश्किल दिनों में से एक है। इसमें किसी की ग़लती नहीं है, और इसका मतलब यह नहीं कि किसी ने कोशिश कम की।" },
        now: [
          { en: "Ask what the new scan or test shows, and what the choices are now, including a clinical trial.", hi: "पूछिए कि नए स्कैन या जाँच में क्या दिखा, और अब क्या रास्ते हैं, क्लिनिकल ट्रायल भी।" },
          { en: "Ask if the cancer should be tested again. It can change during treatment.", hi: "पूछिए कि क्या कैंसर की दोबारा जाँच होनी चाहिए। इलाज के दौरान यह बदल सकता है।" },
          { en: "Ask to meet the palliative care team. They work beside the treatment, on pain, breathlessness, sleep and worry.", hi: "पैलिएटिव केयर टीम से मिलने के लिए कहिए। वे इलाज के साथ-साथ दर्द, साँस, नींद और चिंता में राहत देते हैं।" }
        ],
        wait: [
          { en: "Choosing the next treatment in the same visit, unless the doctor says it is urgent.", hi: "उसी मुलाकात में अगला इलाज चुनना, जब तक डॉक्टर इसे ज़रूरी न कहें।" },
          { en: "Calling everyone yourself. Let one person pass on the news.", hi: "सबको ख़ुद फ़ोन करना। एक व्यक्ति सबको बता दे।" }
        ],
        say: [
          { to: "patient", en: "What matters most to you now?", hi: "अभी आपके लिए सबसे ज़रूरी क्या है?" },
          { to: "doctor", en: "What is the next treatment meant to do: shrink the cancer, hold it, or ease symptoms?", hi: "अगला इलाज किसलिए है: कैंसर को छोटा करने, रोकने, या तकलीफ़ कम करने के लिए?" }
        ],
        sources: ["targeted", "palliative", "caregiverFile", "myths"]
      },
      {
        id: "comfort",
        name: { en: "Comfort matters most now", hi: "अब आराम सबसे ज़रूरी है" },
        line: { en: "Care does not stop when cancer treatment stops. There is always something to do for comfort.", hi: "कैंसर का इलाज रुकने से देखभाल नहीं रुकती। आराम के लिए हमेशा कुछ न कुछ किया जा सकता है।" },
        now: [
          { en: "Report every pain, breathlessness and bad night. Cancer pain can almost always be relieved.", hi: "हर दर्द, साँस की तकलीफ़ और बेचैन रात के बारे में बताइए। कैंसर के दर्द में लगभग हमेशा राहत दी जा सकती है।" },
          { en: "Ask the palliative care team about care at home and a number for the night.", hi: "पैलिएटिव केयर टीम से घर पर देखभाल और रात के फ़ोन नंबर के बारे में पूछिए।" },
          { en: "Ask the patient what they want: where to be, who to have near, what to say to whom.", hi: "मरीज़ से पूछिए कि वे क्या चाहते हैं: कहाँ रहना, किसे पास रखना, किससे क्या कहना।" }
        ],
        wait: [
          { en: "Finding perfect words. Sitting together, a hand, a favourite song are enough.", hi: "सही शब्द ढूँढना। साथ बैठना, हाथ थामना, पसंद का गाना, इतना काफ़ी है।" },
          { en: "Doing it alone. Let people bring food and take turns.", hi: "सब अकेले करना। लोगों को खाना लाने और बारी-बारी से साथ रहने दीजिए।" }
        ],
        say: [
          { to: "patient", en: "Is there something on your mind that we have not talked about?", hi: "क्या मन में कोई ऐसी बात है जो हमने नहीं की?" },
          { to: "patient", en: "You do not have to be strong for me.", hi: "मेरे लिए आपको मज़बूत बनने की ज़रूरत नहीं है।" }
        ],
        sources: ["painBook", "careChoices", "careAtHome", "palliative"]
      }
    ],

    treatments: [
      {
        id: "chemo",
        name: { en: "Chemotherapy", hi: "कीमोथेरेपी" },
        common: { en: "Tiredness, nausea or vomiting, hair loss, mouth sores and low blood counts.", hi: "थकान, जी मिचलाना या उल्टी, बाल झड़ना, मुँह में छाले और खून की कोशिकाएँ कम होना।" },
        call: [
          { en: "Fever of 38 °C (100.5 °F) or more, or chills: at once", hi: "38 °C (100.5 °F) या ज़्यादा बुखार, या कँपकँपी: तुरंत" },
          { en: "Bruises you cannot explain, or bleeding gums or nose", hi: "बिना वजह नील पड़ना, या मसूड़ों या नाक से खून" },
          { en: "No bowel movement for two days", hi: "दो दिन तक शौच न होना" },
          { en: "A very sore mouth", hi: "मुँह में बहुत दर्द या छाले" }
        ],
        tip: { en: "Do not give paracetamol, ibuprofen or aspirin for a fever before talking to the team.", hi: "टीम से बात किए बिना बुखार के लिए पैरासिटामोल, आइबुप्रोफ़ेन या एस्पिरिन मत दीजिए।" },
        sources: ["chemoBook", "infection"]
      },
      {
        id: "targeted",
        name: { en: "Targeted therapy", hi: "टारगेटेड थेरेपी" },
        common: { en: "Diarrhoea, and liver problems that show in blood tests. Rash, dry skin and nail changes can also come.", hi: "दस्त, और लिवर की दिक्कत जो खून की जाँच में दिखती है। चकत्ते, रूखी त्वचा और नाखूनों में बदलाव भी आ सकते हैं।" },
        call: [
          { en: "A new or spreading rash", hi: "नए या फैलते हुए चकत्ते" },
          { en: "Diarrhoea for more than 24 hours", hi: "24 घंटे से ज़्यादा दस्त" },
          { en: "Yellow skin or eyes, or dark urine", hi: "त्वचा या आँखें पीली होना, या गहरे रंग का पेशाब" }
        ],
        tip: { en: "It can be only a tablet, but it is strong treatment. Talk to the doctor before missing or stopping it, even for a rash.", hi: "यह सिर्फ़ एक गोली हो सकती है, पर इलाज तेज़ है। चकत्ते हों तब भी, दवा छोड़ने या बंद करने से पहले डॉक्टर से बात कीजिए।" },
        sources: ["targeted", "skin", "chemoBook", "organs"]
      },
      {
        id: "immune",
        name: { en: "Immunotherapy", hi: "इम्यूनोथेरेपी" },
        common: { en: "Rash, diarrhoea and tiredness. Less often, the immune system attacks a healthy organ.", hi: "चकत्ते, दस्त और थकान। कभी-कभी शरीर की रक्षा प्रणाली किसी स्वस्थ अंग पर हमला कर देती है।" },
        call: [
          { en: "A bad cough or getting short of breath", hi: "तेज़ खाँसी या साँस फूलना" },
          { en: "Belly pain, diarrhoea, or black or bloody stools", hi: "पेट में दर्द, दस्त, या काला या खून वाला मल" },
          { en: "Yellow skin or eyes, or dark urine", hi: "त्वचा या आँखें पीली होना, या गहरे रंग का पेशाब" },
          { en: "Changes in sight, or new weakness or numbness", hi: "नज़र में बदलाव, या नई कमज़ोरी या सुन्नपन" },
          { en: "A painful or blistering rash, or a rash near the eyes or in the mouth: at once", hi: "दर्द या छालों वाले चकत्ते, या आँखों के पास या मुँह में चकत्ते: तुरंत" }
        ],
        tip: { en: "Carry the name of the medicine and the team’s number. Show them to any other doctor you see. Ask how long after treatment such problems can still appear.", hi: "दवा का नाम और टीम का नंबर साथ रखिए, और किसी भी दूसरे डॉक्टर को दिखाइए। पूछिए कि इलाज के कितने समय बाद तक ऐसी दिक्कतें आ सकती हैं।" },
        sources: ["checkpoint", "organs", "skin"]
      },
      {
        id: "radiation",
        name: { en: "Radiation therapy", hi: "रेडिएशन थेरेपी" },
        common: { en: "Tiredness, and skin in the treated area that is dry, itchy, red or darker. The rest depends on the part of the body.", hi: "थकान, और जहाँ रेडिएशन दिया गया वहाँ की त्वचा का रूखा होना, खुजली, लाली या रंग गहरा होना। बाकी असर शरीर के हिस्से पर निर्भर है।" },
        call: [
          { en: "Skin that turns wet, very painful or looks infected", hi: "त्वचा गीली हो जाए, बहुत दर्द करे या इन्फ़ेक्शन जैसा लगे" },
          { en: "Tiredness that keeps them in bed", hi: "इतनी थकान कि बिस्तर से उठना मुश्किल हो" }
        ],
        tip: { en: "Ask: which part is being treated, and what should we expect there?", hi: "पूछिए: किस हिस्से का इलाज हो रहा है, और वहाँ क्या असर हो सकता है?" },
        sources: ["radiation", "skin", "chemoBook"]
      }
    ],

    talking: [
      {
        q: { en: "Should we tell the patient?", hi: "क्या मरीज़ को बताना चाहिए?" },
        a: { en: "Many families hide it out of love. But most patients want to be part of what concerns them, and often sense that something is wrong. Do not guess. Ask: “How much would you like to know, and who should the doctor speak to?” If they want only a little, respect that. The doctor can help you say it.", hi: "कई परिवार प्यार की वजह से बात छिपाते हैं। पर ज़्यादातर मरीज़ अपने बारे में होने वाली बातों में शामिल रहना चाहते हैं, और अक्सर भाँप लेते हैं कि कुछ ठीक नहीं है। अंदाज़ा मत लगाइए, पूछिए: “आप कितना जानना चाहते हैं, और डॉक्टर किससे बात करें?” वे थोड़ा ही जानना चाहें, तो उसका मान रखिए। बताने में डॉक्टर मदद कर सकते हैं।" },
        sources: ["careAtHome", "advancedBook"]
      },
      {
        q: { en: "What helps to say, and what hurts?", hi: "क्या कहना अच्छा है, और क्या चुभता है?" },
        a: { en: "Ask if it is a good time to talk. Listen without fixing. Silence is fine. Go easy on “stay positive”. There is no good evidence that mood decides how a cancer behaves, and nobody should feel blamed for a bad day.", hi: "पूछिए कि क्या अभी बात करने का समय ठीक है। हल दिए बिना सुनिए। चुप रहना भी ठीक है। “पॉज़िटिव रहो” कम कहिए। इस बात का कोई पक्का सबूत नहीं कि कैंसर का बर्ताव मूड से तय होता है। बुरे दिन के लिए किसी को दोषी महसूस नहीं होना चाहिए।" },
        sources: ["caregiverFile", "myths"]
      },
      {
        q: { en: "How do we tell the children?", hi: "बच्चों को कैसे बताएँ?" },
        a: { en: "Honestly, in short talks and simple words. Children notice, and what they imagine is often worse. Tell them four things: nothing you did caused this, you cannot catch it, you will be looked after, and you can ask anything.", hi: "सच, छोटी बातचीत में और आसान शब्दों में। बच्चे सब देखते हैं, और उनकी कल्पना अक्सर सच से ज़्यादा डरावनी होती है। चार बातें बताइए: यह तुम्हारे कुछ करने से नहीं हुआ, यह छूने से नहीं फैलता, तुम्हारा पूरा ख़याल रखा जाएगा, और तुम कुछ भी पूछ सकते हो।" },
        sources: ["childTalk", "caregiverFile"]
      },
      {
        q: { en: "Relatives keep giving advice. What do we do?", hi: "रिश्तेदार सलाह देते रहते हैं। क्या करें?" },
        a: { en: "Choose one person to send updates. For advice you did not ask for, try: “Thank you for caring. We are following our doctor’s plan.” If the family cannot agree, ask the doctor for one meeting with everyone.", hi: "एक व्यक्ति चुनिए जो सबको ख़बर दे। बिना माँगी सलाह पर कहिए: “आपकी चिंता के लिए शुक्रिया। हम अपने डॉक्टर की योजना पर चल रहे हैं।” परिवार में सहमति न बने, तो डॉक्टर से सबके साथ एक मुलाकात माँगिए।" },
        sources: ["caregiverFile"]
      }
    ],

    worries: [
      {
        q: { en: "Can we catch it by touching or eating together?", hi: "क्या यह छूने या साथ खाने से फैलता है?" },
        a: { en: "No. Cancer does not pass from person to person in daily life. Sit close and hold hands.", hi: "नहीं। रोज़ के साथ रहने से कैंसर एक से दूसरे को नहीं होता। पास बैठिए, हाथ थामिए।" },
        sources: ["myths"]
      },
      {
        q: { en: "Should we stop all sugar?", hi: "क्या चीनी बिल्कुल बंद कर दें?" },
        a: { en: "No study has shown that sugar makes a cancer worse, or that stopping it shrinks one. During treatment, eating enough matters. Ask the doctor or a dietitian before any strict diet, and always if the patient has diabetes.", hi: "किसी अध्ययन में यह नहीं दिखा कि चीनी से कैंसर बढ़ता है, या उसे छोड़ने से घटता है। इलाज के दौरान ठीक से खाना ज़रूरी है। कोई भी सख़्त परहेज़ शुरू करने से पहले डॉक्टर या डाइटीशियन से पूछिए, और मरीज़ को डायबिटीज़ हो तो ज़रूर पूछिए।" },
        sources: ["myths", "chemoBook"]
      },
      {
        q: { en: "Will a biopsy or surgery spread it?", hi: "क्या बायोप्सी या ऑपरेशन से यह फैल जाएगा?" },
        a: { en: "The chance is extremely low. Surgeons work in ways that prevent it. Without the biopsy, the doctor cannot match the treatment to the cancer.", hi: "इसकी संभावना बहुत ही कम है। सर्जन इसे रोकने की सावधानी रखते हैं। बायोप्सी के बिना डॉक्टर कैंसर के हिसाब से इलाज नहीं चुन सकते।" },
        sources: ["myths", "testing"]
      },
      {
        q: { en: "Can we give herbal or home remedies too?", hi: "क्या साथ में जड़ी-बूटी या घरेलू नुस्ख़े दे सकते हैं?" },
        a: { en: "Ask the oncologist first. No herbal product has been shown to treat cancer, and some get in the way of chemotherapy or radiation. Tell the doctor about anything already being taken. You will help them, not annoy them.", hi: "पहले कैंसर डॉक्टर से पूछिए। किसी जड़ी-बूटी से कैंसर का इलाज होना साबित नहीं हुआ है, और कुछ तो कीमोथेरेपी या रेडिएशन में रुकावट डालती हैं। जो भी पहले से दे रहे हैं, डॉक्टर को बताइए। इससे उन्हें मदद ही मिलेगी।" },
        sources: ["myths"]
      },
      {
        q: { en: "Is strong pain medicine dangerous? Will they get addicted?", hi: "क्या दर्द की तेज़ दवा ख़तरनाक है? लत लग जाएगी?" },
        a: { en: "Needing more medicine is not the same as addiction. Some people can become addicted, so the doctor keeps watch. Give it exactly as prescribed. If you are worried, call and ask instead of holding it back.", hi: "ज़्यादा दवा की ज़रूरत पड़ना और लत लगना एक बात नहीं है। कुछ लोगों को लत लग सकती है, इसलिए डॉक्टर नज़र रखते हैं। दवा ठीक वैसे ही दीजिए जैसे लिखी है। चिंता हो, तो दवा रोकने के बजाय फ़ोन करके पूछिए।" },
        sources: ["painPage", "painLeaflet"]
      },
      {
        q: { en: "Does palliative care mean giving up?", hi: "क्या पैलिएटिव केयर का मतलब हार मान लेना है?" },
        a: { en: "No. It can start at any stage and run beside cancer treatment. It helps with pain, nausea, sleep, fear, family stress and practical problems. Ask the oncologist to refer you.", hi: "नहीं। यह किसी भी स्टेज पर शुरू हो सकती है और कैंसर के इलाज के साथ चलती है। इससे दर्द, उल्टी, नींद, डर, परिवार के तनाव और रोज़ की दिक्कतों में मदद मिलती है। कैंसर डॉक्टर से इसके लिए रेफ़र करने को कहिए।" },
        sources: ["palliative"]
      }
    ],

    // For the person giving care.
    you: {
      text: { en: "You cannot carry this alone, and asking for help is part of caring well. Give each helper one real job: a meal, a drive, a night shift.", hi: "यह बोझ अकेले नहीं उठाया जा सकता, और मदद माँगना भी अच्छी देखभाल का हिस्सा है। हर मदद करने वाले को एक काम दीजिए: एक वक़्त का खाना, गाड़ी से ले जाना, एक रात साथ रहना।" },
      signs: { en: "See a doctor for yourself if, for more than two weeks, you feel sad or hopeless most days, cry often, cannot sleep or eat, or cannot do daily things.", hi: "अगर दो हफ़्ते से ज़्यादा समय से ज़्यादातर दिन उदासी या निराशा रहे, बार-बार रोना आए, नींद या भूख न रहे, या रोज़ के काम न हो पाएँ, तो अपने लिए डॉक्टर से मिलिए।" },
      crisis: { en: "If you or the patient ever feel that life is not worth living, please do not stay alone with it. Call Tele-MANAS on 14416, or 112 if there is danger right now.", hi: "अगर आपको या मरीज़ को कभी लगे कि जीने का मन नहीं है, तो इसे अकेले मत झेलिए। टेली-मानस को 14416 पर फ़ोन कीजिए, और अभी ख़तरा हो तो 112 पर।" },
      sources: ["caregiver", "caregiverFile"]
    },

    // Free numbers in India. `tel` has digits only.
    lines: [
      { name: { en: "Emergency", hi: "इमरजेंसी" }, tel: "112", text: { en: "Ambulance, any time", hi: "एंबुलेंस, किसी भी समय" }, source: "emergency112" },
      { name: { en: "Tele-MANAS", hi: "टेली-मानस" }, tel: "14416", text: { en: "Someone to talk to when it feels too heavy. Free, day and night, in many Indian languages", hi: "मन बहुत भारी हो, तो बात करने के लिए। मुफ़्त, दिन-रात, कई भारतीय भाषाओं में" }, source: "teleManas" },
      { name: { en: "Saath-Saath", hi: "साथ-साथ" }, tel: "18002027777", shown: "1800-202-7777", text: { en: "Finds palliative care near you. Free, Monday to Saturday, 10 am to 6 pm", hi: "आपके पास पैलिएटिव केयर खोजने के लिए। मुफ़्त, सोमवार से शनिवार, सुबह 10 से शाम 6 बजे" }, source: "saathSaath" }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
