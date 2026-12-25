# Master Specification & Architecture Plan: Oxford 3000 3D News Teleprompter & English Learning Platform (`doc.md`)

> **วัตถุประสงค์ของเอกสารนี้:** เอกสารฉบับสมบูรณ์ที่รวบรวมความต้องการ (Requirements), ลำดับการทำงาน (User Flow), สถาปัตยกรรมระบบ (React Architecture), โครงสร้างข้อมูล (Data Schema), กฎไวยากรณ์/รากศัพท์ และแผนพัฒนาต่อยอดทั้งหมดที่ได้ออกแบบร่วมกับผู้ใช้ เพื่อให้ **Claude** หรือ AI Agent ตัวถัดไปสามารถอ่านและพัฒนาต่อยอดได้ทันทีโดยไม่ตกหล่นแม้แต่จุดเดียว

---

## 1. โจทย์และความต้องการทั้งหมดของผู้ใช้ (Complete User Requirements)

1. **รูปแบบการฝึกอ่าน (News Teleprompter Style):**
   - ไม่ใช่บทสนทนาทั่วไป แต่เป็นรูปแบบ **เหมือนอ่านสคริปต์ข่าว (News Broadcast Teleprompter)**
   - ข้อความไหลสไลด์จาก **ล่างขึ้นบน (Bottom-to-Top Smooth Auto-Scroll)**
   - ปรับความเร็วสไลด์ได้ละเอียด (`0.3x – 2.5x`) และปรับขนาดตัวอักษรได้ (`22px – 42px`)
   - เริ่มต้นจากคำศัพท์และประโยคที่ **ง่ายที่สุดก่อน (A1)** แล้วค่อยไต่ระดับความยากขึ้น (`A1 → A1/A2 → A2 → B1 → B2`)
2. **UI & ประสบการณ์ใช้งาน (Simple, Intuitive + 3D Perspective):**
   - เน้น **ใช้งานง่าย ไม่ซับซ้อน** โทนสีมืดแบบห้องส่งข่าว (**Studio Dark Navy `#090d16` – `#172554`**) ช่วยถนอมสายตาเวลาจ้องตัวอักษรที่เคลื่อนที่
   - มีมิติ **3D Perspective**: การ์ดประโยคที่อยู่ในจุดโฟกัสสายตา (Focus Zone ตรงกลางจอ) จะนูนเด่นขึ้นมา (`rotateX(0deg) translateZ(14px) scale(1.02)`) ส่วนประโยคที่ยังมาไม่ถึงและประโยคที่ผ่านไปแล้วจะเอียงทำมุม (`rotateX(±8deg)`) เหมือนกระบอก Teleprompter 3 มิติ
3. **ระบบคลิกคำศัพท์เพื่อหยุดและเจาะลึก (`Interactive Word Inspector`):**
   - ทุกคำในสคริปต์คลิกได้ทันที เมื่อคลิกระบบต้อง **หยุดสไลด์อัตโนมัติ (Auto-Pause)**
   - แสดงข้อมูลครบ 4 มิติของคำนั้น:
     1. **แปลว่าอะไร:** ความหมายภาษาไทยที่ตรงบริบท + ชนิดของคำ (`Part of Speech`)
     2. **อ่านว่าอะไร:** คำอ่านเขียนเป็นภาษาไทย (Thai Phonetics เช่น `มอร์-นิง`) + สัญลักษณ์สัทศาสตร์สากล (`IPA` เช่น `/ˈmɔː.nɪŋ/`) + ปุ่มกดฟังเสียงอ่านจริง (`Web Speech API` & MP3 Audio)
     3. **สะกดยังไง:** แยกตัวอักษรทีละตัว (`M-O-R-N-I-N-G`) พร้อมปุ่มกดฟังเสียงสะกดทีละตัวอักษร
     4. **ผันรูปอย่างไร / เชื่อมอย่างไร:** หากเป็นคำกริยาให้แสดง **กริยา 3 ช่อง (`V.1 - V.2 - V.3 - V.ing`)** หากเป็นคำเชื่อมให้แสดงสูตรการวางเชื่อมประโยค
