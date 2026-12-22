# Sumer

For Sumer Kumar Banerjee, from his son.

Turns a cancer report (biopsy, pathology, stains, scans or gene tests) into a list of questions a family can take to their oncologist, and stays with the family after that. English and Hindi. No accounts, no AI, no build step. Works without internet after the first visit. Live at **https://asksumer.xyz**. Five pages:

| Page | What it is | Link |
|---|---|---|
| Questions (landing page) | Pick where the family is now (optional), tap the cancer and the words in the report, get the questions | `#en`, `#hi` |
| At the visit | One question at a time in large letters, with room for the answer | `#en-visit`, `#hi-visit` |
| Hospitals | Top 10 cancer hospitals of a country, top 5 doctors, map, comparison | `#en-find`, `#hi-find` |
| Family guide | Warning signs, what to do now, how to talk about it | `#en-guide`, `#hi-guide` |
| Who Sumer was | The page for him | `#en-sumer`, `#hi-sumer` |

The report choices never leave the browser. What does leave is what a family fills in on the oncologist finder, the place and the type of cancer, which goes to Google when they press the button.

It never gives a diagnosis, treatment advice or a prognosis.

## Try it

Open `site/index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000 --directory site
```

Add a link ending from the table above to open that page directly, for example `index.html#hi-guide`. You can share those links.

## Check it

```
node tests/check.mjs
```

Needs Node only. Run it after every change. It checks that:

- every explanation has a source on an official site
- every report word in `terms.js` has a source, says what it cannot tell on its own, and has questions; grade and stage say they are not a stage calculation
- the six situations are complete and cited, and every list built with a situation and report words is complete, with no repeats
- without a situation or report words, the question list is exactly what it was before they existed
- every text exists in every language
- medicine names appear only in `approvals.js`, and no text gives survival figures
- every approval has a condition, a line and an official source, and never shows against a result that rules it out
- every point in the family guide has a source, the main warning signs are all there, and nothing in it pretends to be a doctor
- every question list it builds (each marker and result, alone and in pairs, for each cancer) reads as complete questions, with no repeats
- a negative or unclear result never leads to "could a targeted therapy be an option?"
- only `finder.js` can send anything, it sends only the place and type of cancer from the finder, and nothing is stored
- every hospital row is complete, the order follows its rule for every country and cancer, and distances in India are right
- the offline copy holds only this site's own files
- the top five doctors fit the cancer, include medical oncologists, and stars never beat the right field
- the oncologist list keeps labs and unrelated clinics out, and the suggestion never backs a doctor without the two must-haves
- the server function refuses odd input and never shows the Google key

These checks catch slips. They do not replace a clinician.

## Put it online (Cloudflare)

The live site runs as a Cloudflare **Worker with static assets**, built from GitHub. Every push to `main` deploys it. The settings that work (December 2026):

- Root directory: `project`
- Deploy command: `npx wrangler deploy`
- `wrangler.toml` in this folder serves `site` as static assets.
- Custom domains (Domains & Routes): `asksumer.xyz` and `www.asksumer.xyz`. The domain is registered at GoDaddy, with its nameservers moved to Cloudflare. The link previews in `index.html` use this address, so change them too if the domain ever changes.

The Google doctor list (`functions/api/oncologists.js`) is a Pages Function, so this Worker does not run it: `/api/oncologists` answers 404 and the finder uses its version without a key. To switch it on later, it would need to move into the Worker's own code.

Then confirm that the privacy rule is active:

```
curl -sI https://YOUR-SITE | grep -i content-security-policy
```

The answer must include `connect-src 'self'; frame-src https://www.google.com`. That line, in `site/_headers`, makes the browser block everything except this site and the Google map.

Leave Cloudflare Web Analytics and Zaraz off for this site. They add tracking scripts, which would break the privacy promise.

## The page for Sumer (`tribute.js`)

It holds only what his son said about him: a caring father and a fighter, who died of colon cancer on 1 November. Nothing was invented. All of it is in `site/js/tribute.js`:

- **A photo.** Put the picture in the `site` folder, for example `father.jpg`, and write `photo: "father.jpg"`.
- **Memories.** Add lines to `memories` as `{ en: "...", hi: "..." }`. They show under the letter.
- **The letter and the signature.** Change them freely. The dedication under the app's name is `dedication` in `strings.js`.

The page names him, his illness and the day he died, and becomes public when the site does. Ask the family first.

## Where the family is now (`situations.js`)

The landing page opens with "Where are you and your family now?" and six choices: waiting for results, just told it is cancer, preparing for the oncologist, treatment has started, advanced cancer or comfort care, and caring for someone. Picking one is optional. It adds questions that fit, a few things that help now, and a link to the matching part of the family guide. It lives in memory only and is never guessed from anything else: choosing "advanced" says nothing about a stage.

