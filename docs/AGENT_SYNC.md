# AGENT_SYNC — Oxford 3D News Teleprompter & Grammar Lab (React + Vite)

## Current Task, Effort & Stage
- **Task (2026-12-25):** เพิ่มห้องฝึกแต่งประโยค ฟังเขียน พูด และเนื้อหา B2–C1 (ฝั่ง Frontend เท่านั้น ยังไม่ deploy)
  - **เพิ่ม:** แท็บ `?tab=practice` (`src/components/PracticeLab.jsx`, `src/components/practice/`, `src/utils/practice.js`, `src/hooks/useSpeechInput.js`, `src/styles/practice.css`), แท็บย่อยใน Grammar Lab 2 แท็บ (`AdvancedGrammarPanel.jsx`, `PhraseBankPanel.jsx`), `ErrorBoundary.jsx` + `TabBoundary.jsx`
  - **เนื้อหาใหม่:** ไวยากรณ์ขั้นสูง 12 หัวข้อ, วลี 60 วลี, เรื่องสั้น B2–C1 6 เรื่อง (รวม 18), ข่าว C1 2 เรื่อง (รวม 15), หัวข้อพูด 20 หัวข้อ, คำศัพท์ 134 คำ (รวม 3,399) มีระดับ C1 เป็นครั้งแรก
  - **แก้:** งานในแผน 70 บทที่ให้แต่งหรือพูดประโยค 23 งานเปิดห้องฝึกตรงโหมดและหัวข้อ โดยใช้ `targetTab: 'practice'` คู่กับ `practice: { mode, level, topicId }`; เมนูซ้ายตัดคอลัมน์ตัวเลขที่ไม่ได้ใช้ออก ข้อความเมนูจึงไม่ถูกบีบ
  - **ข้อมูลเดิม:** ไม่มี localStorage key ใหม่ คะแนนฝึกใช้ `practice:<mode>:<level>` ใน `quiz_scores_v1` และ `practiceDone` ใน `stats_v1`
  - **กติกาเมื่อเพิ่มเนื้อหา:** ทุกคำในเรื่องและตัวอย่างต้องมีคำแปลไทยในคลัง, วลีแบบ collocation ต้องมี `distractors` 3 ตัว, chunk ของเรื่องสั้นรวมกันแล้วต้องเท่ากับประโยค `verifyFrontend.mjs` ตรวจทั้งหมดนี้
  - **ข้อจำกัดที่เหลือ:** คำแปลและคำอ่านใหม่ยังไม่มีคนตรวจทาน, พูดอิสระไม่ตรวจไวยากรณ์, ยังไม่ได้ลองไมค์และเสียงบนมือถือจริงหรือใน LINE, แผน 70 บทยังจบที่ B1
  - **Verify:** `verifyFrontend.mjs`, `npm run export:data`, `npm run build` และลองในเบราว์เซอร์ทั้งจอปกติและ 375px

- **Task (2026-12-25):** แก้คำแปลหายและ Quiz เดาง่าย ต่อข้อสอบ 65 ข้อ (ฝั่ง Frontend เท่านั้น ยังไม่ deploy)
  - **เพิ่ม:** `src/data/vocab/vocabStoryWords.js` (185 คำ รวมเป็น 3,265 คำ), `src/data/inflectedForms.js` (รูปผันไม่ปกติและชื่อเฉพาะ), แท็บ Quiz "ข้อสอบจากเนื้อข่าว" 5 ข้อต่อข่าว
  - **แก้:** `lookupWord` รองรับรูปผันไม่ปกติ คำมีขีดกลาง และ `-ied`; `dictionaryApi.js` ใช้ `needsThai` แทนการเทียบข้อความ (เดิมไม่เคยเรียก MyMemory); `quiz.js` / `QuizTrainer.jsx` เลือกตัวเลือกหลอกใหม่ สุ่มคำทุกรอบ และล็อกคำตอบหลังเฉลย; จำนวนคำบนหน้าจอคำนวณจากข้อมูลจริง
  - **ข้อมูลเดิม:** คะแนน `bestScores[storyId]` ใช้ต่อได้ ข้อสอบใหม่เก็บที่ `bestScores["<storyId>:exam"]`
  - **Verify:** `verifyFrontend.mjs` (เพิ่ม check คำแปล ตัวเลือก และข้อสอบ), `npm run export:data`, `npm run build` และลองในเบราว์เซอร์