4. **ระบบคำแปลภาษาไทย 2 รูปแบบ (`Post-Reading Translation & Word-by-Word Comparison`):**
   - **แปลไทยหลังอ่านเสร็จ:** ซ่อนคำแปลทั้งประโยคไว้ระหว่างสไลด์เพื่อให้ฝึกอ่านภาษาอังกฤษเพียวๆ ก่อน แล้วแสดงเฉลยคำแปลไทยครบทุกประโยคหลังจากอ่านจบ (หรือกดสลับเปิดดูทันทีได้)
   - **คำไทยเทียบรายคำ (`WordPairs`):** มีชิปเทียบคำศัพท์อังกฤษ–คำอ่านไทย–คำแปลไทยแบบคำต่อคำในแต่ละประโยค
5. **แหล่งข้อมูลคำศัพท์ & การเชื่อมต่อ Free API (`Oxford 3000 + Free Dictionary API`):**
   - อิงคลังคำศัพท์หลักจากมาตรฐาน **Oxford 3000 (CEFR A1–B2)** และเพิ่มคำระดับ **C1** สำหรับเนื้อหาขั้นสูง
   - เชื่อมต่อ **Free Dictionary API (`https://api.dictionaryapi.dev/api/v2/entries/en/<word>`)** คู่กับ **MyMemory Free Translation API (`https://api.mymemory.translated.net/get?q=<word>&langpair=en|th`)** เพื่อให้ค้นหาหรือคลิกคำศัพท์ใดก็ได้โดยไม่ต้องเสียค่าสมัคร API Key
6. **ระบบสอนโครงสร้างประโยค (Sentence Structure), กริยา 3 ช่อง และคำเชื่อม (Connectors):**
   - **Tenses & Structure:** อธิบายโครงสร้างประโยคโดยเฉพาะ **Present Continuous (`S + is/am/are + V.ing`)**, **Past Continuous (`S + was/were + V.ing`)**, **Present Simple (`S + V.1`)**, และ **Past Simple (`S + V.2`)** พร้อมผ่าโครงสร้างให้ดูในทุกประโยคข่าว
   - **กริยา 3 ช่อง (`Irregular & Core Verbs V.1 - V.2 - V.3`):** จัดหมวดหมู่ตามรูปแบบการผันเสียง (`A-B-A`, `i-a-u`, `A-B-B`, ลงท้าย `-en`, `ow-ew-own`) เพื่อให้คนที่ลืมไปแล้วกลับมาจำได้ง่ายที่สุด
   - **คำเชื่อมประโยค (`Connectors & Conjunctions`):** ฝึกใช้คำเชื่อมสำหรับต่อประโยค (`and`, `but`, `because`, `so`, `while`, `when`, `although`, `however`, `therefore`) พร้อมสูตรว่าคำไหนตามด้วยสาเหตุ คำไหนตามด้วยผลลัพธ์ และคำไหนใช้คู่กับ Continuous Tense
7. **ระบบแยกหมวดหมู่รากศัพท์ (`Prefixes & Suffixes / Word Families`):**
   - แยกหมวดหมู่ปัจจัยท้ายคำ (`Suffix`) และคำเติมหน้า (`Prefix`) เพื่อให้จำรากศัพท์ 1 คำแล้วขยายคลังศัพท์ได้หลายเท่า:
     - **หมวด 1 Suffix สร้างคำนาม:** `-ability / -ibility` (ความสามารถที่จะ...), `-tion / -sion` (การ...), `-ment` (ผลของการ...), `-ness` (ความ...), `-er / -or / -ist` (ผู้กระทำ/อาชีพ)
     - **หมวด 2 Suffix สร้างคำคุณศัพท์:** `-able / -ible` (ที่สามารถ...ได้), `-ful` (เต็มไปด้วย...), `-less` (ไร้/ปราศจาก...), `-ous / -al / -ive` (ที่มีคุณสมบัติ...)
     - **หมวด 3 Suffix สร้างกริยาวิเศษณ์ & กริยา:** `-ly` (อย่าง...), `-ize / -ify / -en` (ทำให้กลายเป็น...)
     - **หมวด 4 Prefix คำเติมหน้า:** `un- / in- / im- / dis-` (ไม่/ตรงกันข้าม), `re-` (ทำซ้ำอีกครั้ง), `pre- / post- / over-` (ก่อน / หลัง / มากเกินไป)