## Words in the report (`terms.js`)

Fifty words from biopsy and pathology reports, stains (IHC), gene tests, scans, and stage and treatment, in five groups that sit beside the 13 gene markers. Each word has a plain meaning, what it does not tell on its own, why doctors look at it, questions, sources and the date it was compared with them (`checked`). It never says what a word means for one person.

- **Sources.** Mostly the NCI Dictionary of Cancer Terms (each entry names its dictionary pages in `nci`), with NCI fact sheets, the American Cancer Society, Cancer Research UK and one review on PubMed Central. Every dictionary page was confirmed through NCI's own dictionary service on 21 December 2026, because the dictionary website shows an empty page, not an error, for words it does not have.
- **Not yet in this batch.** Mammogram, blood tests (CBC, tumour markers such as CEA or CA-125) and more cancer-specific stains. Add them the same way.
- **To add a word.** Copy an entry, change it, cite at least one source, run the checks.

## The family guide (`guide-text.js`)

Written the way a calm, experienced cancer doctor talks with a family: what matters now, what can wait, and words to use. It is **not** from a real doctor, and must never say so.

- **Warning signs** come first and are always open. They print as one page with blanks for the team's phone numbers.
- **Where are you now?** Five situations: report just arrived, about to see the oncologist, treatment started, treatment stopped working, comfort matters most.
- **What to watch for during treatment.** Common effects and what to report, for four kinds of treatment.
- **Talking, common worries, the seven steps, looking after yourself, and free helplines in India.**
- The cancer and words picked on the landing page show here with their first three questions. Nothing leaves the device.

Families will act on the warning signs, so a cancer doctor must check `urgent` and `treatments` first. The sources are mostly from the US and UK. Ask the doctor whether anything differs in India. Check the helplines before launch.

## The short list

"Short visit: first 5" keeps the first five questions, in the order the page already gives them, plus any the family wrote. It changes what prints, what is sent and what shows at the visit. The full list comes back unchanged.

## At the visit (`visit.js`)

The ticked questions, one at a time. In Hindi, the English shows below for the doctor. The screen stays on. Answers live in memory only: the page warns about this, and the browser asks before closing. "Send" first shows the exact text, which the family can change. Then the phone's own share sheet opens, where they pick WhatsApp or mail. Without one, the text is copied.

## Hospitals (`hospitals.js`)

820 hospitals in 57 countries. The family picks a country and sees up to ten, and for India the distance from their town or PIN code, worked out on the device (`towns.js`).

**It is our own ranking, made from open data.** It is not copied from Newsweek, whose terms forbid that. The page links to theirs as another view.

| Measure | Weight | Source |
|---|---|---|
| Cancer treatment trials running or recruiting there | half | ClinicalTrials.gov, 27,598 trials, 18 December 2026 |
| Cancer research papers since 2022 | half | OpenAlex |
| Trials for the chosen cancer | up to half of the total, less where there are few | ClinicalTrials.gov |

**Why these.** In a study of about 210,000 people with bowel cancer in England, those treated in hospitals active in research did better, even outside the studies (Gut, 2017). It is a sign, not proof, that a hospital is good for one patient.

**What it cannot tell.** Results, waiting time, cost or kindness. Large research centres do well by design, and good small hospitals can be missing. Many Indian trials are only in the Indian register (CTRI), so Indian numbers are low. Countries with few registered trials show a warning, and the rest show no list.

**Before launch,** an oncologist should read the lists for India and other countries you care about. Trial sites are free text, matched by script and then cleaned by hand, so expect a few mistakes. 649 of the 820 have a website link. Every link was opened: dead ones, and three taken over by gambling or betting sites, were removed.

**To refresh, twice a year.** You need Python and about 1 GB of space.

```
mkdir -p tools/hospitals/work/rorraw tools/hospitals/work/geo/pin && cd tools/hospitals/work
# 1. newest "ROR data" zip from zenodo.org into rorraw/, and unpack it (match.py names the file)
# 2. cities5000.zip and zip/IN.zip from download.geonames.org into geo/ and geo/pin/, and unpack them
export PYTHONPATH=..
for step in pull match papers build pool urls urls2 emit; do python3 ../$step.py; done
```

`build.py` holds the rules made by hand for each country. Read its output before `emit.py` writes the files. Look at the page titles that `urls2.py` prints for hijacked sites, and update the dates in `emit.py`.

## Offline use (`sw.js`)

After the first visit the site opens without internet, which helps inside hospitals. With internet the newest version always wins. When you add or remove a file, update `FILES` and `VERSION`. The checks tell you if one is missing. The preview does not have this. It works on the live site.

## The oncologist finder

It is on the Hospitals page, behind the "Top 5 doctors" button, and opens from the family guide too. Going back keeps every tick. The type of cancer picked on the landing page is filled in here, and the family can change it. The mutations are never passed on.

