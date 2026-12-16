# แผนสถาปัตยกรรมและฟีเจอร์: LINE OA × Oxford 3D English Teleprompter & AI Tutor
**(React + Vite LIFF Frontend × Go Backend)**

เอกสารนี้รวบรวมแผนการนำระบบ **Oxford 3D News Teleprompter & Grammar Lab + 3D Neural Root-Word Brain** เข้าสู่ **LINE Official Account (LINE OA)** พร้อมต่อยอดเป็น **แชทบอทฝึกภาษาอังกฤษครบวงจร**

---

## 1. ภาพรวมสถาปัตยกรรม (System Architecture)

```mermaid
flowchart TD
    subgraph LINE["แอปพลิเคชัน LINE (ฝั่งผู้เรียน)"]
        Chat["ห้องแชท LINE OA<br/>(พิมพ์ศัพท์ / คุยกับ AI / ส่งเสียง / ทำควิซ)"]
        RichMenu["Rich Menu 6 ปุ่มลัด"]
        LIFF["LINE LIFF WebView<br/>(React + Vite + Three.js)"]
    end

    subgraph Backend["Go Backend Server (backend-go)"]
        Webhook["POST /webhook/line<br/>(ตรวจ x-line-signature & แยก Event)"]
        SyncAPI["REST API /api/v1/user/*<br/>(ซิงก์คำศัพท์ / SRS / สถิติ)"]
        DictEngine["In-Memory Oxford Dictionary<br/>(776+ คำ & 23 แกนรากศัพท์)"]
        AIService["AI Tutor & Speech Evaluator<br/>(เชื่อม Gemini API)"]
        Scheduler["SRS Cron Scheduler<br/>(แจ้งเตือนทวนศัพท์ 1-3-7 วัน)"]
    end

    subgraph Storage["Database & Shared Assets"]
        DB[("SQLite / PostgreSQL<br/>(Users, SavedWords, SRS, Scores)")]
        JSON["shared/oxford_dictionary.json<br/>(Export จาก oxfordNewsData.js)"]
    end

    Chat -->|HTTP POST Webhook| Webhook
    RichMenu -->|เปิดหน้าเว็บใน LINE| LIFF
    RichMenu -->|กดปุ่มคำสั่งแชท| Webhook
    LIFF -->|liff.getProfile + REST API| SyncAPI
    Webhook --> DictEngine
    Webhook --> AIService
    DictEngine --> JSON
    SyncAPI --> DB
    Webhook --> DB
    Scheduler -->|Push Flex Message| Chat
```

---

## 2. ฟีเจอร์ทั้งหมดที่ต้องมีในระบบ (Feature Checklist)

แบ่งออกเป็น **3 ส่วนหลัก** เพื่อให้การฝึกภาษาอังกฤษไร้รอยต่อระหว่าง "การคุยในแชท" กับ "การเปิดหน้าเว็บ 3D":