8. **ระบบช่วยจำคำศัพท์แบบ Question (`English-First Active Recall Quiz`):**
   - **กฎสำคัญของโหมด Question:** ต้องแสดง **คำศัพท์ภาษาอังกฤษขึ้นมาตรงๆ ก่อน** เพื่อให้ผู้ใช้อ่านออกเสียงด้วยตัวเอง แล้วให้กดเลือก **คำแปลภาษาไทยที่ถูกต้อง** จากตัวเลือก (4 ตัวเลือก)
   - ตัวเลือกหลอกต้องเป็นคำชนิดเดียวกันและระดับใกล้กับคำตอบ และห้ามมีความหมายซ้ำกับคำตอบ ตอบแล้วเปลี่ยนคำตอบไม่ได้จนกว่าจะกดทำใหม่ ซึ่งจะสุ่มคำชุดใหม่
   - มีโหมด **ข้อสอบจากเนื้อข่าว** ข่าวละ 5 ข้อ (ความหมาย, สะกดคำ, เติมคำในช่องว่าง, ความหมายในบริบท) จาก `quizQuestions` ของแต่ละข่าว คะแนนสูงสุดเก็บใน `oxford_teleprompter_quiz_scores_v1` ด้วย key `<storyId>:exam` แยกจากคะแนนคำศัพท์
   - มีโหมด **Question ทดสอบรากศัพท์ Suffix / Prefix** (ผ่าคำให้ดู เช่น `use + -ability` แล้วให้เลือกคำแปลไทย)
   - มีโหมด **การ์ดคำศัพท์ 3D พลิกหน้า-หลัง (`3D Flip Flashcard`)** และโหมด **ฝึกพิมพ์สะกดคำ (`Spelling Question`)**
9. **ระบบบันทึกคำศัพท์ส่วนตัว & เป้าหมายรายวัน (`Personal Vocab Bank in localStorage`):**
   - เก็บข้อมูลคำศัพท์ที่กดบันทึกและคะแนนสูงสุดไว้ใน **`localStorage` ของเบราว์เซอร์ภายในเว็บแอปโดยตรง** (ไม่หายเมื่อรีเฟรชหรือปิดเบราว์เซอร์)
   - มีแถบติดตาม **เป้าหมายการท่องศัพท์วันละ 5–7 คำหลัก (Daily 7-Word Goal)**
10. **ห้องฝึกแต่งประโยค ฟังเขียน และพูด (`?tab=practice`):**
   - **5 โหมด:** เรียงประโยค, ฟังแล้วเขียน (Dictation), แปลไทยเป็นอังกฤษ, ไวยากรณ์และวลี (B1–C1) และพูดอิสระตามหัวข้อ เลือกระดับได้ A1–C1
   - รอบละ 8 ข้อ ข้อที่ตอบผิดจะวนกลับมาท้ายรอบ (ไม่เกิน 3 ครั้งต่อข้อ) คะแนนนับเฉพาะข้อที่ถูกตั้งแต่ครั้งแรก
   - โหมดแปลไทยเป็นอังกฤษให้ผู้เรียนตัดสินเองเมื่อเขียนไม่ตรงประโยคต้นแบบ เพราะประโยคที่ถูกมีได้หลายแบบ ส่วนโหมดพูดอิสระนับจำนวนคำ คำไม่ซ้ำ และคำเชื่อมเท่านั้น ยังไม่ตรวจไวยากรณ์
   - คะแนนสูงสุดเก็บใน `oxford_teleprompter_quiz_scores_v1` ด้วย key `practice:<mode>:<level>` และจำนวนข้อที่ฝึกเก็บเป็น `practiceDone` ใน `oxford_teleprompter_stats_v1`
11. **เนื้อหาขั้นสูง B2–C1:**
   - Grammar Lab มีแท็บ **ไวยากรณ์ขั้นสูง** 12 หัวข้อ (สูตร, ใช้เมื่อไหร่, จุดที่พลาดบ่อย, ตัวอย่าง, แบบฝึก) และแท็บ **Phrasal Verbs / Collocations / Idioms** 60 วลี
   - เรื่องสั้น B2 และ C1 รวม 6 เรื่อง และข่าว C1 จำนวน 2 เรื่องพร้อมข้อสอบ

---

## 2. ลำดับขั้นตอนการทำงานของเว็บแอป (Sequential 4-Tab Architecture)

เพื่อให้การเรียนรู้มีประสิทธิภาพสูงสุดและไม่ข้ามขั้นตอน แอปแบ่งออกเป็น 4 แท็บเรียงตามลำดับ:

