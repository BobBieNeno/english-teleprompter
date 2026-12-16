// Intensive 5-Week A1 -> A2 English Study Plan
// Schedule: Mon-Fri = 1 hr/day (60 min), Sat-Sun = 5+ hrs/day (300 min)
// Tailored to baseline: CEFR A1 (knows basic vocab, needs sentence structure, I vs I'm, plurals, 3 tenses, chunks, R/L & -s).

export const PLAN_META = {
  id: 'a1-to-a2-5w',
  title: 'แผนเร่งรัด A1 → A2 ใน 5 สัปดาห์',
  subtitle: 'จ.–ศ. วันละ 1 ชม. • ส.–อา. วันละ 5+ ชม. • ขาดวันไหนยกยอดไปวันถัดไปอัตโนมัติ',
  baseline: 'CEFR A1 (เริ่มต้น)',
  target: 'CEFR A2 (สื่อสารชีวิตประจำวันได้คล่อง)',
  totalWeeks: 5,
  totalDays: 35,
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
      { text: 'ฝึกแต่ง 5 ประโยคกิจวัตรของตัวเอง (I + V + O) ออกเสียงดังๆ', minutes: 10, targetTab: 'quiz' },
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
      { text: 'พูดประโยค I like / I don’t like อย่างละ 5 ประโยค', minutes: 15, targetTab: 'grammar' },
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
      { text: 'ช่วงเย็น (60 นาที): ทดสอบพูด 10 ประโยคเกี่ยวกับตัวเองและเมืองที่อยู่โดยไม่ดูโพย', minutes: 60, targetTab: 'quiz' },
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
      { text: 'พูดเปรียบเทียบ I do vs I am doing 5 คู่ประโยค', minutes: 20, targetTab: 'summary' },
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
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดบทสนทนาสั่งอาหาร & เล่าเรื่องงานของตัวเอง 2 นาที', minutes: 60, targetTab: 'quiz' },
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
      { text: 'พูดเล่า 5 อย่างที่ทำวันนี้เป็นอดีต (I woke up, I ate, I worked...)', minutes: 15, targetTab: 'review' },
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
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดเล่า "เมื่อวานทำอะไรบ้าง" ต่อเนื่อง 2 นาทีเต็ม', minutes: 60, targetTab: 'quiz' },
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
      { text: 'แต่งประโยคเชื่อมด้วย because และ so อย่างละ 3 ประโยค', minutes: 15, targetTab: 'summary' },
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
      { text: 'ฝึกพูดประโยค Can I... / I have to... / You should... อย่างละ 3 ประโยค', minutes: 15, targetTab: 'grammar' },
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
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดวางแผนเที่ยว/เป้าหมาย 3 เดือนข้างหน้าด้วย going to + because', minutes: 60, targetTab: 'quiz' },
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
      { text: 'ฝึกพูดสรุปงานของตัวเอง 1 นาที (อดีต + ปัจจุบัน + อนาคต)', minutes: 20, targetTab: 'summary' },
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
      { text: 'ช่วงเย็น (60 นาที): ฝึกพูดตอบ 6 หัวข้อ A2 (ตัวเอง/งาน/อาหาร/ท่องเที่ยว/อดีต/แผนอนาคต)', minutes: 60, targetTab: 'review' },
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
      { text: 'ช่วงบ่าย (90 นาที): ทดสอบพูดสด 3 นาทีเต็ม (แนะนำตัว + เล่าเมื่อวาน + แผนอนาคต + เหตุผล)', minutes: 90, targetTab: 'summary' },
      { text: 'ช่วงเย็น (60 นาที): บันทึกคะแนนจบคอร์ส A2 และตั้งเป้าหมายสู่ B1 ต่อในรอบหน้า', minutes: 60, targetTab: 'quiz' },
    ]
  ),
];
