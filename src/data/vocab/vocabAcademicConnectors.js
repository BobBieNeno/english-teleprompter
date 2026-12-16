// Oxford 3000/5000 Academic, Science, Healthcare, Psychology, Law & Discourse Connectors (150 Words)
// Prioritised by CEFR levels B1 and B2 with root/affix breakdowns, IPA, Thai phonetics, verbForms, and isConnector tags.

export const VOCAB_ACADEMIC_CONNECTORS = {
  // === 1. Discourse Connectors (30 words) ===
  "furthermore": {
    "word": "furthermore",
    "spelling": "F-U-R-T-H-E-R-M-O-R-E",
    "ipa": "/ˌfɝː.ðɚˈmɔːr/",
    "phonetic": "เฟอร์-เธอร์-มอร์",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ยิ่งไปกว่านั้น, นอกจากนี้",
    "level": "B2",
    "isConnector": true,
    "example": "Solar energy is clean; furthermore, it reduces monthly electricity bills.",
    "memoryTip": "Further (ไกลออกไป/เพิ่มเติม) + more (มากขึ้น) = ยิ่งไปกว่านั้น"
  },
  "moreover": {
    "word": "moreover",
    "spelling": "M-O-R-E-O-V-E-R",
    "ipa": "/mɔːrˈoʊ.vɚ/",
    "phonetic": "มอร์-โอ-เวอร์",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "นอกจากนี้, ยิ่งไปกว่านั้น",
    "level": "B2",
    "isConnector": true,
    "example": "The treatment is affordable; moreover, it has minimal side effects.",
    "memoryTip": "More (เพิ่ม) + over (เหนือขึ้นไปอีก) = เสริมน้ำหนักข้อมูลให้มากขึ้น"
  },
  "nevertheless": {
    "word": "nevertheless",
    "spelling": "N-E-V-E-R-T-H-E-L-E-S-S",
    "ipa": "/ˌnev.ɚ.ðəˈles/",
    "phonetic": "เนฟ-เวอร์-เดอะ-เลส",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "อย่างไรก็ตาม, ถึงกระนั้นก็ตาม",
    "level": "B2",
    "isConnector": true,
    "example": "The sample size was small; nevertheless, the findings were statistically clear.",
    "memoryTip": "Never (ไม่เคย) + the + less (น้อยลง) = ถึงอย่างไรก็ไม่ลดความจริง/ยังคงเป็นเช่นนั้น"
  },
  "consequently": {
    "word": "consequently",
    "spelling": "C-O-N-S-E-Q-U-E-N-T-L-Y",
    "ipa": "/ˈkɑːn.sə.kwənt.li/",
    "phonetic": "คอน-ซะ-เควินท์-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ดังนั้น, ส่งผลให้, ด้วยเหตุนี้",
    "level": "B2",
    "isConnector": true,
    "example": "Rainfall decreased sharply; consequently, regional reservoirs dropped to historic lows.",
    "memoryTip": "Con- (ร่วม/ตาม) + sequ- (ติดตาม) + -ent + -ly = ผลที่ตามมาด้วยเหตุนี้"
  },
  "meanwhile": {
    "word": "meanwhile",
    "spelling": "M-E-A-N-W-H-I-L-E",
    "ipa": "/ˈmiːn.waɪl/",
    "phonetic": "มีน-ไวล์",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ในขณะเดียวกัน, ระหว่างนั้น",
    "level": "B1",
    "isConnector": true,
    "example": "Surgeons prepared the operating room; meanwhile, nurses briefed the patient's family.",
    "memoryTip": "Mean (กึ่งกลาง/ระหว่าง) + while (ช่วงเวลา) = ในช่วงเวลาเดียวกันนั้น"
  },
  "otherwise": {
    "word": "otherwise",
    "spelling": "O-T-H-E-R-W-I-S-E",
    "ipa": "/ˈʌð.ɚ.waɪz/",
    "phonetic": "อัธ-เธอร์-ไวซ์",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "มิฉะนั้น, ในทางตรงกันข้าม",
    "level": "B1",
    "isConnector": true,
    "example": "Store vaccines at low temperatures; otherwise, their effectiveness declines rapidly.",
    "memoryTip": "Other (อื่น) + -wise (ในลักษณะ/วิธี) = หากเป็นวิธีอื่นหรือมิฉะนั้น"
  },
  "whereas": {
    "word": "whereas",
    "spelling": "W-H-E-R-E-A-S",
    "ipa": "/werˈæz/",
    "phonetic": "แวร์-แอส",
    "pos": "conjunction (คำสันธานเชื่อมความ)",
    "meaning": "ในขณะที่ (เปรียบเทียบความแตกต่าง)",
    "level": "B2",
    "isConnector": true,
    "example": "Viral infections require rest, whereas bacterial infections often respond to antibiotics.",
    "memoryTip": "Where (ที่ซึ่ง) + as (ดั่งเช่น) = ใช้เทียบสองฝั่งที่ต่างกันอย่างชัดเจน"
  },
  "nonetheless": {
    "word": "nonetheless",
    "spelling": "N-O-N-E-T-H-E-L-E-S-S",
    "ipa": "/ˌnʌn.ðəˈles/",
    "phonetic": "นัน-เดอะ-เลส",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "กระนั้นก็ตาม, แม้กระนั้น",
    "level": "B2",
    "isConnector": true,
    "example": "The legal appeal faced strong opposition; nonetheless, the court agreed to review it.",
    "memoryTip": "None (ไม่เลย) + the + less (น้อยลง) = ไม่น้อยไปกว่านั้นเลย (ถึงกระนั้นก็ตาม)"
  },
  "subsequently": {
    "word": "subsequently",
    "spelling": "S-U-B-S-E-Q-U-E-N-T-L-Y",
    "ipa": "/ˈsʌb.sɪ.kwənt.li/",
    "phonetic": "ซับ-ซิ-เควินท์-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ต่อมา, หลังจากนั้น",
    "level": "B2",
    "isConnector": true,
    "example": "The researchers published initial notes and subsequently released the full dataset.",
    "memoryTip": "Sub- (ถัดจาก/ใต้) + sequ- (ตามมา) + -ent + -ly = เหตุการณ์ที่ตามมาทีหลัง"
  },
  "specifically": {
    "word": "specifically",
    "spelling": "S-P-E-C-I-F-I-C-A-L-L-Y",
    "ipa": "/spəˈsɪf.ɪ.kəl.i/",
    "phonetic": "สเปอะ-ซิฟ-ฟิ-เคิล-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "โดยเฉพาะอย่างยิ่ง, อย่างเจาะจง",
    "level": "B2",
    "isConnector": true,
    "example": "The policy targets urban air quality, specifically particulate emissions from diesel trucks.",
    "memoryTip": "Spec- (มอง/ชนิด) + -fic (ทำ) + -ally = ชี้เฉพาะเจาะจงลงไป"
  },
  "accordingly": {
    "word": "accordingly",
    "spelling": "A-C-C-O-R-D-I-N-G-L-Y",
    "ipa": "/əˈkɔːr.dɪŋ.li/",
    "phonetic": "อะ-คอร์-ดิง-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ตามนั้น, จึงได้, อย่างสอดคล้องกัน",
    "level": "B2",
    "isConnector": true,
    "example": "The lab detected elevated radiation levels and adjusted safety protocols accordingly.",
    "memoryTip": "Ac- (เข้าหา) + cord- (ใจ/สอดคล้อง) + -ing + -ly = ดำเนินการให้สอดคล้องตามนั้น"
  },
  "additionally": {
    "word": "additionally",
    "spelling": "A-D-D-I-T-I-O-N-A-L-L-Y",
    "ipa": "/əˈdɪʃ.ən.əl.i/",
    "phonetic": "อะ-ดิช-เชิน-เนิล-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "นอกจากนี้, เพิ่มเติมจากนั้น",
    "level": "B2",
    "isConnector": true,
    "example": "Participants completed a memory test; additionally, their heart rate was monitored.",
    "memoryTip": "Add (เพิ่ม) + -tion (คำนาม) + -al + -ly = เพิ่มเติมเข้าไปอีก"
  },
  "alternatively": {
    "word": "alternatively",
    "spelling": "A-L-T-E-R-N-A-T-I-V-E-L-Y",
    "ipa": "/ɑːlˈtɝː.nə.tɪv.li/",
    "phonetic": "ออล-เทอร์-นะ-ทิฟว์-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "อีกทางเลือกหนึ่ง, หรือไม่ก็",
    "level": "B2",
    "isConnector": true,
    "example": "Patients may attend clinic sessions; alternatively, they can join remote consultations.",
    "memoryTip": "Alter- (อื่น/เปลี่ยน) + -native + -ly = เสนออีกทางเลือกหนึ่ง"
  },
  "arguably": {
    "word": "arguably",
    "spelling": "A-R-G-U-A-B-L-Y",
    "ipa": "/ˈɑːr.ɡju.ə.bli/",
    "phonetic": "อาร์-กิว-อะ-บลี",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "อาจกล่าวได้ว่า, เป็นที่โต้แย้งได้มีเหตุผลว่า",
    "level": "B2",
    "isConnector": true,
    "example": "Clean water access is arguably the most decisive factor in public longevity.",
    "memoryTip": "Argu- (พิสูจน์/โต้แย้ง) + -able (สามารถ) + -ly = สามารถอ้างเหตุผลสนับสนุนได้ว่า"
  },
  "comparatively": {
    "word": "comparatively",
    "spelling": "C-O-M-P-A-R-A-T-I-V-E-L-Y",
    "ipa": "/kəmˈper.ə.tɪv.li/",
    "phonetic": "คัม-แพ-ระ-ทิฟว์-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "เมื่อเปรียบเทียบกันแล้ว, ค่อนข้าง",
    "level": "B2",
    "isConnector": true,
    "example": "Recovery from laparoscopic surgery is comparatively swift.",
    "memoryTip": "Com- (ร่วม) + par- (เท่าเทียม/คู่) + -ative + -ly = เมื่อนำมาเทียบเคียงกันแล้ว"
  },
  "correspondingly": {
    "word": "correspondingly",
    "spelling": "C-O-R-R-E-S-P-O-N-D-I-N-G-L-Y",
    "ipa": "/ˌkɔːr.əˈspɑːn.dɪŋ.li/",
    "phonetic": "คอ-ระ-สปอน-ดิง-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "อย่างสอดคล้องตามสัดส่วนกัน",
    "level": "B2",
    "isConnector": true,
    "example": "As atmospheric carbon rose, ocean acidity increased correspondingly.",
    "memoryTip": "Cor- (ร่วม) + respond (ตอบสนอง) + -ing + -ly = เปลี่ยนแปลงสอดรับกันไป"
  },
  "essentially": {
    "word": "essentially",
    "spelling": "E-S-S-E-N-T-I-A-L-L-Y",
    "ipa": "/ɪˈsen.ʃəl.i/",
    "phonetic": "อิ-เซน-เชิล-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "โดยสาระสำคัญแล้ว, โดยพื้นฐาน",
    "level": "B2",
    "isConnector": true,
    "example": "Essentially, peer review acts as a quality filter before scientific publication.",
    "memoryTip": "Esse- (แก่นแท้/การมีอยู่) + -ntial + -ly = สรุปลงที่แก่นสำคัญ"
  },
  "evidently": {
    "word": "evidently",
    "spelling": "E-V-I-D-E-N-T-L-Y",
    "ipa": "/ˈev.ɪ.dənt.li/",
    "phonetic": "เอฟ-วิ-เดินท์-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "เห็นได้ชัดว่า, ตามหลักฐานปรากฏว่า",
    "level": "B2",
    "isConnector": true,
    "example": "Evidently, early sleep deprivation impairs logical decision-making.",
    "memoryTip": "E- (ออก) + vid- (เห็น) + -ent + -ly = ปรากฏชัดออกมาให้เห็น"
  },
  "hence": {
    "word": "hence",
    "spelling": "H-E-N-C-E",
    "ipa": "/hens/",
    "phonetic": "เฮนซ์",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ดังนั้น, ด้วยเหตุนี้จึง",
    "level": "B2",
    "isConnector": true,
    "example": "The enzyme breaks down rapidly in acid; hence, it requires a protective coating.",
    "memoryTip": "รากโบราณ 'จากจุดนี้' = จากเหตุผลนี้จึงเกิดผลตามมา (ใช้เชื่อมเหตุไปสู่ผล)"
  },
  "incidentally": {
    "word": "incidentally",
    "spelling": "I-N-C-I-D-E-N-T-A-L-L-Y",
    "ipa": "/ˌɪn.səˈden.təl.i/",
    "phonetic": "อิน-ซะ-เดน-เทิล-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "อนึ่ง, บังเอิญว่า, เสริมนิดหนึ่ง",
    "level": "B2",
    "isConnector": true,
    "example": "Incidentally, the same chemical compound was originally tested as a dye.",
    "memoryTip": "In- (เข้า) + cid- (ตก/เกิด) + -ent + -ally = เรื่องที่แทรกเสริมขึ้นมาพอดี"
  },
  "initially": {
    "word": "initially",
    "spelling": "I-N-I-T-I-A-L-L-Y",
    "ipa": "/ɪˈnɪʃ.əl.i/",
    "phonetic": "อิ-นิช-เชิล-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ในเบื้องต้น, ในตอนแรก",
    "level": "B2",
    "isConnector": true,
    "example": "Initially, the committee rejected the proposal due to insufficient ethical safeguards.",
    "memoryTip": "In- (เข้า) + it- (ไป/เริ่ม) + -ial + -ly = จุดเริ่มต้นในขั้นแรก"
  },
  "ironically": {
    "word": "ironically",
    "spelling": "I-R-O-N-I-C-A-L-L-Y",
    "ipa": "/aɪˈrɑː.nɪ.kəl.i/",
    "phonetic": "ไอ-รอน-นิ-เคิล-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "น่าขันตรงกันข้าม, อย่างพลิกผันน่าประหลาด",
    "level": "B2",
    "isConnector": true,
    "example": "Ironically, strict security warnings often make users ignore real alerts.",
    "memoryTip": "Iron- (การพูดประชด/ผลกลับตาลปัตร) + -ic + -ally = ผลลัพธ์สวนทางกับที่คาด"
  },
  "likewise": {
    "word": "likewise",
    "spelling": "L-I-K-E-W-I-S-E",
    "ipa": "/ˈlaɪk.waɪz/",
    "phonetic": "ไลค์-ไวซ์",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ในทำนองเดียวกัน, เช่นเดียวกัน",
    "level": "B2",
    "isConnector": true,
    "example": "Urban hospitals reported staff shortages; likewise, rural clinics struggled to recruit nurses.",
    "memoryTip": "Like (เหมือน) + -wise (ลักษณะ/วิธี) = ในลักษณะเดียวกัน"
  },
  "notably": {
    "word": "notably",
    "spelling": "N-O-T-A-B-L-Y",
    "ipa": "/ˈnoʊ.tə.bli/",
    "phonetic": "โน-ทะ-บลี",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "โดยเฉพาะอย่างยิ่ง, อย่างน่าสังเกต",
    "level": "B2",
    "isConnector": true,
    "example": "Several nations banned single-use plastics, notably across coastal municipalities.",
    "memoryTip": "Not- (จดจำ/สังเกต) + -able + -ly = โดดเด่นน่าจดจำให้หยิบยกมาชี้"
  },
  "presumably": {
    "word": "presumably",
    "spelling": "P-R-E-S-U-M-A-B-L-Y",
    "ipa": "/prɪˈzuː.mə.bli/",
    "phonetic": "พริ-ซู-มะ-บลี",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "สันนิษฐานได้ว่า, คาดว่าน่าจะ",
    "level": "B2",
    "isConnector": true,
    "example": "The fossils share dental traits; presumably, both species ate tough vegetation.",
    "memoryTip": "Pre- (ก่อน) + sum- (รับเอา/สมมติ) + -able + -ly = ถือเอาล่วงหน้าตามเหตุผลได้ว่า"
  },
  "similarly": {
    "word": "similarly",
    "spelling": "S-I-M-I-L-A-R-L-Y",
    "ipa": "/ˈsɪm.ə.lɚ.li/",
    "phonetic": "ซิม-มะ-เลอร์-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ในทำนองเดียวกัน, คล้ายคลึงกัน",
    "level": "B1",
    "isConnector": true,
    "example": "Regular exercise lowers stress; similarly, mindfulness practice calms heart rate.",
    "memoryTip": "Simil- (เหมือน/คล้าย) + -ar + -ly = เชื่อมประเด็นที่มีแนวโน้มคล้ายกัน"
  },
  "simultaneously": {
    "word": "simultaneously",
    "spelling": "S-I-M-U-L-T-A-N-E-O-U-S-L-Y",
    "ipa": "/ˌsaɪ.məlˈteɪ.ni.əs.li/",
    "phonetic": "ไซ-เมิล-เท-เนียส-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "พร้อมๆ กันในเวลาเดียวกัน",
    "level": "B2",
    "isConnector": true,
    "example": "Brain scans measured blood flow and electrical activity simultaneously.",
    "memoryTip": "Simul- (พร้อมกัน/เหมือนกัน) + -aneous + -ly = เกิดขึ้นพร้อมกันเป๊ะ"
  },
  "thereafter": {
    "word": "thereafter",
    "spelling": "T-H-E-R-E-A-F-T-E-R",
    "ipa": "/ˌðerˈæf.tɚ/",
    "phonetic": "แดร์-แอฟ-เทอร์",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "นับจากนั้นเป็นต้นมา, หลังจากนั้น",
    "level": "B2",
    "isConnector": true,
    "example": "The statute took effect in January, and inspections began monthly thereafter.",
    "memoryTip": "There (จุดนั้น) + after (หลังจาก) = นับจากเหตุการณ์นั้นเป็นต้นไป"
  },
  "thereby": {
    "word": "thereby",
    "spelling": "T-H-E-R-E-B-Y",
    "ipa": "/ˌðerˈbaɪ/",
    "phonetic": "แดร์-บาย",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ด้วยวิธีนั้นจึง, อันเป็นผลให้",
    "level": "B2",
    "isConnector": true,
    "example": "Filters trap airborne particles, thereby reducing respiratory irritation.",
    "memoryTip": "There (สิ่งนั้น) + by (โดยอาศัย) = ด้วยกลไกนั้นจึงก่อให้เกิดผลลัพธ์"
  },
  "ultimately": {
    "word": "ultimately",
    "spelling": "U-L-T-I-M-A-T-E-L-Y",
    "ipa": "/ˈʌl.tə.mət.li/",
    "phonetic": "อัล-ทะ-เมิท-ลี่",
    "pos": "adverb (คำกริยาวิเศษณ์เชื่อมความ)",
    "meaning": "ในท้ายที่สุด, โดยที่สุดแล้ว",
    "level": "B2",
    "isConnector": true,
    "example": "Ultimately, long-term public health depends on preventive primary care.",
    "memoryTip": "Ultim- (ไกลสุด/สุดท้าย) + -ate + -ly = บทสรุปปลายทางสุดท้าย"
  },

  // === 2. Academic Reading & Research (30 words) ===
  "hypothesis": {
    "word": "hypothesis",
    "spelling": "H-Y-P-O-T-H-E-S-I-S",
    "ipa": "/haɪˈpɑː.θə.sɪs/",
    "phonetic": "ไฮ-พอ-ธะ-ซิส",
    "pos": "noun (คำนาม)",
    "meaning": "สมมติฐาน",
    "level": "B2",
    "example": "The clinical trial was designed to test the researcher's main hypothesis.",
    "memoryTip": "Hypo- (ใต้/เบื้องต้น) + thesis (การวาง/ข้อเสนอ) = ข้อสมมติที่วางไว้รอพิสูจน์"
  },
  "methodology": {
    "word": "methodology",
    "spelling": "M-E-T-H-O-D-O-L-O-G-Y",
    "ipa": "/ˌmeθ.əˈdɑː.lə.dʒi/",
    "phonetic": "เมธ-ธะ-ดอล-ละ-จี",
    "pos": "noun (คำนาม)",
    "meaning": "ระเบียบวิธีวิจัย, ระบบวิธีการ",
    "level": "B2",
    "example": "Reviewers praised the transparent methodology used in the longitudinal survey.",
    "memoryTip": "Method (วิธีการ) + -logy (ศาสตร์/ระบบ) = ศาสตร์ว่าด้วยระเบียบวิธีศึกษา"
  },
  "empirical": {
    "word": "empirical",
    "spelling": "E-M-P-I-R-I-C-A-L",
    "ipa": "/ɪmˈpɪr.ɪ.kəl/",
    "phonetic": "อิม-พิ-ริ-เคิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เชิงประจักษ์, ที่ได้จากการทดลองหรือสังเกตจริง",
    "level": "B2",
    "example": "Policy changes should rest on empirical evidence rather than assumptions.",
    "memoryTip": "Em- (ใน) + peir- (ทดลอง/ประสบการณ์) + -ical = อิงประสบการณ์และการทดลองจริง"
  },
  "correlate": {
    "word": "correlate",
    "spelling": "C-O-R-R-E-L-A-T-E",
    "ipa": "/ˈkɔːr.ə.leɪt/",
    "phonetic": "คอ-ระ-เลท",
    "pos": "verb (คำกริยา)",
    "meaning": "มีความสัมพันธ์กัน, เชื่อมโยงสอดคล้องกัน",
    "level": "B2",
    "example": "Higher fiber intake tends to correlate with lower cholesterol levels.",
    "memoryTip": "Cor- (ร่วมกัน) + relate (เชื่อมโยง) = สัมพันธ์แปรผันร่วมกัน",
    "verbForms": {
      "v1": "correlate",
      "v2": "correlated",
      "v3": "correlated",
      "ving": "correlating"
    }
  },
  "synthesize": {
    "word": "synthesize",
    "spelling": "S-Y-N-T-H-E-S-I-Z-E",
    "ipa": "/ˈsɪn.θə.saɪz/",
    "phonetic": "ซิน-ธะ-ไซซ์",
    "pos": "verb (คำกริยา)",
    "meaning": "สังเคราะห์, ผสมผสานรวมเข้าด้วยกัน",
    "level": "B2",
    "example": "Literature reviews synthesize findings from dozens of independent studies.",
    "memoryTip": "Syn- (ร่วม/รวม) + thes- (วาง) + -ize (ทำให้) = นำข้อมูลมาวางรวมสังเคราะห์ใหม่",
    "verbForms": {
      "v1": "synthesize",
      "v2": "synthesized",
      "v3": "synthesized",
      "ving": "synthesizing"
    }
  },
  "extrapolate": {
    "word": "extrapolate",
    "spelling": "E-X-T-R-A-P-O-L-A-T-E",
    "ipa": "/ɪkˈstræp.ə.leɪt/",
    "phonetic": "อิค-สแทรพ-พะ-เลท",
    "pos": "verb (คำกริยา)",
    "meaning": "อนุมานขยายความ, คาดการณ์ต่อยอดจากข้อมูลที่มี",
    "level": "B2",
    "example": "Scientists caution against trying to extrapolate animal results directly to humans.",
    "memoryTip": "Extra- (นอกขอบเขต) + pol- (ขั้ว/จุด) + -ate = คาดเดาออกไปนอกช่วงข้อมูลที่มี",
    "verbForms": {
      "v1": "extrapolate",
      "v2": "extrapolated",
      "v3": "extrapolated",
      "ving": "extrapolating"
    }
  },
  "substantiate": {
    "word": "substantiate",
    "spelling": "S-U-B-S-T-A-N-T-I-A-T-E",
    "ipa": "/səbˈstæn.ʃi.eɪt/",
    "phonetic": "ซับ-สแตน-ชี-เอท",
    "pos": "verb (คำกริยา)",
    "meaning": "พิสูจน์ยืนยันด้วยหลักฐาน, ทำให้มีน้ำหนักน่าเชื่อถือ",
    "level": "B2",
    "example": "Prosecutors presented financial records to substantiate their fraud allegations.",
    "memoryTip": "Sub- (ใต้) + stant- (ยืน/แก่นสาร) + -ate = หาหลักฐานมายืนยันให้มีเนื้อหาหนักแน่น",
    "verbForms": {
      "v1": "substantiate",
      "v2": "substantiated",
      "v3": "substantiated",
      "ving": "substantiating"
    }
  },
  "refute": {
    "word": "refute",
    "spelling": "R-E-F-U-T-E",
    "ipa": "/rɪˈfjuːt/",
    "phonetic": "ริ-ฟิวท์",
    "pos": "verb (คำกริยา)",
    "meaning": "หักล้าง, โต้แย้งว่าไม่เป็นความจริง",
    "level": "B2",
    "example": "New DNA testing helped refute the earlier historical theory.",
    "memoryTip": "Re- (กลับ/ต้าน) + fut- (ตี/ผลัก) = ตีกลับข้อกล่าวหาหรือทฤษฎีเดิม",
    "verbForms": {
      "v1": "refute",
      "v2": "refuted",
      "v3": "refuted",
      "ving": "refuting"
    }
  },
  "disseminate": {
    "word": "disseminate",
    "spelling": "D-I-S-S-E-M-I-N-A-T-E",
    "ipa": "/dɪˈsem.ə.neɪt/",
    "phonetic": "ดิ-เซม-มะ-เนท",
    "pos": "verb (คำกริยา)",
    "meaning": "เผยแพร่, กระจายข้อมูลออกไปอย่างกว้างขวาง",
    "level": "B2",
    "example": "Open-access journals rapidly disseminate medical breakthroughs worldwide.",
    "memoryTip": "Dis- (กระจาย) + semin- (เมล็ดพันธุ์) + -ate = หว่านเมล็ดความรู้กระจายออกไป",
    "verbForms": {
      "v1": "disseminate",
      "v2": "disseminated",
      "v3": "disseminated",
      "ving": "disseminating"
    }
  },
  "paradigm": {
    "word": "paradigm",
    "spelling": "P-A-R-A-D-I-G-M",
    "ipa": "/ˈper.ə.daɪm/",
    "phonetic": "แพ-ระ-ไดม์",
    "pos": "noun (คำนาม)",
    "meaning": "กระบวนทัศน์, กรอบแนวคิดหลัก",
    "level": "B2",
    "example": "Preventive medicine represents a major paradigm shift in modern healthcare.",
    "memoryTip": "Para- (ข้างเคียง/เทียบ) + digm (แสดง/ชี้) = แบบแผนกรอบความคิดหลัก (ตัว g ไม่ออกเสียง)"
  },
  "criterion": {
    "word": "criterion",
    "spelling": "C-R-I-T-E-R-I-O-N",
    "ipa": "/kraɪˈtɪr.i.ən/",
    "phonetic": "ไคร-เทีย-เรียน",
    "pos": "noun (คำนาม)",
    "meaning": "เกณฑ์การตัดสิน (เอกพจน์; พหูพจน์คือ criteria)",
    "level": "B2",
    "example": "Reproducibility is a fundamental criterion for accepting scientific claims.",
    "memoryTip": "Crit- (ตัดสิน/แยกแยะ) + -erion = มาตรฐานที่ใช้แยกแยะตัดสิน"
  },
  "validity": {
    "word": "validity",
    "spelling": "V-A-L-I-D-I-T-Y",
    "ipa": "/vəˈlɪd.ə.t̬i/",
    "phonetic": "วะ-ลิด-ดะ-ที",
    "pos": "noun (คำนาม)",
    "meaning": "ความเที่ยงตรง, ความถูกต้องตามกฎหมายหรือหลักวิชา",
    "level": "B2",
    "example": "Control groups protect the internal validity of an experiment.",
    "memoryTip": "Val- (แข็งแรง/มีค่า) + -id + -ity = ความหนักแน่นเชื่อถือได้"
  },
  "inference": {
    "word": "inference",
    "spelling": "I-N-F-E-R-E-N-C-E",
    "ipa": "/ˈɪn.fɚ.əns/",
    "phonetic": "อิน-เฟอ-เรินซ์",
    "pos": "noun (คำนาม)",
    "meaning": "การอนุมาน, ข้อสรุปที่ตีความจากหลักฐาน",
    "level": "B2",
    "example": "Detectives drew a logical inference from the timestamped access logs.",
    "memoryTip": "In- (เข้า) + fer- (นำมา) + -ence = การดึงความหมายสรุปเข้ามาจากข้อมูล"
  },
  "discrepancy": {
    "word": "discrepancy",
    "spelling": "D-I-S-C-R-E-P-A-N-C-Y",
    "ipa": "/dɪˈskrep.ən.si/",
    "phonetic": "ดิส-เครพ-เพิน-ซี",
    "pos": "noun (คำนาม)",
    "meaning": "ความคลาดเคลื่อน, ความไม่สอดคล้องกัน",
    "level": "B2",
    "example": "Auditors investigated a minor discrepancy between reported and actual inventory.",
    "memoryTip": "Dis- (แยกต่าง) + crep- (เสียงแตก) + -ancy = สองสิ่งที่ฟังดูขัดแย้งไม่ตรงกัน"
  },
  "coherent": {
    "word": "coherent",
    "spelling": "C-O-H-E-R-E-N-T",
    "ipa": "/koʊˈhɪr.ənt/",
    "phonetic": "โค-เฮีย-เรินท์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "สอดคล้องเชื่อมโยงกันอย่างมีเหตุผล, ชัดเจน",
    "level": "B2",
    "example": "Each paragraph should build a coherent argument toward the conclusion.",
    "memoryTip": "Co- (ร่วมกัน) + her- (เกาะติด) + -ent = เนื้อหาเกาะเกี่ยวเชื่อมโยงกันดี"
  },
  "comprehensive": {
    "word": "comprehensive",
    "spelling": "C-O-M-P-R-E-H-E-N-S-I-V-E",
    "ipa": "/ˌkɑːm.prəˈhen.sɪv/",
    "phonetic": "คอม-พริ-เฮน-ซิฟว์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ครอบคลุมรอบด้าน, ละเอียดถี่ถ้วน",
    "level": "B2",
    "example": "The agency released a comprehensive report on mental health services.",
    "memoryTip": "Com- (ทั้งหมด) + prehend- (จับ/เข้าใจ) + -sive = จับรวมไว้ได้ครบทุกด้าน"
  },
  "preliminary": {
    "word": "preliminary",
    "spelling": "P-R-E-L-I-M-I-N-A-R-Y",
    "ipa": "/prɪˈlɪm.ə.ner.i/",
    "phonetic": "พริ-ลิม-มะ-แน-รี",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เบื้องต้น, ขั้นเตรียมการก่อนขั้นหลัก",
    "level": "B2",
    "example": "Preliminary data suggest the new vaccine triggers a strong immune response.",
    "memoryTip": "Pre- (ก่อน) + limin- (ธรณีประตู/ขอบเขต) + -ary = ขั้นก่อนก้าวเข้าสู่ตัวงานจริง"
  },
  "quantitative": {
    "word": "quantitative",
    "spelling": "Q-U-A-N-T-I-T-A-T-I-V-E",
    "ipa": "/ˈkwɑːn.tə.teɪ.t̬ɪv/",
    "phonetic": "ควอน-ทะ-เท-ทิฟว์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เชิงปริมาณ (วัดเป็นตัวเลขได้)",
    "level": "B2",
    "example": "Quantitative analysis relies on statistical models and numerical measurements.",
    "memoryTip": "Quant- (มากน้อยแค่ไหน/ปริมาณ) + -ative = เกี่ยวกับการวัดจำนวนตัวเลข"
  },
  "qualitative": {
    "word": "qualitative",
    "spelling": "Q-U-A-L-I-T-A-T-I-V-E",
    "ipa": "/ˈkwɑː.lə.teɪ.t̬ɪv/",
    "phonetic": "ควอ-ละ-เท-ทิฟว์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เชิงคุณภาพ (บรรยายลักษณะ ประสบการณ์ ความหมาย)",
    "level": "B2",
    "example": "Qualitative interviews revealed how patients felt during recovery.",
    "memoryTip": "Qual- (คุณลักษณะ/แบบไหน) + -ative = เน้นเจาะลึกคุณภาพและบริบท"
  },
  "plausible": {
    "word": "plausible",
    "spelling": "P-L-A-U-S-I-B-L-E",
    "ipa": "/ˈplɑː.zə.bəl/",
    "phonetic": "พลอ-ซะ-เบิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "มีเหตุผลน่าเป็นไปได้, น่าเชื่อถือ",
    "level": "B2",
    "example": "Pollution offers a plausible explanation for the decline in frog populations.",
    "memoryTip": "Plaus- (ปรบมือ/ยอมรับ) + -ible (สามารถ) = ฟังดูสมเหตุสมผลจนน่าปรบมือยอมรับ"
  },
  "cite": {
    "word": "cite",
    "spelling": "C-I-T-E",
    "ipa": "/saɪt/",
    "phonetic": "ไซท์",
    "pos": "verb (คำกริยา)",
    "meaning": "อ้างอิง, ยกมากล่าวถึงเป็นหลักฐาน",
    "level": "B2",
    "example": "Students must cite primary sources accurately in academic essays.",
    "memoryTip": "Cit- (เรียกตัว/อัญเชิญ) = เรียกชื่อผู้เขียนหรือกฎหมายขึ้นมาอ้าง",
    "verbForms": {
      "v1": "cite",
      "v2": "cited",
      "v3": "cited",
      "ving": "citing"
    }
  },
  "scrutinize": {
    "word": "scrutinize",
    "spelling": "S-C-R-U-T-I-N-I-Z-E",
    "ipa": "/ˈskruː.t̬ən.aɪz/",
    "phonetic": "สครู-ทะ-ไนซ์",
    "pos": "verb (คำกริยา)",
    "meaning": "ตรวจสอบอย่างละเอียดถี่ถ้วน, เพ่งพินิจ",
    "level": "B2",
    "example": "Ethics boards scrutinize every consent form before approving clinical trials.",
    "memoryTip": "Scrut- (ค้นหา/ตรวจตรา) + -inize = ตรวจค้นทุกซอกมุมอย่างเข้มงวด",
    "verbForms": {
      "v1": "scrutinize",
      "v2": "scrutinized",
      "v3": "scrutinized",
      "ving": "scrutinizing"
    }
  },
  "articulate": {
    "word": "articulate",
    "spelling": "A-R-T-I-C-U-L-A-T-E",
    "ipa": "/ɑːrˈtɪk.jə.leɪt/",
    "phonetic": "อาร์-ทิค-คิว-เลท",
    "pos": "verb (คำกริยา)",
    "meaning": "เรียบเรียงและถ่ายทอดความคิดอย่างชัดเจน",
    "level": "B2",
    "example": "The lawyer managed to articulate complex constitutional principles clearly.",
    "memoryTip": "Artic- (ข้อต่อ/เชื่อม) + -ulate = เชื่อมถ้อยคำเป็นข้อๆ ได้อย่างชัดถ้อยชัดคำ",
    "verbForms": {
      "v1": "articulate",
      "v2": "articulated",
      "v3": "articulated",
      "ving": "articulating"
    }
  },
  "compile": {
    "word": "compile",
    "spelling": "C-O-M-P-I-L-E",
    "ipa": "/kəmˈpaɪl/",
    "phonetic": "คัม-ไพล์",
    "pos": "verb (คำกริยา)",
    "meaning": "รวบรวมและจัดทำเป็นชุดข้อมูล",
    "level": "B2",
    "example": "The ministry compiled hospital statistics from fifty regional clinics.",
    "memoryTip": "Com- (รวม) + pil- (กอง/มัด) = นำข้อมูลมากองรวมเรียบเรียงเป็นเล่ม",
    "verbForms": {
      "v1": "compile",
      "v2": "compiled",
      "v3": "compiled",
      "ving": "compiling"
    }
  },
  "verify": {
    "word": "verify",
    "spelling": "V-E-R-I-F-Y",
    "ipa": "/ˈver.ə.faɪ/",
    "phonetic": "เว-ระ-ไฟ",
    "pos": "verb (คำกริยา)",
    "meaning": "ตรวจสอบยืนยันความถูกต้องแท้จริง",
    "level": "B2",
    "example": "Independent labs attempted to verify the surprising chemical measurement.",
    "memoryTip": "Ver- (จริง) + -ify (ทำให้) = พิสูจน์ให้แน่ชัดว่าเป็นความจริง",
    "verbForms": {
      "v1": "verify",
      "v2": "verified",
      "v3": "verified",
      "ving": "verifying"
    }
  },
  "implication": {
    "word": "implication",
    "spelling": "I-M-P-L-I-C-A-T-I-O-N",
    "ipa": "/ˌɪm.pləˈkeɪ.ʃən/",
    "phonetic": "อิม-พลิ-เค-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "นัยสำคัญ, ผลกระทบที่ตามมาโดยนัย",
    "level": "B2",
    "example": "This discovery has profound implications for future cancer therapies.",
    "memoryTip": "Im- (ใน) + plic- (พับ/ซ่อน) + -ation = สิ่งที่พับแฝงอยู่หรือผลพวงที่โยงถึง"
  },
  "phenomenon": {
    "word": "phenomenon",
    "spelling": "P-H-E-N-O-M-E-N-O-N",
    "ipa": "/fəˈnɑː.mə.nɑːn/",
    "phonetic": "ฟะ-นอม-มะ-นอน",
    "pos": "noun (คำนาม)",
    "meaning": "ปรากฏการณ์ (เอกพจน์; พหูพจน์คือ phenomena)",
    "level": "B2",
    "example": "Solar eclipses are a predictable astronomical phenomenon.",
    "memoryTip": "Pheno- (ปรากฏ/ส่องแสง) + -menon = สิ่งที่ปรากฏให้สังเกตเห็น"
  },
  "parameter": {
    "word": "parameter",
    "spelling": "P-A-R-A-M-E-T-E-R",
    "ipa": "/pəˈræm.ə.t̬ɚ/",
    "phonetic": "พะ-แรม-มะ-เทอร์",
    "pos": "noun (คำนาม)",
    "meaning": "พารามิเตอร์, ขอบเขตหรือตัวแปรกำหนดเกณฑ์",
    "level": "B2",
    "example": "Researchers defined strict age parameters before recruiting volunteers.",
    "memoryTip": "Para- (เคียงข้าง/กรอบ) + meter (วัด) = ค่าที่ใช้วัดกรอบขอบเขต"
  },
  "variable": {
    "word": "variable",
    "spelling": "V-A-R-I-A-B-L-E",
    "ipa": "/ˈver.i.ə.bəl/",
    "phonetic": "แว-รี-อะ-เบิล",
    "pos": "noun (คำนาม)",
    "meaning": "ตัวแปร, สิ่งที่เปลี่ยนแปลงค่าได้",
    "level": "B2",
    "example": "Temperature is a critical variable in chemical reaction speeds.",
    "memoryTip": "Vari- (หลากหลาย/เปลี่ยน) + -able (ได้) = ตัวแปรที่แปรผันได้"
  },
  "anomalous": {
    "word": "anomalous",
    "spelling": "A-N-O-M-A-L-O-U-S",
    "ipa": "/əˈnɑː.mə.ləs/",
    "phonetic": "อะ-นอม-มะ-ลัส",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ผิดปกติ, แตกต่างไปจากกฎเกณฑ์ทั่วไป",
    "level": "B2",
    "example": "Sensors flagged an anomalous spike in coastal water acidity.",
    "memoryTip": "An- (ไม่) + homal- (สม่ำเสมอ/เรียบ) + -ous = ไม่สม่ำเสมอเหมือนปกติ"
  },

  // === 3. Science & Environment (30 words) ===
  "molecule": {
    "word": "molecule",
    "spelling": "M-O-L-E-C-U-L-E",
    "ipa": "/ˈmɑː.lɪ.kjuːl/",
    "phonetic": "มอล-ลิ-คิวล์",
    "pos": "noun (คำนาม)",
    "meaning": "โมเลกุล",
    "level": "B2",
    "example": "Each water molecule contains two hydrogen atoms bonded to one oxygen atom.",
    "memoryTip": "Mole- (มวล) + -cule (เล็กจิ๋ว) = ก้อนมวลสารขนาดเล็กที่สุดที่คงคุณสมบัติ"
  },
  "organism": {
    "word": "organism",
    "spelling": "O-R-G-A-N-I-S-M",
    "ipa": "/ˈɔːr.ɡən.ɪ.zəm/",
    "phonetic": "ออร์-กะ-นิ-ซึม",
    "pos": "noun (คำนาม)",
    "meaning": "สิ่งมีชีวิต",
    "level": "B2",
    "example": "Every living organism adapts gradually to changes in its habitat.",
    "memoryTip": "Organ- (อวัยวะ/ระบบ) + -ism (สภาวะ/สิ่ง) = สิ่งมีชีวิตที่มีระบบอวัยวะทำงาน"
  },
  "ecosystem": {
    "word": "ecosystem",
    "spelling": "E-C-O-S-Y-S-T-E-M",
    "ipa": "/ˈiː.koʊˌsɪs.təm/",
    "phonetic": "อี-โค-ซิส-เทิม",
    "pos": "noun (คำนาม)",
    "meaning": "ระบบนิเวศ",
    "level": "B1",
    "example": "Coral reefs support a remarkably diverse marine ecosystem.",
    "memoryTip": "Eco- (บ้าน/สิ่งแวดล้อม) + system (ระบบ) = ระบบบ้านของสิ่งมีชีวิตทั้งปวง"
  },
  "photosynthesis": {
    "word": "photosynthesis",
    "spelling": "P-H-O-T-O-S-Y-N-T-H-E-S-I-S",
    "ipa": "/ˌfoʊ.t̬oʊˈsɪn.θə.sɪs/",
    "phonetic": "โฟ-โท-ซิน-ธะ-ซิส",
    "pos": "noun (คำนาม)",
    "meaning": "การสังเคราะห์ด้วยแสง",
    "level": "B2",
    "example": "Plants convert sunlight into chemical energy through photosynthesis.",
    "memoryTip": "Photo- (แสง) + syn- (รวม) + thesis (วาง/สร้าง) = สร้างอาหารโดยใช้แสง"
  },
  "catalyst": {
    "word": "catalyst",
    "spelling": "C-A-T-A-L-Y-S-T",
    "ipa": "/ˈkæt̬.əl.ɪst/",
    "phonetic": "แคท-ทะ-ลิสท์",
    "pos": "noun (คำนาม)",
    "meaning": "ตัวเร่งปฏิกิริยา, ตัวจุดประกายการเปลี่ยนแปลง",
    "level": "B2",
    "example": "An enzyme acts as a biological catalyst inside living cells.",
    "memoryTip": "Cata- (ลง/ตลอด) + lys- (คลาย/สลาย) = ตัวช่วยปลดล็อกให้ปฏิกิริยาเกิดเร็วขึ้น"
  },
  "isotope": {
    "word": "isotope",
    "spelling": "I-S-O-T-O-P-E",
    "ipa": "/ˈaɪ.sə.toʊp/",
    "phonetic": "ไอ-ซะ-โทพ",
    "pos": "noun (คำนาม)",
    "meaning": "ไอโซโทป (ธาตุชนิดเดียวกันที่มีจำนวนนิวตรอนต่างกัน)",
    "level": "B2",
    "example": "Archaeologists measure a carbon isotope to estimate the age of ancient bones.",
    "memoryTip": "Iso- (เท่ากัน/เดียวกัน) + top- (ตำแหน่ง) = อยู่ตำแหน่งเดียวกันในตารางธาตุ"
  },
  "radiation": {
    "word": "radiation",
    "spelling": "R-A-D-I-A-T-I-O-N",
    "ipa": "/ˌreɪ.diˈeɪ.ʃən/",
    "phonetic": "เร-ดิ-เอ-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "รังสี, การแผ่รังสี",
    "level": "B2",
    "example": "The ozone layer shields Earth from harmful ultraviolet radiation.",
    "memoryTip": "Radi- (รัศมี/แสงแผ่ออก) + -ation = พลังงานที่แผ่ออกเป็นรัศมี"
  },
  "emission": {
    "word": "emission",
    "spelling": "E-M-I-S-S-I-O-N",
    "ipa": "/ɪˈmɪʃ.ən/",
    "phonetic": "อิ-มิช-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "การปล่อยออกมา (ก๊าซ ความร้อน หรือรังสี)",
    "level": "B2",
    "example": "Electric transit buses significantly cut carbon dioxide emission.",
    "memoryTip": "E- (ออก) + miss- (ส่ง) + -ion = สิ่งที่ถูกส่งหรือปล่อยออกไป"
  },
  "biodiversity": {
    "word": "biodiversity",
    "spelling": "B-I-O-D-I-V-E-R-S-I-T-Y",
    "ipa": "/ˌbaɪ.oʊ.dɪˈvɝː.sə.t̬i/",
    "phonetic": "ไบ-โอ-ได-เวอร์-ซะ-ที",
    "pos": "noun (คำนาม)",
    "meaning": "ความหลากหลายทางชีวภาพ",
    "level": "B2",
    "example": "Deforestation threatens global biodiversity across tropical rainforests.",
    "memoryTip": "Bio- (ชีวิต) + di- (แยก) + vers- (หัน/ต่าง) + -ity = ความหลากหลายของสิ่งมีชีวิต"
  },
  "thermal": {
    "word": "thermal",
    "spelling": "T-H-E-R-M-A-L",
    "ipa": "/ˈθɝː.məl/",
    "phonetic": "เธอร์-เมิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เกี่ยวกับความร้อน, ทางความร้อน",
    "level": "B2",
    "example": "Thermal cameras detect heat loss through poorly insulated walls.",
    "memoryTip": "Therm- (ความร้อน) + -al = เกี่ยวข้องกับความร้อน (เช่น thermometer)"
  },
  "synthetic": {
    "word": "synthetic",
    "spelling": "S-Y-N-T-H-E-T-I-C",
    "ipa": "/sɪnˈθet̬.ɪk/",
    "phonetic": "ซิน-เธท-ทิค",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "สังเคราะห์, ที่มนุษย์สร้างขึ้นเลียนแบบธรรมชาติ",
    "level": "B2",
    "example": "Many modern surgical threads are made from safe synthetic polymers.",
    "memoryTip": "Syn- (รวม) + thet- (วาง/สร้าง) + -ic = ถูกสังเคราะห์ประกอบขึ้น"
  },
  "volatile": {
    "word": "volatile",
    "spelling": "V-O-L-A-T-I-L-E",
    "ipa": "/ˈvɑː.lə.t̬əl/",
    "phonetic": "วอล-ละ-เทิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ระเหยง่าย, ผันผวนเปลี่ยนแปลงรวดเร็ว",
    "level": "B2",
    "example": "Volatile organic compounds evaporate quickly at room temperature.",
    "memoryTip": "Vol- (บิน/ลอย) + -atile = พร้อมจะโบยบินระเหยหรือแปรปรวนได้ง่าย"
  },
  "decompose": {
    "word": "decompose",
    "spelling": "D-E-C-O-M-P-O-S-E",
    "ipa": "/ˌdiː.kəmˈpoʊz/",
    "phonetic": "ดี-คัม-โพส",
    "pos": "verb (คำกริยา)",
    "meaning": "ย่อยสลาย, เน่าเปื่อยสลายตัว",
    "level": "B2",
    "example": "Microorganisms help fallen leaves decompose into nutrient-rich soil.",
    "memoryTip": "De- (ย้อนกลับ/แยก) + com- (ร่วม) + pose (วาง) = แยกองค์ประกอบให้สลายตัว",
    "verbForms": {
      "v1": "decompose",
      "v2": "decomposed",
      "v3": "decomposed",
      "ving": "decomposing"
    }
  },
  "evaporate": {
    "word": "evaporate",
    "spelling": "E-V-A-P-O-R-A-T-E",
    "ipa": "/ɪˈvæp.ə.reɪt/",
    "phonetic": "อิ-แวพ-พะ-เรท",
    "pos": "verb (คำกริยา)",
    "meaning": "ระเหยกลายเป็นไอ, จางหายไป",
    "level": "B2",
    "example": "Surface water tends to evaporate faster under direct midday sunlight.",
    "memoryTip": "E- (ออก) + vapor (ไอ) + -ate = เปลี่ยนสถานะลอยออกเป็นไอ",
    "verbForms": {
      "v1": "evaporate",
      "v2": "evaporated",
      "v3": "evaporated",
      "ving": "evaporating"
    }
  },
  "condense": {
    "word": "condense",
    "spelling": "C-O-N-D-E-N-S-E",
    "ipa": "/kənˈdens/",
    "phonetic": "คัน-เดนซ์",
    "pos": "verb (คำกริยา)",
    "meaning": "ควบแน่น, ย่อความให้กระชับ",
    "level": "B2",
    "example": "Warm water vapor begins to condense when it touches cold glass.",
    "memoryTip": "Con- (เข้าด้วยกัน) + dense (หนาแน่น) = รวมตัวให้หนาแน่นขึ้น",
    "verbForms": {
      "v1": "condense",
      "v2": "condensed",
      "v3": "condensed",
      "ving": "condensing"
    }
  },
  "mutate": {
    "word": "mutate",
    "spelling": "M-U-T-A-T-E",
    "ipa": "/ˈmjuː.teɪt/",
    "phonetic": "มิว-เทท",
    "pos": "verb (คำกริยา)",
    "meaning": "กลายพันธุ์, เปลี่ยนแปลงโครงสร้างพันธุกรรม",
    "level": "B2",
    "example": "Rapidly dividing viruses can mutate and evade older antibodies.",
    "memoryTip": "Mut- (เปลี่ยน) + -ate = เปลี่ยนแปลงรหัสพันธุกรรม (mutation)",
    "verbForms": {
      "v1": "mutate",
      "v2": "mutated",
      "v3": "mutated",
      "ving": "mutating"
    }
  },
  "replicate": {
    "word": "replicate",
    "spelling": "R-E-P-L-I-C-A-T-E",
    "ipa": "/ˈrep.lɪ.keɪt/",
    "phonetic": "เรพ-ลิ-เคท",
    "pos": "verb (คำกริยา)",
    "meaning": "จำลองแบบ, ทำซ้ำผลการทดลอง",
    "level": "B2",
    "example": "Other universities tried to replicate the landmark physics experiment.",
    "memoryTip": "Re- (อีกครั้ง) + plic- (พับ/ซ้อน) + -ate = พับทบสร้างสำเนาซ้ำเหมือนเดิม",
    "verbForms": {
      "v1": "replicate",
      "v2": "replicated",
      "v3": "replicated",
      "ving": "replicating"
    }
  },
  "fluctuate": {
    "word": "fluctuate",
    "spelling": "F-L-U-C-T-U-A-T-E",
    "ipa": "/ˈflʌk.tʃu.eɪt/",
    "phonetic": "ฟลัค-ชู-เอท",
    "pos": "verb (คำกริยา)",
    "meaning": "ขึ้นๆ ลงๆ, ผันผวนไม่คงที่",
    "level": "B2",
    "example": "Blood sugar levels naturally fluctuate throughout the day after meals.",
    "memoryTip": "Fluct- (คลื่น/ไหล) + -uate = เคลื่อนขึ้นลงเป็นระลอกคลื่น",
    "verbForms": {
      "v1": "fluctuate",
      "v2": "fluctuated",
      "v3": "fluctuated",
      "ving": "fluctuating"
    }
  },
  "calibrate": {
    "word": "calibrate",
    "spelling": "C-A-L-I-B-R-A-T-E",
    "ipa": "/ˈkæl.ə.breɪt/",
    "phonetic": "แคล-ละ-เบรท",
    "pos": "verb (คำกริยา)",
    "meaning": "สอบเทียบเครื่องมือ, ปรับตั้งค่าให้เที่ยงตรง",
    "level": "B2",
    "example": "Technicians calibrate laboratory scales weekly to prevent measurement drift.",
    "memoryTip": "Caliber (ขนาดมาตรฐาน) + -ate = ปรับเทียบเครื่องวัดให้ตรงมาตรฐาน",
    "verbForms": {
      "v1": "calibrate",
      "v2": "calibrated",
      "v3": "calibrated",
      "ving": "calibrating"
    }
  },
  "accelerate": {
    "word": "accelerate",
    "spelling": "A-C-C-E-L-E-R-A-T-E",
    "ipa": "/əkˈsel.ə.reɪt/",
    "phonetic": "แอค-เซล-ละ-เรท",
    "pos": "verb (คำกริยา)",
    "meaning": "เร่งความเร็ว, ทำให้เกิดเร็วขึ้น",
    "level": "B2",
    "example": "Warming oceans accelerate the melting of polar ice shelves.",
    "memoryTip": "Ac- (เข้าหา) + celer- (เร็ว) + -ate = เร่งจังหวะให้เร็วขึ้น",
    "verbForms": {
      "v1": "accelerate",
      "v2": "accelerated",
      "v3": "accelerated",
      "ving": "accelerating"
    }
  },
  "equilibrium": {
    "word": "equilibrium",
    "spelling": "E-Q-U-I-L-I-B-R-I-U-M",
    "ipa": "/ˌiː.kwəˈlɪb.ri.əm/",
    "phonetic": "อี-ควะ-ลิบ-เรียม",
    "pos": "noun (คำนาม)",
    "meaning": "ภาวะสมดุล",
    "level": "B2",
    "example": "Predator and prey numbers often settle into a natural equilibrium.",
    "memoryTip": "Equi- (เท่ากัน) + libr- (ตาชั่ง) + -ium = ตาชั่งสองข้างเท่ากันพอดี"
  },
  "spectrum": {
    "word": "spectrum",
    "spelling": "S-P-E-C-T-R-U-M",
    "ipa": "/ˈspek.trəm/",
    "phonetic": "สเปค-ทรัม",
    "pos": "noun (คำนาม)",
    "meaning": "สเปกตรัม, ช่วงกว้างของแสง สี หรือระดับอาการ",
    "level": "B2",
    "example": "Visible light forms only a narrow slice of the electromagnetic spectrum.",
    "memoryTip": "Spectr- (มองเห็น/ภาพปรากฏ) + -um = แถบช่วงที่แผ่ออกมาให้เห็น"
  },
  "gravity": {
    "word": "gravity",
    "spelling": "G-R-A-V-I-T-Y",
    "ipa": "/ˈɡræv.ə.t̬i/",
    "phonetic": "แกรฟ-วะ-ที",
    "pos": "noun (คำนาม)",
    "meaning": "แรงโน้มถ่วง, ความรุนแรงหนักหน่วง",
    "level": "B1",
    "example": "Earth's gravity keeps satellites and the Moon in stable orbits.",
    "memoryTip": "Grav- (หนัก/ดึงลง) + -ity = แรงดึงดูดมวลหนัก (และแปลว่าความหนักหน่วง)"
  },
  "velocity": {
    "word": "velocity",
    "spelling": "V-E-L-O-C-I-T-Y",
    "ipa": "/vəˈlɑː.sə.t̬i/",
    "phonetic": "วะ-ลอส-ซะ-ที",
    "pos": "noun (คำนาม)",
    "meaning": "ความเร็ว (ที่มีทิศทางกำกับ)",
    "level": "B2",
    "example": "Engineers calculated the wind velocity required to turn the turbine blades.",
    "memoryTip": "Veloc- (รวดเร็ว) + -ity = อัตราความเร็วเชิงฟิสิกส์"
  },
  "erosion": {
    "word": "erosion",
    "spelling": "E-R-O-S-I-O-N",
    "ipa": "/ɪˈroʊ.ʒən/",
    "phonetic": "อิ-โร-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "การกัดเซาะ, การสึกกร่อน",
    "level": "B2",
    "example": "Planting mangrove trees helps prevent severe coastal erosion.",
    "memoryTip": "E- (ออก) + ros- (กัดแทะ) + -ion = น้ำหรือลมค่อยๆ กัดเซาะเนื้อดินออกไป"
  },
  "renewable": {
    "word": "renewable",
    "spelling": "R-E-N-E-W-A-B-L-E",
    "ipa": "/rɪˈnuː.ə.bəl/",
    "phonetic": "ริ-นิว-อะ-เบิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "หมุนเวียนใช้ใหม่ได้, ทดแทนได้",
    "level": "B2",
    "example": "Wind and solar power are leading sources of renewable electricity.",
    "memoryTip": "Re- (อีกครั้ง) + new (ใหม่) + -able (ได้) = เกิดทดแทนใหม่ได้เรื่อยๆ"
  },
  "finite": {
    "word": "finite",
    "spelling": "F-I-N-I-T-E",
    "ipa": "/ˈfaɪ.naɪt/",
    "phonetic": "ไฟ-ไนท์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "มีขีดจำกัด, มีวันหมดสิ้น",
    "level": "B2",
    "example": "Fossil fuels are finite resources that take millions of years to form.",
    "memoryTip": "Fin- (ขอบเขต/จุดจบ) + -ite = มีจุดสิ้นสุด (ตรงข้ามกับ infinite)"
  },
  "microscopic": {
    "word": "microscopic",
    "spelling": "M-I-C-R-O-S-C-O-P-I-C",
    "ipa": "/ˌmaɪ.krəˈskɑː.pɪk/",
    "phonetic": "ไม-โคร-สคอพ-พิค",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เล็กมากจนต้องส่องด้วยกล้องจุลทรรศน์",
    "level": "B2",
    "example": "Microscopic plastic fibers were detected inside deep-sea sediment samples.",
    "memoryTip": "Micro- (เล็กจิ๋ว) + scop- (ส่องดู) + -ic = เล็กระดับกล้องจุลทรรศน์"
  },
  "magnetic": {
    "word": "magnetic",
    "spelling": "M-A-G-N-E-T-I-C",
    "ipa": "/mæɡˈnet̬.ɪk/",
    "phonetic": "แมก-เนท-ทิค",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เกี่ยวกับแม่เหล็ก, มีแรงดึงดูด",
    "level": "B2",
    "example": "Hospital MRI machines use powerful magnetic fields to image soft tissues.",
    "memoryTip": "Magnet (แม่เหล็ก) + -ic = มีสมบัติแม่เหล็กดึงดูด"
  },
  "toxic": {
    "word": "toxic",
    "spelling": "T-O-X-I-C",
    "ipa": "/ˈtɑːk.sɪk/",
    "phonetic": "ทอค-ซิค",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เป็นพิษ, มีพิษภัย",
    "level": "B2",
    "example": "Improper battery disposal can leak toxic heavy metals into groundwater.",
    "memoryTip": "Tox- (พิษ) + -ic = มีพิษ (รากเดียวกับ detox / toxicology)"
  },

  // === 4. Healthcare & Medicine (30 words) ===
  "diagnosis": {
    "word": "diagnosis",
    "spelling": "D-I-A-G-N-O-S-I-S",
    "ipa": "/ˌdaɪ.əɡˈnoʊ.sɪs/",
    "phonetic": "ได-แอค-โน-ซิส",
    "pos": "noun (คำนาม)",
    "meaning": "การวินิจฉัยโรค",
    "level": "B2",
    "example": "Early diagnosis greatly improves survival rates for many chronic illnesses.",
    "memoryTip": "Dia- (ทะลุ/แยกแยะ) + gno- (รู้) + -sis = รู้แยกแยะสาเหตุของโรค"
  },
  "symptom": {
    "word": "symptom",
    "spelling": "S-Y-M-P-T-O-M",
    "ipa": "/ˈsɪmp.təm/",
    "phonetic": "ซิมพ์-เทิม",
    "pos": "noun (คำนาม)",
    "meaning": "อาการของโรค",
    "level": "B1",
    "example": "Persistent fatigue can be a common symptom of iron deficiency.",
    "memoryTip": "Sym- (ร่วม) + ptom- (ตก/เกิด) = สิ่งที่เกิดขึ้นร่วมกับโรคให้สังเกต"
  },
  "therapy": {
    "word": "therapy",
    "spelling": "T-H-E-R-A-P-Y",
    "ipa": "/ˈθer.ə.pi/",
    "phonetic": "เธ-ระ-พี",
    "pos": "noun (คำนาม)",
    "meaning": "การบำบัดรักษา",
    "level": "B2",
    "example": "Physical therapy helped the athlete regain full knee mobility.",
    "memoryTip": "Therap- (ดูแลรักษา) + -y = กระบวนการบำบัดฟื้นฟู"
  },
  "vaccine": {
    "word": "vaccine",
    "spelling": "V-A-C-C-I-N-E",
    "ipa": "/vækˈsiːn/",
    "phonetic": "แวค-ซีน",
    "pos": "noun (คำนาม)",
    "meaning": "วัคซีน",
    "level": "B2",
    "example": "Public health clinics distributed the annual flu vaccine before winter.",
    "memoryTip": "Vacc- (วัว - จากวัคซีนฝีดาษวัวยุคแรก) + -ine = สารกระตุ้นภูมิคุ้มกัน"
  },
  "antibiotic": {
    "word": "antibiotic",
    "spelling": "A-N-T-I-B-I-O-T-I-C",
    "ipa": "/ˌæn.t̬i.baɪˈɑː.t̬ɪk/",
    "phonetic": "แอน-ไท-ไบ-ออท-ทิค",
    "pos": "noun (คำนาม)",
    "meaning": "ยาปฏิชีวนะ",
    "level": "B2",
    "example": "Doctors advise finishing the full antibiotic course to prevent resistance.",
    "memoryTip": "Anti- (ต่อต้าน) + bio- (สิ่งมีชีวิต/แบคทีเรีย) + -tic = ยาต้านเชื้อแบคทีเรีย"
  },
  "immunity": {
    "word": "immunity",
    "spelling": "I-M-M-U-N-I-T-Y",
    "ipa": "/ɪˈmjuː.nə.t̬i/",
    "phonetic": "อิม-มิว-นะ-ที",
    "pos": "noun (คำนาม)",
    "meaning": "ภูมิคุ้มกัน, ความคุ้มกันทางกฎหมาย",
    "level": "B2",
    "example": "Balanced nutrition and adequate sleep strengthen natural immunity.",
    "memoryTip": "Im- (ไม่) + mun- (ภาระ/ติดค้าง) + -ity = ได้รับการยกเว้นพ้นจากโรคหรือโทษ"
  },
  "inflammation": {
    "word": "inflammation",
    "spelling": "I-N-F-L-A-M-M-A-T-I-O-N",
    "ipa": "/ˌɪn.fləˈmeɪ.ʃən/",
    "phonetic": "อิน-ฟละ-เม-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "การอักเสบ (บวม แดง ร้อน)",
    "level": "B2",
    "example": "Ice packs reduce localized swelling and joint inflammation after injury.",
    "memoryTip": "In- (ใน) + flamm- (เปลวไฟ) + -ation = อาการร้อนแดงเหมือนไฟลุกในเนื้อเยื่อ"
  },
  "chronic": {
    "word": "chronic",
    "spelling": "C-H-R-O-N-I-C",
    "ipa": "/ˈkrɑː.nɪk/",
    "phonetic": "ครอน-นิค",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เรื้อรัง, เป็นมานานต่อเนื่อง",
    "level": "B2",
    "example": "Long-term stress can worsen chronic back pain and sleep disorders.",
    "memoryTip": "Chron- (เวลา) + -ic = ยืดเยื้อกินเวลายาวนาน (รากเดียวกับ chronology)"
  },
  "acute": {
    "word": "acute",
    "spelling": "A-C-U-T-E",
    "ipa": "/əˈkjuːt/",
    "phonetic": "อะ-คิวท์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เฉียบพลัน, รุนแรงและเกิดขึ้นเร็ว",
    "level": "B2",
    "example": "Patients with acute chest pain require immediate emergency evaluation.",
    "memoryTip": "Acu- (แหลมคม/เข็ม) = พุ่งแหลมรุนแรงฉับพลัน (ตรงข้ามกับ chronic)"
  },
  "contagious": {
    "word": "contagious",
    "spelling": "C-O-N-T-A-G-I-O-U-S",
    "ipa": "/kənˈteɪ.dʒəs/",
    "phonetic": "คัน-เท-เจิส",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ติดต่อได้ง่าย (จากคนสู่คน)",
    "level": "B2",
    "example": "Measles is highly contagious through airborne respiratory droplets.",
    "memoryTip": "Con- (ร่วม) + tag- (สัมผัส) + -ious = แพร่ติดกันเมื่อสัมผัสใกล้ชิด"
  },
  "benign": {
    "word": "benign",
    "spelling": "B-E-N-I-G-N",
    "ipa": "/bɪˈnaɪn/",
    "phonetic": "บิ-ไนน์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ไม่เป็นอันตราย, เนื้องอกชนิดไม่ร้ายแรง",
    "level": "B2",
    "example": "Biopsy results confirmed that the small skin growth was completely benign.",
    "memoryTip": "Bene- (ดี) + -ign (กำเนิด) = นิสัยดีไม่ร้ายแรง (ตัว g ไม่ออกเสียง)"
  },
  "malignant": {
    "word": "malignant",
    "spelling": "M-A-L-I-G-N-A-N-T",
    "ipa": "/məˈlɪɡ.nənt/",
    "phonetic": "มะ-ลิก-เนินท์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ร้ายแรง, เนื้อร้าย (มะเร็ง)",
    "level": "B2",
    "example": "Oncologists target malignant cells while sparing healthy surrounding tissue.",
    "memoryTip": "Mal- (เลว/ร้าย) + -ign (กำเนิด) + -ant = เนื้อร้ายลุกลาม (ตรงข้าม benign)"
  },
  "fatal": {
    "word": "fatal",
    "spelling": "F-A-T-A-L",
    "ipa": "/ˈfeɪ.t̬əl/",
    "phonetic": "เฟ-เทิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ถึงแก่ชีวิต, ร้ายแรงจนพังพินาศ",
    "level": "B2",
    "example": "Severe dehydration can become fatal without prompt fluid replacement.",
    "memoryTip": "Fat- (ชะตากรรม/ความตาย) + -al = ร้ายแรงถึงขั้นสูญเสียชีวิต"
  },
  "dosage": {
    "word": "dosage",
    "spelling": "D-O-S-A-G-E",
    "ipa": "/ˈdoʊ.sɪdʒ/",
    "phonetic": "โด-ซิจ",
    "pos": "noun (คำนาม)",
    "meaning": "ปริมาณยาที่กำหนดให้ใช้",
    "level": "B2",
    "example": "Pediatricians calculate medication dosage based on the child's body weight.",
    "memoryTip": "Dose (ขนาดยา) + -age (ปริมาณรวม) = ปริมาณยาต่อครั้งหรือต่อวัน"
  },
  "prescription": {
    "word": "prescription",
    "spelling": "P-R-E-S-C-R-I-P-T-I-O-N",
    "ipa": "/prɪˈskrɪp.ʃən/",
    "phonetic": "พริ-สคริพ-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "ใบสั่งยา, ข้อกำหนดการใช้ยา",
    "level": "B1",
    "example": "Pharmacists verify the doctor's prescription before dispensing controlled drugs.",
    "memoryTip": "Pre- (ล่วงหน้า) + script- (เขียน) + -ion = คำสั่งที่แพทย์เขียนไว้ก่อนรับยา"
  },
  "rehabilitation": {
    "word": "rehabilitation",
    "spelling": "R-E-H-A-B-I-L-I-T-A-T-I-O-N",
    "ipa": "/ˌriː.həˌbɪl.əˈteɪ.ʃən/",
    "phonetic": "รี-ฮะ-บิล-ละ-เท-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "การฟื้นฟูสมรรถภาพ",
    "level": "B2",
    "example": "Stroke patients often need months of speech and motor rehabilitation.",
    "memoryTip": "Re- (อีกครั้ง) + habil- (สามารถ/เหมาะสม) + -itation = ทำให้กลับมาใช้งานได้อีก"
  },
  "metabolism": {
    "word": "metabolism",
    "spelling": "M-E-T-A-B-O-L-I-S-M",
    "ipa": "/məˈtæb.ə.lɪ.zəm/",
    "phonetic": "มะ-แทบ-บะ-ลิ-ซึม",
    "pos": "noun (คำนาม)",
    "meaning": "กระบวนการเผาผลาญพลังงานในร่างกาย",
    "level": "B2",
    "example": "Thyroid hormones regulate basal metabolism and body temperature.",
    "memoryTip": "Meta- (เปลี่ยน) + bol- (โยน/หมุนเวียน) + -ism = กระบวนการแปรเปลี่ยนสารอาหาร"
  },
  "pathology": {
    "word": "pathology",
    "spelling": "P-A-T-H-O-L-O-G-Y",
    "ipa": "/pəˈθɑː.lə.dʒi/",
    "phonetic": "พะ-ธอล-ละ-จี",
    "pos": "noun (คำนาม)",
    "meaning": "พยาธิวิทยา (การศึกษาสาเหตุและลักษณะโรค)",
    "level": "B2",
    "example": "The hospital pathology lab examines tissue samples under high-power microscopes.",
    "memoryTip": "Patho- (โรค/ความเจ็บปวด) + -logy (ศาสตร์) = วิชาว่าด้วยโรคและความผิดปกติ"
  },
  "surgery": {
    "word": "surgery",
    "spelling": "S-U-R-G-E-R-Y",
    "ipa": "/ˈsɝː.dʒɚ.i/",
    "phonetic": "เซอร์-เจอ-รี",
    "pos": "noun (คำนาม)",
    "meaning": "การผ่าตัด, ศัลยกรรม",
    "level": "B1",
    "example": "Minimally invasive surgery leaves smaller scars and shortens hospital stays.",
    "memoryTip": "Cheir- (มือ) + erg- (ทำงาน) = งานหัตถการรักษาด้วยมือศัลยแพทย์"
  },
  "transplant": {
    "word": "transplant",
    "spelling": "T-R-A-N-S-P-L-A-N-T",
    "ipa": "/trænsˈplænt/",
    "phonetic": "แทรนส์-แพลนท์",
    "pos": "verb (คำกริยา)",
    "meaning": "ปลูกถ่าย (อวัยวะ เนื้อเยื่อ หรือต้นไม้)",
    "level": "B2",
    "example": "Medical teams successfully managed to transplant a healthy donor kidney.",
    "memoryTip": "Trans- (ข้าม/ย้าย) + plant (ปลูก/ฝัง) = ย้ายไปปลูกฝังในร่างใหม่",
    "verbForms": {
      "v1": "transplant",
      "v2": "transplanted",
      "v3": "transplanted",
      "ving": "transplanting"
    }
  },
  "diagnose": {
    "word": "diagnose",
    "spelling": "D-I-A-G-N-O-S-E",
    "ipa": "/ˌdaɪ.əɡˈnoʊs/",
    "phonetic": "ได-แอค-โนส",
    "pos": "verb (คำกริยา)",
    "meaning": "วินิจฉัยโรค, ระบุสาเหตุความผิดปกติ",
    "level": "B2",
    "example": "Blood tests help physicians diagnose diabetes before severe complications arise.",
    "memoryTip": "Dia- (ทะลุ/แยก) + gno- (รู้) = แยกแยะจนรู้ชัดว่าเป็นโรคใด",
    "verbForms": {
      "v1": "diagnose",
      "v2": "diagnosed",
      "v3": "diagnosed",
      "ving": "diagnosing"
    }
  },
  "alleviate": {
    "word": "alleviate",
    "spelling": "A-L-L-E-V-I-A-T-E",
    "ipa": "/əˈliː.vi.eɪt/",
    "phonetic": "อะ-ลี-วิ-เอท",
    "pos": "verb (คำกริยา)",
    "meaning": "บรรเทา, ทำให้เบาบางลง",
    "level": "B2",
    "example": "Stretching exercises can alleviate stiffness in the lower back.",
    "memoryTip": "Al- (เข้าหา) + levi- (เบา) + -ate = ทำให้อาการหนักเบาลง (รากเดียวกับ elevate)",
    "verbForms": {
      "v1": "alleviate",
      "v2": "alleviated",
      "v3": "alleviated",
      "ving": "alleviating"
    }
  },
  "sterilize": {
    "word": "sterilize",
    "spelling": "S-T-E-R-I-L-I-Z-E",
    "ipa": "/ˈster.ə.laɪz/",
    "phonetic": "สเท-ระ-ไลซ์",
    "pos": "verb (คำกริยา)",
    "meaning": "ฆ่าเชื้อโรคให้ปราศจากเชื้อ, ทำให้ปลอดเชื้อ",
    "level": "B2",
    "example": "Nurses sterilize all metal instruments in pressurized steam chambers.",
    "memoryTip": "Steril- (ปราศจากสิ่งมีชีวิต/หมัน) + -ize = กำจัดจุลชีพให้หมดเกลี้ยง",
    "verbForms": {
      "v1": "sterilize",
      "v2": "sterilized",
      "v3": "sterilized",
      "ving": "sterilizing"
    }
  },
  "immunize": {
    "word": "immunize",
    "spelling": "I-M-M-U-N-I-Z-E",
    "ipa": "/ˈɪm.jə.naɪz/",
    "phonetic": "อิม-มิว-ไนซ์",
    "pos": "verb (คำกริยา)",
    "meaning": "สร้างภูมิคุ้มกัน (เช่น ฉีดวัคซีน)",
    "level": "B2",
    "example": "Mobile medical units traveled to immunize children in remote villages.",
    "memoryTip": "Immun- (ปลอดพ้นภาระ/มีภูมิ) + -ize = ทำให้เกิดภูมิคุ้มกัน",
    "verbForms": {
      "v1": "immunize",
      "v2": "immunized",
      "v3": "immunized",
      "ving": "immunizing"
    }
  },
  "recuperate": {
    "word": "recuperate",
    "spelling": "R-E-C-U-P-E-R-A-T-E",
    "ipa": "/rɪˈkuː.pɚ.eɪt/",
    "phonetic": "ริ-คู-เพอ-เรท",
    "pos": "verb (คำกริยา)",
    "meaning": "พักฟื้น, ฟื้นคืนกำลังหลังเจ็บป่วย",
    "level": "B2",
    "example": "After surgery, patients need quiet rest to recuperate fully.",
    "memoryTip": "Re- (กลับคืน) + cuper- (รับเอา/ฟื้น) + -ate = เรียกพลังสุขภาพกลับคืนมา",
    "verbForms": {
      "v1": "recuperate",
      "v2": "recuperated",
      "v3": "recuperated",
      "ving": "recuperating"
    }
  },
  "transmit": {
    "word": "transmit",
    "spelling": "T-R-A-N-S-M-I-T",
    "ipa": "/trænsˈmɪt/",
    "phonetic": "แทรนส์-มิท",
    "pos": "verb (คำกริยา)",
    "meaning": "ส่งผ่าน, แพร่เชื้อ",
    "level": "B2",
    "example": "Mosquitoes can transmit tropical viruses from one host to another.",
    "memoryTip": "Trans- (ข้าม) + mit- (ส่ง) = ส่งผ่านข้ามจากจุดหนึ่งไปยังอีกจุดหนึ่ง",
    "verbForms": {
      "v1": "transmit",
      "v2": "transmitted",
      "v3": "transmitted",
      "ving": "transmitting"
    }
  },
  "deficiency": {
    "word": "deficiency",
    "spelling": "D-E-F-I-C-I-E-N-C-Y",
    "ipa": "/dɪˈfɪʃ.ən.si/",
    "phonetic": "ดิ-ฟิช-เชิน-ซี",
    "pos": "noun (คำนาม)",
    "meaning": "ภาวะขาดแคลน, ความบกพร่อง",
    "level": "B2",
    "example": "Vitamin D deficiency is common among indoor workers with limited sunlight.",
    "memoryTip": "De- (ขาด/ลด) + fic- (ทำ) + -ency = สภาวะที่ทำได้ไม่พอหรือขาดสารอาหาร"
  },
  "epidemic": {
    "word": "epidemic",
    "spelling": "E-P-I-D-E-M-I-C",
    "ipa": "/ˌep.əˈdem.ɪk/",
    "phonetic": "เอพ-พะ-เดม-มิค",
    "pos": "noun (คำนาม)",
    "meaning": "โรคระบาด (ในชุมชนหรือภูมิภาค)",
    "level": "B2",
    "example": "Rapid contact tracing helped contain the seasonal flu epidemic.",
    "memoryTip": "Epi- (บน/เหนือ) + dem- (ประชาชน) + -ic = โรคที่แพร่กระจายอยู่เหนือหมู่ประชาชน"
  },
  "cardiovascular": {
    "word": "cardiovascular",
    "spelling": "C-A-R-D-I-O-V-A-S-C-U-L-A-R",
    "ipa": "/ˌkɑːr.di.oʊˈvæs.kjə.lɚ/",
    "phonetic": "คาร์-ดิ-โอ-แวส-คิว-เลอร์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เกี่ยวกับหัวใจและหลอดเลือด",
    "level": "B2",
    "example": "Daily brisk walking strengthens cardiovascular endurance and lowers blood pressure.",
    "memoryTip": "Cardio- (หัวใจ) + vascul- (หลอดเลือด/ท่อ) + -ar = ระบบหัวใจและหลอดเลือด"
  },
  "therapeutic": {
    "word": "therapeutic",
    "spelling": "T-H-E-R-A-P-E-U-T-I-C",
    "ipa": "/ˌθer.əˈpjuː.t̬ɪk/",
    "phonetic": "เธ-ระ-พิว-ทิค",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ที่มีฤทธิ์หรือผลในการบำบัดรักษา",
    "level": "B2",
    "example": "Gardening offers a calming, therapeutic outlet for patients recovering from burnout.",
    "memoryTip": "Therap- (บำบัด) + -eutic = มีคุณสมบัติช่วยเยียวยาบำบัด"
  },

  // === 5. Psychology & Cognition (15 words) ===
  "cognitive": {
    "word": "cognitive",
    "spelling": "C-O-G-N-I-T-I-V-E",
    "ipa": "/ˈkɑːɡ.nə.t̬ɪv/",
    "phonetic": "คอก-นะ-ทิฟว์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เกี่ยวกับกระบวนการคิดและการรู้คิด",
    "level": "B2",
    "example": "Bilingual speakers often show strong cognitive flexibility during problem solving.",
    "memoryTip": "Cog- (ร่วม) + gnit- (รู้/เข้าใจ) + -ive = เกี่ยวกับการรับรู้และคิดวิเคราะห์"
  },
  "perception": {
    "word": "perception",
    "spelling": "P-E-R-C-E-P-T-I-O-N",
    "ipa": "/pɚˈsep.ʃən/",
    "phonetic": "เพอร์-เซพ-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "การรับรู้, มุมมองความเข้าใจ",
    "level": "B2",
    "example": "Cultural background shapes an individual's perception of social fairness.",
    "memoryTip": "Per- (ทะลุ/ครบ) + cept- (รับเอา) + -ion = การรับสัญญาณเข้ามาตีความในสมอง"
  },
  "subconscious": {
    "word": "subconscious",
    "spelling": "S-U-B-C-O-N-S-C-I-O-U-S",
    "ipa": "/ˌsʌbˈkɑːn.ʃəs/",
    "phonetic": "ซับ-คอน-เชิส",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ใต้จิตสำนึก, โดยไม่รู้ตัว",
    "level": "B2",
    "example": "Subconscious habits often drive our daily food and media choices.",
    "memoryTip": "Sub- (ใต้) + con- (ร่วม) + sci- (รู้) + -ous = ระดับความคิดที่อยู่ใต้สำนึกรู้ตัว"
  },
  "empathize": {
    "word": "empathize",
    "spelling": "E-M-P-A-T-H-I-Z-E",
    "ipa": "/ˈem.pə.θaɪz/",
    "phonetic": "เอม-พะ-ไธซ์",
    "pos": "verb (คำกริยา)",
    "meaning": "เข้าใจและเห็นอกเห็นใจความรู้สึกผู้อื่น",
    "level": "B2",
    "example": "Effective counselors listen attentively to empathize with each client's struggle.",
    "memoryTip": "Em- (เข้าไปใน) + path- (ความรู้สึก) + -ize = ก้าวเข้าไปรับรู้ความรู้สึกของอีกฝ่าย",
    "verbForms": {
      "v1": "empathize",
      "v2": "empathized",
      "v3": "empathized",
      "ving": "empathizing"
    }
  },
  "stimulate": {
    "word": "stimulate",
    "spelling": "S-T-I-M-U-L-A-T-E",
    "ipa": "/ˈstɪm.jə.leɪt/",
    "phonetic": "สทิม-มิว-เลท",
    "pos": "verb (คำกริยา)",
    "meaning": "กระตุ้น, ปลุกเร้าให้ตื่นตัวหรือทำงาน",
    "level": "B2",
    "example": "Interactive puzzles stimulate neural pathways associated with short-term memory.",
    "memoryTip": "Stimul- (เข็มกระตุ้น) + -ate = สะกิดกระตุ้นให้ตื่นตัวตอบสนอง",
    "verbForms": {
      "v1": "stimulate",
      "v2": "stimulated",
      "v3": "stimulated",
      "ving": "stimulating"
    }
  },
  "suppress": {
    "word": "suppress",
    "spelling": "S-U-P-P-R-E-S-S",
    "ipa": "/səˈpres/",
    "phonetic": "ซะ-เพรส",
    "pos": "verb (คำกริยา)",
    "meaning": "ระงับ, กดเก็บไว้ (อารมณ์ ข้อมูล หรืออาการ)",
    "level": "B2",
    "example": "Trying to suppress anxious thoughts often makes them return stronger.",
    "memoryTip": "Sup- (ลงข้างใต้) + press (กด) = กดเก็บลงไว้ข้างใต้ไม่ให้แสดงออก",
    "verbForms": {
      "v1": "suppress",
      "v2": "suppressed",
      "v3": "suppressed",
      "ving": "suppressing"
    }
  },
  "trauma": {
    "word": "trauma",
    "spelling": "T-R-A-U-M-A",
    "ipa": "/ˈtrɑː.mə/",
    "phonetic": "ทรอ-มะ",
    "pos": "noun (คำนาม)",
    "meaning": "บาดแผลทางใจหรือทางกายอย่างรุนแรง",
    "level": "B2",
    "example": "Trained psychologists help survivors process emotional trauma safely.",
    "memoryTip": "Traum- (บาดแผล) = รอยบอบช้ำรุนแรงทั้งทางจิตใจและร่างกาย"
  },
  "resilience": {
    "word": "resilience",
    "spelling": "R-E-S-I-L-I-E-N-C-E",
    "ipa": "/rɪˈzɪl.jəns/",
    "phonetic": "ริ-ซิล-เยินซ์",
    "pos": "noun (คำนาม)",
    "meaning": "ความยืดหยุ่นทางใจ, ความสามารถฟื้นตัวจากวิกฤต",
    "level": "B2",
    "example": "Supportive social networks build psychological resilience during difficult transitions.",
    "memoryTip": "Re- (กลับ) + sil- (กระโดด/เด้ง) + -ience = ล้มแล้วเด้งกลับยืนขึ้นได้ใหม่"
  },
  "motivation": {
    "word": "motivation",
    "spelling": "M-O-T-I-V-A-T-I-O-N",
    "ipa": "/ˌmoʊ.t̬əˈveɪ.ʃən/",
    "phonetic": "โม-ทะ-เว-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "แรงจูงใจ",
    "level": "B2",
    "example": "Intrinsic motivation sustains long-term learning better than external prizes.",
    "memoryTip": "Mot- (เคลื่อนไหว) + -ivation = พลังขับเคลื่อนให้ลงมือทำ"
  },
  "bias": {
    "word": "bias",
    "spelling": "B-I-A-S",
    "ipa": "/ˈbaɪ.əs/",
    "phonetic": "ไบ-เอิส",
    "pos": "noun (คำนาม)",
    "meaning": "อคติ, ความลำเอียงทางความคิด",
    "level": "B2",
    "example": "Double-blind trials reduce researcher bias when evaluating new treatments.",
    "memoryTip": "รากฝรั่งเศส 'แนวเฉียง' = ความคิดที่เอียงไปข้างใดข้างหนึ่งอย่างไม่เป็นกลาง"
  },
  "compulsive": {
    "word": "compulsive",
    "spelling": "C-O-M-P-U-L-S-I-V-E",
    "ipa": "/kəmˈpʌl.sɪv/",
    "phonetic": "คัม-พัล-ซิฟว์",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ที่ทำซ้ำๆ อย่างยับยั้งใจไม่ได้",
    "level": "B2",
    "example": "Constant smartphone notifications can encourage compulsive checking habits.",
    "memoryTip": "Com- (ร่วม/ทั้งหมด) + puls- (ผลักดัน) + -ive = ถูกแรงขับดันภายในบังคับให้ทำ"
  },
  "introvert": {
    "word": "introvert",
    "spelling": "I-N-T-R-O-V-E-R-T",
    "ipa": "/ˈɪn.trə.vɝːt/",
    "phonetic": "อิน-ทระ-เวิร์ท",
    "pos": "noun (คำนาม)",
    "meaning": "คนเก็บตัว/ชอบเติมพลังจากโลกภายใน",
    "level": "B2",
    "example": "An introvert often recharges energy through quiet solitude after busy meetings.",
    "memoryTip": "Intro- (เข้าข้างใน) + vert- (หัน) = หันความสนใจเข้าสู่โลกความคิดภายใน"
  },
  "behavior": {
    "word": "behavior",
    "spelling": "B-E-H-A-V-I-O-R",
    "ipa": "/bɪˈheɪ.vjɚ/",
    "phonetic": "บิ-เฮฟ-เยอร์",
    "pos": "noun (คำนาม)",
    "meaning": "พฤติกรรม, กิริยาอาการ",
    "level": "B1",
    "example": "Positive reinforcement encourages cooperative behavior in classroom settings.",
    "memoryTip": "Be- + have (ถือ/ปฏิบัติ) + -ior = การวางตัวและพฤติกรรมที่แสดงออก"
  },
  "neurological": {
    "word": "neurological",
    "spelling": "N-E-U-R-O-L-O-G-I-C-A-L",
    "ipa": "/ˌnʊr.əˈlɑː.dʒɪ.kəl/",
    "phonetic": "นิว-ระ-ลอ-จิ-เคิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "เกี่ยวกับระบบประสาท",
    "level": "B2",
    "example": "Migraines involve complex neurological signals rather than simple muscle tension.",
    "memoryTip": "Neuro- (เส้นประสาท) + log- (ศาสตร์) + -ical = เกี่ยวกับระบบประสาทและสมอง"
  },
  "hallucination": {
    "word": "hallucination",
    "spelling": "H-A-L-L-U-C-I-N-A-T-I-O-N",
    "ipa": "/həˌluː.səˈneɪ.ʃən/",
    "phonetic": "ฮะ-ลู-ซะ-เน-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "อาการประสาทหลอน (เห็นหรือได้ยินสิ่งที่ไม่มีจริง)",
    "level": "B2",
    "example": "Extreme sleep deprivation or high fever can occasionally trigger a brief hallucination.",
    "memoryTip": "Hallucin- (จิตล่องลอยเพ้อฝัน) + -ation = การรับรู้ภาพ/เสียงที่จิตสร้างขึ้นเอง"
  },

  // === 6. Law, Ethics & Society (15 words) ===
  "legislation": {
    "word": "legislation",
    "spelling": "L-E-G-I-S-L-A-T-I-O-N",
    "ipa": "/ˌledʒ.əˈsleɪ.ʃən/",
    "phonetic": "เลจ-จิส-เล-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "กฎหมาย, การออกกฎหมาย",
    "level": "B2",
    "example": "Parliament passed strict data privacy legislation to protect consumer records.",
    "memoryTip": "Legis- (กฎหมาย) + lat- (นำเสนอ/วาง) + -ion = ตัวบทกฎหมายที่บัญญัติขึ้น"
  },
  "constitution": {
    "word": "constitution",
    "spelling": "C-O-N-S-T-I-T-U-T-I-O-N",
    "ipa": "/ˌkɑːn.stəˈtuː.ʃən/",
    "phonetic": "คอน-สทะ-ทู-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "รัฐธรรมนูญ, โครงสร้างหลักขององค์กร",
    "level": "B2",
    "example": "The national constitution guarantees equal legal protection for every citizen.",
    "memoryTip": "Con- (ร่วม) + stitut- (ตั้งขึ้น) + -ion = กฎหมายสูงสุดที่ก่อตั้งโครงสร้างประเทศ"
  },
  "jurisdiction": {
    "word": "jurisdiction",
    "spelling": "J-U-R-I-S-D-I-C-T-I-O-N",
    "ipa": "/ˌdʒʊr.ɪsˈdɪk.ʃən/",
    "phonetic": "จู-ริส-ดิค-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "เขตอำนาจศาล, อำนาจตามกฎหมายในการบังคับใช้",
    "level": "B2",
    "example": "Cybercrime investigations often cross national borders and complicate jurisdiction.",
    "memoryTip": "Juris- (กฎหมาย/สิทธิ) + dict- (กล่าว/ตัดสิน) + -ion = ขอบเขตที่มีอำนาจตัดสินตามกฎหมาย"
  },
  "verdict": {
    "word": "verdict",
    "spelling": "V-E-R-D-I-C-T",
    "ipa": "/ˈvɝː.dɪkt/",
    "phonetic": "เวอร์-ดิคท์",
    "pos": "noun (คำนาม)",
    "meaning": "คำพิพากษา, คำตัดสินของคณะลูกขุนหรือศาล",
    "level": "B2",
    "example": "After reviewing forensic evidence, the jury delivered a unanimous verdict.",
    "memoryTip": "Ver- (ความจริง) + dict (กล่าว) = คำกล่าวตัดสินความจริงในศาล"
  },
  "prosecute": {
    "word": "prosecute",
    "spelling": "P-R-O-S-E-C-U-T-E",
    "ipa": "/ˈprɑː.sə.kjuːt/",
    "phonetic": "พรอส-ซะ-คิวท์",
    "pos": "verb (คำกริยา)",
    "meaning": "ฟ้องร้องดำเนินคดี (อาญา)",
    "level": "B2",
    "example": "Authorities vowed to prosecute companies that illegally dump industrial waste.",
    "memoryTip": "Pro- (ไปข้างหน้า) + secut- (ไล่ตาม) = ไล่ติดตามดำเนินคดีตามกฎหมาย",
    "verbForms": {
      "v1": "prosecute",
      "v2": "prosecuted",
      "v3": "prosecuted",
      "ving": "prosecuting"
    }
  },
  "ratify": {
    "word": "ratify",
    "spelling": "R-A-T-I-F-Y",
    "ipa": "/ˈræt̬.ə.faɪ/",
    "phonetic": "แรท-ทะ-ไฟ",
    "pos": "verb (คำกริยา)",
    "meaning": "ให้สัตยาบัน, รับรองสนธิสัญญาอย่างเป็นทางการ",
    "level": "B2",
    "example": "More than eighty countries moved to ratify the international climate treaty.",
    "memoryTip": "Rat- (มั่นคง/คำนวณรับรอง) + -ify (ทำให้) = รับรองให้ข้อตกลงมีผลผูกพันทางการ",
    "verbForms": {
      "v1": "ratify",
      "v2": "ratified",
      "v3": "ratified",
      "ving": "ratifying"
    }
  },
  "legislate": {
    "word": "legislate",
    "spelling": "L-E-G-I-S-L-A-T-E",
    "ipa": "/ˈledʒ.ə.sleɪt/",
    "phonetic": "เลจ-จิส-เลท",
    "pos": "verb (คำกริยา)",
    "meaning": "ออกกฎหมาย, บัญญัติกฎหมาย",
    "level": "B2",
    "example": "Lawmakers must legislate clear safety standards for autonomous vehicles.",
    "memoryTip": "Legis- (กฎหมาย) + lat- (นำเสนอ/วาง) = บัญญัติกฎหมายออกมาบังคับใช้",
    "verbForms": {
      "v1": "legislate",
      "v2": "legislated",
      "v3": "legislated",
      "ving": "legislating"
    }
  },
  "violate": {
    "word": "violate",
    "spelling": "V-I-O-L-A-T-E",
    "ipa": "/ˈvaɪ.ə.leɪt/",
    "phonetic": "ไว-อะ-เลท",
    "pos": "verb (คำกริยา)",
    "meaning": "ละเมิด, ฝ่าฝืน (กฎหมาย กฎ หรือสิทธิ)",
    "level": "B2",
    "example": "Sharing confidential patient data without consent would violate medical privacy laws.",
    "memoryTip": "Viol- (กำลัง/รุนแรง) + -ate = ฝ่าฝืนล่วงละเมิดกติกา",
    "verbForms": {
      "v1": "violate",
      "v2": "violated",
      "v3": "violated",
      "ving": "violating"
    }
  },
  "enforce": {
    "word": "enforce",
    "spelling": "E-N-F-O-R-C-E",
    "ipa": "/ɪnˈfɔːrs/",
    "phonetic": "อิน-ฟอร์ซ",
    "pos": "verb (คำกริยา)",
    "meaning": "บังคับใช้ (กฎหมายหรือกฎระเบียบ)",
    "level": "B2",
    "example": "Inspectors enforce workplace safety rules across construction sites.",
    "memoryTip": "En- (ทำให้เป็น) + force (พลัง/อำนาจ) = ใช้อำนาจกำกับให้ปฏิบัติตามกฎหมาย",
    "verbForms": {
      "v1": "enforce",
      "v2": "enforced",
      "v3": "enforced",
      "ving": "enforcing"
    }
  },
  "ethical": {
    "word": "ethical",
    "spelling": "E-T-H-I-C-A-L",
    "ipa": "/ˈeθ.ɪ.kəl/",
    "phonetic": "เอธ-ธิ-เคิล",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "มีจริยธรรม, ถูกต้องตามหลักศีลธรรมวิชาชีพ",
    "level": "B2",
    "example": "Medical researchers must follow strict ethical guidelines when testing new drugs.",
    "memoryTip": "Eth- (อุปนิสัย/ศีลธรรม) + -ical = สอดคล้องตามจรรยาบรรณ"
  },
  "sovereign": {
    "word": "sovereign",
    "spelling": "S-O-V-E-R-E-I-G-N",
    "ipa": "/ˈsɑː.vrən/",
    "phonetic": "ซอฟ-เริน",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ที่มีอำนาจอธิปไตย, เป็นอิสระสูงสุด",
    "level": "B2",
    "example": "Each sovereign nation retains control over its domestic tax policies.",
    "memoryTip": "Super- / Sov- (เหนือสุด) + reign (ปกครอง) = มีอำนาจปกครองตนเองสูงสุด"
  },
  "legitimate": {
    "word": "legitimate",
    "spelling": "L-E-G-I-T-I-M-A-T-E",
    "ipa": "/ləˈdʒɪt̬.ə.mət/",
    "phonetic": "ละ-จิท-ทะ-เมิท",
    "pos": "adjective (คำคุณศัพท์)",
    "meaning": "ชอบด้วยกฎหมาย, มีเหตุผลอันสมควร",
    "level": "B2",
    "example": "Citizens raised legitimate concerns about the transparency of public spending.",
    "memoryTip": "Leg- (กฎหมาย) + -itimate = ถูกต้องตามทำนองคลองธรรมและกฎหมาย"
  },
  "equity": {
    "word": "equity",
    "spelling": "E-Q-U-I-T-Y",
    "ipa": "/ˈek.wə.t̬i/",
    "phonetic": "เอค-วะ-ที",
    "pos": "noun (คำนาม)",
    "meaning": "ความเสมอภาค, ความเที่ยงธรรม",
    "level": "B2",
    "example": "Educational equity ensures rural students receive the same resources as urban peers.",
    "memoryTip": "Equ- (เท่าเทียม) + -ity = ความเป็นธรรมอย่างเสมอภาค"
  },
  "census": {
    "word": "census",
    "spelling": "C-E-N-S-U-S",
    "ipa": "/ˈsen.səs/",
    "phonetic": "เซน-ซัส",
    "pos": "noun (คำนาม)",
    "meaning": "การสำรวจสำมะโนประชากร",
    "level": "B2",
    "example": "Governments conduct a national census every decade to plan public infrastructure.",
    "memoryTip": "Cens- (ประเมิน/นับจำนวน) + -us = การนับประเมินจำนวนประชากรทั้งประเทศ"
  },
  "sanction": {
    "word": "sanction",
    "spelling": "S-A-N-C-T-I-O-N",
    "ipa": "/ˈsæŋk.ʃən/",
    "phonetic": "แซงค์-เชิน",
    "pos": "noun (คำนาม)",
    "meaning": "มาตรการคว่ำบาตร, บทลงโทษ, หรือการอนุมัติรับรอง",
    "level": "B2",
    "example": "International bodies imposed trade sanctions after the treaty violation.",
    "memoryTip": "Sanct- (ศักดิ์สิทธิ์/ผูกมัด) + -ion = กฎบังคับลงโทษหรือการรับรองอันศักดิ์สิทธิ์"
  }
};
