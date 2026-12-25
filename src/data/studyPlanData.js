// Intensive 5-Week A1 -> A2 English Study Plan
// Schedule: Mon-Fri = 1 hr/day (60 min), Sat-Sun = 5+ hrs/day (300 min)
// Tailored to baseline: CEFR A1 (knows basic vocab, needs sentence structure, I vs I'm, plurals, 3 tenses, chunks, R/L & -s).

export const PLAN_META = {
  id: 'a1-to-b1-10w',
  title: 'แผนเร่งรัด A1 → A2 → B1 ใน 10 สัปดาห์',
  subtitle: 'เฟส 1 (W1–W5: A1→A2) • เฟส 2 (W6–W10: A2→B1) • จ.–ศ. 1 ชม. / ส.–อา. 5+ ชม. • ยกยอดอัตโนมัติ',
  baseline: 'CEFR A1 (เริ่มต้น)',
  target: 'CEFR B1 (สื่อสารอิสระ ทำงาน & เล่าเรื่องซับซ้อนได้)',
  totalWeeks: 10,
  totalDays: 70,
  weekdayMinutes: 60,
  weekendMinutes: 300,
};

export const WEEK_THEMES = [
  {
    week: 1,
    title: 'สัปดาห์ 1: ปลดล็อกโครงสร้างประโยค A1',
    goal: 'แยก I vs I am, แต่งประโยค S+V+O, เติม -s พหูพจน์, เล่ากิจวัตรได้ไม่สะดุด',
    storyId: 'news-a1-park',
    color: '#38bdf8',
  },
  {
    week: 2,
    title: 'สัปดาห์ 2: วลีติดปาก (Chunks) & ปัจจุบัน 2 แบบ',
    goal: 'แยก Present Simple vs Continuous, ตั้งคำถามง่ายๆ และฝึกออกเสียง R/L + ท้ายคำ -s',
    storyId: 'news-a1-train',
    color: '#a78bfa',
  },
  {
    week: 3,
    title: 'สัปดาห์ 3: เล่าเรื่องอดีตให้คล่อง (Past Simple)',
    goal: 'ผันกริยาช่อง 2 (eat→ate, go→went) เล่าสิ่งที่ทำเมื่อวานและสุดสัปดาห์ได้เป็นเรื่อง',
    storyId: 'news-a2-coffee',
    color: '#4ade80',
  },
  {
    week: 4,
    title: 'สัปดาห์ 4: เชื่อมประโยคยาว & พูดถึงอนาคต',
    goal: 'ใช้ and, but, because, so, when เชื่อมความคิด และใช้ going to / will วางแผนอนาคต',
    storyId: 'news-a2-travel',
    color: '#fde047',
  },
  {
    week: 5,
    title: 'สัปดาห์ 5: ปิดเกมสู่ A2 & พูดคล่องสถานการณ์จริง',
    goal: 'รวม 3 Tense + คำเชื่อม อ่าน Teleprompter ความเร็วปกติ 1.0x และสอบพูดวัดผล A2',
    storyId: 'news-a2-remote-work',
    color: '#fb7185',
  },
  {
    week: 6,
    title: 'สัปดาห์ 6 (B1): Present Perfect (have/has V.3) & used to',
    goal: 'เล่าประสบการณ์ชีวิต (ever/never/already/yet/for/since) และนิสัยในอดีต (used to)',
    storyId: 'news-b1-robot',
    color: '#22d3ee',
  },
  {
    week: 7,
    title: 'สัปดาห์ 7 (B1): Conditionals (0, 1st, 2nd) & Modals คาดเดา',
    goal: 'ตั้งเงื่อนไขจริงและสมมติ (If + V.2 → would) + คาดเดาและให้คำแนะนำ (must/might/should have)',
    storyId: 'news-b1-tech',
    color: '#c084fc',
  },
  {
    week: 8,
    title: 'สัปดาห์ 8 (B1): Passive Voice & Relative Clauses',
    goal: 'อธิบายกระบวนการด้วย Passive (is/was + V.3) และขยายประโยคด้วย who, which, that, where',
    storyId: 'news-b1-finance',
    color: '#34d399',
  },
  {
    week: 9,
    title: 'สัปดาห์ 9 (B1): Past Perfect, Reported Speech & คำถามอ้อม',
    goal: 'เล่าลำดับเหตุการณ์อดีตซ้อนอดีต (had + V.3), รายงานคำพูด (said that...) และถามสุภาพ (Could you tell me...)',
    storyId: 'news-b1-renewable-grid',
    color: '#fbbf24',
  },
  {
    week: 10,
    title: 'สัปดาห์ 10 (B1): ปิดเกมสู่ B1 เต็มตัว (-ed/-ing, so/such/too/enough & สอบ B1)',
    goal: 'สื่อสารอิสระ 3–5 นาที อ่านข่าว B1 ความเร็วปกติ 1.0x+ และสอบวัดระดับ B1 Preliminary',
    storyId: 'news-b1-sleep-science',
    color: '#f472b6',
  },
];

function makeLesson(dayNum, week, dayInWeek, isWeekend, titleTh, focusTh, storyId, tasks) {
  return {
    dayNum,
    id: `w${week}-d${dayInWeek}`,
    week,
    dayInWeek, // 1=Mon .. 7=Sun
    isWeekend,
    durationMin: isWeekend ? 300 : 60,
    titleTh,
    focusTh,
    storyId,
    tasks: tasks.map((t, idx) => ({
      id: `w${week}-d${dayInWeek}-t${idx + 1}`,
      ...t,
    })),
  };
}