```mermaid
flowchart LR
  T1["ขั้นที่ 1: 📺 อ่านข่าวสไลด์ 3D\n(Teleprompter + คลิกคำดูคำแปล/สะกด)"] --> T2["ขั้นที่ 2: 📖 เฉลยแปลไทยหลังอ่านจบ\n(Post-Reading Summary & Word Pairs)"]
  T2 --> T3["ขั้นที่ 3: 🧩 โครงสร้าง • กริยา 3 ช่อง\n• คำเชื่อม • รากศัพท์ Suffix/Prefix"]
  T3 --> T4["ขั้นที่ 4: 🧠 Question อังกฤษเลือกแปลไทย\n(Vocab Quiz + Suffix Quiz + 3D Card)"]
```

---

## 3. โครงสร้างไฟล์และสถาปัตยกรรมโค้ดบน `D:\english-teleprompter`

```text
D:\english-teleprompter\
├── doc.md                        # เอกสาร Master Specification & Architecture Plan ฉบับนี้
├── CLAUDE.md                     # กติกาและบริบทโปรเจกต์สำหรับให้ Claude โหลดอ่านอัตโนมัติ
├── docs/
│   ├── AGENT_SYNC.md             # กระดานสถานะกลางสำหรับประสานงานระหว่าง AI Agents
│   ├── LINE_OA_PLAN.md           # แผนนำระบบเข้า LINE OA (LIFF + Go Backend)
│   └── PHASE0_WEBVIEW_TEST.md    # สถานะ Phase 0 (deep-link, LIFF client, export JSON) + ผลทดสอบ WebView
├── scripts/
│   └── exportDictionaryJson.mjs  # npm run export:data → shared/oxford_dictionary.json + shared/news_stories.json
├── shared/                       # ข้อมูล JSON ที่ export ให้ Go backend (สร้างใหม่ด้วย npm run export:data)
├── .env.example                  # VITE_LIFF_ID (ว่าง = ใช้ localStorage แบบเดิม)
├── package.json                  # React 18.3 + Vite 5.4 scripts (dev, build, preview)
├── vite.config.js                # Vite configuration (@vitejs/plugin-react)
├── index.html                    # Entry HTML (lang="th")
├── dist/                         # Production Build ที่คอมไพล์ผ่านแล้ว พร้อมรันใช้งานจริง
└── src/
    ├── main.jsx                  # ReactDOM root mount + ErrorBoundary ชั้นนอกสุด
    ├── App.jsx                   # คอมโพเนนต์หลัก (State กลาง, Custom Story Picker Dropdown, 5-Step Rail, Lazy Tabs)
    ├── styles.css                # Studio Dark Navy 3D Redesign (3-Column Shell, Custom Dropdown, Responsive Grid)
    ├── components/
    │   ├── TeleprompterStage.jsx # หน้าจอสไลด์ 3D (rAF-throttled) + ฝึกพูดตามสคริปต์ (Speech Recognition Shadowing)
    │   ├── WordInspectorSidebar.jsx # แถบเจาะลึกคำศัพท์ + Free API + เป้าหมาย 7 คำ/วัน
    │   ├── PostReadingSummary.jsx   # หน้าเฉลยคำแปลไทยหลังอ่านเสร็จ & เทียบคำต่อคำ
    │   ├── GrammarStructureLab.jsx  # หน้า Tenses, กริยา 3 ช่อง, คำเชื่อม 9 คำ, รากศัพท์ Suffix/Prefix
    │   ├── AdvancedGrammarPanel.jsx # แท็บย่อยไวยากรณ์ขั้นสูง B2–C1
    │   ├── PhraseBankPanel.jsx      # แท็บย่อย Phrasal Verbs / Collocations / Idioms
    │   ├── PracticeLab.jsx          # หน้าฝึกแต่งประโยค ฟังเขียน และพูด (เลือกโหมดและระดับ)
    │   ├── practice/                # การ์ดของแต่ละโหมด, ปุ่มไมค์, ผลเทียบประโยค
    │   ├── TabBoundary.jsx          # ErrorBoundary + Suspense ครอบแต่ละแท็บ
    │   ├── ErrorBoundary.jsx        # หน้าแจ้งปัญหาแทนจอขาวเมื่อหน้าใดหน้าหนึ่งพัง
    │   ├── QuizTrainer.jsx          # หน้า Question อังกฤษเลือกแปลไทย + Suffix Quiz + การ์ด 3D + สะกดคำ
    │   ├── RootBrain3D.jsx          # สมองรากศัพท์ 3D (Three.js, โหลดแบบ React.lazy แยก chunk)
    │   ├── WebViewDiagnostics.jsx   # หน้าตรวจ WebView (?debug=webview): WebGL, FPS, ไมค์, Speech, LIFF
    │   ├── ReviewDashboard.jsx      # ระบบทบทวนคำศัพท์ตามรอบ SRS (1 → 3 → 7 วัน)
    │   └── WeeklyStatsChart.jsx     # กราฟสถิติการอ่านและการจำคำศัพท์ 7 วันล่าสุด (Pure SVG)
    ├── hooks/
    │   ├── useLocalStorage.js       # Persistent state ใน localStorage
    │   ├── useSRS.js                # คำนวณรอบทบทวนคำศัพท์ (1, 3, 7 วัน)
    │   ├── useStudyStats.js         # บันทึกสถิติรายวัน (ประโยคที่อ่าน, คำที่จำได้)
    │   ├── useSpeechRecognition.js  # Web Speech Recognition API สำหรับโหมดฝึกพูดตามสคริปต์
    │   ├── useSpeechInput.js        # แปลงเสียงจากไมค์เป็นข้อความสำหรับหน้าฝึก
    │   └── useLiff.js               # สถานะ LIFF (pending/ready, mode liff/local)
    ├── utils/
    │   ├── date.js                  # คำนวณวันที่และวันในสัปดาห์ภาษาไทย
    │   ├── dictionaryApi.js         # ดึง Free Dictionary + MyMemory API พร้อม in-memory cache & AbortController
    │   ├── quiz.js                  # สกัดคำศัพท์จากบทความข่าว สร้างคำถามและตัวเลือกหลอก และสลับตัวเลือกข้อสอบ
    │   ├── practice.js              # สร้างโจทย์ฝึก เทียบประโยค คุมรอบ และนับสถิติพูดอิสระ (ไม่มี React)
    │   ├── rootBrainGraph.js        # สร้างกราฟโหนด/เส้นรากศัพท์ให้ RootBrain3D
    │   ├── deepLink.js              # อ่าน/เขียน ?tab=&story=&word=&debug= (รองรับ liff.state)
    │   ├── liffClient.js            # LIFF init แบบ dynamic import + fallback localStorage
    │   └── speech.js                # Web Speech Synthesis (อ่านประโยค & สะกดคำทีละตัวอักษร)
    └── data/
        ├── oxfordNewsData.js        # คลังข้อมูลหลัก (3,399 คำศัพท์, 15 บทความข่าว A1–C1, 9 คำเชื่อม, Exports ครบ 8 ตัว)
        ├── inflectedForms.js        # แมปรูปผันไม่ปกติ → คำหลัก (began → begin) และคำแปลชื่อเฉพาะ/ตัวย่อ
        ├── vocab/vocabStoryWords.js # คำศัพท์ 185 คำที่อยู่ในข่าวและเรื่องสั้นแต่เดิมไม่มีคำแปล
        ├── vocab/vocabAdvancedWords.js  # คำศัพท์ 134 คำสำหรับเนื้อหาขั้นสูง (มีระดับ C1) และคำพื้นฐานที่ตกหล่น
        ├── vocab/advancedNewsStories.js # ข่าว C1 จำนวน 2 เรื่อง (merge เข้า NEWS_STORIES)
        ├── advancedStoriesData.js   # เรื่องสั้น B2–C1 จำนวน 6 เรื่อง (merge เข้า SHORT_STORIES)
        ├── advancedGrammarData.js   # ไวยากรณ์ขั้นสูง 12 หัวข้อพร้อมแบบฝึก
        ├── phraseBankData.js        # วลี 60 วลีพร้อมตัวเลือกหลอก
        ├── speakingTopicsData.js    # หัวข้อพูดอิสระ 20 หัวข้อ A1–C1
        └── oxfordVocabExtra.js      # คลังคำศัพท์ Oxford 3000 เพิ่มเติม 400 คำ (merge อัตโนมัติเข้า OXFORD_DICTIONARY)
```