The **top 5 doctors to see first** show on the page as soon as it opens, for Bengaluru and the cancer picked on the landing page, and change with the form. Nothing is sent for this. When the family presses **Find doctors**, the list also opens in a window and Google adds more names, if a key is set up. Each row has name, expertise, experience, stars and top review. The hospital appears when they press "Show hospital".

| Where the names come from | What it needs | What it shows |
|---|---|---|
| Google, for any city | A Google key (below) | Names, expertise, stars, top review. Years only if the listing says so |
| `doctors.js`, for Bengaluru only | Nothing | Names, expertise, post, years where published, hospital and phone. No stars |

With a key, both are joined and each doctor appears once.

**How the five are chosen** (`topDoctors` in `engine.js`):

1. *Right field.* Doctors who name this cancer as their focus, then medical oncologists, then surgeons and radiation doctors. A surgeon whose focus is another cancer comes last, and doctors from another field are left out.
2. *Google stars*, pulled towards 4.0 when there are few reviews.
3. *Post* the hospital gives them: head, senior consultant, consultant, associate.
4. *Years of experience*, from 10 up. Unknown years never push a doctor down.
5. At least two of the five are medical oncologists when there are any, because a molecular report is mostly about medicines. Not for blood cancer or children.

Expertise is what the listing or hospital page says. Nobody has verified it. Stars do not measure skill: a US study of 78 specialists found no link between online ratings and quality of care. So the window says "see first", not "best", and points to the six checks. An oncologist should review these rules, the `FOCUS` table and `doctorChecks`.

### Try it on your computer with a Google key

1. In Google Cloud, enable **Places API (New)** on a project with billing, and create a key limited to that one API. Set a daily limit of about 200 Text Search requests.
2. In this folder, make a file named `.dev.vars` with one line: `GOOGLE_PLACES_KEY=your-key`. Never share or commit it.
3. Run `npx wrangler pages dev site` and open the address it prints. Opening `index.html` directly always uses the version without a key.

### Switch it on for the live site

```
npx wrangler pages secret put GOOGLE_PLACES_KEY --project-name sumer
```

Then deploy again and compare the results with Google Maps for a few towns. This has only been tested with simulated Google replies.

- **Cost.** Google's India price list (read December 2026) gives 7,000 searches a month free, then US$12 per 1,000. Other countries differ.
- **Before switching it on,** Google requires a public privacy policy and terms page that include its own.
- **Do not** save or cache names, addresses, stars or reviews from Google. Google does not allow it.
- **The map address.** Without a key the map uses an old Google address that works but is not documented. For a public launch, create a second key for the **Maps Embed API** (free), limit it to your site's address, and put it in `MAPS_EMBED_KEY` at the top of `finder.js`. That key is visible to visitors, which is normal for this API.

### Keeping `doctors.js` right

23 doctors from the websites of Aster and Narayana Health, read on 21 December 2026 as extracted text. Check each against its page before launch. Manipal's site refused automated reading and Apollo's page showed no names, so they are missing. Kidwai, the state-run cancer institute, is named without doctors because its lists date from 2022 and 2023. Two private groups must not look like an endorsement: add more hospitals, or empty `cities` before launch. After 90 days the window warns that details may be old. To add a city, copy the block. For a city that is not in this file, and without a Google key, the page has no names. It says so and shows the map.

**The labs problem.** On 21 December 2026 the top-starred Google result for "medical oncologist" in Chhindwara was a pathology lab. Labs, pharmacies, ayurveda and homeopathy are left out.

## Files

| File | What it holds |
|---|---|
| `site/js/reference.js` | Markers, explanations, questions, quotes and sources, in both languages |
| `site/js/terms.js` | Words in biopsy, pathology, stain, scan and treatment reports, explained, in both languages |
| `site/js/situations.js` | The six situations: questions and what helps now, in both languages |
| `site/js/approvals.js` | FDA-approved treatments by line, in both languages |
| `site/js/doctors.js` | Doctors copied from hospital websites, by city |
| `site/js/tribute.js` | The page for Sumer: name, letter, photo, memories |
| `site/js/guide-text.js` | The family guide, in both languages |
| `site/js/guide.js` | Draws the family guide and its printed page |
| `site/js/hospitals.js`, `towns.js` | Hospitals by country, and Indian towns for distances |
| `site/js/visit.js` | The page for the doctor's room |
| `site/sw.js`, `manifest.webmanifest` | Offline use, and adding the site to the home screen |
| `tools/hospitals/` | Scripts that rebuild the hospital list |
| `site/js/strings.js` | Buttons, titles and notices, in both languages. The tool's name is here (`appName`) |
| `site/js/engine.js` | Picks the questions for a set of findings |
| `site/js/app.js` | Draws the landing page and switches between the five pages |
| `site/js/finder.js` | The oncologist finder. The only file that can send anything |
| `functions/api/oncologists.js` | Runs on Cloudflare, asks Google for the ranked list and keeps the key private |
| `site/_headers` | Security and privacy rules for Cloudflare |
| `tests/check.mjs` | The checks above |