### ก. ฟีเจอร์ในห้องแชท LINE OA (จัดการโดย Go Webhook + Messaging API)
1. **Smart Dictionary & Root-Word Card (ค้นศัพท์และรากศัพท์ด่วนในแชท)**
   - **การทำงาน:** พิมพ์คำศัพท์ภาษาอังกฤษ 1 คำในแชท → Go ค้นในคลัง 776 คำ (หรือดึง Free Dictionary API หากอยู่นอกคลัง) แล้วตอบกลับเป็น **Flex Message Card** โทน Studio Dark Navy
   - **สิ่งที่แสดงบนการ์ด:** คำศัพท์, ระดับ CEFR (`A1`–`B2`), คำอ่าน IPA + คำอ่านไทย, คำแปลไทย, โครงสร้าง `Prefix + Root + Suffix`
   - **ปุ่มบนการ์ด:**
     - `⭐ เซฟเข้าคลัง SRS` (ยิง Postback Event ไปบันทึกใน DB ทันที)
     - `🧠 ดูแตกแขนงในสมอง 3D` (เปิดหน้า LIFF พุ่งไปที่โหนดคำนั้นใน [RootBrain3D.jsx](file:///d:/english-teleprompter/src/components/RootBrain3D.jsx) ทันทีผ่าน Query Parameter `?tab=brain&word=predict`)
2. **AI English Conversation & News Discussion (แชทบอทคุยฝึกภาษาอังกฤษ)**
   - **การทำงาน:** เลือกหัวข้อข่าวจาก 8 เรื่องใน [oxfordNewsData.js](file:///d:/english-teleprompter/src/data/oxfordNewsData.js) (เช่น ข่าวไอที, การเงิน, ท่องเที่ยว) แล้วพิมพ์โต้ตอบภาษาอังกฤษกับ AI
   - **การตรวจแก้ไวยากรณ์ (Grammar Feedback):** ทุกครั้งที่ผู้เรียนพิมพ์ประโยคภาษาอังกฤษ บอทจะตอบกลับ 2 ส่วน:
     1. ประโยคสนทนาตอบโต้ตามเนื้อข่าว
     2. กรอบแนะนำแกรมม่า (ถ้าพิมพ์ผิด จะชี้จุดแก้ให้ดูเข้าใจง่าย และแนะนำคำเชื่อมจากคลัง `CONNECTOR_GUIDES` เช่น `however`, `therefore`)
3. **Voice Shadowing in Chat (ส่งข้อความเสียงในแชทให้ AI ตรวจการออกเสียง)**
   - **การทำงาน:** แก้ข้อจำกัดกรณี WebView มือถือบางเครื่องไม่ยอมให้เปิดไมค์ใน LIFF โดยให้ผู้เรียนกดอัด **ข้อความเสียง (LINE Audio Message)** ในห้องแชท LINE
   - **การประมวลผล:** Go ดึงไฟล์เสียง (`GetMessageContent`) ส่งให้ Gemini Multimodal API ประเมินความถูกต้องของสำเนียง เทียบกับประโยคในข่าว แล้วส่งคะแนนความแม่นยำพร้อมคำที่ต้องแก้กลับเป็น Flex Message
4. **SRS Daily Push & In-Chat Quiz (ทวนศัพท์ 1-3-7 วันผ่านแชท)**
   - **การทำงาน:** Go Scheduler ตรวจคำศัพท์ที่ครบกำหนดทวน (`nextReviewDate <= today`) ตามลอจิกเดียวกับ [useSRS.js](file:///d:/english-teleprompter/src/hooks/useSRS.js)
   - **การโต้ตอบ:** ส่งการ์ดคำถาม 4 ตัวเลือก (Quick Reply หรือ Flex Button) เข้าแชท เมื่อผู้เรียนกดตอบ Go จะขยับขั้น SRS (`Stage 1 -> 3 วัน -> 7 วัน`) หรือรีเซ็ตถ้าตอบผิด

---

### ข. ฟีเจอร์บนหน้าเว็บ LINE LIFF (ต่อยอดจากโค้ด React + Vite ปัจจุบัน)
1. **ระบบล็อกอินอัตโนมัติด้วย LINE Profile (`@line/liff`)**
   - เปิดหน้าเว็บใน LINE ปุ๊บ ดึง `userId`, `displayName`, `pictureUrl` อัตโนมัติโดยไม่ต้องกรอกรหัสผ่าน
   - ถ้ารันนอก LINE (เปิดบนคอมพิวเตอร์ปกติ) ระบบจะ Fallback กลับไปใช้ `localStorage` เดิมใน [useLocalStorage.js](file:///d:/english-teleprompter/src/hooks/useLocalStorage.js) ได้ 100%
2. **Deep-Linking เปิดเฉพาะฟีเจอร์จากแชท LINE**
   - รองรับ URL parameter ใน [App.jsx](file:///d:/english-teleprompter/src/App.jsx):
     - `?tab=teleprompter&story=2` → เปิดหน้าอ่านข่าวเรื่องที่ระบุทันที
     - `?tab=brain&word=transport` → เปิดสมองรากศัพท์ 3D และซูมไปที่รากศัพท์ `-port-` ทันที
     - `?tab=grammar` → เปิดห้องแล็บโครงสร้างประโยค
     - `?tab=review` → เปิดหน้าสถิติรายสัปดาห์ ([WeeklyStatsChart.jsx](file:///d:/english-teleprompter/src/components/WeeklyStatsChart.jsx))
3. **ปุ่ม Share to LINE Chat (`liff.sendMessages`)**
   - เมื่ออ่านข่าวจบใน [PostReadingSummary.jsx](file:///d:/english-teleprompter/src/components/PostReadingSummary.jsx) หรือทำควิซจบใน [QuizTrainer.jsx](file:///d:/english-teleprompter/src/components/QuizTrainer.jsx) มีปุ่มกดส่งสรุปคะแนนและคำศัพท์ที่ได้วันนี้กลับเข้าห้องแชท LINE เพื่อบันทึกไว้ดูย้อนหลัง

---

### ค. การออกแบบ Rich Menu (เมนูถาวร 6 ช่องด้านล่างห้องแชท LINE)
| ช่องที่ 1 (บนซ้าย) | ช่องที่ 2 (บนกลาง) | ช่องที่ 3 (บนขวา) |
| :---: | :---: | :---: |
| **📺 อ่านข่าว 3D Teleprompter**<br/>(เปิด LIFF `?tab=teleprompter`) | **🧠 สมองรากศัพท์ 3D**<br/>(เปิด LIFF `?tab=brain`) | **🧩 โครงสร้างประโยค & แกรมม่า**<br/>(เปิด LIFF `?tab=grammar`) |
| **ช่องที่ 4 (ล่างซ้าย)** | **ช่องที่ 5 (ล่างกลาง)** | **ช่องที่ 6 (ล่างขวา)** |
| **💬 คุยฝึกภาษากับ AI**<br/>(สลับโหมดแชทเป็น AI Roleplay) | **🔁 ทวนศัพท์วันนี้ (SRS)**<br/>(สั่งบอทส่งการ์ดทวนศัพท์ในแชท) | **📊 สถิติ & คลังศัพท์ของฉัน**<br/>(เปิด LIFF `?tab=review`) |

---

## 3. สิ่งที่ต้องใส่และเตรียมในโปรเจกต์ ( Technical Components to Add )

### ส่วนที่ 1: ฝั่ง Frontend (React + Vite ในโฟลเดอร์เดิม)
- **Package ที่ต้องเพิ่ม:** `@line/liff`
- **ไฟล์ใหม่ที่ต้องสร้าง:**
  - `src/utils/liffClient.js` — จัดการ `liff.init()`, ดึง `userId`, เช็ก `liff.isInClient()`, และฟังก์ชันส่งการ์ดเข้าแชท
  - `src/hooks/useCloudSync.js` — ซิงก์ `savedWords`, `srs`, `stats`, `bestScores` ระหว่าง `localStorage` กับ Go Backend API
  - `scripts/exportDictionaryJson.mjs` — สคริปต์แปลงคลังคำศัพท์ 776 คำและข่าว 8 เรื่องจาก [oxfordNewsData.js](file:///d:/english-teleprompter/src/data/oxfordNewsData.js) + [oxfordVocabExtra.js](file:///d:/english-teleprompter/src/data/oxfordVocabExtra.js) ออกเป็น `shared/oxford_dictionary.json` ให้ Go ใช้งาน

### ส่วนที่ 2A: โครงสร้าง Go Backend ขั้นต่ำสำหรับ Phase 1–2 (MVP — สร้างก่อน)

เริ่มจากโครงสร้างเล็กที่สุดที่ใช้งานได้จริง แล้วค่อยเพิ่มโฟลเดอร์จากส่วนที่ 2B เมื่อเจอปัญหาจริงในเฟสนั้นๆ (ไม่สร้างไฟล์ว่างล่วงหน้า)

```text
backend-go/
├── go.mod
├── .env.example
├── cmd/api/main.go                 # Bootstrap + Graceful Shutdown (http.Server.Shutdown)
├── internal/
│   ├── config/config.go            # โหลด .env
│   ├── security/
│   │   ├── line_hmac.go            # ตรวจ x-line-signature (hmac.Equal)
│   │   └── liff_verifier.go        # ตรวจ LIFF ID Token กับ LINE (Phase 2)
│   ├── handler/
│   │   ├── webhook_line.go         # รับ Event + กันซ้ำด้วย webhookEventId (map + TTL ธรรมดา)
│   │   └── liff_sync.go            # REST sync (Phase 2)
│   ├── service/
│   │   ├── dictionary_service.go   # ค้นจาก map ใน RAM ที่โหลดจาก shared/oxford_dictionary.json
│   │   └── srs_service.go          # ลอจิก 1-3-7 วัน (Phase 2)
│   ├── repository/sqlite.go        # SQLite WAL mode (Phase 2)
│   └── adapter/line/
│       ├── client.go               # line-bot-sdk-go/v8
│       └── flex_builder.go         # สร้าง Flex Card
└── migrations/001_init_schema.up.sql
```

**กติกา MVP:**
- งานเบา (ค้นศัพท์ใน RAM) ตอบผ่าน `replyToken` ได้ทันที ยังไม่ต้องมี queue
- `GEMINI_API_KEY`, `LINE_CHANNEL_SECRET`, `LINE_CHANNEL_ACCESS_TOKEN` อยู่ฝั่ง Go เท่านั้น ห้ามใส่ตัวแปร `VITE_*` เพราะจะถูก bundle ไปฝั่ง browser (มีแค่ `VITE_LIFF_ID` ที่เปิดเผยได้)
- REST ทุกเส้นต้องเอา `userId` จาก LIFF ID Token ที่ verify แล้วเท่านั้น ห้ามเชื่อ `userId` ที่ client ส่งมาเอง
- ลอจิก SRS ต้องตรงกับ [useSRS.js](file:///d:/english-teleprompter/src/hooks/useSRS.js) ให้ทำชุด test vector ร่วม (`shared/srs_cases.json`: input stage/วันที่/ผลตอบ → stage/nextReviewDate ที่คาดหวัง) แล้วรันทดสอบทั้งฝั่ง JS และ Go
- การ sync ใช้ `updatedAt` ต่อคำ แบบ last-write-wins และ merge ข้อมูล localStorage เดิมขึ้น cloud ครั้งแรกโดยไม่ลบของเดิม

### ส่วนที่ 2B: โครงสร้างเป้าหมายเมื่อระบบโต (Target Architecture — เพิ่มทีละส่วนตามเฟส)

| โฟลเดอร์ | เพิ่มเมื่อ |
| :--- | :--- |
| `internal/queue/` | Phase 3 — งาน AI/ตรวจเสียงใช้เวลาเกินกว่าจะรอตอบใน webhook |
| `internal/cache/` (LRU + singleflight) | Phase 3 — เมื่อเริ่มเรียก API ภายนอก/AI บ่อย |
| `adapter/ai/`, `adapter/dictapi/` | Phase 3 |
| `internal/recursive/` | เมื่อต้องสร้างกราฟรากศัพท์ฝั่ง server (ตอนนี้ทำฝั่ง client ใน `rootBrainGraph.js` แล้ว) |
| `internal/telemetry/` | Phase 4 — มีผู้ใช้จริงและต้องวัด latency |
| `security/rate_limiter.go`, `pii_masker.go`, `input_sanitizer.go` | ก่อนเปิดใช้ AI (Phase 3) |
| `crypto_vault.go` | เมื่อเริ่มเก็บข้อมูลที่อ่อนไหวเกินกว่า userId/คำศัพท์ |

ออกแบบตามมาตรฐาน **High-Performance Go Architecture** โดยแก้คอขวดสำคัญของระบบ LINE OA + AI + Recursive Graph 6 จุด:
1. **Non-Blocking Webhook Queue (`internal/queue/`):** LINE บังคับให้ Webhook ตอบ `200 OK` ภายใน 1–2 วินาที แต่ AI (Gemini) และการตรวจไฟล์เสียงใช้เวลา 3–8 วินาที จึงต้องแยกชั้นรับ Event เข้า Buffered Channel / Worker Pool ทันที แล้วให้ Worker ประมวลผลและส่งคำตอบกลับพร้อม `Loading Animation` ของ LINE
2. **Multi-Tier Cache & Memoization (`internal/cache/`):** การวิ่ง Recursive แตกแขนงรากศัพท์และผลการแปลคำนอกคลังไม่ต้องคำนวณซ้ำ ใช้ **In-Memory LRU Cache + Singleflight (ป้องกัน Cache Stampede เวลามีคนค้นคำเดียวกันพร้อมกัน)**
3. **Concurrency Control ใน Recursive Engine (`errgroup` + `semaphore`):** เวลาแตกแขนงต้นไม้รากศัพท์หลายกิ่งพร้อมกัน ใช้ Goroutine แบบจำกัดโควตา (Bounded Parallelism) เพื่อความเร็วสูงสุดโดยไม่กิน RAM หรือโดน External API บล็อก
4. **Idempotency & Webhook Deduplication:** ป้องกัน LINE ยิง Webhook ซ้ำ (`webhookEventId`) ด้วย Deduplication Cache
5. **Observability & Profiling (`internal/telemetry/`):** มี Metrics จับเวลาการทำงานของแต่ละขั้น (Webhook Latency, Recursive Depth Time, AI Token Usage) และ `pprof` สำหรับเช็ก Memory/Goroutine Leak
6. **Graceful Shutdown:** รอให้ Worker ที่กำลังคุยกับ AI หรือบันทึกฐานข้อมูลทำงานค้างให้เสร็จก่อนปิดเซิร์ฟเวอร์ ข้อมูลไม่ตกหล่น

```text
d:/english-teleprompter/
├── docs/                                   # [1. Agent Coordination & Architecture Docs]
│   ├── AGENT_SYNC.md                       # กระดานสถานะกลางให้ AI Agent ทุกตัวซิงก์งาน/ล็อกไฟล์
│   ├── LINE_OA_PLAN.md                     # แผนสถาปัตยกรรม โครงสร้างโฟลเดอร์ และ Roadmap
│   ├── API_CONTRACT.md                     # สเปก REST API & Webhook Payload ระหว่าง React LIFF <-> Go
│   ├── SECURITY_PDPA_POLICY.md             # กติกาความปลอดภัย, Masking ข้อมูลผู้ใช้ และ Rate Limit
│   ├── PERFORMANCE_BENCHMARK.md            # เป้าหมาย Latency (Webhook < 50ms, Dict Lookup < 1ms, Recursive Tree < 15ms)
│   └── AGENT_WORKFLOWS.md                  # คู่มือให้ AI Agent เข้ามาอัปเดตคลังศัพท์/ข่าว/Prompt อัตโนมัติ
│
├── shared/                                 # [2. Shared Data ระหว่าง React กับ Go]
│   ├── oxford_dictionary.json              # คลังศัพท์ 776+ คำ + รากศัพท์ 23 แกน
│   └── news_stories.json                   # ข่าว 8 เรื่อง + โครงสร้างประโยค + คำเชื่อม 9 คำ
│
├── backend-go/                             # [3. Go Backend Service (High-Performance Architecture)]
│   ├── go.mod                              # module english-teleprompter/backend-go
│   ├── go.sum
│   ├── .env.example
│   ├── Makefile                            # make run, make test, make bench, make profile
│   │
│   ├── cmd/                                # [Entry Points]
│   │   ├── api/
│   │   │   └── main.go                     # Bootstrap ระบบ + Graceful Shutdown (รอ Worker Pool ปิดอย่างปลอดภัย)
│   │   └── worker/
│   │       └── main.go                     # Background Worker รัน SRS Batch Push & Agent Sync Tasks
│   │
│   ├── internal/                           # [Private Application Code]
│   │   ├── config/
│   │   │   └── config.go                   # โหลดและ Validate .env + ตั้งค่าขนาด Worker Pool / Cache Size / Timeout
│   │   │
│   │   ├── domain/                         # [Domain Models & Interfaces]
│   │   │   ├── user.go                     # Struct: User, ChatMode, MaskedProfile
│   │   │   ├── vocabulary.go               # Struct: WordEntry, RootTreeNode (โครงสร้างต้นไม้รากศัพท์)
│   │   │   ├── story.go                    # Struct: NewsStory, Sentence, GrammarStructure
│   │   │   ├── agent_task.go               # Struct: RecursiveTask, StepResult, MaxDepthGuard
│   │   │   └── errors.go                   # Custom Domain Errors
│   │   │
│   │   ├── cache/                          # [High-Speed Caching & Stampede Protection Layer]
│   │   │   ├── lru_cache.go                # Thread-safe In-Memory LRU Cache (เก็บผลลัพธ์คำศัพท์นอกคลัง & ต้นไม้รากศัพท์)
│   │   │   ├── singleflight.go             # รวม Request ที่ค้นหาคำเดียวกันพร้อมกันให้ยิง API/คำนวณแค่ครั้งเดียว
│   │   │   └── idempotency.go              # เก็บ LINE webhookEventId (TTL 5 นาที) ป้องกันการประมวลผลข้อความซ้ำ
│   │   │
│   │   ├── queue/                          # [Async Event Queue & Worker Pool — แก้คอขวด Webhook Timeout]
│   │   │   ├── dispatcher.go               # รับ Event จาก LINE Webhook เข้า Buffered Channel แล้วคืน 200 OK ทันที (< 10ms)
│   │   │   ├── worker_pool.go              # Fixed Worker Goroutines ดึงงาน AI / ตรวจเสียงพูดไปทำแบบขนานโดยไม่ท่วมเซิร์ฟเวอร์
│   │   │   └── dead_letter.go              # เก็บงานที่ล้มเหลว (เช่น AI Timeout) เพื่อ Retry หรือแจ้งเตือนผู้ใช้สุภาพ
│   │   │
│   │   ├── security/                       # [Security, Auth & PDPA Protection Layer]
│   │   │   ├── line_hmac.go                # ตรวจลายเซ็น HMAC-SHA256 (x-line-signature) แบบ Constant-Time
│   │   │   ├── liff_verifier.go            # ตรวจ LIFF ID Token พร้อม Cache ผล Verify ชั่วคราวลดการยิง LINE OAuth ซ้ำ
│   │   │   ├── rate_limiter.go             # Sharded Token Bucket Rate Limit ต่อ userId/IP (ลด Lock Contention)
│   │   │   ├── pii_masker.go               # Zero-allocation Masking สำหรับ LINE userId ก่อนลง Log (PDPA)
│   │   │   ├── input_sanitizer.go          # กรอง Prompt Injection, XSS, และจำกัดขนาด Payload
│   │   │   └── crypto_vault.go             # เข้ารหัส AES-GCM สำหรับข้อมูลสำคัญในฐานข้อมูล
│   │   │
│   │   ├── recursive/                      # [Recursive Processing Engine — Memoized & Bounded Parallelism]
│   │   │   ├── root_tree_expander.go       # แตกแขนงรากศัพท์แบบ Recursive + Memoization (ดึงกิ่งที่เคยคำนวณแล้วจาก Cache ทันที)
│   │   │   ├── parallel_walker.go          # วิ่งสำรวจกราฟรากศัพท์หลายกิ่งพร้อมกันด้วย errgroup + Semaphore จำกัดจำนวน Goroutine
│   │   │   ├── grammar_ast_parser.go       # แยกโครงสร้างประโยคซ้อน (Main -> Subordinate Clause) แบบ Recursive
│   │   │   ├── agent_loop.go               # Recursive AI Agent Loop (Plan -> Critique -> Refine) พร้อม Token Budget Guard
│   │   │   └── guard.go                    # ป้องกัน Infinite Recursion (MaxDepth, Bitset/Map Visited, Context Deadline)
│   │   │
│   │   ├── telemetry/                      # [Performance Monitoring & Observability]
│   │   │   ├── metrics.go                  # เก็บสถิติ Latency, Cache Hit Ratio, ขนาดคิว Worker, และจำนวน AI Tokens
│   │   │   ├── tracer.go                   # จับเวลาแต่ละชั้นของ Recursive Call (รู้ทันทีว่าช้าที่ชั้นไหน)
│   │   │   └── pprof_debug.go              # Endpoint พิเศษ (เฉพาะ Local/Admin) สำหรับส่อง CPU & Memory Allocation
│   │   │
│   │   ├── handler/                        # [Transport / HTTP Delivery Layer]
│   │   │   ├── http/
│   │   │   │   ├── router.go               # ผูก Route + Middleware Stack
│   │   │   │   ├── webhook_line.go         # รับ LINE Webhook -> เช็ก Idempotency -> ส่งเข้า queue/dispatcher.go
│   │   │   │   ├── liff_sync.go            # REST API ซิงก์ข้อมูลกับหน้าเว็บ React LIFF (รองรับ Delta Sync ส่งเฉพาะคำที่เปลี่ยน)
│   │   │   │   ├── brain_tree_api.go       # REST API ดึงกราฟรากศัพท์แบบ Recursive Tree (รองรับ ETag / Gzip Compression)
│   │   │   │   └── agent_admin_api.go      # Internal Endpoint สำหรับ AI Agent อัปเดตคลังคำศัพท์แบบ Hot-Reload ไม่ต้องดับเซิร์ฟเวอร์
│   │   │   └── middleware/
│   │   │       ├── security_headers.go     # ตั้งค่า HSTS, CSP, X-Content-Type-Options, Strict CORS
│   │   │       ├── compress.go             # บีบอัด Gzip สำหรับ JSON กราฟสมอง 3D ขนาดใหญ่
│   │   │       ├── auth_guard.go           # บังคับตรวจลายเซ็น LINE หรือ LIFF Token ทุก Request
│   │   │       └── recovery_audit.go       # Panic Recovery + Audit Trail Log
│   │   │
│   │   ├── service/                        # [Business Logic Layer]
│   │   │   ├── chatbot_service.go          # คุม Flow แชทบอท (งานเบาตอบทันที via ReplyToken / งาน AI ส่งเข้า Worker Queue + แสดง Loading)
│   │   │   ├── dictionary_service.go       # ค้นศัพท์ (Cache -> In-Memory Radix/Map -> Recursive Expander)
│   │   │   ├── tutor_service.go            # ฝึกสนทนาตามข่าว 8 เรื่อง + เรียก recursive/agent_loop.go
│   │   │   ├── srs_service.go              # คำนวณรอบทวน 1 -> 3 -> 7 วัน
│   │   │   └── user_sync_service.go        # ซิงก์ความก้าวหน้าผู้เรียนแบบ Batch Upsert
│   │   │
│   │   ├── repository/                     # [Data Access Layer]
│   │   │   ├── db_pool.go                  # ตั้งค่า Connection Pool & Prepared Statements (SQLite WAL Mode / Postgres pgxpool)
│   │   │   ├── user_repo.go                # CRUD ข้อมูลผู้ใช้
│   │   │   ├── srs_repo.go                 # Batch Insert/Update คำศัพท์ที่เซฟและตารางทวนซ้ำ
│   │   │   ├── stats_repo.go               # CRUD สถิติการเรียนและคะแนนควิซ
│   │   │   ├── audit_repo.go               # บันทึก Audit Log แบบ Async Batch Write
│   │   │   └── oxford_memory_repo.go       # โหลด shared/oxford_dictionary.json สร้าง Pre-indexed Prefix/Root Graph ใน RAM ตั้งแต่วินาทีแรกที่เปิดเครื่อง
│   │   │
│   │   └── adapter/                        # [External API Adapters]
│   │       ├── line/
│   │       │   ├── client.go               # line-bot-sdk-go/v8 + ShowLoadingAnimation API (แสดงจุดกระพริบในแชทระหว่างรอ AI)
│   │       │   ├── flex_builder.go         # สร้างการ์ด Flex Message พร้อม `sync.Pool` ลดการจองหน่วยความจำซ้ำ
│   │       │   └── richmenu.go             # จัดการ Rich Menu 6 ปุ่ม
│   │       ├── ai/
│   │       │   ├── gemini_client.go        # เชื่อม Gemini API พร้อม HTTP Connection Keep-Alive & Circuit Breaker
│   │       │   └── prompts.go              # System Prompts กระชับ ประหยัด Token
│   │       └── dictapi/
│   │           └── external_dict.go        # ดึงคำนอกคลังควบคู่กับ singleflight.go
│   │
│   ├── pkg/                                # [Shared Safe Utilities]
│   │   ├── httpx/                          # Pooled HTTP Client
│   │   └── timeutil/                       # จัดการเวลา Timezone (Asia/Bangkok)
│   │
│   └── migrations/                         # [Database Schema & Indexes]
│       ├── 001_init_schema.up.sql          # สร้างตารางพร้อม Composite Index สำหรับคิวรี SRS (`user_id, next_review_date`)
│       └── 001_init_schema.down.sql
```

### ส่วนที่ 3: ตารางฐานข้อมูล (Database Schema)
1. **`users`**: `line_user_id (PK)`, `display_name`, `chat_mode (dictionary | roleplay | quiz)`, `active_story_id`, `created_at`
2. **`user_saved_words`**: `line_user_id`, `word`, `stage (0-3)`, `next_review_date`, `last_reviewed_at`
3. **`user_study_stats`**: `line_user_id`, `study_date`, `stories_read`, `words_saved`, `quizzes_taken`, `best_scores_json`

### ส่วนที่ 4: การตั้งค่าบน LINE Developers Console & `.env`
- สร้าง **Messaging API Channel** (ได้ `LINE_CHANNEL_SECRET` และ `LINE_CHANNEL_ACCESS_TOKEN`)
- สร้าง **LINE Login Channel** ภายใต้ Provider เดียวกัน แล้วสร้าง **LIFF App** ใน Login Channel นั้น (LIFF เพิ่มใน Messaging API Channel ไม่ได้) (ตั้งขนาดเป็น `Full` เพื่อแสดงผล 3D Teleprompter และสมอง 3D เต็มจอ ได้ค่า `VITE_LIFF_ID`)
- ตั้งค่าไฟล์ `.env`:
  ```env
  LINE_CHANNEL_SECRET=your_channel_secret
  LINE_CHANNEL_ACCESS_TOKEN=your_channel_access_token
  VITE_LIFF_ID=1234567890-xxxxxxxx
  GEMINI_API_KEY=your_gemini_api_key
  PORT=8080
  ```

---

## 4. เทคนิคเพิ่มประสิทธิภาพระดับ Production & การขยายระบบ (Advanced Performance & Scalability Roadmap)

แบ่งระดับเทคนิคออกเป็น **2 ระยะ** เพื่อไม่ให้ระบบซับซ้อนเกินไปในวันแรก (Avoid Over-Engineering) แต่รองรับการขยายตัวสู่นักเรียนหลักแสนคนได้ทันทีเมื่อพร้อม:

### ระยะที่ 1: เทคนิคที่ใส่ใน Go Modular Monolith ทันที (ทำในโปรเจกต์เดียว เร็วและคุ้มที่สุด)
1. **`Trie / Radix Tree` + `Levenshtein Fuzzy Match` (`internal/dictionary/`):**
   - เก็บคลังศัพท์ 776 คำและรากศัพท์ 23 แกนเป็นโครงสร้างต้นไม้ตัวอักษรใน RAM ค้นคำศัพท์และเดาคำที่ผู้เรียนพิมพ์สะกดผิดในแชท LINE ได้ใน `< 0.05ms` โดยไม่ต้องเรียก AI
2. **`Goroutine Worker Pool` + `Buffered Channel` (`internal/queue/`):**
   - รับ LINE Webhook แล้วคืน `200 OK` ทันที (`< 10ms`) พร้อมแสดง `ShowLoadingAnimation` ในแชท แล้วให้ Goroutine Worker จำนวนคงที่ (เช่น 20–50 ตัว) ทยอยส่งข้อความ/เสียงไปประมวลผลกับ AI
3. **`Recursive Guard` + `Bounded Parallel Walker` (`internal/recursive/`):**
   - แตกแขนงกราฟรากศัพท์หลายชั้นแบบขนานด้วย `errgroup` + `Semaphore` พร้อมตัวล็อก `MaxDepth` และ `Visited Bitset` ป้องกัน Infinite Recursion
4. **`Singleflight` + `In-Memory LRU Cache` + `Semantic Prompt Cache` (`internal/cache/`):**
   - รวมคำถามซ้ำที่ยิงเข้ามาพร้อมกันให้ประมวลผลแค่ครั้งเดียว (`Singleflight`) และจำผลตรวจแกรมม่าของประโยคยอดฮิตตามข่าว 8 เรื่อง ลดค่าใช้จ่าย AI Token ลงเกิน 60%
5. **`Circuit Breaker` + `Local Grammar Fallback` (`internal/adapter/ai/`):**
   - หาก Gemini API หรือ Dictionary API ภายนอกตอบช้า/ล่มเกิน 3 ครั้งติดกัน ระบบจะสับสวิตช์ตัดไปใช้ตัวตรวจโครงสร้างประโยคในเครื่อง (`grammar_ast_parser.go`) ทันที ไม่ปล่อยให้แชทบอทค้าง
6. **`Write-Behind Batch Upsert` (`internal/repository/`):**
   - รวบยอดการกดเซฟศัพท์และอัปเดตคะแนนจากผู้เรียนหลายคนไปเขียนลงฐานข้อมูลพร้อมกันเป็น Batch Transaction ทุก 1–2 วินาที ลดภาระ Disk I/O

### ระยะที่ 2: เทคนิคขยายระบบเมื่อผู้ใช้งานเติบโตระดับหมื่น-แสนคน (Scale-Out Architecture)
1. **จาก Modular Monolith สู่ Microservices (แยกเฉพาะส่วนที่กินทรัพยากรหนัก):**
   - โครงสร้าง `internal/` ที่เราแยก `service` และ `adapter` ไว้แล้ว สามารถดึงแยกออกเป็น 3 เซอร์วิสอิสระได้ทันทีเมื่อโหลดสูง:
     - **`line-gateway-service`:** รับ Webhook, ตรวจ `x-line-signature`, และตอบคำศัพท์ด่วนจาก RAM (ต้องเร็วระดับมิลลิวินาที)
     - **`ai-speech-tutor-service`:** ประมวลผลเสียงพูดและรัน Recursive AI Agent Loop (กิน CPU/Network สูง ขยายจำนวนเครื่องแยกต่างหากได้)
     - **`srs-scheduler-service`:** รัน Cron Job ส่งการ์ดแจ้งเตือนทวนศัพท์ 1-3-7 วันแบบ Batch
2. **Distributed Message Queue (`Redis Streams` หรือ `NATS JetStream`):**
   - เปลี่ยนจาก `Buffered Channel` ในเครื่องเดียว เป็นคิวกลางบน Redis/NATS เพื่อกระจายงานให้ Go Server หลายเครื่องช่วยกันตรวจการบ้านโดยงานไม่หายแม้เซิร์ฟเวอร์เครื่องใดเครื่องหนึ่งดับ
3. **OpenTelemetry Distributed Tracing (`internal/telemetry/`):**
   - ติดตั้ง `OpenTelemetry (OTel)` ผูก `TraceID` ไปกับทุกข้อความตั้งแต่ `LINE Webhook -> Queue -> Recursive Engine -> Gemini API -> Database` ทำให้มองเห็นบนกราฟ (เช่น Jaeger / Grafana Tempo) ได้เลยว่าข้อความของนักเรียนคนนี้ไปเสียเวลาอยู่ที่ขั้นไหนกี่มิลลิวินาที
4. **Edge CDN & `THREE.InstancedMesh` สำหรับหน้าเว็บ 3D LIFF:**
   - ฝากไฟล์หน้าเว็บ React + โมเดลสมอง 3D ไว้บน Cloudflare CDN และใช้ `InstancedMesh` วาดโหนดคำศัพท์ 927 ลูกในการ์ดจอมือถือด้วย 1 Draw Call

---

## 5. ลำดับเฟสการพัฒนาที่แนะนำ (Implementation Roadmap)

- **Phase 0 (เตรียมฝั่ง React — ไม่ต้องมี backend, ทดสอบบนเบราว์เซอร์ปกติได้):** ✅ โค้ดเสร็จ 2026-11-21 เหลือทดสอบบนมือถือจริงใน LINE — ดูผลและขั้นตอนที่ [PHASE0_WEBVIEW_TEST.md](file:///d:/english-teleprompter/docs/PHASE0_WEBVIEW_TEST.md)
  - Deep-link `?tab=&story=&word=` ใน [App.jsx](file:///d:/english-teleprompter/src/App.jsx) (มีประโยชน์ทันทีแม้ยังไม่มี LINE)
  - `scripts/exportDictionaryJson.mjs` export ออกเป็น `shared/oxford_dictionary.json` + `shared/news_stories.json`
  - `src/utils/liffClient.js` ที่ถ้าไม่มี `VITE_LIFF_ID` หรือ init ไม่สำเร็จ จะทำงานแบบ localStorage เดิม 100%
  - ทดสอบ WebView มือถือ: ประสิทธิภาพ Three.js และการขอสิทธิ์ไมค์ (`webkitSpeechRecognition`) ใน LINE ซึ่งเป็นตัวตัดสินว่าต้องใช้ Voice Shadowing ผ่านแชทหรือไม่
  - **Done:** `npm run build` ผ่าน, deep-link ทุกแบบเปิดถูกแท็บ, ข้อมูล localStorage เดิมไม่หาย
- **Phase 1 (เข้า LINE LIFF + ค้นศัพท์ในแชท):**
  Go Webhook (HMAC + กันซ้ำ) รับคำศัพท์แล้วตอบ Flex Card จากคลังใน RAM, Rich Menu เปิด LIFF ด้วย deep-link (ยังไม่มีปุ่ม `⭐ เซฟเข้าคลัง` เพราะยังไม่มี DB)
  - **Done:** พิมพ์คำในคลังแล้วได้การ์ด, คำนอกคลังตอบข้อความแนะนำสุภาพ, ปุ่มบนการ์ดเปิด LIFF ถูกคำ
- **Phase 2 (DB + ซิงก์ + SRS ในแชท):**
  SQLite, LIFF ID Token verify, `useCloudSync.js`, ปุ่มเซฟจากการ์ด, ควิซทวนศัพท์
  - ส่งแจ้งเตือนทวนศัพท์แบบ **วันละ 1 ข้อความรวม** ต่อผู้ใช้ เพราะ push message ของ LINE OA มีโควตารายเดือน (เช็คแพ็กเกจปัจจุบันก่อน)
  - **Done:** test vector SRS ผ่านทั้ง JS และ Go, เซฟคำในแชทแล้วเห็นในเว็บ (และกลับกัน)
- **Phase 3 (AI Roleplay & ตรวจเสียงพูด):**
  เพิ่ม queue + Loading Animation, cache, rate limit, input sanitizer แล้วเชื่อม Gemini API ตามส่วนที่ 2B
  - ตั้งเพดาน token/ข้อความต่อผู้ใช้ต่อวันก่อนเปิดใช้ เพื่อคุมค่าใช้จ่าย
- **Phase 4 (Scale):** ทำตามหัวข้อ 4 ระยะที่ 2 เมื่อมีตัวเลขโหลดจริงยืนยันว่าต้องใช้