### รายการ Exports ใน `src/data/oxfordNewsData.js` (ห้ามลบหรือเปลี่ยนชื่อ)
1. `OXFORD_DICTIONARY`: Object เก็บคำศัพท์ Oxford 3000 รวม **3,399 คำ** (`word`, `spelling`, `ipa`, `phonetic`, `pos`, `meaning`, `level`, `verbForms`, `isConnector`, `example`, `memoryTip`)
2. `NEWS_STORIES`: Array ของบทความข่าว **15 เรื่อง** (`A1` ถึง `C1` ครอบคลุมข่าวทั่วไป, ไอที, การเงิน, ท่องเที่ยว) แต่ละประโยคมี `en`, `th`, `phonetic`, `structure: { tense, formula, note }`, `wordPairs: [{ en, phonetic, th, level }]` และ `quizQuestions`
3. `GRAMMAR_STRUCTURES`: Array สรุปโครงสร้าง `Present Continuous`, `Past Continuous`, `Present Simple`, `Past Simple`
4. `VERB_THREE_FORMS`: Array ตารางกริยา 3 ช่อง (`group`, `v1`, `v2`, `v3`, `ving`, `th`)
5. `CONNECTORS_GUIDE`: Array ตารางคำเชื่อมประโยค (`word`, `phonetic`, `meaning`, `pattern`, `exampleEn`, `exampleTh`, `level`)
6. `SUFFIX_PREFIX_CATEGORIES`: Array แยก 4 หมวดหมู่รากศัพท์ (`Noun Suffixes`, `Adjective Suffixes`, `Adverb/Verb Suffixes`, `Prefixes`)
7. `AFFIX_QUIZ_QUESTIONS`: Array คำถามทดสอบการเดาความหมายจากรากศัพท์ Suffix/Prefix
8. `lookupWord(rawToken)`: ฟังก์ชันค้นหาคำศัพท์พร้อมระบบตัดคำลงท้าย (`-s`, `-es`, `-ed`, `-ing`) และแมปคำกริยาไม่ปกติ (`began → begin`, `came → come`, `built → build`, `took → take` ฯลฯ) ผ่าน `src/data/inflectedForms.js` คำที่ไม่มีในคลังจะได้ `needsThai: true` เพื่อให้ `dictionaryApi.js` ดึงคำแปลไทยจาก MyMemory