export const STUDY_LESSONS = [
  // ==================== WEEK 1 (Days 1–7) ====================
  makeLesson(
    1, 1, 1, false,
    'แยก I + กริยาแท้ vs I am (แก้จุดติดบ่อย)',
    'ฝึกพูด I wake up / I like / I eat (ไม่ใส่ am หน้ากริยาแท้) + อ่านข่าว A1 ช้าๆ 0.6x',
    'news-a1-park',
    [
      { text: 'ดูโครงสร้าง Present Simple ใน Grammar Lab', minutes: 15, targetTab: 'grammar' },
      { text: 'อ่านสคริปต์ A1 (New Green Park) ความเร็ว 0.6x + คลิกเก็บ 5 คำ', minutes: 25, targetTab: 'teleprompter' },
      { text: 'เทียบคำแปลไทยทีละประโยคหลังอ่านจบ', minutes: 10, targetTab: 'summary' },
      { text: 'ฝึกแต่ง 5 ประโยคกิจวัตรของตัวเอง (I + V + O) ออกเสียงดังๆ', minutes: 10, targetTab: 'practice', practice: { mode: 'free', level: 'A1', topicId: 'a1-routine' } },
    ]
  ),
  makeLesson(
    2, 1, 2, false,
    'วลีกิจวัตรประจำวัน (Chunks) + พหูพจน์ -s',
    'จำวลีเป็นก้อน: take a shower, have breakfast, read books, play games',
    'news-a1-park',
    [
      { text: 'ทวนคำที่บันทึกไว้เมื่อวานใน Review & SRS', minutes: 10, targetTab: 'review' },
      { text: 'อ่านสคริปต์ New Green Park รอบ 2 ความเร็ว 0.75x + เปิดไมค์อ่านตาม', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Question อังกฤษ→ไทย ให้ได้คะแนนเกิน 70%', minutes: 15, targetTab: 'quiz' },
      { text: 'ออกเสียงคำลงท้าย -s ให้ชัด 10 คำ (books, parks, trees, mornings)', minutes: 10, targetTab: 'summary' },
    ]
  ),
  makeLesson(
    3, 1, 3, false,
    'สร้างประโยคบอกเล่า + ปฏิเสธ (I don’t ...)',
    'ฝึกใช้ don’t / doesn’t และขยายคำศัพท์หมวดบ้านและอาหาร',
    'news-a1-park',
    [
      { text: 'ทบทวนคำศัพท์ครบกำหนดใน SRS', minutes: 10, targetTab: 'review' },
      { text: 'สำรวจรากศัพท์พื้นฐาน 10 คำในสมองรากศัพท์ 3D', minutes: 15, targetTab: 'brain' },
      { text: 'อ่านสคริปต์ A1 ความเร็ว 0.85x แบบไม่เปิดแปลไทย', minutes: 20, targetTab: 'teleprompter' },
      { text: 'พูดประโยค I like / I don’t like อย่างละ 5 ประโยค', minutes: 15, targetTab: 'practice', practice: { mode: 'free', level: 'A1', topicId: 'a1-likes' } },
    ]
  ),
  makeLesson(
    4, 1, 4, false,
    'ฝึกตั้งคำถามง่ายๆ (Do you...? / What do you...?)',
    'ถาม-ตอบเรื่องชีวิตประจำวัน งานอดิเรก และอาหารที่ชอบ',
    'news-a1-park',
    [
      { text: 'ทบทวนคำศัพท์ SRS + เก็บเพิ่ม 5 คำจากข่าว A1', minutes: 15, targetTab: 'review' },
      { text: 'เปิดไมค์ Shadowing ข่าว New Green Park ให้ไฮไลต์เขียวเกิน 70%', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz โหมดสะกดคำและแปลความหมาย', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    5, 1, 5, false,
    'ออกเสียงตัว R / L และสรุปคลังศัพท์สัปดาห์ 1',
    'ฝึกคำอย่าง reading, park, tree, green, clean และทวน 25 คำแรก',
    'news-a1-park',
    [
      { text: 'ทวนคำศัพท์ทั้งหมดในคลังคำ (Review Dashboard)', minutes: 15, targetTab: 'review' },
      { text: 'อ่านสคริปต์ New Green Park ความเร็ว 0.9x แบบรวดเดียวจบ', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Question รอบเก็บคะแนนเต็ม', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    6, 1, 6, true,
    'เสาร์จัดเต็ม (5 ชม.): ปูฐานโครงสร้าง A1 & แนะนำตัว 1 นาที',
    'วันหยุดฝึกเข้มข้น: โครงสร้างประโยค + Shadowing 3 รอบ + คลังศัพท์ 40 คำ + พูดแนะนำตัว',
    'news-a1-park',
    [
      { text: 'ช่วงเช้า (90 นาที): เรียน Grammar Lab Present Simple + กริยา 3 ช่องชุดแรก 20 คำ', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): อ่านสคริปต์ New Green Park 3 รอบ (0.7x → 0.85x → 1.0x) + เทียบคำแปลทุกคำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): ค้นรากศัพท์ 3D เก็บคำหมวดชีวิตประจำวัน 20 คำ', minutes: 60, targetTab: 'brain' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz ซ้ำจนเต็ม + ฝึกพูดเล่ากิจวัตรตัวเองต่อเนื่อง 1 นาที', minutes: 60, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    7, 1, 7, true,
    'อาทิตย์จัดเต็ม (5 ชม.): ขึ้นบท A1–A2 & ทดสอบพูดจบสัปดาห์ 1',
    'เริ่มข่าว Clean Electric Buses + เคลียร์ SRS 100% + ประเมินตัวเองจบ Week 1',
    'news-a1-train',
    [
      { text: 'ช่วงเช้า (75 นาที): เคลียร์คำศัพท์ SRS ทั้งหมด + ทบทวนจุดผิดสัปดาห์ 1', minutes: 75, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): เริ่มข่าวใหม่ (Clean Electric Buses) อ่านช้า 0.65x + คลิกเก็บศัพท์ใหม่ 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (75 นาที): อ่านแปลไทยเทียบคำต่อคำ + จดวลีติดปาก 10 วลี', minutes: 75, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทดสอบพูด 10 ประโยคเกี่ยวกับตัวเองและเมืองที่อยู่โดยไม่ดูโพย', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'A1', topicId: 'a1-city' } },
    ]
  ),

  // ==================== WEEK 2 (Days 8–14) ====================
  makeLesson(
    8, 2, 1, false,
    'Present Continuous: กำลังทำอะไรอยู่ (I am V-ing)',
    'แยกให้ออกระหว่าง I read books (นิสัย) กับ I am reading a book (ตอนนี้)',
    'news-a1-train',
    [
      { text: 'ศึกษา Present Continuous ใน Grammar Lab', minutes: 15, targetTab: 'grammar' },
      { text: 'อ่านข่าว Clean Electric Buses ความเร็ว 0.75x + เก็บ 5 คำ', minutes: 25, targetTab: 'teleprompter' },
      { text: 'พูดเปรียบเทียบ I do vs I am doing 5 คู่ประโยค', minutes: 20, targetTab: 'practice', practice: { mode: 'translate', level: 'A1' } },
    ]
  ),
  makeLesson(
    9, 2, 2, false,
    'วลีการเดินทางและเวลา (in the morning / by bus / on time)',
    'ใช้บุพบท in / on / at กับเวลาและสถานที่ให้ถูกธรรมชาติ',
    'news-a1-train',
    [
      { text: 'ทวนคำ SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'เปิดไมค์ Shadowing ข่าว Clean Electric Buses ความเร็ว 0.8x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Question + การ์ด 3D ของบท Clean Electric Buses', minutes: 25, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    10, 2, 3, false,
    'ขยายคลังศัพท์ด้วย Prefix & Suffix พื้นฐาน',
    'รู้จัก un-, re-, -ful, -less เพื่อเดาความหมายคำใหม่ได้ไวขึ้น',
    'news-a1-train',
    [
      { text: 'เรียน Suffix/Prefix ใน Grammar Lab + ลองทำแบบฝึกหัด', minutes: 20, targetTab: 'grammar' },
      { text: 'เปิดสมองรากศัพท์ 3D ดูกลุ่มคำที่ต่อยอดจากรากเดียวกัน', minutes: 20, targetTab: 'brain' },
      { text: 'อ่านสคริปต์ A1–A2 รอบเร็ว 0.9x', minutes: 20, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    11, 2, 4, false,
    'ตั้งคำถาม Wh- (What, Where, When, Why, How)',
    'ฝึกถามและตอบคำถามในชีวิตจริง เช่น ซื้อของ สั่งอาหาร ถามทาง',
    'news-a1-train',
    [
      { text: 'ทวน SRS และเก็บศัพท์เพิ่ม 5 คำ', minutes: 15, targetTab: 'review' },
      { text: 'อ่านข่าว Clean Electric Buses + ดูโครงสร้างประโยคทีละบรรทัด', minutes: 25, targetTab: 'summary' },
      { text: 'ทำ Quiz โหมดสะกดคำ', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    12, 2, 5, false,
    'Shadowing ไหลลื่น + ออกเสียงท้ายคำ (-s, -ed, -ing)',
    'อ่านข่าว A1–A2 ความเร็วปกติ 1.0x ให้ปากชินจังหวะภาษาอังกฤษ',
    'news-a1-train',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'เปิดไมค์ Shadowing ข่าว Clean Electric Buses ความเร็ว 1.0x (2 รอบ)', minutes: 30, targetTab: 'teleprompter' },
      { text: 'ทำ Question ให้ได้ 90%+ เพื่อปลดล็อกขึ้นระดับ A2', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    13, 2, 6, true,
    'เสาร์จัดเต็ม (5 ชม.): ฝึกสถานการณ์จริง (ร้านอาหาร/ทำงาน/ช้อปปิ้ง)',
    'รวม Present Simple + Continuous + Wh-Questions + ขยายคลังศัพท์ทะลุ 80 คำ',
    'news-a1-train',
    [
      { text: 'ช่วงเช้า (90 นาที): ทบทวน Present Simple vs Continuous + Suffix/Prefix ใน Grammar Lab', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): อ่านย้อนข่าว A1 ทั้ง 2 เรื่องรวดเดียว ความเร็ว 1.0x แบบไม่เปิดไทย', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): ค้นสมองรากศัพท์ 3D เก็บศัพท์ทำงานและชีวิตประจำวัน 25 คำ', minutes: 60, targetTab: 'brain' },
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดบทสนทนาสั่งอาหาร & เล่าเรื่องงานของตัวเอง 2 นาที', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-order-food' } },
    ]
  ),
  makeLesson(
    14, 2, 7, true,
    'อาทิตย์จัดเต็ม (5 ชม.): เตรียมขึ้นระดับ A2 & เริ่มบท Coffee/Brain',
    'เคลียร์ SRS 100% + เริ่มข่าว A2 เรื่องแรก (Why Drinking Water Before Coffee Helps Your Brain)',
    'news-a2-coffee',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์คำศัพท์ SRS ทั้งหมดและเช็กกราฟสถิติรายสัปดาห์', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): เริ่มข่าว A2 (Water Before Coffee) ความเร็ว 0.7x + เก็บศัพท์ใหม่ 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): อ่านแปลไทยเทียบคำต่อคำ + แยกโครงสร้างประธาน-กริยาทุกประโยค', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz รอบแรก + สรุปใจความข่าวเป็นภาษาอังกฤษ 5 ประโยค', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 3 (Days 15–21) ====================
  makeLesson(
    15, 3, 1, false,
    'Past Simple: เล่าอดีตด้วยกริยาเติม -ed และช่อง 2 (eat→ate)',
    'แก้จุด I eat เมื่อวาน เป็น I ate / I went / I watched / I worked',
    'news-a2-coffee',
    [
      { text: 'เรียน Past Simple + ตารางกริยา 3 ช่อง (15 คำที่ใช้ทุกวัน) ใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'อ่านข่าว Water Before Coffee ความเร็ว 0.8x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'พูดเล่า 5 อย่างที่ทำวันนี้เป็นอดีต (I woke up, I ate, I worked...)', minutes: 15, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-yesterday' } },
    ]
  ),
  makeLesson(
    16, 3, 2, false,
    'Irregular Verbs ชุดหลัก 20 คำ (go-went, see-saw, take-took)',
    'จำกริยาเปลี่ยนรูปที่ใช้บ่อยในชีวิตประจำวันให้คล่องปาก',
    'news-a2-coffee',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'ท่องและออกเสียงตารางกริยา 3 ช่องใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'อ่านสคริปต์ A2 ความเร็ว 0.85x + เปิดไมค์อ่านตาม', minutes: 30, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    17, 3, 3, false,
    'ปฏิเสธและคำถามในอดีต (didn’t + V.1 / Did you + V.1?)',
    'จำกฎเหล็ก: หลัง didn’t / Did ใช้กริยาช่อง 1 เสมอ (I didn’t eat)',
    'news-a2-coffee',
    [
      { text: 'ทวนโครงสร้าง Past Simple ปฏิเสธ/คำถามใน Grammar Lab', minutes: 15, targetTab: 'grammar' },
      { text: 'อ่านข่าว Water Before Coffee + ตรวจคำแปลเทียบคำต่อคำ', minutes: 25, targetTab: 'summary' },
      { text: 'ทำ Question อังกฤษ→ไทย ให้ได้ 80%+', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    18, 3, 4, false,
    'Past Continuous: กำลังทำอะไรอยู่ตอนนั้น (I was V-ing)',
    'ใช้เล่าเหตุการณ์ที่กำลังเกิดในอดีต เช่น I was reading when...',
    'news-a2-coffee',
    [
      { text: 'ทวน SRS + เช็กคำศัพท์ที่ยังจำไม่ได้', minutes: 15, targetTab: 'review' },
      { text: 'เรียน Past Continuous ใน Grammar Lab', minutes: 15, targetTab: 'grammar' },
      { text: 'Shadowing ข่าว A2 ความเร็ว 0.9x + ฝึกพูด 5 ประโยคเล่าเมื่อวาน', minutes: 30, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    19, 3, 5, false,
    'สรุปการเล่าเรื่องอดีต + เก็บคะแนนเต็มข่าว A2',
    'เล่าเรื่องตั้งแต่วันจันทร์ถึงศุกร์เป็นภาษาอังกฤษได้ต่อเนื่อง',
    'news-a2-coffee',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'อ่านข่าว Water Before Coffee ความเร็ว 1.0x แบบรวดเดียว', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz ทั้งหมดของบทนี้ให้เต็ม', minutes: 25, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    20, 3, 6, true,
    'เสาร์จัดเต็ม (5 ชม.): ฝึกเล่าเรื่องอดีต (Storytelling) & กริยา 3 ช่องครบชุด',
    'ฝึกผันกริยา 3 ช่อง 40 คำ + อ่านข่าว A2 รอบเร็ว + เล่าประสบการณ์สุดสัปดาห์',
    'news-a2-coffee',
    [
      { text: 'ช่วงเช้า (90 นาที): เจาะลึกตารางกริยา 3 ช่อง + Past Simple/Continuous ใน Grammar Lab', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): Shadowing ข่าว Water Before Coffee 3 รอบจนไฮไลต์เขียวเกิน 80%', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): ค้นสมองรากศัพท์ 3D เพิ่มคำศัพท์สุขภาพและการทำงาน 25 คำ', minutes: 60, targetTab: 'brain' },
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดเล่า "เมื่อวานทำอะไรบ้าง" ต่อเนื่อง 2 นาทีเต็ม', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-yesterday' } },
    ]
  ),
  makeLesson(
    21, 3, 7, true,
    'อาทิตย์จัดเต็ม (5 ชม.): ขึ้นบท A2 ท่องเที่ยว (Scenic Mountain Train)',
    'เคลียร์ SRS 100% + เริ่มข่าว A2 เรื่องที่ 2 (New Scenic Mountain Train)',
    'news-a2-travel',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์คำศัพท์ SRS ทั้งหมดและตรวจกราฟวินัย 3 สัปดาห์', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): อ่านข่าว Scenic Mountain Train ความเร็ว 0.75x + เก็บศัพท์ท่องเที่ยว 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): อ่านแปลไทยเทียบคำต่อคำ + จดคำศัพท์การเดินทาง', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz รอบแรก + ฝึกเล่าทริปที่เคยไปเป็น Past Simple', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 4 (Days 22–28) ====================
  makeLesson(
    22, 4, 1, false,
    'คำเชื่อมพื้นฐาน (and, but, because, so)',
    'ต่อ 2 ประโยคสั้นให้เป็นประโยค A2 ที่สมบูรณ์และมีเหตุผล',
    'news-a2-travel',
    [
      { text: 'เรียนหมวด Connectors (and, but, because, so) ใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'อ่านข่าว Scenic Mountain Train ความเร็ว 0.85x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'แต่งประโยคเชื่อมด้วย because และ so อย่างละ 3 ประโยค', minutes: 15, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-plan' } },
    ]
  ),
  makeLesson(
    23, 4, 2, false,
    'คำเชื่อมเวลาและเงื่อนไข (when, while, although)',
    'อธิบายเหตุการณ์ที่เกิดพร้อมกันหรือขัดแย้งกันได้อย่างเป็นธรรมชาติ',
    'news-a2-travel',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'ดูตัวอย่าง when / while / although ใน Grammar Lab', minutes: 15, targetTab: 'grammar' },
      { text: 'เปิดไมค์ Shadowing ข่าว Scenic Mountain Train ความเร็ว 0.9x', minutes: 35, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    24, 4, 3, false,
    'พูดถึงอนาคต (going to / will) + วางแผนวันหยุด',
    'บอกแผนการในอนาคต เช่น I am going to learn English / I will visit...',
    'news-a2-travel',
    [
      { text: 'ทวน SRS + เก็บศัพท์เพิ่ม 5 คำ', minutes: 15, targetTab: 'review' },
      { text: 'อ่านข่าว Scenic Mountain Train + เทียบแปลไทย', minutes: 25, targetTab: 'summary' },
      { text: 'ทำ Question อังกฤษ→ไทย ให้ได้ 85%+', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    25, 4, 4, false,
    'กริยาช่วยชีวิตประจำวัน (can, could, should, have to)',
    'ขอความช่วยเหลือ แนะนำ และบอกสิ่งที่ต้องทำได้อย่างสุภาพ',
    'news-a2-travel',
    [
      { text: 'สำรวจคำศัพท์และรากศัพท์เพิ่ม 15 คำในสมองรากศัพท์ 3D', minutes: 20, targetTab: 'brain' },
      { text: 'Shadowing ข่าว Scenic Mountain Train ความเร็ว 1.0x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ฝึกพูดประโยค Can I... / I have to... / You should... อย่างละ 3 ประโยค', minutes: 15, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-advice' } },
    ]
  ),
  makeLesson(
    26, 4, 5, false,
    'เปรียบเทียบสิ่งของ (bigger, better, more interesting)',
    'ใช้ Comparative & Superlative แสดงความคิดเห็นระดับ A2',
    'news-a2-travel',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'อ่านข่าว Scenic Mountain Train ความเร็ว 1.05x แบบไม่เปิดแปลไทย', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz โหมดสะกดคำและเก็บคะแนนเต็ม', minutes: 25, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    27, 4, 6, true,
    'เสาร์จัดเต็ม (5 ชม.): เชื่อมประโยคยาว + พูดแสดงความคิดเห็น 2 นาที',
    'รวม Connectors + Future + Modal Verbs + ฝึกพูดตอบคำถาม Why? ได้ยาวขึ้น',
    'news-a2-travel',
    [
      { text: 'ช่วงเช้า (90 นาที): ทบทวน Connectors ทั้ง 9 คำ + Suffix/Prefix ใน Grammar Lab', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): Shadowing ข่าว A2 ทั้ง 2 เรื่องต่อเนื่อง (1.0x)', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): ค้นสมองรากศัพท์ 3D เก็บคำศัพท์ท่องเที่ยวและเทคโนโลยี 25 คำ', minutes: 60, targetTab: 'brain' },
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดวางแผนเที่ยว/เป้าหมาย 3 เดือนข้างหน้าด้วย going to + because', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-plan' } },
    ]
  ),
  makeLesson(
    28, 4, 7, true,
    'อาทิตย์จัดเต็ม (5 ชม.): ขึ้นบท A2 การทำงานยุคใหม่ (Remote Work)',
    'เคลียร์ SRS 100% + เริ่มข่าว A2 เรื่องที่ 3 (Global Teams Embrace Flexible Remote Workspaces)',
    'news-a2-remote-work',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์คำศัพท์ SRS ทั้งหมดและตรวจความสม่ำเสมอ 4 สัปดาห์', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): อ่านข่าว Remote Workspaces ความเร็ว 0.8x + เก็บศัพท์การทำงาน 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): อ่านแปลไทยเทียบคำต่อคำ + จดวลีที่ใช้คุยเรื่องงานได้จริง', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz รอบแรก + ฝึกเล่าเรื่องงานที่ทำอยู่ปัจจุบัน 5 ประโยค', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 5 (Days 29–35) ====================
  makeLesson(
    29, 5, 1, false,
    'คุยเรื่องงาน & อาชีพ (Present + Past + Future รวมกัน)',
    'เล่าได้ว่าทำอาชีพอะไร เมื่อวานทำอะไร และพรุ่งนี้จะทำอะไร',
    'news-a2-remote-work',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'อ่านข่าว Remote Workspaces ความเร็ว 0.9x + เปิดไมค์ Shadowing', minutes: 30, targetTab: 'teleprompter' },
      { text: 'ฝึกพูดสรุปงานของตัวเอง 1 นาที (อดีต + ปัจจุบัน + อนาคต)', minutes: 20, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-work' } },
    ]
  ),
  makeLesson(
    30, 5, 2, false,
    'เพิ่มความเร็วการฟัง-อ่าน (1.0x → 1.15x) โดยไม่แปลในหัว',
    'ฝึกจับใจความทันทีที่เห็นประโยคภาษาอังกฤษ ลดการแปลทีละคำ',
    'news-a2-remote-work',
    [
      { text: 'ทวนคำเชื่อมและโครงสร้างใน Grammar Lab', minutes: 15, targetTab: 'grammar' },
      { text: 'อ่านข่าว Remote Workspaces ความเร็ว 1.0x และ 1.15x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Question อังกฤษ→ไทย ให้ได้ 90%+', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    31, 5, 3, false,
    'เชื่อมโยงคำศัพท์ A2 ครบ 200+ คำผ่านสมองรากศัพท์ 3D',
    'ทบทวนกลุ่มคำที่เรียนมาทั้งหมดให้จำได้ระยะยาว',
    'news-a2-remote-work',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 15, targetTab: 'review' },
      { text: 'เปิดสมองรากศัพท์ 3D ทบทวนรากศัพท์ที่เจอบ่อยในข่าว A1–A2', minutes: 25, targetTab: 'brain' },
      { text: 'Shadowing ข่าว Remote Workspaces แบบไม่ดูคำแปลไทย', minutes: 20, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    32, 5, 4, false,
    'ฝึกแก้ปัญหาเฉพาะหน้าเวลาพูดติดขัด (Filler & Paraphrasing)',
    'ใช้วลีช่วยคิด: Well..., Actually..., I mean..., For example...',
    'news-a2-remote-work',
    [
      { text: 'ทวน SRS + เช็กคำที่เคยตอบผิดบ่อย', minutes: 15, targetTab: 'review' },
      { text: 'อ่านข่าว Remote Workspaces ความเร็ว 1.0x + พูดสรุปด้วยคำของตัวเอง', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz โหมดสะกดคำ', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    33, 5, 5, false,
    'ซ้อมใหญ่ก่อนสอบวัดระดับ A2',
    'ทวนครบ 4 ทักษะ: อ่านสคริปต์ + โครงสร้าง + คำศัพท์ + พูดตอบคำถาม',
    'news-a2-remote-work',
    [
      { text: 'ทวน SRS ทั้งหมดให้เหลือ 0 คำค้าง', minutes: 15, targetTab: 'review' },
      { text: 'อ่านสคริปต์ A2 ความเร็ว 1.0x ไฮไลต์เขียวเกิน 85%', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz เก็บคะแนนเต็ม 100%', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    34, 5, 6, true,
    'เสาร์จัดเต็ม (5 ชม.): มาราธอนทบทวน 5 บท (A1 → A2) ครบทุกมิติ',
    'อ่านข่าวทั้ง 5 เรื่องรวดเดียว + ทวน Grammar Lab ครบทุกหมวด + เก็บคลังศัพท์ครบชุด',
    'news-a2-remote-work',
    [
      { text: 'ช่วงเช้า (90 นาที): ทวน Grammar Lab ทั้งหมด (4 Tenses + กริยา 3 ช่อง + 9 Connectors + Suffix)', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): มาราธอน Shadowing ข่าว A1–A2 ทั้ง 5 เรื่อง ความเร็ว 1.0x', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): เคลียร์ Quiz ทั้ง 5 บทให้คะแนนเฉลี่ยเกิน 85%', minutes: 60, targetTab: 'quiz' },
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดตอบ 6 หัวข้อ A2 (ตัวเอง/งาน/อาหาร/ท่องเที่ยว/อดีต/แผนอนาคต)', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-work' } },
    ]
  ),
  makeLesson(
    35, 5, 7, true,
    'อาทิตย์ปิดคอร์ส (5 ชม.): สอบวัดระดับ A2 & วางแผนขั้นต่อไปสู่ B1',
    'ประเมินผลเทียบวันแรก (A1 → A2) + ลองอ่านบท B1 (Smart Robots) เพื่อต่อยอด',
    'news-b1-robot',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์ SRS 100% + สรุปสถิติวินัย 5 สัปดาห์', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): ทดสอบอ่านข่าว A2 แบบไมค์สด + ทดลองอ่านข่าว B1 (Smart Robots) 0.8x', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): ทดสอบพูดสด 3 นาทีเต็ม (แนะนำตัว + เล่าเมื่อวาน + แผนอนาคต + เหตุผล)', minutes: 90, targetTab: 'practice', practice: { mode: 'free', level: 'A2', topicId: 'a2-yesterday' } },
      { text: 'ช่วงเย็น (60 นาที): บันทึกคะแนนจบคอร์ส A2 และตั้งเป้าหมายสู่ B1 ต่อในรอบหน้า', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 6 — B1 PHASE 2 (Days 36–42) ====================
  makeLesson(
    36, 6, 1, false,
    'Present Perfect (have/has + V.3): เล่าประสบการณ์ & ผลถึงปัจจุบัน',
    'แยก Past Simple (จบแล้วเมื่อวาน) vs Present Perfect (เคยทำ / ส่งผลมาถึงตอนนี้)',
    'news-b1-robot',
    [
      { text: 'เรียนโครงสร้าง Present Perfect + ตาราง V.3 ใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'วิเคราะห์เรื่องสั้น B1 (The 15-Minute Rule) ทีละขั้น 1→4', minutes: 20, targetTab: 'stories' },
      { text: 'อ่านข่าว B1 (Smart Robots) ความเร็ว 0.8x + เก็บศัพท์ 5 คำ', minutes: 20, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    37, 6, 2, false,
    'for / since / already / yet / ever / never กับ Present Perfect',
    'ใช้คำบอกเวลาคู่ Present Perfect ให้เป๊ะ เช่น for 3 months, since 2024, Have you ever...?',
    'news-b1-robot',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'อ่านข่าว Smart Robots + เทียบคำแปลไทยทีละประโยค', minutes: 25, targetTab: 'summary' },
      { text: 'แต่ง 6 ประโยคเล่าประสบการณ์ของตัวเองด้วย ever/never/for/since', minutes: 25, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-experience' } },
    ]
  ),
  makeLesson(
    38, 6, 3, false,
    'Present Perfect Continuous (have been V-ing): ทำต่อเนื่องมาจนถึงตอนนี้',
    'เน้นระยะเวลาที่ลงมือทำต่อเนื่อง เช่น I have been learning English for six weeks.',
    'news-b1-robot',
    [
      { text: 'ทวน SRS + เก็บศัพท์เทคโนโลยีการเกษตรเพิ่ม 5 คำ', minutes: 15, targetTab: 'review' },
      { text: 'เปิดไมค์ Shadowing ข่าว Smart Robots ความเร็ว 0.9x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Question อังกฤษ→ไทย ของบท Smart Robots', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    39, 6, 4, false,
    'used to + V.1: เล่านิสัยหรือสิ่งที่เคยทำในอดีตแต่ตอนนี้เลิกแล้ว',
    'พูดเปรียบเทียบอดีตกับปัจจุบันได้เป็นธรรมชาติ เช่น I used to feel nervous, but now...',
    'news-b1-robot',
    [
      { text: 'วิเคราะห์เรื่องสั้น B1 (Feedback from the Tech Lead) ดูการใช้ used to', minutes: 20, targetTab: 'stories' },
      { text: 'สำรวจรากศัพท์ B1 ในสมองรากศัพท์ 3D เก็บเพิ่ม 10 คำ', minutes: 20, targetTab: 'brain' },
      { text: 'อ่านข่าว Smart Robots ความเร็ว 0.95x แบบไม่เปิดไทย', minutes: 20, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    40, 6, 5, false,
    'Gerund (V-ing) vs Infinitive (to V.1): กริยาไหนตามด้วยอะไร',
    'จำกลุ่มสำคัญ: enjoy/finish/avoid + V-ing vs decide/plan/promise + to V.1',
    'news-b1-robot',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'อ่านข่าว Smart Robots ความเร็ว 1.0x + Shadowing', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz บท Smart Robots เก็บคะแนน 90%+', minutes: 25, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    41, 6, 6, true,
    'เสาร์จัดเต็ม B1 (5 ชม.): เจาะลึก Present Perfect + used to + Gerund/Infinitive',
    'ฝึกเล่าประสบการณ์การทำงานและการเรียนภาษาอังกฤษ 2 นาทีเต็มด้วย Present Perfect',
    'news-b1-robot',
    [
      { text: 'ช่วงเช้า (90 นาที): ทบทวน Present Perfect + V.3 50 คำใน Grammar Lab', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): Shadowing ข่าว Smart Robots 3 รอบ (0.85x → 1.0x → 1.1x)', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): วิเคราะห์เรื่องสั้น B1 ทั้งหมด 2 เรื่อง + ค้นรากศัพท์ 3D เพิ่ม 20 คำ', minutes: 60, targetTab: 'stories' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz ซ้ำจนเต็ม + พูดเล่า "สิ่งที่เคยทำและกำลังฝึกอยู่" 2 นาที', minutes: 60, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    42, 6, 7, true,
    'อาทิตย์จัดเต็ม B1 (5 ชม.): ขึ้นบท B1 AI Tutors & เคลียร์ SRS 100%',
    'เริ่มข่าว B1 เรื่องที่ 2 (High Schools Introduce Smart AI Tutors) + สรุปคลังศัพท์ Week 6',
    'news-b1-tech',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์คำศัพท์ SRS ทั้งหมดและเช็กวินัย Week 6', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): อ่านข่าว Smart AI Tutors ความเร็ว 0.8x + เก็บศัพท์การศึกษา/AI 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): อ่านแปลไทยเทียบคำต่อคำ + จดวลีที่เอาไปพูดเรื่องเทคโนโลยีได้', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz รอบแรก + พูดสรุปข้อดี-ข้อเสียของ AI ในการเรียน 1.5 นาที', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 7 — B1 (Days 43–49) ====================
  makeLesson(
    43, 7, 1, false,
    'Zero & First Conditional (If + V.1 → will + V.1)',
    'ตั้งเงื่อนไขที่เป็นจริงในอนาคต เช่น If I practice daily, I will reach B1.',
    'news-b1-tech',
    [
      { text: 'เรียนโครงสร้าง Conditionals ใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'วิเคราะห์เรื่องสั้น B1 (If I Worked Remotely from Japan) ทีละขั้น 1→4', minutes: 20, targetTab: 'stories' },
      { text: 'อ่านข่าว Smart AI Tutors ความเร็ว 0.85x', minutes: 20, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    44, 7, 2, false,
    'Second Conditional (If + V.2 → would + V.1): สถานการณ์สมมติ',
    'จินตนาการและแสดงความเห็นระดับ B1 เช่น If I lived in Japan, I would work from a quiet cafe.',
    'news-b1-tech',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'ฝึกแต่ง 5 ประโยคสมมติ (If I had..., I would...) ออกเสียงดังๆ', minutes: 20, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-what-if' } },
      { text: 'เปิดไมค์ Shadowing ข่าว Smart AI Tutors ความเร็ว 0.9x', minutes: 30, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    45, 7, 3, false,
    'Modals of Obligation (must / have to / don’t have to / mustn’t)',
    'แยกความหมายสำคัญ: don’t have to (ไม่จำเป็นต้อง) vs mustn’t (ห้ามทำเด็ดขาด)',
    'news-b1-tech',
    [
      { text: 'ทวน SRS + เก็บศัพท์เพิ่ม 5 คำ', minutes: 15, targetTab: 'review' },
      { text: 'อ่านข่าว Smart AI Tutors + เทียบแปลไทยทีละประโยค', minutes: 25, targetTab: 'summary' },
      { text: 'ทำ Question อังกฤษ→ไทย บท Smart AI Tutors', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    46, 7, 4, false,
    'Modals of Deduction (must / might / could / can’t be) & should have',
    'คาดเดาเหตุผลอย่างมีน้ำหนัก (It must be..., It might be...) และพูดถึงสิ่งที่น่าจะทำในอดีต',
    'news-b1-tech',
    [
      { text: 'เปิดสมองรากศัพท์ 3D ขยายศัพท์กลุ่มความคิดเห็น/เหตุผล 15 คำ', minutes: 20, targetTab: 'brain' },
      { text: 'Shadowing ข่าว Smart AI Tutors ความเร็ว 1.0x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ฝึกพูดคาดเดา 5 สถานการณ์ด้วย must / might / can’t', minutes: 15, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-guess' } },
    ]
  ),
  makeLesson(
    47, 7, 5, false,
    'สรุป Conditionals + Modals & ปิดคะแนนข่าว Smart AI Tutors',
    'ตอบคำถามปลายเปิด "What would you do if...?" ได้คล่องไม่สะดุด',
    'news-b1-tech',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'อ่านข่าว Smart AI Tutors ความเร็ว 1.05x แบบไม่เปิดไทย', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz โหมดสะกดคำและเก็บคะแนน 90%+', minutes: 25, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    48, 7, 6, true,
    'เสาร์จัดเต็ม B1 (5 ชม.): Conditionals 0/1/2 + Modals สถานการณ์ทำงานจริง',
    'ฝึกต่อรอง ให้คำแนะนำ และสมมติสถานการณ์ในที่ทำงานเป็นภาษาอังกฤษต่อเนื่อง',
    'news-b1-tech',
    [
      { text: 'ช่วงเช้า (90 นาที): เจาะลึก Conditionals + Modals + Connectors ใน Grammar Lab', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): Shadowing ข่าว B1 ทั้ง 2 บทต่อเนื่อง (1.0x)', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): วิเคราะห์เรื่องสั้น B1 + ค้นรากศัพท์ 3D เพิ่ม 25 คำ', minutes: 60, targetTab: 'stories' },
      { text: 'ช่วงเย็น (60 นาที): พูดตอบคำถามสมมติ 5 ข้อ (เรื่องงาน/เงิน/การเดินทาง) 2 นาทีเต็ม', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-what-if' } },
    ]
  ),
  makeLesson(
    49, 7, 7, true,
    'อาทิตย์จัดเต็ม B1 (5 ชม.): ขึ้นบท B1 การเงิน (Digital Banking)',
    'เคลียร์ SRS 100% + เริ่มข่าว B1 เรื่องที่ 3 (Young Adults Embrace Digital Banking)',
    'news-b1-finance',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์คำศัพท์ SRS ทั้งหมดและตรวจกราฟวินัย 7 สัปดาห์', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): อ่านข่าว Digital Banking ความเร็ว 0.85x + เก็บศัพท์การเงิน 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): อ่านแปลไทยเทียบคำต่อคำ + จดคำศัพท์การออมและการลงทุน', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz รอบแรก + พูดเล่าวิธีจัดการเงินของตัวเอง 1.5 นาที', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 8 — B1 (Days 50–56) ====================
  makeLesson(
    50, 8, 1, false,
    'Passive Voice (Present & Past: is/are/was/were + V.3)',
    'เล่ากระบวนการและข่าวสารแบบเน้นผู้ถูกกระทำ เช่น Coffee beans are roasted carefully.',
    'news-b1-finance',
    [
      { text: 'เรียน Passive Voice ใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'วิเคราะห์เรื่องสั้น B1 (How Coffee Is Roasted) ทีละขั้น 1→4', minutes: 20, targetTab: 'stories' },
      { text: 'อ่านข่าว Digital Banking ความเร็ว 0.9x', minutes: 20, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    51, 8, 2, false,
    'Passive Voice กับ Modal & Present Perfect (can be done / has been updated)',
    'โครงสร้างที่เจอบ่อยมากในงานเทคและข่าว เช่น The system has been updated.',
    'news-b1-finance',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'ฝึกเปลี่ยน 5 ประโยค Active เป็น Passive ออกเสียงดังๆ', minutes: 20, targetTab: 'grammar' },
      { text: 'Shadowing ข่าว Digital Banking ความเร็ว 0.95x', minutes: 30, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    52, 8, 3, false,
    'Relative Clauses (who, which, that, where, whose)',
    'ขยายคำนามให้ชัดเจนโดยไม่ต้องตัดประโยคสั้นๆ เช่น The app that I built helps me learn.',
    'news-b1-finance',
    [
      { text: 'เรียน Relative Clauses ใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'อ่านข่าว Digital Banking + หา Relative Clauses ในหน้าแปลไทย', minutes: 20, targetTab: 'summary' },
      { text: 'ทำ Question อังกฤษ→ไทย บท Digital Banking', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    53, 8, 4, false,
    'Quantifiers & Pronouns (both, either, neither, a few, a little, myself)',
    'บอกปริมาณและอ้างอิงคน/สิ่งของได้แม่นยำขึ้นตามมาตรฐาน B1',
    'news-b1-finance',
    [
      { text: 'ทวน SRS + เก็บศัพท์เพิ่ม 5 คำ', minutes: 15, targetTab: 'review' },
      { text: 'เปิดสมองรากศัพท์ 3D ขยายศัพท์ธุรกิจและการเงิน 15 คำ', minutes: 20, targetTab: 'brain' },
      { text: 'อ่านข่าว Digital Banking ความเร็ว 1.0x', minutes: 25, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    54, 8, 5, false,
    'อธิบายระบบ/ขั้นตอนการทำงานด้วย Passive + Relative Clauses',
    'ฝึกอธิบายว่าแอปหรือสินค้าทำงานอย่างไรเป็นภาษาอังกฤษได้ชัดเจน',
    'news-b1-finance',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'Shadowing ข่าว Digital Banking ความเร็ว 1.05x แบบไม่เปิดไทย', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz เก็บคะแนน 90%+', minutes: 25, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    55, 8, 6, true,
    'เสาร์จัดเต็ม B1 (5 ชม.): Passive Voice + Relative Clauses & พรีเซนต์งานสั้น 2 นาที',
    'รวม Passive + Relative Clauses เล่ากระบวนการทำงานของโปรเจกต์ตัวเองได้เหมือนเจ้าของภาษา',
    'news-b1-finance',
    [
      { text: 'ช่วงเช้า (90 นาที): ทบทวน Passive Voice + Relative Clauses + V.3 ใน Grammar Lab', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): Shadowing ข่าว Digital Banking + Smart AI Tutors (1.0x)', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): วิเคราะห์เรื่องสั้น How Coffee Is Roasted + The Friday Night Fix', minutes: 60, targetTab: 'stories' },
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดอธิบาย "ระบบที่ฉันสร้างทำงานอย่างไร" 2 นาทีเต็ม', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-process' } },
    ]
  ),
  makeLesson(
    56, 8, 7, true,
    'อาทิตย์จัดเต็ม B1 (5 ชม.): ขึ้นบท B1 พลังงานสะอาด (Floating Solar Farms)',
    'เคลียร์ SRS 100% + เริ่มข่าว B1 เรื่องที่ 4 (Floating Solar Farms Power Coastal Communities)',
    'news-b1-renewable-grid',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์คำศัพท์ SRS ทั้งหมดและตรวจสถิติ 8 สัปดาห์', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): อ่านข่าว Floating Solar Farms ความเร็ว 0.85x + เก็บศัพท์พลังงาน 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): อ่านแปลไทยเทียบคำต่อคำ + จดคำศัพท์สิ่งแวดล้อม', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz รอบแรก + สรุปข่าวเป็นภาษาอังกฤษ 5 ประโยคด้วย Passive', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 9 — B1 (Days 57–63) ====================
  makeLesson(
    57, 9, 1, false,
    'Past Perfect (had + V.3): เหตุการณ์ที่เกิดก่อนอดีตอีกเหตุการณ์',
    'เล่าเรื่องมีมิติ เช่น Before I deployed, I had already tested the index.',
    'news-b1-renewable-grid',
    [
      { text: 'เรียน Past Perfect ใน Grammar Lab', minutes: 20, targetTab: 'grammar' },
      { text: 'วิเคราะห์เรื่องสั้น B1 (Feedback from the Tech Lead) ทีละขั้น 1→4', minutes: 20, targetTab: 'stories' },
      { text: 'อ่านข่าว Floating Solar Farms ความเร็ว 0.9x', minutes: 20, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    58, 9, 2, false,
    'Reported Speech: เล่าต่อคำพูดของคนอื่น (said that / told me that)',
    'ผัน Tense ถอยหลัง 1 ขั้นเมื่อเล่าคำพูดในอดีต เช่น He said that the API was faster.',
    'news-b1-renewable-grid',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'เรียน Reported Speech ใน Grammar Lab + ฝึกแปลง 5 ประโยค', minutes: 25, targetTab: 'grammar' },
      { text: 'Shadowing ข่าว Floating Solar Farms ความเร็ว 0.95x', minutes: 25, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    59, 9, 3, false,
    'Indirect Questions & Question Tags: ถามสุภาพแบบมืออาชีพ',
    'เปลี่ยน Where is the station? เป็น Could you tell me where the station is? + Question tags',
    'news-b1-renewable-grid',
    [
      { text: 'ทวน SRS + เก็บศัพท์เพิ่ม 5 คำ', minutes: 15, targetTab: 'review' },
      { text: 'อ่านข่าว Floating Solar Farms + ตรวจโครงสร้างในหน้าแปลไทย', minutes: 25, targetTab: 'summary' },
      { text: 'ทำ Question อังกฤษ→ไทย บท Floating Solar Farms', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    60, 9, 4, false,
    'Time Clauses (until, as soon as, before, after + V-ing)',
    'เชื่อมจังหวะเวลาในแผนงาน เช่น As soon as CI passes, we will merge to master.',
    'news-b1-renewable-grid',
    [
      { text: 'เปิดสมองรากศัพท์ 3D ขยายศัพท์วิทยาศาสตร์/เทคโนโลยี 15 คำ', minutes: 20, targetTab: 'brain' },
      { text: 'Shadowing ข่าว Floating Solar Farms ความเร็ว 1.0x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ฝึกแต่งประโยคด้วย as soon as และ until อย่างละ 3 ประโยค', minutes: 15, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-solve-problem' } },
    ]
  ),
  makeLesson(
    61, 9, 5, false,
    'สรุปการเล่าเรื่องซับซ้อน & ปิดคะแนนข่าว Floating Solar Farms',
    'เล่าเหตุการณ์การทำงานที่มีลำดับก่อน-หลังและคำพูดของทีมได้ครบถ้วน',
    'news-b1-renewable-grid',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'อ่านข่าว Floating Solar Farms ความเร็ว 1.05x แบบ Focus Mode', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz โหมดสะกดคำเก็บ 90%+', minutes: 25, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    62, 9, 6, true,
    'เสาร์จัดเต็ม B1 (5 ชม.): Past Perfect + Reported Speech + Indirect Questions',
    'จำลองการประชุมสรุปผลและถามคำถามสุภาพกับลูกค้า/หัวหน้าต่างชาติ',
    'news-b1-renewable-grid',
    [
      { text: 'ช่วงเช้า (90 นาที): ทบทวน Past Perfect + Reported Speech ใน Grammar Lab', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): Shadowing ข่าว Floating Solar Farms ใน Focus Mode 3 รอบ (1.0x–1.15x)', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): วิเคราะห์เรื่องสั้น B1 ครบ 4 เรื่อง + ขยายคลังศัพท์ 3D 25 คำ', minutes: 60, targetTab: 'stories' },
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดเล่าเคสแก้ปัญหาที่ทำงาน (ก่อนเกิดเหตุ → เกิดอะไร → ทีมพูดว่าอะไร)', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-solve-problem' } },
    ]
  ),
  makeLesson(
    63, 9, 7, true,
    'อาทิตย์จัดเต็ม B1 (5 ชม.): ขึ้นบท B1 สุดท้าย (Deep Sleep & Brain)',
    'เคลียร์ SRS 100% + เริ่มข่าว B1 เรื่องที่ 5 (Neuroscience Reveals How Deep Sleep Repairs the Brain)',
    'news-b1-sleep-science',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์คำศัพท์ SRS ทั้งหมดและตรวจวินัย 9 สัปดาห์', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): อ่านข่าว Deep Sleep Repairs the Brain ความเร็ว 0.9x + เก็บศัพท์สุขภาพ 15 คำ', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): อ่านแปลไทยเทียบคำต่อคำ + จดคำเชื่อมและ Suffix/Prefix', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz รอบแรก + สรุปบทความด้วยคำพูดตัวเอง 2 นาที', minutes: 60, targetTab: 'quiz' },
    ]
  ),

  // ==================== WEEK 10 — B1 FINALE (Days 64–70) ====================
  makeLesson(
    64, 10, 1, false,
    'Participle Adjectives (-ed vs -ing) & so / such / too / enough',
    'แยก bored/boring, tired/tiring และใช้ too tired to work / confident enough to speak',
    'news-b1-sleep-science',
    [
      { text: 'วิเคราะห์เรื่องสั้น B1 (Too Tired or Ready Enough?) ทีละขั้น 1→4', minutes: 20, targetTab: 'stories' },
      { text: 'อ่านข่าว Deep Sleep Repairs the Brain ความเร็ว 0.95x', minutes: 25, targetTab: 'teleprompter' },
      { text: 'แต่ง 4 ประโยคด้วย -ed/-ing และ too/enough', minutes: 15, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-feelings' } },
    ]
  ),
  makeLesson(
    65, 10, 2, false,
    'แสดงความคิดเห็น เห็นด้วย/ไม่เห็นด้วยอย่างสุภาพ (B1 Discussion)',
    'ใช้วลี: In my opinion..., On the other hand..., I agree that..., However...',
    'news-b1-sleep-science',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 10, targetTab: 'review' },
      { text: 'Shadowing ข่าว Deep Sleep ความเร็ว 1.0x แบบ Focus Mode', minutes: 30, targetTab: 'teleprompter' },
      { text: 'ทำ Question อังกฤษ→ไทย บท Deep Sleep', minutes: 20, targetTab: 'quiz' },
    ]
  ),
  makeLesson(
    66, 10, 3, false,
    'อ่านเร็ว & จับใจความข่าว B1 ความเร็ว 1.1x–1.2x โดยไม่แปลในหัว',
    'ฝึกอ่านแบบคิดเป็นภาษาอังกฤษโดยตรง (Direct Comprehension)',
    'news-b1-sleep-science',
    [
      { text: 'ทวน SRS ประจำวัน', minutes: 15, targetTab: 'review' },
      { text: 'เปิดสมองรากศัพท์ 3D ทบทวนรากศัพท์ B1 หลักทั้งหมด', minutes: 20, targetTab: 'brain' },
      { text: 'อ่านข่าว Deep Sleep ความเร็ว 1.15x แบบไม่เปิดแปลไทย', minutes: 25, targetTab: 'teleprompter' },
    ]
  ),
  makeLesson(
    67, 10, 4, false,
    'ทวนไวยากรณ์ B1 ครบ 10 เสาหลัก & อุดรอยรั่วจุดที่ยังผิดบ่อย',
    'เช็กครบ: Present/Past Perfect, Conditionals, Passive, Relative, Reported Speech',
    'news-b1-sleep-science',
    [
      { text: 'ทบทวน Grammar Lab ทุกหมวด (Tense, V.1-2-3, Connectors, Affixes)', minutes: 25, targetTab: 'grammar' },
      { text: 'ทวนเรื่องสั้น B1 ที่ยังวิเคราะห์ไม่คล่อง', minutes: 20, targetTab: 'stories' },
      { text: 'เคลียร์ SRS ให้เหลือ 0 คำค้าง', minutes: 15, targetTab: 'review' },
    ]
  ),
  makeLesson(
    68, 10, 5, false,
    'ซ้อมใหญ่ก่อนสอบวัดระดับ B1 Preliminary',
    'ทดสอบอ่าน + ฟัง + Quiz + พูดตอบคำถามปลายเปิด 3 นาที',
    'news-b1-sleep-science',
    [
      { text: 'Shadowing ข่าว Deep Sleep ความเร็ว 1.0x ไฮไลต์เขียว 85%+', minutes: 25, targetTab: 'teleprompter' },
      { text: 'ทำ Quiz โหมดสะกดคำให้เต็ม 100%', minutes: 20, targetTab: 'quiz' },
      { text: 'ทวนคำศัพท์ SRS ทั้งหมด', minutes: 15, targetTab: 'review' },
    ]
  ),
  makeLesson(
    69, 10, 6, true,
    'เสาร์มาราธอน B1 (5 ชม.): ทบทวนข่าว B1 ทั้ง 5 เรื่อง + เรื่องสั้น 12 เรื่อง',
    'อ่านต่อเนื่องความเร็ว 1.0x+ และสรุปใจความทุกเรื่องด้วยโครงสร้างระดับ B1',
    'news-b1-sleep-science',
    [
      { text: 'ช่วงเช้า (90 นาที): ทบทวน Grammar Lab B1 ครบทุกหัวข้อ + กริยา 3 ช่อง', minutes: 90, targetTab: 'grammar' },
      { text: 'ช่วงสาย (90 นาที): มาราธอน Shadowing ข่าว B1 ทั้ง 5 เรื่องใน Focus Mode', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (60 นาที): ตรวจเรื่องสั้น B1 ทั้ง 6 เรื่อง + เคลียร์ Quiz ให้เฉลี่ยเกิน 85%', minutes: 60, targetTab: 'stories' },
      { text: 'ช่วงเย็น (60 นาที): ซ้อมพูด 4 หัวข้อ B1 (ประสบการณ์, เงื่อนไขสมมติ, ขั้นตอนงาน, ความคิดเห็น)', minutes: 60, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-experience' } },
    ]
  ),
  makeLesson(
    70, 10, 7, true,
    'อาทิตย์ปิดคอร์ส B1 (5 ชม.): สอบวัดระดับ CEFR B1 & ทดลองแตะ B2',
    'สอบพูดสด 5 นาทีเต็มเทียบวันแรก (A1 → B1) + ลองอ่านข่าว B2 (Climate Adaptation)',
    'news-b2-climate',
    [
      { text: 'ช่วงเช้า (60 นาที): เคลียร์ SRS 100% + สรุปคะแนนวินัยตลอด 10 สัปดาห์ (70 บท)', minutes: 60, targetTab: 'review' },
      { text: 'ช่วงสาย (90 นาที): ทดสอบอ่านข่าว B1 สด + ทดลองอ่านข่าว B2 (Climate Adaptation) 0.85x', minutes: 90, targetTab: 'teleprompter' },
      { text: 'ช่วงบ่าย (90 นาที): สอบพูดวัดผล B1 5 นาทีเต็ม (อดีต + ปัจจุบัน + อนาคต + เงื่อนไขสมมติ + เหตุผล)', minutes: 90, targetTab: 'practice', practice: { mode: 'free', level: 'B1', topicId: 'b1-solve-problem' } },
      { text: 'ช่วงเย็น (60 นาที): ทำ Quiz ปิดคอร์สและบันทึกผลสำเร็จระดับ CEFR B1!', minutes: 60, targetTab: 'quiz' },
    ]
  ),
];
