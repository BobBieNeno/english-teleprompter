# CLAUDE.md — Project Guide for Claude Code

## Project Path & Tech Stack
- **Directory:** `D:\english-teleprompter`
- **Framework:** React 18 + Vite 5 (ES Modules)
- **Full Specification Document:** Read [`doc.md`](./doc.md) first before making any changes.

## Core Rules When Editing This Project
1. **Sequential Workflow:** Execute changes step-by-step. Never drop existing features when adding new ones.
2. **Required Exports in `src/data/oxfordNewsData.js`:**
   Always preserve these named exports:
   - `OXFORD_DICTIONARY`
   - `NEWS_STORIES`
   - `GRAMMAR_STRUCTURES`
   - `VERB_THREE_FORMS`
   - `CONNECTORS_GUIDE`
   - `SUFFIX_PREFIX_CATEGORIES`
   - `AFFIX_QUIZ_QUESTIONS`
   - `lookupWord`
3. **Architecture & Persistence (`src/`):**
   - **Components (`src/components/`):** `TeleprompterStage.jsx`, `WordInspectorSidebar.jsx`, `PostReadingSummary.jsx`, `GrammarStructureLab.jsx`, `QuizTrainer.jsx`, `ReviewDashboard.jsx`, `WeeklyStatsChart.jsx`
   - **Hooks (`src/hooks/`):** `useLocalStorage.js`, `useSRS.js`, `useStudyStats.js`, `useSpeechRecognition.js`
   - **Utils (`src/utils/`):** `date.js`, `dictionaryApi.js`, `quiz.js`, `speech.js`
   - **Extra Vocabulary (`src/data/oxfordVocabExtra.js`):** Merged into `OXFORD_DICTIONARY` at the bottom of `oxfordNewsData.js` (total 776 words, 8 news stories A1–B2, 9 connectors).
   - **localStorage Keys (preserve backwards compatibility):**
     - `oxford_teleprompter_saved_words_v1`
     - `oxford_teleprompter_quiz_scores_v1`
     - `oxford_teleprompter_srs_v1`
     - `oxford_teleprompter_stats_v1`
4. **Core Pedagogical Features to Keep Intact:**
   - **3D News Teleprompter & Speech Shadowing:** Bottom-to-top smooth auto-scrolling with adjustable speed (`0.3x–2.5x`), 3D card perspective, and real-time `webkitSpeechRecognition` green word highlighting.
   - **Click-to-Pause Word Inspector:** Shows Spelling (`W-O-R-D`), IPA + Thai Phonetics, Thai meaning, 3 Verb Forms (`V.1 - V.2 - V.3`), and live fallback via Free Dictionary API (`api.dictionaryapi.dev`) + MyMemory Thai API (with in-memory cache and `AbortController`).
   - **Post-Reading Thai Translation & Word-by-Word Comparison.**
   - **Grammar Lab:** Tenses (`Present Continuous`, `Past Continuous`, `Present Simple`, `Past Simple`), 3 Verb Forms table, Connectors (`and`, `but`, `because`, `so`, `while`, `when`, `although`, `however`, `therefore`), and 4 Categorized Suffix/Prefix groups (`-ability`, `-able`, `-tion`, `-ment`, `-ness`, `-ful`, `-less`, `-ly`, `un-`, `re-`).
   - **Question Mode & SRS Review (1-3-7 days):** Always show the English word/prompt first so the user reads it themselves, then let them select the Thai translation, plus 1-3-7 day Spaced Repetition and weekly SVG chart.
5. **LINE LIFF Prep (Phase 0, see `docs/PHASE0_WEBVIEW_TEST.md`):**
   - Keep deep-link params `tab`, `story`, `word`, `debug` and `liff.state` handling in `src/utils/deepLink.js`.
   - `src/utils/liffClient.js` must keep working with no `VITE_LIFF_ID` (pure localStorage mode). Only `VITE_LIFF_ID` may use the `VITE_` prefix; never put secrets there.
   - Run `npm run export:data` after changing dictionary/story data so `shared/*.json` stays in sync for the Go backend.
6. **Verification:** Always run `npm run build` after any code change to verify zero Rollup/Vite bundling errors.
7. **SQL & Database Indexing Policy (Render + Neon Performance):**
   - Every time any SQL query, GORM model, or schema change is added or modified in `backend-go/`, **evaluate query cost (`WHERE` / `JOIN` / `ORDER BY`) and add appropriate PostgreSQL indexes** (e.g., `index` / `uniqueIndex` / composite index) to avoid Sequential Scans and keep Render CPU/memory load low.
   - Prefer single-query Upserts (`ON CONFLICT`) over `SELECT` + `UPDATE` round-trips, and avoid fetching unused large `JSONB` columns when only metadata is needed.
8. **Git Branching & PR CI/CD Workflow:**
   - Always develop on **`dev`**, open PR **`dev` → `master`** (staging, auto-merge after CI passes), then open PR **`master` → `main`** (production) and **STOP before merging** so the user clicks Merge into `main` manually. Never merge or push directly to `main`.
   - Every PR must pass GitHub Actions **`Deploy Readiness Gate`** (`.github/workflows/ci.yml`: `verifyFrontend.mjs` + `npm run build` + `go vet` + `go test -race` + Linux `go build` + `Dockerfile` build). See `docs/ARCHITECTURE.md` §6.
9. **Commit Message & PR Description Standard:**
   - Before every `git commit` on `dev` and every PR (`dev → master`), review and write a clear explanation covering: **what was added**, **which files/parts were modified**, **what was removed and why**, and **verification results** (per `docs/ARCHITECTURE.md` §7) so teammates can understand every change without guessing.
