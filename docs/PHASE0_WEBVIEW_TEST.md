# Phase 0 — React Prep for LINE LIFF (status & test log)

Last updated: 2026-11-21

## Summary

| Item | Status | Where |
| :--- | :--- | :--- |
| Deep-link `?tab=&story=&word=` | ✅ Done, verified in browser | `src/utils/deepLink.js`, `src/App.jsx` |
| LIFF client with localStorage fallback | ✅ Done (fallback path verified; real LIFF path needs a LIFF ID) | `src/utils/liffClient.js`, `src/hooks/useLiff.js` |
| Data export for Go | ✅ Done | `scripts/exportDictionaryJson.mjs` → `shared/*.json` (`npm run export:data`) |
| WebView diagnostics page | ✅ Done, verified on desktop Chrome | `src/components/WebViewDiagnostics.jsx` (`?debug=webview`) |
| Real test inside LINE on phones | ⏳ Waiting for user: needs an HTTPS deployment + `VITE_LIFF_ID` | Results table below |
| `npm run build` | ✅ Passes (only the pre-existing >500 kB chunk warning) | |

## Deep-link reference

| Param | Values | Notes |
| :--- | :--- | :--- |
| `tab` | `teleprompter`, `summary`, `grammar`, `brain`, `quiz`, `review` | Unknown values fall back to `teleprompter` |
| `story` | 1-based number, or story id (e.g. `news-a1-park`) | Number counts on the A1 → B2 sorted order shown in the picker. Out-of-range values are ignored |
| `word` | English word | Opens the Word Inspector; on `tab=brain` the 3D brain flies to the node. Sanitised to `[a-z'-]`, max 40 chars |
| `debug` | `webview` | Shows the diagnostics panel |
| `liff.state` | Set by LINE | Its inner query is read too, so `https://liff.line.me/<LIFF_ID>?tab=brain&word=transport` works |

The URL is kept in sync with the current tab, story, and inspected word through `history.replaceState`. Syncing starts only after LIFF init has settled, so `liff.state` is not removed before LIFF processes it.

## LIFF client behaviour

- No `VITE_LIFF_ID` → `@line/liff` is never downloaded. The app runs on localStorage exactly as before (`mode: 'local'`, `reason: 'no-liff-id'`).
- `@line/liff` is loaded with a dynamic import into its own chunk (~130 kB, ~36 kB gzip), only when a LIFF ID is set.
- Init failure → `mode: 'local'`, `reason: 'init-failed'`, error message kept for the diagnostics page.
- External browser and not logged in → stays local. It does not call `liff.login()` automatically, so users are never redirected away.
- Exposed helpers: `initLiff`, `getLiff`, `getIdToken` (for the Phase 2 backend), `sendMessagesToChat`, `shareWithTargetPicker`, `isLineUserAgent`.
- Copy `.env.example` to `.env.local` and set `VITE_LIFF_ID`. Only the LIFF ID goes in `VITE_*`. Never put channel secrets or API keys there.

## Data export

`npm run export:data` writes:

- `shared/oxford_dictionary.json`: `counts`, `words` (keyed by lower-case word), `rootHubs` (from `ROOT_HUBS` in `rootBrainGraph.js`).
- `shared/news_stories.json`: stories sorted by level, grammar structures, verb forms, connectors, suffix/prefix categories, affix quiz.

The script fails with a non-zero exit code if any of the 8 required exports is missing, a dictionary entry has no `word`/`meaning`, or story ids are duplicated. Output has no timestamp, so re-running on unchanged data gives no diff.

Last run (2026-11-21): 1,219 words, 30 root hubs, 8 stories, 9 connectors. The vocabulary count is changing because another agent is currently expanding the vocabulary. Re-run the export after that work finishes.

## Browser verification (desktop, 2026-11-21)

| URL | Result |
| :--- | :--- |
| `?tab=brain&word=transport` | Brain tab, inspector shows `transport` ✅ |
| `?tab=summary&story=3` | Summary tab, 3rd story, URL normalised to `story=news-a2-coffee` ✅ |
| `?tab=grammar`, `?tab=review` | Correct tabs ✅ |
| `?story=news-a1-park&tab=quiz` | Quiz tab, first story ✅ |
| `?tab=bogus&story=99` | Falls back to teleprompter + first story ✅ |
| `?liff.state=%3Ftab%3Dgrammar%26story%3D2` | Grammar tab, 2nd story ✅ |
| `?debug=webview` | Diagnostics panel with 12 rows ✅ |
| Clicking a tab | URL updates ✅ |
| localStorage keys | All 4 `oxford_teleprompter_*_v1` keys intact ✅ |

## Real LINE WebView test (to do on phones)

Hosting: **Cloudflare Pages**, project `oxford-teleprompter`. Production URL (use this as the LIFF endpoint): `https://oxford-teleprompter.pages.dev` — deployed and verified HTTP 200 on 2026-11-21 (without `VITE_LIFF_ID`). Hash URLs like `https://<hash>.oxford-teleprompter.pages.dev` change on every deploy; do not use them for LIFF.

Deploy options:
- Dashboard: Workers & Pages → Create → Pages → Upload assets → upload the `dist/` folder.
- CLI: `npx wrangler@3 login` once (browser sign-in by the user), then `npm run deploy:pages` (builds and uploads `dist/` to the production branch; no `--branch` flag, because a non-production branch only gets a preview URL and the root `oxford-teleprompter.pages.dev` stays 404).

`VITE_LIFF_ID` is baked in at build time, so deploy once without it to get the URL, create the LIFF app with that URL, then rebuild and deploy again.

Prerequisites (user):
1. Create a **LINE Login** channel (LIFF apps cannot be added to a Messaging API channel) under the same provider as the future Messaging API channel. Add a LIFF app: size `Full`, scopes `openid` + `profile` + `chat_message.write`, endpoint URL set to the HTTPS deployment. While the channel is in `Developing` status, only the channel admins and testers can open it.
2. Put the LIFF ID in `.env.local` as `VITE_LIFF_ID=...`, run `npm run build`, and deploy `dist/` to HTTPS hosting.
3. On each phone, open `https://liff.line.me/<LIFF_ID>?debug=webview` from a LINE chat.
4. Tap "ทดสอบไมค์" and "ทดสอบ Speech Recognition", then "คัดลอกผล (JSON)". Paste the summary into the table below.
5. Also open `?tab=brain` and `?tab=teleprompter` and play for 30 seconds to check smoothness and heat.

| Device / OS | LINE version | WebGL | FPS | Mic | Speech Recognition | LIFF mode | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| _pending_ | | | | | | | |

How to decide:
- Mic or Speech Recognition fails on common phones (iOS in particular) → keep "Voice Shadowing via LINE Audio Message" in Phase 3.
- FPS below 30 on the Brain tab → add a lower-quality or 2D mode before Phase 1 goes live.

## Known issues found during Phase 0 (not caused by Phase 0)

- `RootBrain3D` logs React duplicate-key warnings for `root:fin` and `root:serv`. These come from the newly added hubs in `src/utils/rootBrainGraph.js`, which another agent is currently editing. Fix them there by making hub ids unique.
- The `index` and `RootBrain3D` chunks are above 500 kB, mainly because of the vocabulary data and Three.js. This warning existed before Phase 0.
