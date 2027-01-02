# Alioth (@alioth by selvaro) — Changelog

## 4.1 — Original design back (Jan 2027)

### Restored
- The original look: logo, violet-to-red buttons, coral accent, DM Sans and Inter, menu icons, home page, Writing banner, accent colour picker. The night-sky theme of 4.0 is gone.

### Kept or improved
- **Blitz** and duels by link, now a card in Games: 60 seconds of "correct or mistake?"; missed rules go into the daily session.
- Home shows the daily session, streak, days to the exam and where marks are lost, inside the original layout.
- First screen: clearer headline, what is free, and honest answers about scores, test length and data.
- After submitting a mock the page opens at the score, and exam text appears at once.
- Search pages no longer call the shorter mocks full length.
- The selected language, Task 1 / Task 2 tab and page labels are readable.

## 3.0 — Find what costs you the band (Jan 2027)

### New
- **Essay X-Ray** (`xray.js`): 89 rules for mistakes typical of Russian and Uzbek speakers, each explained in EN / RU / UZ. Shows a band *ceiling* per criterion, never a made-up score. Works offline, no API key.
- **Daily session**: short practice built from the learner's own wrong answers, grammar drills and due words. Three correct answers in a row close a mistake.
- **Where your band leaks**: marks lost by question type and what the same mock would score without them.
- **New first screen** with a live X-Ray demo, target band and exam date; language picked from the browser.
- Speaking report: pace, fillers and grammar errors instead of an invented band.
- Reading mock 07 with exam-length passages (12 mocks, 480 questions in total).

### Fixed
- The correct option was almost always A. Answer positions are now balanced, and "Not Given" is a real answer.
- Listening Sections 3 and 4 played the wrong recordings or missing files; five dialogues were re-recorded.
- The player could start the next clip over the current one.
- Writing and Speaking bands invented by the old built-in checker are no longer shown or counted.
- The 5-question mini test no longer claims a band. Shorter mocks are labelled "Short practice".
- "Get Pro" looked like a purchase although payment is not connected; it now says Pro is not on sale yet.
- Band calculator uses separate Listening and Reading tables and IELTS rounding.
- Writing and Speaking were missing from the menu; many strings were untranslated in RU and UZ.
- AI feedback was requested from the wrong address on GitHub Pages.

### Checks
- `scripts/check-xray.mjs` plus checks for answer balance, Not Given and recordings shared between sections.

## 2.2 — Google & Apple sign-in foundation (Dec 2026)
- Added Google Identity Services and Sign in with Apple JS integration with provider buttons in the account modal and a Settings → Sign-in providers panel for public Client ID / Services ID.
- Added server endpoints `/api/config`, `/api/oauth/google`, `/api/oauth/apple` with RS256 JWKS signature, issuer, audience and expiry verification, plus session creation and CSP allowances for provider SDKs.
- Honest unconfigured state: no fake sign-in; setup instructions in `README.md`.

## 2.1 — Public release lock (Dec 2026)
- Brand locked to **Alioth (@alioth by selvaro)** in title, meta, OG/Twitter, web manifest, footer, docs and GitHub repository (`selavroco/alioth` → `selavroco.github.io/alioth/`).
- Explicit storage status pill (`Local-only` vs `Synced`) with last-saved timestamp and a quick data drawer (Export JSON / Import JSON / Account / Reset).
- Leave guards for active Mock tests, Writing drafts and Speaking recordings (`beforeunload` + in-app navigation).
- 483 i18n keys in EN / RU / UZ with full parity; Writing Band 6 vs Band 7 sample comparison and deterministic scoring provenance added.

## 2.0 — Consumer-ready IELTS workspace (Dec 2026)

### Brand & trust
- Unified public identity: **Alioth by selvaro** in title, OpenGraph/Twitter metadata, canonical URL, modals and docs. Published as `selavroco/alioth`; internal storage keys and the API hostname stay legacy-compatible.
- Removed admin navigation and the `#admin` route from the learner app; owner controls live only in the separate `admin.html` console behind server authentication.
- Replaced decorative glyph snow with restrained ambient dots, subtle borders and clear typographic status tokens.
- Transparent persistence: Local Storage vs Account/Cloud status, last-saved timestamp, JSON export/import backup, and a confirmation before leaving an active mock test.

### Information architecture & Home
- Primary navigation reduced to six IELTS workflows (`Home`, `Mocks`, `Writing`, `Speaking`, `Vocabulary`, `Results`); `Study Plan`, `Games`, `Tools`, `Profile`, `Settings` grouped as secondary.
- New Home: 60-second first-win onboarding for new learners, one adaptive primary CTA for returning learners (resume saved mock → review due SRS cards → practise weakest skill), and a target-band gap visualization.
- EN / RU / UZ localization expanded with complete key parity (364 keys) and corrected stale prompt/card counts.

### Learning loops
- Mocks: per-answer autosave (`mockDrafts`), resume prompt, section timers, evidence-based review with explanations and listening transcripts, and an official-scoring disclaimer.
- Unified Mistake Notebook: wrong mock answers collected automatically with your answer, correct answer and explanation; review and remove actions in Results.
- Writing: Band 5–9 descriptor checklist and live words-per-minute telemetry alongside the saved editor and timer.
- Speaking: Part 1/2/3 cue cards, prep/response timers, recording/playback with graceful mic states, and a fluency/lexical checklist.
- Vocabulary: true spaced repetition with ease factor, interval and due counts, pronunciation button and context sentences.

### Polish & performance
- Removed the experimental AI assistant and AI Speaking flow from the client (~20 KB smaller), deleted unused audio sprites (~5.8 MB), and removed admin dashboard code from the learner bundle.
- Added `:focus-visible` states, `prefers-reduced-motion` support, and fixed sidebar overlap on 781–900 px viewports.
- Static-hosting resilience: everything core works offline from GitHub Pages; account sync and server-side AI scoring require the Node/Render backend.