- **Task (2026-12-25):** แก้ความคืบหน้าหาย/ปนข้ามบัญชีตอนซิงก์คลาวด์ (ฝั่ง Frontend เท่านั้น ยังไม่ deploy)
  - **เพิ่ม:** `src/utils/syncMerge.js` รวมข้อมูลแบบ three-way merge (base / เครื่อง / คลาวด์) และ localStorage key ใหม่ `oxford_teleprompter_sync_base_v1` (สถานะล่าสุดที่เครื่องกับคลาวด์ตรงกัน)
  - **แก้:** `src/hooks/useCloudSync.js` รวมข้อมูลแทนการเอาคลาวด์ทับ, ลองซิงก์ใหม่เมื่อมีการแก้ไขหลังดึงข้อมูลไม่สำเร็จ, เซสชันหมดอายุแล้วยังจำเจ้าของข้อมูล, ไม่ใช้คำตอบที่มาช้าของบัญชีก่อนหน้า
  - **พฤติกรรมที่เปลี่ยน:** ข้อมูลที่เรียนก่อนล็อกอินจะรวมเข้าบัญชีที่มีข้อมูลอยู่แล้วด้วย (เดิมถูกทิ้ง)
  - **ข้อจำกัดที่เหลือ:** auto-save ยังส่งข้อมูลทั้งชุด ถ้าเปิดค้างไว้ 2 เครื่องพร้อมกัน เครื่องที่ข้อมูลเก่ากว่ายังทับคลาวด์ได้
  - **Verify:** `verifyFrontend.mjs` (เพิ่มเทสต์ merge) และ `npm run build`

- **Task (รอบใหม่ 2026-12-23 10:23):** อัปเกรดระบบบันทึกข้อมูลและซิงก์ Neon PostgreSQL สำหรับ **Multi-User Production (Option A)**
- **Effort:** HIGH
- **Stage:** 5-RETRO (Completed & Verified 2026-12-23 10:23)
  - **Backend (`backend-go/`):** เพิ่มคอลัมน์ `vocab_mastered JSONB` ใน `user_progress` (Single-query `ON CONFLICT` Upsert), สร้างตาราง `study_activity_logs` พร้อม **Composite B-tree Index `idx_activity_user_created (user_id, created_at DESC)`**, เพิ่มโมดูล `internal/modules/activity/` (`GET/POST /api/v1/activity` + `/api/activity`), เพิ่ม Per-IP Rate Limiter (`15 req/min/IP`) ใน `internal/platform/httpx/ratelimit.go` + `ratelimit_test.go`
  - **Frontend (`src/`):** ซิงก์ `vocabMastered` ขึ้น Neon อัตโนมัติ, แยกข้อมูลผู้ใช้ด้วย `oxford_teleprompter_data_owner_v1` + ล้าง state เมื่อ `logout()` ป้องกันข้อมูลข้ามบัญชี, บันทึก & แสดงประวัติการเรียนล่าสุดจาก Neon และเพิ่มปุ่ม Export/Import JSON ใน `AuthModal.jsx`
  - **Neon Live Migration (2026-12-23 10:31):** ✅ รัน `go run ./cmd/migrate` บน Neon จริงสำเร็จ (แก้บั๊ก Neon PgBouncer `SQLSTATE 0A000` ด้วย `PreferSimpleProtocol: true` ใน `db.go`) — ยืนยันคอลัมน์ `user_progresses.vocab_mastered (jsonb)` + ตาราง `study_activity_logs` + ครบทั้ง **8 B-tree Indexes** รวมถึง `idx_activity_user_created (user_id, created_at DESC)`
  - **Verify:** `go vet ./...` **PASS** • `go test -v ./...` **PASS 3/3** (auth + rate limiter) • `GOOS=linux go build` **PASS** • `verifyFrontend.mjs` **PASS** • `npm run build` **PASS** (`3.72s`)