---

## 4. แผนพัฒนาต่อยอดสำหรับให้ Claude ดำเนินการต่อ (Next-Phase Roadmap for Claude)

หากต้องการให้ **Claude** พัฒนาต่อยอดจากโครงสร้างที่สร้างไว้แล้ว แนะนำให้ทำตามลำดับ Priority ดังนี้:

### Phase 1: ขยายคลังบทความข่าวและแยก Component ย่อย (Modular Refactoring)
- [x] แยกคอมโพเนนต์ใน `src/App.jsx` ออกเป็นโฟลเดอร์ `src/components/`:
  - `src/components/TeleprompterStage.jsx` (หน้าจอสไลด์ 3D + ปุ่มควบคุมความเร็ว)
  - `src/components/WordInspectorSidebar.jsx` (แถบเจาะลึกคำศัพท์ + Free API + เป้าหมาย 7 คำ/วัน)
  - `src/components/PostReadingSummary.jsx` (หน้าเฉลยคำแปลไทยหลังอ่านเสร็จ)
  - `src/components/GrammarStructureLab.jsx` (หน้า Tenses, กริยา 3 ช่อง, คำเชื่อม, รากศัพท์ Suffix/Prefix)
  - `src/components/QuizTrainer.jsx` (หน้า Question อังกฤษเลือกแปลไทย + Suffix Question + การ์ด 3D)
- [x] เพิ่มบทความข่าวระดับ `B2` และหมวดข่าวเฉพาะทาง (เช่น ข่าวไอที, ข่าวการเงิน, ข่าวท่องเที่ยว)

### Phase 2: ระบบ Spaced Repetition (SRS) & ประวัติการท่องศัพท์รายวัน
- [x] สร้างระบบคำนวณรอบทบทวนคำศัพท์อัตโนมัติ (Spaced Repetition: ทวนซ้ำใน 1 วัน, 3 วัน, 7 วัน) โดยเก็บ `nextReviewDate` ไว้ใน `localStorage`
- [x] เพิ่มกราฟสถิติการอ่านและการจำคำศัพท์รายสัปดาห์

### Phase 3: ระบบฝึกออกเสียงพูดตามสคริปต์ (Speech Recognition Shadowing)
- [x] เชื่อม `webkitSpeechRecognition` (Web Speech Recognition API) เพื่อให้ผู้ใช้อ่านออกเสียงตามสคริปต์ข่าวที่ไหลขึ้นไป แล้วระบบไฮไลต์คำที่ออกเสียงถูกต้องเป็นสีเขียวแบบเรียลไทม์

---

## 5. คำสั่งรันและตรวจสอบ (Verification Commands)

```powershell
cd D:\english-teleprompter
npm install
npm run build
npm run dev
```