The reference file is JavaScript and not JSON so that the page also works when opened straight from a folder.

## Common changes

**Light theme.** The site is dark. For the light version, change `color-scheme:dark` to `color-scheme:light` at the top of `styles.css`. Paper always prints white.

**After a clinician review.** The clinician only needs `guide-text.js`, `reference.js`, `terms.js`, `situations.js` and `approvals.js`. When every line is checked, set `clinicianReview` to `{ done: true, by: "Dr …", date: "…" }`. The "Draft" notice then changes on the site and on the printed page.

**Add a marker.** Copy a block in `markers`, change it, cite a source, run the checks.

**Add a language.**
1. Add its code to `languages` and a `joinWord` in `reference.js`.
2. Add its text beside each `en` and `hi`. The checks list every one that is missing.
3. Add a block in `strings.js`.
4. Add its Anek font file to `site/fonts` and a matching `@font-face` in `styles.css`. Anek covers Bangla, Gujarati, Gurmukhi, Kannada, Malayalam, Odia, Tamil and Telugu.

**Refresh the sources.** Reopen each page in `sources`, compare it with the explanations that cite it, then update `sourcesLookedUp`. Twice a year is a sensible minimum. Recheck TP53 first: a medicine for one TP53 change (Y220C) was in late trials in December 2026.

## Before sharing it publicly

- [ ] A cancer doctor has checked every line of `guide-text.js`, the warning signs first
- [ ] The helplines 14416 and 1800-202-7777 have been rung and answer. Check 112 on its official page, do not test-call it
- [ ] The family is happy with the page for Sumer being public
- [ ] An oncologist has read the hospital lists for India and agrees with how they are ordered
- [ ] A clinician has checked every line of `reference.js` against its source
- [ ] A clinician has checked every word in `terms.js` and every situation in `situations.js`
- [ ] An oncologist has checked every entry in `approvals.js`, and agreed who will keep it current
- [ ] A Hindi speaker outside the project has read the Hindi, ideally with a patient's family in mind
- [ ] The checks pass, and the live site shows the security header described above
- [ ] The PM-JAY hospital link opens from India. It timed out from the test machine
- [ ] No real patient's report has been used for testing

## FDA-approved treatments (`approvals.js`)

This is the riskiest file in the project. Families will act on it.

- **What it is.** US FDA approvals for cancer that has spread, come back or cannot be removed, placed by line and matched to the results the family picked.
- **What it is not.** A protocol. The FDA approves medicines; expert guidelines such as NCCN set the usual order. When an approval does not name a line, the page says so.
- **Where it came from.** FDA notices from January 2023 to 10 December 2026, and National Cancer Institute drug pages for some older approvals. The pages were read as extracted summaries, so every entry must be checked against the original before launch.
- **It is not complete.** It leaves out many older approvals, most chemotherapy and hormone treatment, and treatment for early-stage cancer. Gedatolisib is left out because two official pages disagree on who it is for.
- **How lines are decided.** First line: the approval says first treatment, or no earlier treatment. Second line: it asks for earlier treatment. Third line: it asks for two or more earlier treatments. When it says none of these, the entry goes under "No set line".
- **How long each treatment worked.** Figures come from FDA notices, labels and reviews (`times`). They are medians from the trial behind the approval: time before the cancer grew or the person died, or, in smaller trials, how long the cancer stayed shrunk. They are hidden until the reader presses a button, because not everyone wants to know. Overall survival is never shown. 46 of the 121 entries have a figure. The others say that there is none in the list.
- **Where families see it.** The yellow "See medicines approved in the US" buttons open a window with one column per line. Nothing is ticked at first. Only medicines the family ticks go on the question page, on paper and in what they send. The window says that India approves medicines separately, through CDSCO.
- **Safety rules in the code.** A treatment shows only for its own marker result, and is hidden when another result rules it out (`hideIf`). The checks test this for every pair of results.
- **Keeping it current.** Read the FDA notices page every month, and have a clinician recheck the file every three months. Then update `checked`. After 90 days without an update the page warns readers that the list may be out of date.
- **To switch it off,** empty `list` in `approvals.js`. The rest of the page still works.

The trial registers are plain links with no search words in the address, so the page never sends a family's choices anywhere.

## Later: reading a pasted report

Matching marker names in pasted text can be done in the browser with no AI and no privacy change. Sending a report to an AI model is different: it would mean health information leaving the device, so it needs a privacy review and a change to the promise on the page.

## Licence note

The fonts are Anek by Ek Type, under the SIL Open Font License (`site/fonts/OFL.txt`).