## ประวัติงานที่เสร็จแล้ว (2026-12-22)
- **Task (รอบใหม่ 2026-12-14 22:28):** เพิ่มแท็บ **แผนเรียนเร่งรัด A1 → A2 ใน 5 สัปดาห์** (`plan`) พร้อมระบบ **ติดตามวินัย (Discipline Tracker)** และ **ยกยอดเนื้อหาอัตโนมัติเมื่อขาดเรียน (Auto-Rollover)** ตามตาราง จ.–ศ. 1 ชม./วัน และ ส.–อา. 5+ ชม./วัน
- **Effort:** MEDIUM
- **Stage:** 5-RETRO (Completed & Re-reviewed 2026-12-14 22:34) — แก้ 3 edge cases (แยกคิว rollover วันธรรมดา 1 ชม. vs ส.–อา. 5 ชม. ไม่ให้บท 5 ชม. ตกวันทำงาน, ซ่อนปุ่มข้ามวันเมื่อ `startDate > today`, แสดงวันที่ครบทุกบทเมื่อเรียนหลายบทในวันเดียว) • รัน unit test 5 เคส **PASS** • `npm run build` **PASS** (`StudyPlanDashboard` 10.69 kB lazy chunk, 0 error)
- **Files Changed:** `src/data/studyPlanData.js` (ใหม่), `src/hooks/useStudyPlan.js` (ใหม่, `localStorage` key `oxford_teleprompter_study_plan_v1`), `src/components/StudyPlanDashboard.jsx` (ใหม่), `src/App.jsx`, `src/utils/deepLink.js`, `src/styles.css`
- **Oxford 3000 Vocabulary Memorization Trainer (2026-12-22 15:50):** ✅ เพิ่มแท็บใหม่ `🃏 ท่องศัพท์ Oxford (A1–B2)` (`?tab=vocab`) — [VocabTrainer.jsx](file:///d:/english-teleprompter/src/components/VocabTrainer.jsx) & [vocab.css](file:///d:/english-teleprompter/src/styles/vocab.css) ดึงคลังคำ Oxford 3,080 คำ (`A1:731, A2:722, B1:730, B2:897`) พร้อมการ์ดพลิก (คีย์ลัด `Space`/`1`/`2`), โหมดฟัง-ท่องอัตโนมัติ (Auto-Play Audio Loop), กองวนทวนซ้ำคำที่จำไม่ได้, ลิสต์คำในชุด, เก็บความคืบหน้าใน `oxford_teleprompter_vocab_mastered_v1` และกดบันทึกเข้า SRS 1-3-7 วันได้ทันที
- **CEFR B1 Complete Curriculum Expansion (2026-12-22 14:35):** ✅ ขยายเนื้อหาการสอนครบถึง **CEFR B1** ตามหลักสูตร Cambridge B1 Preliminary / British Council:
  - **แผนเรียน 10 สัปดาห์ (70 บท: W1–W5 A1→A2 + W6–W10 A2→B1):** [studyPlanData.js](file:///d:/english-teleprompter/src/data/studyPlanData.js) (จ.–ศ. 1 ชม. / ส.–อา. 5+ ชม. + ยกยอดแยกวันธรรมดา/วันหยุดอัตโนมัติ)
  - **เรื่องสั้นวิเคราะห์โครงสร้าง 12 เรื่อง (48 ประโยค: A1 3 + A2 3 + B1 6):** [shortStoriesData.js](file:///d:/english-teleprompter/src/data/shortStoriesData.js) ครบทุกเสาหลัก B1 (Present/Past Perfect, Conditionals 1st/2nd, Passive Voice, Relative Clauses, Reported Speech, Indirect Questions, `-ed/-ing`, `too/enough/so...that`)
  - **Grammar Lab 9 โครงสร้าง (เพิ่ม B1 5 โครงสร้าง):** [oxfordNewsData.js](file:///d:/english-teleprompter/src/data/oxfordNewsData.js) + รัน `npm run export:data` ซิงก์ `shared/*.json`
- **Short Stories & Step-by-Step Sentence Analyzer (2026-12-22 14:30):** ✅ เพิ่มแท็บใหม่ `📚 เรื่องสั้น & วิเคราะห์ประโยค` (`stories`) — [shortStoriesData.js](file:///d:/english-teleprompter/src/data/shortStoriesData.js) (8 เรื่องสั้น 32 ประโยค ไล่ระดับ A1→A2→B1), [ShortStoriesLab.jsx](file:///d:/english-teleprompter/src/components/ShortStoriesLab.jsx) (แยกสี `S/V/O/M/C` + Stepper เปิดดูทีละขั้น 1→2→3→4 + ฟังเสียงทั้งเรื่อง/รายประโยค + คลิกคำเปิด Inspector Drawer), [stories.css](file:///d:/english-teleprompter/src/styles/stories.css) • อัปเดต `verifyFrontend.mjs` ตรวจครบทั้ง 8 เรื่อง
- **Full 6-Step UI/UX Polish Sweep (2026-12-22 14:25):** ✅ เสร็จครบทั้ง 6 Prompt บน `dev`:
  1. **Prompt 1:** โหลด Google Fonts (`Inter` + `IBM Plex Sans Thai`), 8pt Grid Tokens (`--space-*`, `--radius-*`), Contrast WCAG AA (`--text-faint: #8496ae`) + `line-height: 1.65`
  2. **Prompt 2:** Mobile & LINE LIFF (`100dvh`, ปิด `background-attachment: fixed` บน touch, Thumb-Zone Bottom Nav, Touch Target ≥ 44×44px, zero overflow ที่ 375px)
  3. **Prompt 3:** Focus / Studio Mode (`TeleprompterStage.jsx`, คีย์ลัด `F`/`Esc`, `max-width: 65ch`, Floating Mini Bar, Drawer คำศัพท์ไม่หลุด Focus Mode)
  4. **Prompt 4:** `SkeletonLoader.jsx` Shimmer, `ToastContainer.jsx` (2.5s auto-dismiss), อัปเกรด Empty State CTA
  5. **Prompt 5:** WCAG 2.2 `useFocusTrap.js` + `role="dialog"` + `aria-modal` + `:focus-visible` + `prefers-reduced-motion`
  6. **Prompt 6:** แยก `src/styles.css` (1,884 บรรทัด) เป็น 9 ไฟล์ใน `src/styles/` (`tokens`, `base`, `layout`, `teleprompter`, `learning-tabs`, `brain3d`, `study-plan`, `modals`, `ux-polish`) แบบ Zero Visual Regression
- **UX/UI Option A Redesign (2026-12-18 10:40):** ✅ ปรับโฉมหน้าเว็บเป็น **Hybrid Guided + Toolbox** — เปิดเว็บเข้า `ภารกิจวันนี้ (plan)` ก่อนพร้อมปุ่มใหญ่ `▶ เริ่มภารกิจวันนี้`, ยุบ Topbar เหลือ Rule-of-3 (แสดง Dropdown ข่าวเฉพาะหน้าอ่าน/Quiz), จัดเมนูซ้ายเป็น 2 กลุ่ม (`🎯 เรียนตามแผน` / `🧰 ห้องฝึกอิสระ`), พับ `WordInspectorSidebar` เป็น Drawer เมื่อไม่ได้อยู่หน้าอ่านข่าว, เพิ่มแถบ `Mission Stepper Bar` (`✓ เสร็จขั้นนี้ → ขั้นถัดไป`) และพับปฏิทิน/ตาราง 35 บทแบบ Progressive Disclosure • `verifyFrontend.mjs` + `npm run build` **PASS** (`2.78s`)
- **Workspace Auto Skill `ship-to-master` (2026-12-18):** ✅ สร้าง [.agents/skills/ship-to-master/SKILL.md](file:///d:/english-teleprompter/.agents/skills/ship-to-master/SKILL.md) — อัตโนมัติตั้งแต่ตรวจ secret/SQL index → รัน Local CI ครบชุด (แก้ซ้ำจนเขียว) → commit/push `dev` → promote ถึง `master` → หยุดส่งลิงก์ PR `master → main` ให้ผู้ใช้ merge เอง
- **Git Flow & CI/CD Gate (2026-12-18):** ✅ สร้าง branch `dev` (แก้งาน) + `master` (staging) + `main` (production), เพิ่ม [.github/workflows/ci.yml](file:///d:/english-teleprompter/.github/workflows/ci.yml) + [scripts/verifyFrontend.mjs](file:///d:/english-teleprompter/scripts/verifyFrontend.mjs) ดัก PR (`Deploy Readiness Gate` 4 ด่าน), push ขึ้น `origin` แล้ว (PR #1 `dev → master`) และบันทึกขั้นตอนไว้ใน [ARCHITECTURE.md](file:///d:/english-teleprompter/docs/ARCHITECTURE.md) §6 + [CLAUDE.md](file:///d:/english-teleprompter/CLAUDE.md) ข้อ 8
- **Backend Modular Refactor + Single-Query Upsert (2026-12-17 01:07):** ✅ ปรับ `backend-go/` เป็น `internal/platform/{db,auth,httpx}` + `internal/modules/{user,studyplan,progress}` พร้อม `/api/v1/*` (+ alias `/api/*`), เปิด `PrepareStmt: true`, เปลี่ยน `SaveStudyPlan`/`SaveProgress` เป็น single-query `ON CONFLICT (user_id) DO UPDATE`, สร้าง [ARCHITECTURE.md](file:///d:/english-teleprompter/docs/ARCHITECTURE.md) • `go test -v ./...` **PASS** (2/2) • `go build ./cmd/api` **PASS** (0 error)
- **SQL & Indexing Rule (2026-12-17):** ทุกครั้งที่เพิ่ม/แก้ SQL หรือ GORM model ต้องประเมิน query plan (`WHERE`/`JOIN`/`ORDER BY`) และใส่ Index (`index`/`uniqueIndex`/composite) เสมอ เพื่อลดโหลดฝั่ง Render + Neon (บันทึกไว้ใน `CLAUDE.md` ข้อ 7 แล้ว)
- **Full-Stack Production Live (2026-12-17 00:59):** ✅ เชื่อม **Cloudflare Pages ↔ Render (`https://english-teleprompter.onrender.com`) ↔ Neon PostgreSQL** ครบระบบแล้ว!
  - Render `/healthz` → `200 {"status":"ok"}` • CORS `https://oxford-teleprompter.pages.dev` → `204` ผ่าน
  - ปรับ `src/utils/apiClient.js` ใช้ `https://english-teleprompter.onrender.com` เป็นค่า default production + เพิ่ม timeout `45s` รองรับ Render free-tier cold start
  - `npm run build` (`3.50s`) + `npx wrangler@3 pages deploy dist --project-name oxford-teleprompter` **PASS** (12 files) → `https://oxford-teleprompter.pages.dev` / `https://main.oxford-teleprompter.pages.dev` / `https://75b103f2.oxford-teleprompter.pages.dev`
- **Frontend ↔ Backend-Go Cloud Sync (2026-12-15 21:26):** ✅ เชื่อม React เข้า `backend-go` แล้ว — [apiClient.js](file:///d:/english-teleprompter/src/utils/apiClient.js), [useCloudSync.js](file:///d:/english-teleprompter/src/hooks/useCloudSync.js), [AuthModal.jsx](file:///d:/english-teleprompter/src/components/AuthModal.jsx), [App.jsx](file:///d:/english-teleprompter/src/App.jsx), [styles.css](file:///d:/english-teleprompter/src/styles.css) • `npm run build` **PASS** (`AuthModal` 3.83 kB lazy chunk) • Live API smoke test 4 เคสบน `:8080` (`healthz 200`, `/api/me 401`, `CORS 204`, `register validation 400`) **PASS**
- **Backend Go + GORM + Neon PostgreSQL (2026-12-15 21:22):** ✅ **LIVE & VERIFIED** บน `http://localhost:8080` (`GET /healthz` → `{"status":"ok"}`, GORM `AutoMigrate` สร้างตาราง `users`, `study_plans`, `user_progress` บน Neon เรียบร้อย)
- **Cloudflare Pages Deploy (2026-12-14 23:19):** ✅ `npx wrangler@3 pages deploy dist --project-name oxford-teleprompter` สำเร็จ (11 files) — Preview: `https://706dca6c.oxford-teleprompter.pages.dev` • Production: `https://oxford-teleprompter.pages.dev`
- **GitHub Push Blocker:** โฟลเดอร์ `d:\english-teleprompter` ยังไม่มี `.git` / remote URL และยังไม่ได้ติดตั้ง `gh` CLI — รอผู้ใช้ส่ง URL ของ GitHub repo เพื่อให้ `git init` + push

## รอบก่อนหน้า (2026-11-21)
- **Task (รอบใหม่ 2026-11-21 11:41):** ขยายคลังคำศัพท์ `OXFORD_DICTIONARY` ทะลุ **3,080 คำ** ตามมาตรฐาน Oxford 3000/5000 และเพิ่มเนื้อข่าวใน `NEWS_STORIES` อีก **5 บท** (รวมเป็น **13 เรื่อง**) พร้อมเชื่อมต่อเข้าสมองรากศัพท์ 3D (**30 แกนรากศัพท์หลัก • 3,151 โหนด • 4,028 เส้นใยประสาท**)
- **Effort:** XHIGH
- **Stage:** 5-RETRO (Completed 2026-11-21 11:41) — `npm run build` ผ่าน 0 error, คลังศัพท์รวม **3,080 คำ** (`A1: 731`, `A2: 722`, `B1: 730`, `B2: 897`), ข่าวรวม **13 บท**
- **Design constraint:** UI คงโทน Studio Dark Navy + 3D Perspective ตาม `doc.md` §1.2 และรองรับหน้าจอมือถือใน LINE LIFF WebView

## รอบใหม่ 2026-11-28 — Go Backend (LINE Phase 1)
- **2026-11-28 13:29 ✅ จุดค้างเสร็จ:** hub id ซ้ำแก้เป็น `root:val`, `root:cur` • `npm run export:data` → 3,080 คำ / 30 hubs / 13 ข่าว • `npm run build` ผ่าน • deploy Cloudflare Pages แล้ว `https://oxford-teleprompter.pages.dev` HTTP 200
- **Stage:** 2-PLAN (พักไว้ — ผู้ใช้สั่งทำเฉพาะจุดค้างก่อน) • Effort: HIGH • Lead: `ea4306bd-e335-40c9-b577-6eecf8e81848`
- Go 1.26.4 พร้อมใช้, ยังไม่มี `backend-go/`, `shared/*.json` มีแล้ว (export ล่าสุดยังเป็นยอดเก่า)
- แผน MVP: `backend-go/` ตาม LINE_OA_PLAN ส่วน 2A — `cmd/api/main.go`, `internal/config`, `internal/security/line_hmac.go`, `internal/handler/webhook_line.go` (กันซ้ำ webhookEventId), `internal/service/dictionary_service.go` (โหลด shared JSON ลง RAM), `internal/adapter/line/flex_builder.go`, `/healthz` + unit test HMAC/dictionary
- Dependency ใหม่: `github.com/line/line-bot-sdk-go/v8` (Apache-2.0) — รออนุมัติ
- Secret อยู่ใน `backend-go/.env` เท่านั้น (ไม่ commit, ไม่ใช้ `VITE_*`)

## Agent Roster & Task Ledger
| Agent | Role | Conversation ID | Task | Files (Lock) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Lead (รอบก่อน) | Lead Architect & Builder | `4d15a70a-4376-4ba3-8651-d8c45e97e240` | สร้างแอปครบ 4 ขั้นตอน | — | ✅ DONE |
| Lead (รอบนี้) | Lead Architect | `c808a1c3-adca-4103-b435-de158b5868b9` | Perf + Redesign UI + Phase 1 refactor + Phase 2–3 | `src/App.jsx`, `src/components/**`, `src/hooks/**`, `src/styles.css` | ✅ DONE |
| Builder-Data | Builder (flash) | `1b9e3a41-efdc-48d8-9b52-c91afc11d4c7` | ข่าวใหม่ 4 เรื่อง (B2 / IT / การเงิน / ท่องเที่ยว) + `therefore` + คำศัพท์ของข่าวใหม่ | `src/data/oxfordNewsData.js` | ✅ DONE |
| Builder-Vocab | Builder (flash) | `ea7a512a-c0b8-48ff-a8d5-cdc8bff2161a` | เพิ่มคำ Oxford 3000 ~400 คำ (Lead merge ภายหลัง) | `src/data/oxfordVocabExtra.js` (ใหม่) | ✅ DONE |
| QA-Content | QA Verifier (flash) | `2eb0e846-f5ae-4827-823f-5a0864173915` | ตรวจและแก้คำแปลไทย/IPA/คำอ่าน/ระดับ CEFR ของคำศัพท์และข่าวใหม่ (17 จุด) | `src/data/oxfordNewsData.js`, `src/data/oxfordVocabExtra.js` | ✅ DONE |
| LINE Phase 0 | Builder (Claude Code) | `2e6895b1-562a-40fe-95e5-1927e8a8141e` | Deep-link, LIFF client + fallback, export JSON, WebView diagnostics — รายละเอียด [PHASE0_WEBVIEW_TEST.md](file:///d:/english-teleprompter/docs/PHASE0_WEBVIEW_TEST.md) | `src/App.jsx`, `src/utils/deepLink.js`, `src/utils/liffClient.js`, `src/hooks/useLiff.js`, `src/components/WebViewDiagnostics.jsx`, `scripts/**`, `shared/**` | ✅ DONE (เหลือทดสอบบนมือถือใน LINE) • ⚠️ `rootBrainGraph.js` มี hub id ซ้ำ `root:fin`, `root:serv` • หลังเพิ่มข่าว ให้รัน `npm run export:data` ใหม่ |

## Plan
### Step 0 — Performance (ไม่เปลี่ยนฟีเจอร์)
- P1: `handleStageScroll` ยิง `setProgress` + `getBoundingClientRect` ทุกประโยคทุก scroll event → re-render App 1,554 บรรทัด ~60 ครั้ง/วินาทีระหว่างสไลด์ → throttle ด้วย rAF + setState เฉพาะเมื่อค่าเปลี่ยน
- P2: Tab 2–4 + Inspector re-render ตามทุก state ของ teleprompter → แยก component + `React.memo` / `useCallback`
- P3: Bundle JS 367 KB ก้อนเดียว → `React.lazy` + `Suspense` โหลดแท็บ Grammar / Quiz แยก chunk
- P4: Free API ไม่มี cache / abort → cache ผลค้นหาใน `Map` ระดับ module + `AbortController` ยกเลิก request เก่าเมื่อคลิกคำใหม่
### Step 1 — Phase 1
- แยก `src/App.jsx` → `src/components/` 5 ไฟล์ตาม `doc.md`: `TeleprompterStage.jsx`, `WordInspectorSidebar.jsx`, `PostReadingSummary.jsx`, `GrammarStructureLab.jsx`, `QuizTrainer.jsx` (App.jsx เหลือ state กลาง + nav)
- เพิ่ม `NEWS_STORIES`: ข่าว B2 1 เรื่อง + ข่าวเฉพาะทาง 3 เรื่อง (ไอที / การเงิน / ท่องเที่ยว) schema เดิมครบ (`en, th, phonetic, structure, wordPairs, quizQuestions`) + เพิ่มคำใหม่ลง `OXFORD_DICTIONARY`
### Step 2 — Phase 2
- SRS: ทวนซ้ำ 1 → 3 → 7 วัน เก็บ `nextReviewDate` ต่อคำใน `localStorage` (key ใหม่ ไม่แตะ key เดิม)
- กราฟสถิติรายสัปดาห์ (อ่าน/จำคำศัพท์) วาดด้วย SVG ล้วน ไม่เพิ่ม library
### Step 3 — Phase 3
- `webkitSpeechRecognition` อ่านออกเสียงตามสคริปต์ ไฮไลต์คำที่ออกเสียงถูกเป็นสีเขียวแบบเรียลไทม์ + fallback ข้อความเมื่อเบราว์เซอร์ไม่รองรับ
### Verify ทุกขั้น
- `npm run build` ผ่าน 0 error + เช็ก named exports ครบ 8 ตัวใน `oxfordNewsData.js`

## Blast Radius & Rollback
- ไม่มี git → สำรอง `src/`, `index.html`, `doc.md`, `CLAUDE.md` ไปที่ `C:/Users/65011/.gemini/antigravity/brain/c808a1c3-adca-4103-b435-de158b5868b9/scratch/backup-src-20261116/` ก่อนเริ่ม Stage 3
- localStorage key เดิม (`oxford_teleprompter_saved_words_v1`, `oxford_teleprompter_quiz_scores_v1`) คงเดิม ข้อมูลผู้ใช้ไม่หาย
- ไม่เพิ่ม dependency

## Shared Context & Handoff Notes
- โปรเจกต์จริง: `D:/english-teleprompter` (path `scratch/english-teleprompter` ในรอบก่อนเป็นตำแหน่งเก่า)
- โครงสร้างปัจจุบัน: `src/App.jsx` (state กลาง + nav 5 แท็บ) • `src/components/` 7 ไฟล์ • `src/hooks/` (useLocalStorage, useSRS, useStudyStats, useSpeechRecognition) • `src/utils/` (date, speech, dictionaryApi, quiz)
- ข้อมูล: `src/data/oxfordNewsData.js` (ข่าว 8 เรื่อง, connectors 9 คำ) + `src/data/oxfordVocabExtra.js` (400 คำ merge ท้ายไฟล์ data โดยไม่ทับคำเดิม) → รวม 776 คำ
- localStorage keys: `oxford_teleprompter_saved_words_v1`, `oxford_teleprompter_quiz_scores_v1` (เดิม) + `oxford_teleprompter_srs_v1`, `oxford_teleprompter_stats_v1` (ใหม่)
- ไฟล์ root `app.js`, `styles.css` = เวอร์ชันเก่าแบบ vanilla ไม่ถูก import โดย Vite → ไม่แตะ
- ✅ เติม `therefore` แล้ว (ผู้ใช้อนุมัติ 2026-11-16 01:37)

## Open Items (งานค้างสำหรับเอเจนท์ถัดไป)
| # | งาน | สถานะ |
| :--- | :--- | :--- |
| 1 | แก้ UI Bug ของ Dropdown เลือกข่าว (เปลี่ยน `<select>` เป็น Custom Dropdown พร้อมป้ายระดับสี A1–B2, แก้ปัญหาตัวหนังสือขาวบนพื้นขาวของ Windows native `<option>` และการล้นความกว้างใน `.topbar`) | ✅ DONE |
| 2 | อัปเดต `doc.md` §3 โครงสร้างไฟล์ + `CLAUDE.md` ให้ตรงโครงสร้างใหม่ | ✅ DONE |
| 3 | QA เนื้อหาที่ Builder (flash) เขียน: ข่าวใหม่ 4 เรื่อง + คำศัพท์ ~486 คำ (ตรวจและแก้แล้ว 17 จุด) | ✅ DONE |


## Retro (2026-11-16)
- Perf: scroll rAF-throttle + ref-based progress/speed, React.memo cards, lazy tabs, API cache+abort
- Refactor: src/components (Teleprompter, Inspector, Summary, Grammar, Quiz, ReviewDashboard, WeeklyStatsChart), hooks, utils
- UI ใหม่ทั้งหมด: src/styles.css (3-column shell + step rail)
- Data: dict 290 -> 776 (A1 333/A2 221/B1 154/B2 68), ข่าว 4 -> 8, connectors 9 (therefore)
- Phase 2: SRS 1-3-7 (useSRS) + weekly SVG chart; Phase 3: Speech shadowing (useSpeechRecognition)
- Backup: brain/c808.../scratch/backup-src-20261116

## Retro รอบ 2 — 3D Neural Root-Word Brain (Three.js)
- ติดตั้ง `three` และสร้าง `src/utils/rootBrainGraph.js` + `src/components/RootBrain3D.jsx` (โหลดแบบ `React.lazy` แยก chunk)
- บรรจุโหนดรวม **927 โหนด** (**23 แกนรากศัพท์หลัก** แบ่งสมองซีกซ้าย/ขวา + **904 คำศัพท์** ครบ 100% ของ `OXFORD_DICTIONARY` และตระกูลคำหลัก) เชื่อมด้วยเส้นใยประสาท **1,374 เส้น** พร้อมเม็ดแสง Synaptic Pulse วิ่งตามเส้น
- รองรับการค้นหาคำศัพท์ใดก็ได้ (ทั้งในคลังและนอกคลัง) โดยแยก Prefix + Root + Suffix อัตโนมัติ และดึงคำในตระกูลเดียวกันจาก Datamuse + Free Dictionary API + MyMemory Thai API มาสร้างโหนดเชื่อมเข้าสมอง 3D ทันที
