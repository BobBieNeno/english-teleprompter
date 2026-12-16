// ============================================================================
// 3D Neural Root-Word Brain Graph Builder & Morphological Analyzer
// Maps 100% of OXFORD_DICTIONARY + Classical Root Families into a 3D Two-Hemisphere
// Brain Topology, and dynamically expands ANY searched English word into the graph.
// ============================================================================

import { OXFORD_DICTIONARY, NEWS_STORIES, lookupWord } from '../data/oxfordNewsData.js';
import { fetchLiveWord } from './dictionaryApi.js';

/**
 * 24 Core Root Hubs (Latin/Greek/Germanic roots + Word Families) positioned as
 * major neural nuclei inside the left & right cerebral hemispheres.
 */
export const ROOT_HUBS = [
  {
    id: 'root:act',
    root: 'act / ag',
    meaningTh: 'กระทำ, ขับเคลื่อน (do, drive)',
    origin: 'Latin agere / actus',
    hemisphere: 'left',
    lobe: 'Frontal (Action & Motion)',
    color: '#38bdf8',
    patterns: ['act', 'ag', 'react', 'interact', 'transact', 'exact', 'actual', 'active', 'agent', 'agency'],
    curatedFamily: [
      { word: 'act', breakdown: 'act (ราก)', phonetic: 'แอคท์', meaning: 'กระทำ, แสดง', pos: 'verb/noun', level: 'A1' },
      { word: 'action', breakdown: 'act + -ion (การ...)', phonetic: 'แอค-ชัน', meaning: 'การกระทำ, การปฏิบัติการ', pos: 'noun', level: 'A1' },
      { word: 'active', breakdown: 'act + -ive (ที่มีคุณสมบัติ)', phonetic: 'แอค-ทีฟว์', meaning: 'กระตือรือร้น, คล่องแคล่ว', pos: 'adjective', level: 'A2' },
      { word: 'activity', breakdown: 'act + -iv + -ity (สภาพ)', phonetic: 'แอค-ทิฟ-วิ-ที', meaning: 'กิจกรรม', pos: 'noun', level: 'A1' },
      { word: 'actor', breakdown: 'act + -or (ผู้กระทำ)', phonetic: 'แอค-เทอร์', meaning: 'นักแสดง', pos: 'noun', level: 'A1' },
      { word: 'react', breakdown: 're- (กลับ) + act', phonetic: 'รี-แอคท์', meaning: 'ตอบสนอง, มีปฏิกิริยา', pos: 'verb', level: 'B1' },
      { word: 'reaction', breakdown: 're- + act + -ion', phonetic: 'รี-แอค-ชัน', meaning: 'ปฏิกิริยาการตอบสนอง', pos: 'noun', level: 'B1' },
      { word: 'interact', breakdown: 'inter- (ระหว่าง) + act', phonetic: 'อิน-เทอร์-แอคท์', meaning: 'มีปฏิสัมพันธ์, โต้ตอบกัน', pos: 'verb', level: 'B1' },
      { word: 'interactive', breakdown: 'inter- + act + -ive', phonetic: 'อิน-เทอร์-แอค-ทีฟว์', meaning: 'ที่โต้ตอบกันได้สองทาง', pos: 'adjective', level: 'B1' },
      { word: 'transaction', breakdown: 'trans- (ข้าม) + act + -ion', phonetic: 'แทรน-แซค-ชัน', meaning: 'ธุรกรรมการเงิน, การซื้อขาย', pos: 'noun', level: 'B2' },
    ],
  },
  {
    id: 'root:struct',
    root: 'struct / strue',
    meaningTh: 'สร้าง, จัดเรียงโครงสร้าง (build)',
    origin: 'Latin struere / structus',
    hemisphere: 'left',
    lobe: 'Parietal (Structure & Logic)',
    color: '#a78bfa',
    patterns: ['struct', 'construct', 'instruct', 'destruct', 'destroy', 'infrastruct', 'instrument'],
    curatedFamily: [
      { word: 'structure', breakdown: 'struct (สร้าง) + -ure', phonetic: 'สตรัค-เชอร์', meaning: 'โครงสร้าง', pos: 'noun/verb', level: 'A2' },
      { word: 'construct', breakdown: 'con- (ร่วมกัน) + struct', phonetic: 'คัน-สตรัคท์', meaning: 'ก่อสร้าง, สร้างขึ้น', pos: 'verb', level: 'B1' },
      { word: 'construction', breakdown: 'con- + struct + -ion', phonetic: 'คัน-สตรัค-ชัน', meaning: 'การก่อสร้าง', pos: 'noun', level: 'B1' },
      { word: 'instruct', breakdown: 'in- (ใส่เข้า) + struct', phonetic: 'อิน-สตรัคท์', meaning: 'สอน, แนะนำ, สั่งการ', pos: 'verb', level: 'B1' },
      { word: 'instruction', breakdown: 'in- + struct + -ion', phonetic: 'อิน-สตรัค-ชัน', meaning: 'คำแนะนำ, คำสั่งสอน', pos: 'noun', level: 'A2' },
      { word: 'instructor', breakdown: 'in- + struct + -or (ผู้...)', phonetic: 'อิน-สตรัค-เทอร์', meaning: 'ผู้ฝึกสอน, อาจารย์', pos: 'noun', level: 'B1' },
      { word: 'infrastructure', breakdown: 'infra- (ใต้ฐาน) + struct + -ure', phonetic: 'อิน-ฟระ-สตรัค-เชอร์', meaning: 'โครงสร้างพื้นฐาน', pos: 'noun', level: 'B2' },
      { word: 'destroy', breakdown: 'de- (ลง/ทำลาย) + struere', phonetic: 'ดี-สตรอย', meaning: 'ทำลายล้าง', pos: 'verb', level: 'A2' },
    ],
  },
  {
    id: 'root:port',
    root: 'port',
    meaningTh: 'ขนส่ง, แบก, พกพา (carry)',
    origin: 'Latin portare',
    hemisphere: 'right',
    lobe: 'Temporal (Movement & Trade)',
    color: '#34d399',
    patterns: ['port', 'transport', 'import', 'export', 'support', 'report', 'portable', 'opportunity'],
    curatedFamily: [
      { word: 'port', breakdown: 'port (ท่า/ขนส่ง)', phonetic: 'พอร์ท', meaning: 'ท่าเรือ, ช่องเชื่อมต่อ', pos: 'noun', level: 'A2' },
      { word: 'transport', breakdown: 'trans- (ข้าม) + port', phonetic: 'แทรน-สปอร์ท', meaning: 'การขนส่ง, ขนย้าย', pos: 'noun/verb', level: 'A2' },
      { word: 'transportation', breakdown: 'trans- + port + -ation', phonetic: 'แทรน-สปอร์-เท-ชัน', meaning: 'ระบบคมนาคมขนส่ง', pos: 'noun', level: 'B1' },
      { word: 'import', breakdown: 'im- (เข้า) + port', phonetic: 'อิม-พอร์ท', meaning: 'นำเข้าสินค้า', pos: 'verb/noun', level: 'B1' },
      { word: 'export', breakdown: 'ex- (ออก) + port', phonetic: 'เอ็กซ์-พอร์ท', meaning: 'ส่งออกสินค้า', pos: 'verb/noun', level: 'B1' },
      { word: 'support', breakdown: 'sub- (ค้ำจุน) + port', phonetic: 'ซัพ-พอร์ท', meaning: 'สนับสนุน, ค้ำจุน', pos: 'verb/noun', level: 'A2' },
      { word: 'report', breakdown: 're- (นำกลับ) + port', phonetic: 'รี-พอร์ท', meaning: 'รายงานข่าว, แจ้งผล', pos: 'verb/noun', level: 'A1' },
      { word: 'reporter', breakdown: 're- + port + -er (ผู้...)', phonetic: 'รี-พอร์ท-เทอร์', meaning: 'ผู้สื่อข่าว, นักข่าว', pos: 'noun', level: 'A2' },
      { word: 'portable', breakdown: 'port + -able (สามารถ...ได้)', phonetic: 'พอร์-ทะ-เบิล', meaning: 'พกพาสะดวก', pos: 'adjective', level: 'B1' },
    ],
  },
  {
    id: 'root:spect',
    root: 'spect / spec / spic',
    meaningTh: 'มอง, ดู, สังเกต (look, see)',
    origin: 'Latin specere / spectus',
    hemisphere: 'right',
    lobe: 'Occipital (Vision & Observation)',
    color: '#fbbf24',
    patterns: ['spect', 'spec', 'expect', 'inspect', 'respect', 'aspect', 'perspect', 'special', 'specific'],
    curatedFamily: [
      { word: 'expect', breakdown: 'ex- (ออกไป) + spect (มอง)', phonetic: 'เอ็กซ์-เพ็คท์', meaning: 'คาดหวัง, รอคอย', pos: 'verb', level: 'A2' },
      { word: 'expectation', breakdown: 'ex- + pect + -ation', phonetic: 'เอ็กซ์-เพ็ค-เท-ชัน', meaning: 'ความคาดหวัง', pos: 'noun', level: 'B1' },
      { word: 'inspect', breakdown: 'in- (ข้างใน) + spect', phonetic: 'อิน-สเป็คท์', meaning: 'ตรวจสอบอย่างละเอียด', pos: 'verb', level: 'B1' },
      { word: 'inspector', breakdown: 'in- + spect + -or', phonetic: 'อิน-สเป็ค-เทอร์', meaning: 'ผู้ตรวจสอบ, สารวัตร', pos: 'noun', level: 'B1' },
      { word: 'respect', breakdown: 're- (มองซ้ำ) + spect', phonetic: 'รี-สเป็คท์', meaning: 'เคารพ, นับถือ', pos: 'verb/noun', level: 'B1' },
      { word: 'aspect', breakdown: 'ad- (ไปยัง) + spect', phonetic: 'แอส-เพ็คท์', meaning: 'แง่มุม, ด้าน', pos: 'noun', level: 'B1' },
      { word: 'perspective', breakdown: 'per- (ทะลุ) + spect + -ive', phonetic: 'เพอร์-สเป็ค-ทีฟว์', meaning: 'มุมมอง, ทัศนคติ, มิติภาพ', pos: 'noun', level: 'B2' },
      { word: 'special', breakdown: 'spec (รูปลักษณ์) + -ial', phonetic: 'สเป-เชิล', meaning: 'พิเศษ, เฉพาะ', pos: 'adjective', level: 'A1' },
    ],
  },
  {
    id: 'root:form',
    root: 'form',
    meaningTh: 'รูปร่าง, สร้างรูปแบบ (shape)',
    origin: 'Latin forma',
    hemisphere: 'left',
    lobe: 'Frontal (Design & Creation)',
    color: '#f472b6',
    patterns: ['form', 'inform', 'perform', 'transform', 'reform', 'uniform', 'platform', 'formal', 'formula'],
    curatedFamily: [
      { word: 'form', breakdown: 'form (รูปร่าง/แบบ)', phonetic: 'ฟอร์ม', meaning: 'รูปแบบ, แบบฟอร์ม, ก่อรูป', pos: 'noun/verb', level: 'A1' },
      { word: 'inform', breakdown: 'in- (ใส่รูปความรู้) + form', phonetic: 'อิน-ฟอร์ม', meaning: 'แจ้งให้ทราบ, บอกข้อมูล', pos: 'verb', level: 'B1' },
      { word: 'information', breakdown: 'in- + form + -ation', phonetic: 'อิน-ฟอร์-เม-ชัน', meaning: 'ข้อมูลข่าวสาร', pos: 'noun', level: 'A1' },
      { word: 'perform', breakdown: 'per- (ทำให้ครบ) + form', phonetic: 'เพอร์-ฟอร์ม', meaning: 'ปฏิบัติงาน, แสดง', pos: 'verb', level: 'A2' },
      { word: 'performance', breakdown: 'per- + form + -ance', phonetic: 'เพอร์-ฟอร์-เมินซ์', meaning: 'ผลงาน, ประสิทธิภาพ, การแสดง', pos: 'noun', level: 'B1' },
      { word: 'transform', breakdown: 'trans- (เปลี่ยนข้าม) + form', phonetic: 'แทรนส์-ฟอร์ม', meaning: 'เปลี่ยนโฉม, แปลงรูป', pos: 'verb', level: 'B1' },
      { word: 'reform', breakdown: 're- (จัดใหม่) + form', phonetic: 'รี-ฟอร์ม', meaning: 'ปฏิรูป, ปรับปรุงใหม่', pos: 'verb/noun', level: 'B2' },
      { word: 'uniform', breakdown: 'uni- (หนึ่งเดียว) + form', phonetic: 'ยู-นิ-ฟอร์ม', meaning: 'เครื่องแบบ, สม่ำเสมอ', pos: 'noun/adj', level: 'A2' },
    ],
  },
  {
    id: 'root:dict',
    root: 'dict / voc / log',
    meaningTh: 'พูด, บอก, ถ้อยคำ (say, speak, word)',
    origin: 'Latin dicere / vox',
    hemisphere: 'left',
    lobe: 'Broca & Wernicke (Speech & Language)',
    color: '#60a5fa',
    patterns: ['dict', 'predict', 'indicate', 'condition', 'voice', 'vocal', 'vocab', 'speak', 'speech', 'talk', 'tell', 'say', 'word', 'language', 'dialog', 'apolog'],
    curatedFamily: [
      { word: 'dictionary', breakdown: 'dict (คำพูด) + -ion + -ary', phonetic: 'ดิค-ชัน-แน-รี', meaning: 'พจนานุกรม', pos: 'noun', level: 'A1' },
      { word: 'predict', breakdown: 'pre- (ล่วงหน้า) + dict (บอก)', phonetic: 'พรี-ดิคท์', meaning: 'พยากรณ์, คาดการณ์ล่วงหน้า', pos: 'verb', level: 'A2' },
      { word: 'prediction', breakdown: 'pre- + dict + -ion', phonetic: 'พรี-ดิค-ชัน', meaning: 'คำพยากรณ์, การคาดการณ์', pos: 'noun', level: 'B1' },
      { word: 'indicate', breakdown: 'in- (ชี้ไป) + dic + -ate', phonetic: 'อิน-ดิ-เคท', meaning: 'บ่งชี้, ชี้ให้เห็น', pos: 'verb', level: 'B1' },
      { word: 'voice', breakdown: 'voc/vox (เสียง)', phonetic: 'วอยซ์', meaning: 'เสียงพูด', pos: 'noun', level: 'A2' },
      { word: 'vocabulary', breakdown: 'voc (เรียกชื่อ) + -ab + -ulary', phonetic: 'โว-แคบ-บิว-แล-รี', meaning: 'คลังคำศัพท์', pos: 'noun', level: 'A2' },
      { word: 'speak', breakdown: 'speak (พูด)', phonetic: 'สปีค', meaning: 'พูด, สนทนา', pos: 'verb', level: 'A1' },
      { word: 'speaker', breakdown: 'speak + -er (ผู้พูด/ลำโพง)', phonetic: 'สปีค-เกอร์', meaning: 'ผู้พูด, วิทยากร, ลำโพง', pos: 'noun', level: 'A2' },
    ],
  },
  {
    id: 'root:use',
    root: 'use / util',
    meaningTh: 'ใช้ประโยชน์ (use, employ)',
    origin: 'Latin uti / usus',
    hemisphere: 'left',
    lobe: 'Motor Cortex (Utility & Tooling)',
    color: '#2dd4bf',
    patterns: ['use', 'usu', 'util', 'abuse', 'reuse', 'useful', 'useless'],
    curatedFamily: [
      { word: 'use', breakdown: 'use (ราก)', phonetic: 'ยูส', meaning: 'ใช้, การใช้งาน', pos: 'verb/noun', level: 'A1' },
      { word: 'user', breakdown: 'use + -er (ผู้...)', phonetic: 'ยูส-เซอร์', meaning: 'ผู้ใช้งาน', pos: 'noun', level: 'A2' },
      { word: 'useful', breakdown: 'use + -ful (เต็มไปด้วย)', phonetic: 'ยูส-ฟูล', meaning: 'มีประโยชน์', pos: 'adjective', level: 'A1' },
      { word: 'useless', breakdown: 'use + -less (ไร้)', phonetic: 'ยูส-เลส', meaning: 'ไร้ประโยชน์', pos: 'adjective', level: 'B1' },
      { word: 'usable', breakdown: 'use + -able (สามารถ...ได้)', phonetic: 'ยู-ซะ-เบิล', meaning: 'สามารถนำมาใช้งานได้', pos: 'adjective', level: 'B1' },
      { word: 'usability', breakdown: 'use + -ability (ความสามารถ)', phonetic: 'ยู-ซะ-บิ-ลิ-ที', meaning: 'ความง่ายและสะดวกในการใช้งาน', pos: 'noun', level: 'B2' },
      { word: 'reuse', breakdown: 're- (อีกครั้ง) + use', phonetic: 'รี-ยูส', meaning: 'นำกลับมาใช้ซ้ำ', pos: 'verb/noun', level: 'B1' },
      { word: 'usually', breakdown: 'use (คุ้นเคย) + -ual + -ly', phonetic: 'ยู-ชวล-ลี', meaning: 'โดยปกติ, เป็นประจำ', pos: 'adverb', level: 'A1' },
    ],
  },
  {
    id: 'root:create',
    root: 'cre / cresc',
    meaningTh: 'สร้างสรรค์, เติบโต (create, grow)',
    origin: 'Latin creare / crescere',
    hemisphere: 'right',
    lobe: 'Frontal Right (Creativity & Growth)',
    color: '#c084fc',
    patterns: ['creat', 'increas', 'decreas', 'grow', 'build', 'make', 'produc', 'invent', 'design', 'develop'],
    curatedFamily: [
      { word: 'create', breakdown: 'cre (สร้าง) + -ate', phonetic: 'ครี-เอท', meaning: 'สร้างสรรค์, ก่อให้เกิด', pos: 'verb', level: 'A1' },
      { word: 'creation', breakdown: 'cre + -ation (การ...)', phonetic: 'ครี-เอ-ชัน', meaning: 'การสร้างสรรค์, ผลงานที่สร้าง', pos: 'noun', level: 'B1' },
      { word: 'creative', breakdown: 'cre + -ative (ที่มีลักษณะ)', phonetic: 'ครี-เอ-ทีฟว์', meaning: 'มีความคิดสร้างสรรค์', pos: 'adjective', level: 'A2' },
      { word: 'creativity', breakdown: 'cre + -ativ + -ity', phonetic: 'ครี-เอ-ทิฟ-วิ-ที', meaning: 'ความคิดริเริ่มสร้างสรรค์', pos: 'noun', level: 'B1' },
      { word: 'creator', breakdown: 'cre + -ator (ผู้สร้าง)', phonetic: 'ครี-เอ-เทอร์', meaning: 'ผู้สร้างสรรค์ผลงาน', pos: 'noun', level: 'B1' },
      { word: 'increase', breakdown: 'in- (ขึ้น) + cresc (เติบโต)', phonetic: 'อิน-ครีส', meaning: 'เพิ่มขึ้น, ขยายขึ้น', pos: 'verb/noun', level: 'A2' },
      { word: 'decrease', breakdown: 'de- (ลง) + cresc (เติบโต)', phonetic: 'ดี-ครีส', meaning: 'ลดลง', pos: 'verb/noun', level: 'B1' },
      { word: 'develop', breakdown: 'develop (คลี่คลาย/พัฒนา)', phonetic: 'ดี-เวล-ลอป', meaning: 'พัฒนา, เจริญเติบโต', pos: 'verb', level: 'A2' },
      { word: 'development', breakdown: 'develop + -ment (ผลของการ)', phonetic: 'ดี-เวล-ลอป-เมินท์', meaning: 'การพัฒนา, ความก้าวหน้า', pos: 'noun', level: 'B1' },
    ],
  },
  {
    id: 'root:press',
    root: 'press / tract /ject',
    meaningTh: 'กด, ดึง, พุ่งออก (push, pull, throw)',
    origin: 'Latin premere / trahere / jacere',
    hemisphere: 'left',
    lobe: 'Parietal (Force & Expression)',
    color: '#fb7185',
    patterns: ['press', 'express', 'impress', 'depress', 'pressure', 'tract', 'attract', 'contract', 'extract', 'ject', 'project', 'object', 'subject', 'reject'],
    curatedFamily: [
      { word: 'press', breakdown: 'press (กด/สิ่งพิมพ์)', phonetic: 'เพรส', meaning: 'กด, สื่อมวลชน, โรงพิมพ์', pos: 'verb/noun', level: 'B1' },
      { word: 'pressure', breakdown: 'press + -ure', phonetic: 'เพรช-เชอร์', meaning: 'ความกดดัน, แรงดัน', pos: 'noun', level: 'B1' },
      { word: 'express', breakdown: 'ex- (ออก) + press (กด)', phonetic: 'เอ็กซ์-เพรส', meaning: 'แสดงออก, ด่วนพิเศษ', pos: 'verb/adj', level: 'A2' },
      { word: 'expression', breakdown: 'ex- + press + -ion', phonetic: 'เอ็กซ์-เพรช-ชัน', meaning: 'การแสดงออก, สำนวน', pos: 'noun', level: 'B1' },
      { word: 'impress', breakdown: 'im- (ประทับเข้า) + press', phonetic: 'อิม-เพรส', meaning: 'สร้างความประทับใจ', pos: 'verb', level: 'B1' },
      { word: 'impressive', breakdown: 'im- + press + -ive', phonetic: 'อิม-เพรส-ซีฟว์', meaning: 'น่าประทับใจยิ่ง', pos: 'adjective', level: 'B1' },
      { word: 'attract', breakdown: 'ad- (เข้าหา) + tract (ดึง)', phonetic: 'อะ-แทรคท์', meaning: 'ดึงดูดความสนใจ', pos: 'verb', level: 'B1' },
      { word: 'attractive', breakdown: 'ad- + tract + -ive', phonetic: 'อะ-แทรค-ทีฟว์', meaning: 'มีเสน่ห์ดึงดูด, น่าสนใจ', pos: 'adjective', level: 'A2' },
      { word: 'project', breakdown: 'pro- (ไปข้างหน้า) + ject (พุ่ง)', phonetic: 'โปร-เจ็คท์', meaning: 'โครงการ, ฉายภาพ', pos: 'noun/verb', level: 'A1' },
    ],
  },
  {
    id: 'root:scrib',
    root: 'scrib / script / graph',
    meaningTh: 'เขียน, บันทึก, วาด (write, record)',
    origin: 'Latin scribere / Greek graphein',
    hemisphere: 'left',
    lobe: 'Temporal (Writing & Media)',
    color: '#38bdf8',
    patterns: ['scrib', 'script', 'describ', 'prescrib', 'subscrib', 'graph', 'photo', 'write', 'read', 'book', 'paper', 'letter', 'note', 'news', 'story', 'article', 'media'],
    curatedFamily: [
      { word: 'script', breakdown: 'script (สิ่งเขียน)', phonetic: 'สคริปท์', meaning: 'บทพูด, สคริปต์ข่าว, ตัวเขียน', pos: 'noun', level: 'B1' },
      { word: 'describe', breakdown: 'de- (ลงรายละเอียด) + scrib', phonetic: 'ดี-สไครบ์', meaning: 'บรรยาย, อธิบายลักษณะ', pos: 'verb', level: 'A1' },
      { word: 'description', breakdown: 'de- + script + -ion', phonetic: 'ดี-สคริป-ชัน', meaning: 'คำบรรยาย, รายละเอียด', pos: 'noun', level: 'A2' },
      { word: 'subscribe', breakdown: 'sub- (ลงชื่อใต้) + scrib', phonetic: 'ซับ-สไครบ์', meaning: 'สมัครสมาชิก, ติดตาม', pos: 'verb', level: 'B1' },
      { word: 'photograph', breakdown: 'photo (แสง) + graph (เขียน)', phonetic: 'โฟ-โท-กราฟ', meaning: 'ภาพถ่าย', pos: 'noun', level: 'A1' },
      { word: 'paragraph', breakdown: 'para- (ข้างเคียง) + graph', phonetic: 'แพ-ระ-กราฟ', meaning: 'ย่อหน้า', pos: 'noun', level: 'A2' },
      { word: 'write', breakdown: 'write (เขียน)', phonetic: 'ไรท์', meaning: 'เขียน', pos: 'verb', level: 'A1' },
      { word: 'writer', breakdown: 'write + -er (ผู้เขียน)', phonetic: 'ไร-เทอร์', meaning: 'นักเขียน', pos: 'noun', level: 'A1' },
    ],
  },
  {
    id: 'root:vis',
    root: 'vis / vid / view',
    meaningTh: 'มองเห็น, ภาพ, เยี่ยมชม (see, look)',
    origin: 'Latin videre / visus',
    hemisphere: 'right',
    lobe: 'Occipital (Visual Cortex)',
    color: '#facc15',
    patterns: ['vis', 'vid', 'view', 'provid', 'divid', 'eviden', 'advic', 'advis', 'supervis', 'televis', 'see', 'look', 'watch', 'show', 'appear', 'scene', 'image', 'picture'],
    curatedFamily: [
      { word: 'view', breakdown: 'vid/view (การมองเห็น)', phonetic: 'วิว', meaning: 'ทิวทัศน์, มุมมอง, ยอดเข้าชม', pos: 'noun/verb', level: 'A2' },
      { word: 'review', breakdown: 're- (อีกครั้ง) + view', phonetic: 'รี-วิว', meaning: 'ทบทวน, บทวิจารณ์', pos: 'verb/noun', level: 'A2' },
      { word: 'interview', breakdown: 'inter- (ระหว่างกัน) + view', phonetic: 'อิน-เทอร์-วิว', meaning: 'การสัมภาษณ์', pos: 'noun/verb', level: 'A1' },
      { word: 'visit', breakdown: 'vis (ไปดู) + -it', phonetic: 'วิ-ซิท', meaning: 'เยี่ยมชม, ไปเยือน', pos: 'verb/noun', level: 'A1' },
      { word: 'visitor', breakdown: 'visit + -or (ผู้มาเยือน)', phonetic: 'วิ-ซิ-เทอร์', meaning: 'ผู้มาเยือน, นักท่องเที่ยว', pos: 'noun', level: 'A1' },
      { word: 'visible', breakdown: 'vis + -ible (สามารถ...ได้)', phonetic: 'วิ-ซะ-เบิล', meaning: 'ที่มองเห็นได้', pos: 'adjective', level: 'B1' },
      { word: 'vision', breakdown: 'vis + -ion', phonetic: 'วิ-ชัน', meaning: 'วิสัยทัศน์, การมองเห็น', pos: 'noun', level: 'B2' },
      { word: 'provide', breakdown: 'pro- (ล่วงหน้า) + vid (มองเห็น)', phonetic: 'โพร-ไวด์', meaning: 'จัดหาให้, มอบให้', pos: 'verb', level: 'A2' },
      { word: 'evidence', breakdown: 'e- (ชัดเจน) + vid + -ence', phonetic: 'เอฟ-วิ-เดินซ์', meaning: 'หลักฐานที่มองเห็นชัด', pos: 'noun', level: 'B1' },
    ],
  },
  {
    id: 'root:serv',
    root: 'serv / वाच / keep',
    meaningTh: 'ดูแล, เก็บรักษา, ให้บริการ (keep, serve)',
    origin: 'Latin servare / servire',
    hemisphere: 'right',
    lobe: 'Limbic (Care & Conservation)',
    color: '#4ade80',
    patterns: ['serv', 'conserv', 'preserv', 'observ', 'reserv', 'deserv', 'save', 'safe', 'keep', 'protect', 'care', 'help', 'guard'],
    curatedFamily: [
      { word: 'serve', breakdown: 'serv (ให้บริการ)', phonetic: 'เซิร์ฟว์', meaning: 'ให้บริการ, เสิร์ฟอาหาร', pos: 'verb', level: 'A2' },
      { word: 'service', breakdown: 'serv + -ice', phonetic: 'เซอร์-วิส', meaning: 'การบริการ', pos: 'noun', level: 'A2' },
      { word: 'servant', breakdown: 'serv + -ant (ผู้...)', phonetic: 'เซอร์-เวินท์', meaning: 'ผู้รับใช้, ข้าราชการ (civil servant)', pos: 'noun', level: 'B1' },
      { word: 'reserve', breakdown: 're- (เก็บไว้) + serv', phonetic: 'รี-เซิร์ฟว์', meaning: 'สำรองที่นั่ง, จอง, เก็บสำรอง', pos: 'verb/noun', level: 'B1' },
      { word: 'reservation', breakdown: 're- + serv + -ation', phonetic: 'เร-เซอร์-เว-ชัน', meaning: 'การจองล่วงหน้า', pos: 'noun', level: 'B1' },
      { word: 'preserve', breakdown: 'pre- (ก่อน) + serv (รักษา)', phonetic: 'พรี-เซิร์ฟว์', meaning: 'อนุรักษ์, ถนอมรักษาไว้', pos: 'verb', level: 'B2' },
      { word: 'conserve', breakdown: 'con- (ร่วมกัน) + serv', phonetic: 'คัน-เซิร์ฟว์', meaning: 'ประหยัด, อนุรักษ์ทรัพยากร', pos: 'verb', level: 'B2' },
      { word: 'observe', breakdown: 'ob- (เฝ้าดู) + serv', phonetic: 'อับ-เซิร์ฟว์', meaning: 'สังเกตการณ์, เฝ้าดู', pos: 'verb', level: 'B1' },
    ],
  },
  {
    id: 'root:employ',
    root: 'employ / work / labor',
    meaningTh: 'การทำงาน, อาชีพ, จ้างงาน (work, career)',
    origin: 'Latin implicare / Old English weorc',
    hemisphere: 'left',
    lobe: 'Frontal (Career & Industry)',
    color: '#818cf8',
    patterns: ['employ', 'work', 'job', 'career', 'office', 'business', 'company', 'manage', 'staff', 'worker', 'boss', 'profession', 'industry', 'factory', 'skill'],
    curatedFamily: [
      { word: 'employ', breakdown: 'em- + ploy (ดึงมาร่วมงาน)', phonetic: 'เอ็ม-พลอย', meaning: 'จ้างงาน', pos: 'verb', level: 'A2' },
      { word: 'employee', breakdown: 'employ + -ee (ผู้ถูกจ้าง)', phonetic: 'เอ็ม-พลอย-อี', meaning: 'พนักงาน, ลูกจ้าง', pos: 'noun', level: 'A2' },
      { word: 'employer', breakdown: 'employ + -er (ผู้จ้าง)', phonetic: 'เอ็ม-พลอย-เออร์', meaning: 'นายจ้าง, บริษัทผู้จ้าง', pos: 'noun', level: 'A2' },
      { word: 'employment', breakdown: 'employ + -ment (การ...)', phonetic: 'เอ็ม-พลอย-เมินท์', meaning: 'การจ้างงาน, การมีงานทำ', pos: 'noun', level: 'B1' },
      { word: 'unemployment', breakdown: 'un- (ไม่) + employ + -ment', phonetic: 'อัน-เอ็ม-พลอย-เมินท์', meaning: 'ภาวะว่างงาน', pos: 'noun', level: 'B1' },
      { word: 'work', breakdown: 'work (ทำงาน)', phonetic: 'เวิร์ค', meaning: 'ทำงาน, งาน', pos: 'verb/noun', level: 'A1' },
      { word: 'worker', breakdown: 'work + -er (ผู้ทำงาน)', phonetic: 'เวิร์ค-เกอร์', meaning: 'คนงาน, พนักงาน', pos: 'noun', level: 'A1' },
      { word: 'manage', breakdown: 'manus (มือ) + -age', phonetic: 'แม-นิจ', meaning: 'จัดการ, บริหาร', pos: 'verb', level: 'A2' },
      { word: 'manager', breakdown: 'manage + -er', phonetic: 'แม-นิ-เจอร์', meaning: 'ผู้จัดการ', pos: 'noun', level: 'A2' },
    ],
  },
  {
    id: 'root:fin',
    root: 'fin / econ / val',
    meaningTh: 'การเงิน, เศรษฐกิจ, คุณค่า (money, value, limit)',
    origin: 'Latin finis / Greek oikonomia',
    hemisphere: 'left',
    lobe: 'Parietal (Finance & Quantitative)',
    color: '#34d399',
    patterns: ['finan', 'final', 'finish', 'defin', 'econ', 'money', 'bank', 'pay', 'price', 'cost', 'buy', 'sell', 'market', 'invest', 'budget', 'debt', 'profit', 'tax', 'fund', 'val', 'worth', 'wealth', 'account', 'credit', 'cash'],
    curatedFamily: [
      { word: 'finance', breakdown: 'fin (ยุติหนี้/ชำระ) + -ance', phonetic: 'ไฟ-แนนซ์', meaning: 'การเงิน, จัดหาเงินทุน', pos: 'noun/verb', level: 'B1' },
      { word: 'financial', breakdown: 'finance + -ial (เกี่ยวกับ)', phonetic: 'ไฟ-แนน-เชิล', meaning: 'ทางการเงิน', pos: 'adjective', level: 'B1' },
      { word: 'economy', breakdown: 'eco (บ้าน/เมือง) + nomy (จัดการ)', phonetic: 'อี-คอ-นะ-มี', meaning: 'ระบบเศรษฐกิจ, การประหยัด', pos: 'noun', level: 'B1' },
      { word: 'economic', breakdown: 'econom + -ic', phonetic: 'อี-คะ-นอ-มิค', meaning: 'เกี่ยวกับเศรษฐกิจ', pos: 'adjective', level: 'B1' },
      { word: 'invest', breakdown: 'in- + vest (ทุ่มทุน)', phonetic: 'อิน-เวสท์', meaning: 'ลงทุน', pos: 'verb', level: 'B1' },
      { word: 'investment', breakdown: 'invest + -ment', phonetic: 'อิน-เวสท์-เมินท์', meaning: 'การลงทุน, เงินลงทุน', pos: 'noun', level: 'B1' },
      { word: 'investor', breakdown: 'invest + -or', phonetic: 'อิน-เวส-เทอร์', meaning: 'นักลงทุน', pos: 'noun', level: 'B1' },
      { word: 'value', breakdown: 'val (มีค่า/แข็งแรง)', phonetic: 'แวล-ยู', meaning: 'คุณค่า, มูลค่า', pos: 'noun/verb', level: 'B1' },
      { word: 'valuable', breakdown: 'value + -able', phonetic: 'แวล-ยู-อะ-เบิล', meaning: 'ล้ำค่า, มีมูลค่าสูง', pos: 'adjective', level: 'B1' },
    ],
  },
  {
    id: 'root:tech',
    root: 'tech / electr / digit',
    meaningTh: 'เทคโนโลยี, ไฟฟ้า, ระบบดิจิทัล (skill, compute)',
    origin: 'Greek tekhne / elektron',
    hemisphere: 'left',
    lobe: 'Frontal-Parietal (Technology & Systems)',
    color: '#22d3ee',
    patterns: ['tech', 'electr', 'digit', 'comput', 'robot', 'machine', 'system', 'data', 'net', 'web', 'online', 'screen', 'sensor', 'smart', 'automat', 'ai', 'intelligen', 'science', 'research', 'laborat', 'device', 'engine'],
    curatedFamily: [
      { word: 'technology', breakdown: 'techno (ศิลปะ/ฝีมือ) + -logy (ศาสตร์)', phonetic: 'เทค-นอ-ละ-จี', meaning: 'เทคโนโลยี', pos: 'noun', level: 'A2' },
      { word: 'technical', breakdown: 'techn + -ical', phonetic: 'เทค-นิ-คัล', meaning: 'เชิงเทคนิค, เฉพาะทาง', pos: 'adjective', level: 'B1' },
      { word: 'electric', breakdown: 'electr (อำพัน/ไฟฟ้า) + -ic', phonetic: 'อิ-เล็ค-ทริค', meaning: 'ที่ใช้พลังงานไฟฟ้า', pos: 'adjective', level: 'A2' },
      { word: 'electricity', breakdown: 'electric + -ity', phonetic: 'อิ-เล็ค-ทริส-ซิ-ที', meaning: 'กระแสไฟฟ้า, พลังงานไฟฟ้า', pos: 'noun', level: 'A2' },
      { word: 'electronic', breakdown: 'electron + -ic', phonetic: 'อิ-เล็ค-ทรอ-นิค', meaning: 'อิเล็กทรอนิกส์', pos: 'adjective', level: 'A2' },
      { word: 'computer', breakdown: 'com- + put (คำนวณ) + -er', phonetic: 'คัม-พิว-เทอร์', meaning: 'คอมพิวเตอร์', pos: 'noun', level: 'A1' },
      { word: 'digital', breakdown: 'digit (ตัวเลข) + -al', phonetic: 'ดิ-จิ-ทัล', meaning: 'ดิจิทัล, เชิงตัวเลข', pos: 'adjective', level: 'A2' },
      { word: 'intelligence', breakdown: 'inter- (ระหว่าง) + leg (เลือก/เข้าใจ)', phonetic: 'อิน-เทล-ลิ-เจินซ์', meaning: 'สติปัญญา, ความฉลาด', pos: 'noun', level: 'B1' },
    ],
  },
  {
    id: 'root:eco',
    root: 'eco / bio / nat',
    meaningTh: 'ธรรมชาติ, ชีวิต, สิ่งแวดล้อม, สภาพอากาศ (nature, life)',
    origin: 'Greek oikos / bios / Latin natura',
    hemisphere: 'right',
    lobe: 'Parietal-Temporal (Nature & Climate)',
    color: '#4ade80',
    patterns: ['eco', 'bio', 'natur', 'environ', 'climat', 'weather', 'green', 'tree', 'plant', 'flower', 'forest', 'park', 'garden', 'water', 'river', 'sea', 'ocean', 'rain', 'flood', 'sun', 'solar', 'wind', 'air', 'earth', 'world', 'animal', 'bird', 'fish', 'farm', 'crop', 'soil'],
    curatedFamily: [
      { word: 'nature', breakdown: 'nat (เกิด) + -ure', phonetic: 'เน-เชอร์', meaning: 'ธรรมชาติ', pos: 'noun', level: 'A2' },
      { word: 'natural', breakdown: 'natur + -al (เกี่ยวกับ)', phonetic: 'แนช-เชอ-รัล', meaning: 'ตามธรรมชาติ, ปกติ', pos: 'adjective', level: 'A1' },
      { word: 'naturally', breakdown: 'natural + -ly (อย่าง...)', phonetic: 'แนช-เชอ-รัล-ลี', meaning: 'อย่างเป็นธรรมชาติ, แน่นอน', pos: 'adverb', level: 'B1' },
      { word: 'environment', breakdown: 'environ (รายล้อม) + -ment', phonetic: 'เอ็น-ไว-รัน-เมินท์', meaning: 'สิ่งแวดล้อม', pos: 'noun', level: 'A2' },
      { word: 'environmental', breakdown: 'environment + -al', phonetic: 'เอ็น-ไว-รัน-เมน-ทัล', meaning: 'เกี่ยวกับสิ่งแวดล้อม', pos: 'adjective', level: 'B1' },
      { word: 'climate', breakdown: 'clima (ภูมิอากาศ)', phonetic: 'ไคล-เมท', meaning: 'สภาพภูมิอากาศ', pos: 'noun', level: 'A2' },
      { word: 'solar', breakdown: 'sol (ดวงอาทิตย์) + -ar', phonetic: 'โซ-ลาร์', meaning: 'จากพลังงานแสงอาทิตย์', pos: 'adjective', level: 'B2' },
    ],
  },
  {
    id: 'root:soci',
    root: 'soci / civ / poli',
    meaningTh: 'สังคม, เมือง, พลเมือง, การปกครอง (society, city)',
    origin: 'Latin socius / civis / Greek polis',
    hemisphere: 'right',
    lobe: 'Temporal (Society & Community)',
    color: '#f97316',
    patterns: ['soci', 'civ', 'poli', 'cit', 'public', 'commun', 'nation', 'countr', 'govern', 'law', 'rule', 'leader', 'mayor', 'people', 'person', 'human', 'family', 'friend', 'group', 'team', 'member', 'crowd', 'resident', 'local', 'culture'],
    curatedFamily: [
      { word: 'social', breakdown: 'soci (เพื่อน/สังคม) + -al', phonetic: 'โซ-เชิล', meaning: 'ทางสังคม', pos: 'adjective', level: 'A2' },
      { word: 'society', breakdown: 'soci + -ety', phonetic: 'โซ-ไซ-เอะ-ที', meaning: 'สังคม, ชุมชน', pos: 'noun', level: 'A2' },
      { word: 'city', breakdown: 'civ/cit (เมือง)', phonetic: 'ซิ-ที', meaning: 'เมืองใหญ่, นคร', pos: 'noun', level: 'A1' },
      { word: 'citizen', breakdown: 'cit + -izen (ผู้อาศัย)', phonetic: 'ซิ-ทิ-เซิน', meaning: 'พลเมือง', pos: 'noun', level: 'B1' },
      { word: 'community', breakdown: 'com- (ร่วมกัน) + mun + -ity', phonetic: 'คัม-มิว-นิ-ที', meaning: 'ชุมชน, สังคมย่อย', pos: 'noun', level: 'A2' },
      { word: 'communicate', breakdown: 'com- + mun + -icate', phonetic: 'คัม-มิว-นิ-เคท', meaning: 'สื่อสาร', pos: 'verb', level: 'A2' },
      { word: 'communication', breakdown: 'communicate + -ion', phonetic: 'คัม-มิว-นิ-เค-ชัน', meaning: 'การสื่อสาร, การคมนาคม', pos: 'noun', level: 'B1' },
      { word: 'nation', breakdown: 'nat (เกิดร่วมชาติ) + -ion', phonetic: 'เน-ชัน', meaning: 'ประเทศชาติ', pos: 'noun', level: 'B1' },
      { word: 'national', breakdown: 'nation + -al', phonetic: 'แนช-ชะ-เนิล', meaning: 'ระดับชาติ', pos: 'adjective', level: 'A2' },
      { word: 'international', breakdown: 'inter- (ระหว่าง) + national', phonetic: 'อิน-เทอร์-แนช-ชะ-เนิล', meaning: 'นานาชาติ, ระหว่างประเทศ', pos: 'adjective', level: 'A2' },
    ],
  },
  {
    id: 'root:mov',
    root: 'mov / mot / ven / go',
    meaningTh: 'เคลื่อนที่, เดินทาง, มาถึง (move, come, go)',
    origin: 'Latin movere / venire',
    hemisphere: 'right',
    lobe: 'Cerebellum & Motor (Travel & Motion)',
    color: '#38bdf8',
    patterns: ['mov', 'mot', 'promot', 'remot', 'emo', 'ven', 'arr', 'depart', 'travel', 'tour', 'trip', 'journey', 'visit', 'train', 'bus', 'car', 'flight', 'fly', 'walk', 'run', 'ride', 'drive', 'station', 'road', 'street', 'route', 'way', 'path', 'bridge', 'go', 'come', 'leave', 'reach', 'enter', 'return', 'pass'],
    curatedFamily: [
      { word: 'move', breakdown: 'mov (เคลื่อนที่)', phonetic: 'มูฟว์', meaning: 'เคลื่อนย้าย, ขยับ', pos: 'verb/noun', level: 'A1' },
      { word: 'movement', breakdown: 'move + -ment', phonetic: 'มูฟว์-เมินท์', meaning: 'การเคลื่อนไหว, ขบวนการ', pos: 'noun', level: 'A2' },
      { word: 'remove', breakdown: 're- (ออกไป) + move', phonetic: 'รี-มูฟว์', meaning: 'เอาออก, ลบออก', pos: 'verb', level: 'A2' },
      { word: 'promote', breakdown: 'pro- (ไปข้างหน้า) + mot', phonetic: 'โพร-โมท', meaning: 'ส่งเสริม, เลื่อนตำแหน่ง', pos: 'verb', level: 'B1' },
      { word: 'arrive', breakdown: 'ad- (ถึง) + ripa (ฝั่ง)', phonetic: 'อะ-ไรฟว์', meaning: 'เดินทางมาถึง', pos: 'verb', level: 'A1' },
      { word: 'arrival', breakdown: 'arrive + -al (การ...)', phonetic: 'อะ-ไร-วัล', meaning: 'การเดินทางมาถึง', pos: 'noun', level: 'B1' },
      { word: 'travel', breakdown: 'travel (เดินทาง)', phonetic: 'แทร-เวิล', meaning: 'เดินทางท่องเที่ยว', pos: 'verb/noun', level: 'A1' },
      { word: 'traveler', breakdown: 'travel + -er (ผู้เดินทาง)', phonetic: 'แทร-เวิล-เลอร์', meaning: 'นักเดินทาง', pos: 'noun', level: 'A2' },
    ],
  },
  {
    id: 'root:cogn',
    root: 'cogn / sci / learn / mind',
    meaningTh: 'เรียนรู้, คิด, เข้าใจ, ความรู้ (know, learn, think)',
    origin: 'Latin cognoscere / scire',
    hemisphere: 'left',
    lobe: 'Prefrontal Cortex (Cognition & Education)',
    color: '#c084fc',
    patterns: ['cogn', 'recogn', 'sci', 'learn', 'study', 'student', 'school', 'class', 'teach', 'educat', 'know', 'think', 'thought', 'mind', 'brain', 'idea', 'understand', 'remember', 'memory', 'forget', 'believe', 'decide', 'choose', 'solve', 'plan', 'test', 'exam', 'quiz', 'question', 'answer', 'reason'],
    curatedFamily: [
      { word: 'learn', breakdown: 'learn (เรียนรู้)', phonetic: 'เลิร์น', meaning: 'เรียนรู้, ศึกษา', pos: 'verb', level: 'A1' },
      { word: 'learner', breakdown: 'learn + -er (ผู้เรียน)', phonetic: 'เลิร์น-เนอร์', meaning: 'ผู้เรียน, นักศึกษา', pos: 'noun', level: 'A2' },
      { word: 'educate', breakdown: 'e- (นำออก) + duc (นำทาง)', phonetic: 'เอ็ด-ยู-เคท', meaning: 'ให้การศึกษา, อบรม', pos: 'verb', level: 'B1' },
      { word: 'education', breakdown: 'educat + -ion', phonetic: 'เอ็ด-ยู-เค-ชัน', meaning: 'การศึกษา', pos: 'noun', level: 'A2' },
      { word: 'educational', breakdown: 'education + -al', phonetic: 'เอ็ด-ยู-เค-ชะ-เนิล', meaning: 'เชิงการศึกษา, ที่ให้ความรู้', pos: 'adjective', level: 'B1' },
      { word: 'recognize', breakdown: 're- (อีกครั้ง) + cogn (รู้) + -ize', phonetic: 'เรค-คัก-ไนซ์', meaning: 'จำได้, ตระหนักรู้, ยอมรับ', pos: 'verb', level: 'B1' },
      { word: 'knowledge', breakdown: 'know (รู้) + -ledge', phonetic: 'นอ-ลิจ', meaning: 'ความรู้, ภูมิปัญญา', pos: 'noun', level: 'A2' },
      { word: 'understand', breakdown: 'under + stand (เข้าใจลึกซึ้ง)', phonetic: 'อัน-เดอร์-สแตนด์', meaning: 'เข้าใจ', pos: 'verb', level: 'A1' },
    ],
  },
  {
    id: 'root:sens',
    root: 'sens / path / feel',
    meaningTh: 'ความรู้สึก, อารมณ์, ความสุข, สุขภาพ (feel, emotion, health)',
    origin: 'Latin sentire / Greek pathos',
    hemisphere: 'right',
    lobe: 'Amygdala & Limbic (Emotion & Well-being)',
    color: '#fb7185',
    patterns: ['sens', 'feel', 'emot', 'happy', 'happi', 'sad', 'angry', 'fear', 'afraid', 'nervous', 'calm', 'relax', 'enjoy', 'love', 'like', 'hope', 'wish', 'smile', 'laugh', 'pleas', 'excited', 'proud', 'worry', 'stress', 'health', 'healthy', 'hospital', 'doctor', 'medical', 'medicine', 'pain', 'sick', 'ill', 'body', 'heart', 'sleep', 'rest', 'food', 'eat', 'drink', 'coffee', 'fresh'],
    curatedFamily: [
      { word: 'happy', breakdown: 'hap (โชคดี/ความสุข) + -y', phonetic: 'แฮพ-พี', meaning: 'มีความสุข, ดีใจ', pos: 'adjective', level: 'A1' },
      { word: 'happiness', breakdown: 'happi + -ness (ความ...)', phonetic: 'แฮพ-พี-เนส', meaning: 'ความสุข', pos: 'noun', level: 'B1' },
      { word: 'happily', breakdown: 'happi + -ly (อย่าง...)', phonetic: 'แฮพ-พี-ลี', meaning: 'อย่างมีความสุข', pos: 'adverb', level: 'A2' },
      { word: 'unhappy', breakdown: 'un- (ไม่) + happy', phonetic: 'อัน-แฮพ-พี', meaning: 'ไม่มีความสุข, เศร้าใจ', pos: 'adjective', level: 'A2' },
      { word: 'health', breakdown: 'heal (สมบูรณ์) + -th', phonetic: 'เฮลธ์', meaning: 'สุขภาพ', pos: 'noun', level: 'A1' },
      { word: 'healthy', breakdown: 'health + -y', phonetic: 'เฮล-ธี', meaning: 'สุขภาพดี, ดีต่อสุขภาพ', pos: 'adjective', level: 'A1' },
      { word: 'sense', breakdown: 'sens (การรับรู้/ความรู้สึก)', phonetic: 'เซนส์', meaning: 'ประสาทสัมผัส, ความรู้สึก, เหตุผล', pos: 'noun/verb', level: 'A2' },
      { word: 'sensor', breakdown: 'sens + -or (อุปกรณ์ตรวจจับ)', phonetic: 'เซน-เซอร์', meaning: 'เซนเซอร์ตรวจจับสัญญาณ', pos: 'noun', level: 'B1' },
    ],
  },
  {
    id: 'root:temp',
    root: 'temp / chron / ord',
    meaningTh: 'เวลา, ลำดับ, ช่วงจังหวะ (time, order)',
    origin: 'Latin tempus / Greek khronos',
    hemisphere: 'left',
    lobe: 'Temporal (Time & Sequence)',
    color: '#fbbf24',
    patterns: ['temp', 'chron', 'time', 'day', 'today', 'morning', 'afternoon', 'evening', 'night', 'week', 'month', 'year', 'hour', 'minute', 'moment', 'now', 'soon', 'early', 'late', 'always', 'often', 'sometimes', 'never', 'already', 'still', 'yet', 'future', 'past', 'present', 'modern', 'ancient', 'new', 'old', 'young', 'first', 'next', 'last', 'begin', 'start', 'end', 'continue', 'wait', 'during'],
    curatedFamily: [
      { word: 'time', breakdown: 'time (เวลา)', phonetic: 'ไทม์', meaning: 'เวลา, ครั้ง', pos: 'noun', level: 'A1' },
      { word: 'temporary', breakdown: 'tempor (เวลา) + -ary', phonetic: 'เทม-พะ-แร-รี', meaning: 'ชั่วคราว', pos: 'adjective', level: 'B1' },
      { word: 'contemporary', breakdown: 'con- (ร่วม) + tempor + -ary', phonetic: 'คัน-เทม-พะ-แร-รี', meaning: 'ร่วมสมัย, ยุคปัจจุบัน', pos: 'adjective', level: 'B2' },
      { word: 'continue', breakdown: 'con- + ten (ยึดต่อเนื่อง)', phonetic: 'คัน-ทิน-นิว', meaning: 'ดำเนินต่อไปอย่างต่อเนื่อง', pos: 'verb', level: 'A2' },
      { word: 'continuous', breakdown: 'continu + -ous (ที่มีลักษณะ)', phonetic: 'คัน-ทิน-นิว-อัส', meaning: 'อย่างต่อเนื่องไม่หยุด', pos: 'adjective', level: 'B1' },
      { word: 'modern', breakdown: 'modo (เมื่อไม่นานนี้/ทันสมัย)', phonetic: 'มอ-เดิร์น', meaning: 'ทันสมัย, ยุคใหม่', pos: 'adjective', level: 'A1' },
    ],
  },
  {
    id: 'root:magn',
    root: 'magn / metr / qual',
    meaningTh: 'ขนาด, ปริมาณ, คุณภาพ, ลักษณะ (size, measure, quality)',
    origin: 'Latin magnus / Greek metron',
    hemisphere: 'right',
    lobe: 'Parietal (Spatial & Attributes)',
    color: '#a78bfa',
    patterns: ['big', 'large', 'small', 'little', 'high', 'tall', 'low', 'long', 'short', 'wide', 'deep', 'full', 'empty', 'heavy', 'light', 'fast', 'quick', 'rapid', 'slow', 'strong', 'weak', 'hard', 'easy', 'simple', 'complex', 'good', 'well', 'best', 'better', 'bad', 'great', 'important', 'main', 'major', 'minor', 'beautiful', 'clean', 'clear', 'bright', 'dark', 'hot', 'warm', 'cool', 'cold', 'quiet', 'loud', 'famous', 'popular', 'free', 'busy', 'ready', 'able', 'possible'],
    curatedFamily: [
      { word: 'possible', breakdown: 'posse (มีพลังทำได้) + -ible', phonetic: 'พอส-ซะ-เบิล', meaning: 'เป็นไปได้', pos: 'adjective', level: 'A1' },
      { word: 'impossible', breakdown: 'im- (ไม่) + possible', phonetic: 'อิม-พอส-ซะ-เบิล', meaning: 'เป็นไปไม่ได้', pos: 'adjective', level: 'A2' },
      { word: 'possibility', breakdown: 'possibil + -ity (ความ...)', phonetic: 'พอส-ซะ-บิ-ลิ-ที', meaning: 'ความเป็นไปได้, โอกาส', pos: 'noun', level: 'B1' },
      { word: 'important', breakdown: 'im- + port (มีน้ำหนักความสำคัญ)', phonetic: 'อิม-พอร์-เทินท์', meaning: 'สำคัญ', pos: 'adjective', level: 'A1' },
      { word: 'importance', breakdown: 'important + -ce (ความ...)', phonetic: 'อิม-พอร์-เทินซ์', meaning: 'ความสำคัญ', pos: 'noun', level: 'B1' },
      { word: 'able', breakdown: 'habere/able (สามารถ)', phonetic: 'เอ-เบิล', meaning: 'สามารถทำได้', pos: 'adjective', level: 'A2' },
      { word: 'ability', breakdown: 'abil + -ity (ความสามารถ)', phonetic: 'อะ-บิ-ลิ-ที', meaning: 'ความสามารถ, ทักษะ', pos: 'noun', level: 'A2' },
    ],
  },
  {
    id: 'root:conn',
    root: 'nect / junct / rel',
    meaningTh: 'คำเชื่อม, ความสัมพันธ์, โครงสร้างไวยากรณ์ (connect, link, grammar)',
    origin: 'Latin nectere / jungere',
    hemisphere: 'left',
    lobe: 'Corpus Callosum (Bridge Between Hemispheres)',
    color: '#fde047',
    patterns: ['connect', 'link', 'join', 'relat', 'and', 'but', 'because', 'so', 'while', 'when', 'although', 'however', 'therefore', 'if', 'unless', 'until', 'since', 'before', 'after', 'with', 'without', 'from', 'into', 'through', 'between', 'among', 'about', 'against', 'toward'],
    curatedFamily: [
      { word: 'connect', breakdown: 'con- (ร่วมกัน) + nect (ผูกมัด)', phonetic: 'คัน-เน็คท์', meaning: 'เชื่อมต่อ, เชื่อมโยง', pos: 'verb', level: 'A2' },
      { word: 'connection', breakdown: 'connect + -ion', phonetic: 'คัน-เน็ค-ชัน', meaning: 'การเชื่อมต่อ, ความสัมพันธ์', pos: 'noun', level: 'B1' },
      { word: 'relate', breakdown: 're- + lat (นำมาเชื่อมกัน)', phonetic: 'รี-เลท', meaning: 'เกี่ยวข้องสัมพันธ์กัน', pos: 'verb', level: 'B1' },
      { word: 'relation', breakdown: 'relat + -ion', phonetic: 'รี-เล-ชัน', meaning: 'ความสัมพันธ์, ความเกี่ยวข้อง', pos: 'noun', level: 'B1' },
      { word: 'relationship', breakdown: 'relation + -ship (สถานะ)', phonetic: 'รี-เล-ชัน-ชิพ', meaning: 'สายสัมพันธ์, ความสัมพันธ์', pos: 'noun', level: 'A2' },
      { word: 'because', breakdown: 'by + cause (ด้วยสาเหตุ)', phonetic: 'บี-คอส', meaning: 'เพราะว่า (บอกสาเหตุ)', pos: 'conjunction', level: 'A1' },
      { word: 'therefore', breakdown: 'there + fore (ด้วยเหตุนั้น)', phonetic: 'แดร์-ฟอร์', meaning: 'ดังนั้น, เพราะฉะนั้น (บอกผลลัพธ์)', pos: 'adverb', level: 'B1' },
      { word: 'however', breakdown: 'how + ever (อย่างไรก็ตาม)', phonetic: 'ฮาว-เอฟ-เวอร์', meaning: 'อย่างไรก็ตาม (เชื่อมขัดแย้ง)', pos: 'adverb', level: 'A2' },
    ],
  },
  {
    id: 'root:log',
    root: 'log / lect /_algorithm_',
    meaningTh: 'เหตุผล, ระบบวิชาการ, การคำนวณและข้อมูล (logic, study, compute)',
    origin: 'Greek logos / Latin legere',
    hemisphere: 'left',
    lobe: 'Frontal (Logic, AI & Computation)',
    color: '#06b6d4',
    patterns: ['log', 'logic', 'technolog', 'biolog', 'psycholog', 'ecolog', 'method', 'system', 'algorithm', 'data', 'code', 'compute', 'calculat', 'analyz', 'analys', 'research', 'theor', 'factor'],
    curatedFamily: [
      { word: 'logic', breakdown: 'log (เหตุผล) + -ic', phonetic: 'ลอ-จิค', meaning: 'ตรรกะ, เหตุผล', pos: 'noun', level: 'B1' },
      { word: 'logical', breakdown: 'logic + -al (เกี่ยวกับ)', phonetic: 'ลอ-จิ-เคิล', meaning: 'มีเหตุผล, ตามหลักตรรกะ', pos: 'adjective', level: 'B1' },
      { word: 'technology', breakdown: 'techno (ศิลปะ/ฝีมือ) + -logy (วิทยาการ)', phonetic: 'เทค-นอ-โล-จี', meaning: 'เทคโนโลยี', pos: 'noun', level: 'A2' },
      { word: 'biology', breakdown: 'bio (ชีวิต) + -logy (การศึกษา)', phonetic: 'ไบ-ออ-โล-จี', meaning: 'ชีววิทยา', pos: 'noun', level: 'B1' },
      { word: 'psychology', breakdown: 'psycho (จิตใจ) + -logy', phonetic: 'ไซ-คอ-โล-จี', meaning: 'จิตวิทยา', pos: 'noun', level: 'B1' },
      { word: 'algorithm', breakdown: 'algor + -ithm (ขั้นตอนวิธี)', phonetic: 'แอล-กะ-ริ-ธึม', meaning: 'อัลกอริทึม, ขั้นตอนการประมวลผล', pos: 'noun', level: 'B2' },
      { word: 'analyze', breakdown: 'ana- (แยกออก) + lyze (คลาย)', phonetic: 'แอ-นะ-ไลซ์', meaning: 'วิเคราะห์เจาะลึก', pos: 'verb', level: 'B1' },
      { word: 'calculate', breakdown: 'calcul (ก้อนหินนับเลข) + -ate', phonetic: 'แคล-คิว-เลท', meaning: 'คำนวณ', pos: 'verb', level: 'B1' },
    ],
  },
  {
    id: 'root:graph',
    root: 'graph / gram /_script_',
    meaningTh: 'บันทึก, รูปภาพ, แผนภูมิ, สื่อสิ่งพิมพ์ (draw, record, diagram)',
    origin: 'Greek graphein / gramma',
    hemisphere: 'right',
    lobe: 'Occipital (Visual Media & Diagrams)',
    color: '#f472b6',
    patterns: ['graph', 'gram', 'diagram', 'program', 'photograph', 'paragrap', 'chart', 'map', 'draw', 'image', 'picture', 'camera', 'video', 'media', 'publish', 'print', 'document', 'article'],
    curatedFamily: [
      { word: 'graph', breakdown: 'graph (วาด/เขียนบันทึก)', phonetic: 'กราฟ', meaning: 'แผนภูมิกราฟ', pos: 'noun', level: 'A2' },
      { word: 'graphic', breakdown: 'graph + -ic (เกี่ยวกับภาพ)', phonetic: 'แกรฟ-ฟิค', meaning: 'เกี่ยวกับภาพกราฟิก, ชัดเจน', pos: 'adjective/noun', level: 'B1' },
      { word: 'photograph', breakdown: 'photo (แสง) + graph (บันทึกภาพ)', phonetic: 'โฟ-ทะ-กราฟ', meaning: 'ภาพถ่าย', pos: 'noun/verb', level: 'A1' },
      { word: 'paragraph', breakdown: 'para- (ข้างเคียง) + graph (เขียน)', phonetic: 'แพ-ระ-กราฟ', meaning: 'ย่อหน้าข้อความ', pos: 'noun', level: 'A2' },
      { word: 'program', breakdown: 'pro- (ล่วงหน้า) + gram (เขียนกำหนด)', phonetic: 'โพร-แกรม', meaning: 'โปรแกรมคอมพิวเตอร์, กำหนดการ', pos: 'noun/verb', level: 'A1' },
      { word: 'diagram', breakdown: 'dia- (ข้าม/ทะลุ) + gram (ภาพวาด)', phonetic: 'ได-อะ-แกรม', meaning: 'แผนผัง, แผนภาพ', pos: 'noun', level: 'B1' },
    ],
  },
  {
    id: 'root:val',
    root: 'fin / val /_econ_',
    meaningTh: 'การเงิน, มูลค่า, ขอบเขต, เศรษฐกิจ (finance, value, limit)',
    origin: 'Latin finis / valere',
    hemisphere: 'left',
    lobe: 'Parietal (Finance, Value & Economy)',
    color: '#10b981',
    patterns: ['fin', 'financ', 'defin', 'final', 'val', 'valu', 'eval', 'avail', 'econom', 'market', 'invest', 'budget', 'profit', 'cost', 'price', 'money', 'bank', 'fund', 'account', 'tax', 'wealth', 'trade', 'pay', 'salary', 'income'],
    curatedFamily: [
      { word: 'finance', breakdown: 'fin (จบชำระหนี้) + -ance', phonetic: 'ไฟ-แนนซ์', meaning: 'การเงิน, บริหารเงินทุน', pos: 'noun/verb', level: 'B1' },
      { word: 'financial', breakdown: 'financ + -ial (เกี่ยวกับ)', phonetic: 'ไฟ-แนน-เชิล', meaning: 'ทางการเงิน', pos: 'adjective', level: 'B1' },
      { word: 'final', breakdown: 'fin (จุดสิ้นสุด) + -al', phonetic: 'ไฟ-นัล', meaning: 'สุดท้าย, ท้ายสุด', pos: 'adjective', level: 'A1' },
      { word: 'define', breakdown: 'de- (กำหนดลงไป) + fin (ขอบเขต)', phonetic: 'ดิ-ไฟน์', meaning: 'นิยาม, กำหนดความหมาย', pos: 'verb', level: 'B1' },
      { word: 'value', breakdown: 'val (มีค่า/แข็งแกร่ง)', phonetic: 'แวล-ยู', meaning: 'คุณค่า, มูลค่า', pos: 'noun/verb', level: 'B1' },
      { word: 'valuable', breakdown: 'valu + -able (ที่มีค่า)', phonetic: 'แวล-ยู-อะ-เบิล', meaning: 'มีค่ามาก, ประเมินค่าสูง', pos: 'adjective', level: 'B1' },
      { word: 'evaluate', breakdown: 'e- (ออก) + valu (ค่า) + -ate', phonetic: 'อิ-แวล-ยู-เอท', meaning: 'ประเมินผล, ตีราคา', pos: 'verb', level: 'B2' },
      { word: 'available', breakdown: 'a- + vail (มีกำลังใช้ได้) + -able', phonetic: 'อะ-เว-ละ-เบิล', meaning: 'มีอยู่, พร้อมใช้งาน, ว่าง', pos: 'adjective', level: 'A2' },
    ],
  },
  {
    id: 'root:cred',
    root: 'cred / fid /_ver_',
    meaningTh: 'ความเชื่อถือ, ความมั่นใจ, ความจริง (believe, trust, truth)',
    origin: 'Latin credere / fidere / verus',
    hemisphere: 'right',
    lobe: 'Prefrontal (Trust, Confidence & Verification)',
    color: '#f59e0b',
    patterns: ['cred', 'confid', 'fid', 'trust', 'believ', 'verif', 'true', 'truth', 'honest', 'sure', 'certain', 'doubt', 'prove', 'proof', 'evidence', 'authentic', 'accurate'],
    curatedFamily: [
      { word: 'credit', breakdown: 'cred (เชื่อใจ/ให้สินเชื่อ) + -it', phonetic: 'เคร-ดิท', meaning: 'เครดิต, สินเชื่อ, ความน่าเชื่อถือ', pos: 'noun/verb', level: 'A2' },
      { word: 'incredible', breakdown: 'in- (ไม่) + cred (เชื่อ) + -ible', phonetic: 'อิน-เครด-ดะ-เบิล', meaning: 'เหลือเชื่อ, ยอดเยี่ยมมาก', pos: 'adjective', level: 'A2' },
      { word: 'confident', breakdown: 'con- (เต็มที่) + fid (เชื่อมั่น) + -ent', phonetic: 'คอน-ฟิ-เดินท์', meaning: 'มั่นใจในตนเอง', pos: 'adjective', level: 'B1' },
      { word: 'confidence', breakdown: 'con- + fid + -ence', phonetic: 'คอน-ฟิ-เดินซ์', meaning: 'ความมั่นใจ, ความไว้วางใจ', pos: 'noun', level: 'B1' },
      { word: 'verify', breakdown: 'ver (ความจริง) + -ify (ทำให้ปรากฏ)', phonetic: 'เว-ริ-ไฟ', meaning: 'ตรวจสอบความถูกต้อง, ยืนยัน', pos: 'verb', level: 'B2' },
      { word: 'accurate', breakdown: 'ac- + cur (ใส่ใจดูแล) + -ate', phonetic: 'แอค-คิว-เรท', meaning: 'แม่นยำ, เที่ยงตรง', pos: 'adjective', level: 'B1' },
    ],
  },
  {
    id: 'root:ject',
    root: 'ject /_mit_ /_miss_',
    meaningTh: 'พุ่ง, โยน, ส่งออกไป, ภารกิจ (throw, send, project)',
    origin: 'Latin jacere (jectus) / mittere (missus)',
    hemisphere: 'left',
    lobe: 'Motor Cortex (Projection, Mission & Transmission)',
    color: '#ec4899',
    patterns: ['ject', 'project', 'object', 'subject', 'reject', 'inject', 'mit', 'miss', 'submit', 'permit', 'admit', 'commit', 'transmit', 'mission', 'message', 'send', 'deliver', 'launch'],
    curatedFamily: [
      { word: 'project', breakdown: 'pro- (ไปข้างหน้า) + ject (พุ่ง/โยน)', phonetic: 'พรอ-เจ็คท์', meaning: 'โครงการ, คาดการณ์ไปข้างหน้า', pos: 'noun/verb', level: 'A1' },
      { word: 'object', breakdown: 'ob- (ขวางหน้า) + ject (วาง/โยน)', phonetic: 'อ็อบ-เจ็คท์', meaning: 'วัตถุสิ่งของ, เป้าหมาย, คัดค้าน', pos: 'noun/verb', level: 'A2' },
      { word: 'objective', breakdown: 'object + -ive', phonetic: 'อ็อบ-เจ็ค-ทีฟว์', meaning: 'วัตถุประสงค์, เป็นกลางตามจริง', pos: 'noun/adjective', level: 'B2' },
      { word: 'subject', breakdown: 'sub- (ภายใต้) + ject', phonetic: 'ซับ-เจ็คท์', meaning: 'หัวข้อวิชา, ประธานของประโยค', pos: 'noun', level: 'A1' },
      { word: 'reject', breakdown: 're- (โยนกลับ) + ject', phonetic: 'รี-เจ็คท์', meaning: 'ปฏิเสธ, ไม่ยอมรับ', pos: 'verb', level: 'B1' },
      { word: 'submit', breakdown: 'sub- (ภายใต้) + mit (ส่งมอบ)', phonetic: 'ซับ-มิท', meaning: 'ยื่นส่ง (งาน/เอกสาร)', pos: 'verb', level: 'B2' },
      { word: 'transmit', breakdown: 'trans- (ข้ามไป) + mit (ส่ง)', phonetic: 'แทรนส์-มิท', meaning: 'ส่งสัญญาณ, ส่งต่อข้อมูล', pos: 'verb', level: 'B2' },
      { word: 'mission', breakdown: 'miss (ส่งไป) + -ion', phonetic: 'มิช-ชัน', meaning: 'ภารกิจสำคัญ, พันธกิจ', pos: 'noun', level: 'B1' },
    ],
  },
  {
    id: 'root:tract',
    root: 'tract /_press_ /_strain_',
    meaningTh: 'ดึงดูด, ลาก, กดดัน, บีบอัด (pull, draw, press)',
    origin: 'Latin trahere (tractus) / premere (pressus)',
    hemisphere: 'right',
    lobe: 'Parietal (Force, Attraction & Expression)',
    color: '#8b5cf6',
    patterns: ['tract', 'attract', 'contract', 'extract', 'distract', 'press', 'express', 'impress', 'depress', 'pressure', 'stress', 'strain', 'pull', 'push', 'draw', 'force'],
    curatedFamily: [
      { word: 'attract', breakdown: 'ad- (เข้าหา) + tract (ดึง)', phonetic: 'อะ-แทร็คท์', meaning: 'ดึงดูดความสนใจ', pos: 'verb', level: 'B1' },
      { word: 'attractive', breakdown: 'attract + -ive (ที่มีเสน่ห์)', phonetic: 'อะ-แทร็ค-ทีฟว์', meaning: 'น่าดึงดูดใจ, มีเสน่ห์', pos: 'adjective', level: 'A2' },
      { word: 'contract', breakdown: 'con- (ดึงเข้าหากัน) + tract', phonetic: 'คอน-แทร็คท์', meaning: 'สัญญาข้อตกลง, หดตัว', pos: 'noun/verb', level: 'B2' },
      { word: 'extract', breakdown: 'ex- (ดึงออกมา) + tract', phonetic: 'เอ็กซ์-แทร็คท์', meaning: 'สกัดออกมา, คัดลอกบางส่วน', pos: 'verb/noun', level: 'B2' },
      { word: 'express', breakdown: 'ex- (ดันออกมา) + press (กด)', phonetic: 'เอ็กซ์-เพรส', meaning: 'แสดงออก (ความคิด/อารมณ์), ด่วนพิเศษ', pos: 'verb/adjective', level: 'A2' },
      { word: 'expression', breakdown: 'express + -ion', phonetic: 'เอ็กซ์-เพรช-ชัน', meaning: 'การแสดงออก, สำนวนภาษา', pos: 'noun', level: 'B1' },
      { word: 'impress', breakdown: 'im- (ประทับเข้าไป) + press', phonetic: 'อิม-เพรส', meaning: 'สร้างความประทับใจ', pos: 'verb', level: 'B1' },
      { word: 'pressure', breakdown: 'press (กดดัน) + -ure', phonetic: 'เพรช-เชอร์', meaning: 'แรงดัน, ความกดดัน', pos: 'noun', level: 'B1' },
    ],
  },
  {
    id: 'root:cur',
    root: 'serv /_cur_ /_guard_',
    meaningTh: 'ดูแลรักษา, ปกป้อง, ให้บริการ, ปลอดภัย (keep, protect, care)',
    origin: 'Latin servare / curare',
    hemisphere: 'left',
    lobe: 'Temporal (Preservation, Service & Security)',
    color: '#22c55e',
    patterns: ['serv', 'conserv', 'preserv', 'reserv', 'observ', 'deserv', 'secur', 'cur', 'care', 'safe', 'protect', 'guard', 'defend', 'prevent', 'rescue', 'save', 'keep', 'maintain', 'sustain'],
    curatedFamily: [
      { word: 'serve', breakdown: 'serv (ดูแล/รับใช้)', phonetic: 'เซิร์ฟว์', meaning: 'ให้บริการ, เสิร์ฟอาหาร', pos: 'verb', level: 'A2' },
      { word: 'service', breakdown: 'serv + -ice (การบริการ)', phonetic: 'เซิร์ฟ-วิส', meaning: 'การบริการ, ระบบบริการ', pos: 'noun', level: 'A1' },
      { word: 'preserve', breakdown: 'pre- (ล่วงหน้า) + serv (รักษาไว้)', phonetic: 'พริ-เซิร์ฟว์', meaning: 'อนุรักษ์, ถนอมรักษาไว้', pos: 'verb', level: 'B2' },
      { word: 'conserve', breakdown: 'con- (ร่วมกัน) + serv (รักษา)', phonetic: 'คัน-เซิร์ฟว์', meaning: 'ประหยัดพลังงาน, อนุรักษ์ทรัพยากร', pos: 'verb', level: 'B2' },
      { word: 'reserve', breakdown: 're- (เก็บไว้ข้างหลัง) + serv', phonetic: 'ริ-เซิร์ฟว์', meaning: 'จองล่วงหน้า, สำรองไว้', pos: 'verb/noun', level: 'B1' },
      { word: 'observe', breakdown: 'ob- (เฝ้าดู) + serv', phonetic: 'อับ-เซิร์ฟว์', meaning: 'สังเกตการณ์, เฝ้าดู', pos: 'verb', level: 'B1' },
      { word: 'secure', breakdown: 'se- (ปราศจาก) + cur (ความกังวล)', phonetic: 'ซิ-เคียวร์', meaning: 'ปลอดภัย, มั่นคง', pos: 'adjective/verb', level: 'B2' },
      { word: 'security', breakdown: 'secur + -ity (ความปลอดภัย)', phonetic: 'ซิ-เคียว-ริ-ที', meaning: 'ระบบรักษาความปลอดภัย, ความมั่นคง', pos: 'noun', level: 'B1' },
    ],
  },
];

// Common prefixes and suffixes for automatic morphological decomposition
const PREFIX_RULES = [
  { p: 'inter', label: 'inter- (ระหว่างกัน)' },
  { p: 'trans', label: 'trans- (ข้าม/เปลี่ยน)' },
  { p: 'super', label: 'super- (เหนือ/ยิ่ง)' },
  { p: 'under', label: 'under- (ใต้/ไม่พอ)' },
  { p: 'over', label: 'over- (มากเกิน/เหนือ)' },
  { p: 'anti', label: 'anti- (ต่อต้าน)' },
  { p: 'auto', label: 'auto- (อัตโนมัติ)' },
  { p: 'pre', label: 'pre- (ก่อน/ล่วงหน้า)' },
  { p: 'pro', label: 'pro- (ไปข้างหน้า/สนับสนุน)' },
  { p: 'sub', label: 'sub- (ใต้/ย่อย)' },
  { p: 'con', label: 'con- (ร่วมกัน)' },
  { p: 'com', label: 'com- (ร่วมกัน)' },
  { p: 'dis', label: 'dis- (ไม่/แยกออก)' },
  { p: 'mis', label: 'mis- (ผิดพลาด)' },
  { p: 'non', label: 'non- (ไม่)' },
  { p: 'un', label: 'un- (ไม่/ตรงข้าม)' },
  { p: 're', label: 're- (อีกครั้ง/กลับ)' },
  { p: 'in', label: 'in- (ใน/ไม่)' },
  { p: 'im', label: 'im- (ใน/ไม่)' },
  { p: 'de', label: 'de- (ลดลง/เอาออก)' },
  { p: 'ex', label: 'ex- (ออกนอก)' },
];

const SUFFIX_RULES = [
  { s: 'ability', label: '-ability (ความสามารถที่จะ...)', pos: 'noun' },
  { s: 'ibility', label: '-ibility (ความสามารถที่จะ...)', pos: 'noun' },
  { s: 'ation', label: '-ation (การ.../กระบวนการ)', pos: 'noun' },
  { s: 'ition', label: '-ition (การ...)', pos: 'noun' },
  { s: 'tion', label: '-tion (การ...)', pos: 'noun' },
  { s: 'sion', label: '-sion (การ...)', pos: 'noun' },
  { s: 'ment', label: '-ment (ผลของการ...)', pos: 'noun' },
  { s: 'ness', label: '-ness (ความ.../ภาวะ)', pos: 'noun' },
  { s: 'ship', label: '-ship (สถานะ/ความสัมพันธ์)', pos: 'noun' },
  { s: 'ance', label: '-ance (การ/ความ...)', pos: 'noun' },
  { s: 'ence', label: '-ence (การ/ความ...)', pos: 'noun' },
  { s: 'ity', label: '-ity (สภาพ/คุณลักษณะ)', pos: 'noun' },
  { s: 'able', label: '-able (ที่สามารถ...ได้)', pos: 'adjective' },
  { s: 'ible', label: '-ible (ที่สามารถ...ได้)', pos: 'adjective' },
  { s: 'less', label: '-less (ไร้/ปราศจาก)', pos: 'adjective' },
  { s: 'ful', label: '-ful (เต็มไปด้วย)', pos: 'adjective' },
  { s: 'ious', label: '-ious (ที่มีลักษณะ)', pos: 'adjective' },
  { s: 'ous', label: '-ous (เต็มไปด้วย)', pos: 'adjective' },
  { s: 'ive', label: '-ive (ที่มีคุณสมบัติ)', pos: 'adjective' },
  { s: 'ical', label: '-ical (เกี่ยวกับ)', pos: 'adjective' },
  { s: 'ial', label: '-ial (เกี่ยวกับ)', pos: 'adjective' },
  { s: 'al', label: '-al (เกี่ยวกับ)', pos: 'adjective' },
  { s: 'ic', label: '-ic (เกี่ยวกับ)', pos: 'adjective' },
  { s: 'ize', label: '-ize (ทำให้กลายเป็น)', pos: 'verb' },
  { s: 'ify', label: '-ify (ทำให้เป็น)', pos: 'verb' },
  { s: 'ist', label: '-ist (ผู้เชี่ยวชาญ)', pos: 'noun' },
  { s: 'er', label: '-er (ผู้กระทำ/มากกว่า)', pos: 'noun' },
  { s: 'or', label: '-or (ผู้กระทำ)', pos: 'noun' },
  { s: 'ly', label: '-ly (อย่าง...)', pos: 'adverb' },
  { s: 'ing', label: '-ing (กำลังทำ/การ...)', pos: 'verb/noun' },
  { s: 'ed', label: '-ed (อดีต/รู้สึก...)', pos: 'verb/adj' },
];

/**
 * Decomposes any English word into { prefix, stem, suffix, breakdown, matchedHubId }.
 */
export function analyzeWordMorphology(rawWord) {
  const clean = (rawWord || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) {
    return { word: '', prefix: null, stem: '', suffix: null, breakdown: '', hubId: 'root:cogn' };
  }

  let working = clean;
  let prefix = null;
  let suffix = null;

  for (const rule of PREFIX_RULES) {
    if (working.startsWith(rule.p) && working.length - rule.p.length >= 3) {
      prefix = rule;
      working = working.slice(rule.p.length);
      break;
    }
  }

  for (const rule of SUFFIX_RULES) {
    if (working.endsWith(rule.s) && working.length - rule.s.length >= 3) {
      suffix = rule;
      working = working.slice(0, working.length - rule.s.length);
      break;
    }
  }

  // Match to the best Root Hub
  let bestHub = null;
  for (const hub of ROOT_HUBS) {
    if (
      hub.patterns.some(
        (pat) => clean === pat || clean.includes(pat) || (working.length >= 3 && pat.includes(working))
      )
    ) {
      bestHub = hub;
      break;
    }
  }

  // Fallback assignment by POS or character hash so every single word belongs to a hub
  if (!bestHub) {
    const dictEntry = OXFORD_DICTIONARY[clean];
    const pos = (dictEntry?.pos || '').toLowerCase();
    if (dictEntry?.isConnector || pos.includes('conjunction') || pos.includes('preposition')) {
      bestHub = ROOT_HUBS.find((h) => h.id === 'root:conn');
    } else if (pos.includes('adjective') || pos.includes('adverb')) {
      bestHub = ROOT_HUBS.find((h) => h.id === 'root:magn');
    } else if (pos.includes('verb')) {
      bestHub = ROOT_HUBS.find((h) => h.id === 'root:act');
    } else {
      const hash = clean.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      bestHub = ROOT_HUBS[hash % ROOT_HUBS.length];
    }
  }

  const parts = [];
  if (prefix) parts.push(prefix.label);
  parts.push(`${working} (ราก/แกนคำ)`);
  if (suffix) parts.push(suffix.label);

  return {
    word: clean,
    prefix,
    stem: working,
    suffix,
    breakdown: parts.join(' + '),
    hubId: bestHub.id,
  };
}

/**
 * Deterministic 3D Brain Ellipsoid coordinates (Left & Right Cerebral Hemispheres
 * separated by the longitudinal fissure, with cortical gyri undulations).
 */
function hubPosition3D(index, total, hemisphere) {
  const side = hemisphere === 'left' ? -1 : 1;
  const sideIdx = Math.floor(index / 2);
  const sideTotal = Math.ceil(total / 2);
  const t = (sideIdx + 0.5) / sideTotal;
  const phi = Math.acos(1 - 2 * t);
  const theta = sideIdx * 2.399963229728653; // golden angle

  // Ellipsoid radii resembling a 3D brain (X: width per hemisphere, Y: height, Z: front-to-back length)
  const rx = 44;
  const ry = 46;
  const rz = 62;

  const x = side * (18 + Math.abs(Math.sin(phi) * Math.cos(theta)) * rx);
  const y = Math.cos(phi) * ry * 0.85;
  const z = Math.sin(phi) * Math.sin(theta) * rz;
  return { x, y, z };
}

function childPositionAroundHub(hubPos, childIdx, totalChildren, radiusBase = 18) {
  const n = Math.max(1, totalChildren);
  const k = childIdx + 0.5;
  const phi = Math.acos(1 - (2 * k) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * k;
  const r = radiusBase + (childIdx % 3) * 4.5;

  // Push outward slightly from brain center so cortical leaves wrap the outer surface
  const outX = hubPos.x >= 0 ? 1 : -1;
  return {
    x: hubPos.x + Math.sin(phi) * Math.cos(theta) * r + outX * 3,
    y: hubPos.y + Math.cos(phi) * r,
    z: hubPos.z + Math.sin(phi) * Math.sin(theta) * r,
  };
}

/**
 * Builds the complete 3D Neural Brain Graph containing:
 * - All 24 Root Hub nuclei
 * - All curated root family words
 * - All 776+ words from OXFORD_DICTIONARY
 * - Direct root edges + shared-stem edges + story co-occurrence edges
 */
export function buildInitialBrainGraph() {
  const nodesMap = new Map();
  const links = [];
  const linkKeySet = new Set();

  const addLink = (source, target, kind = 'root', label = '') => {
    if (!source || !target || source === target) return;
    const key = source < target ? `${source}--${target}` : `${target}--${source}`;
    if (linkKeySet.has(key)) return;
    linkKeySet.add(key);
    links.push({ source, target, kind, label });
  };

  // 1. Place the 24 Root Hub Nuclei in Left & Right Brain Hemispheres
  ROOT_HUBS.forEach((hub, idx) => {
    const pos = hubPosition3D(idx, ROOT_HUBS.length, hub.hemisphere);
    nodesMap.set(hub.id, {
      id: hub.id,
      word: hub.root,
      displayLabel: `🧠 ${hub.root}`,
      kind: 'hub',
      hubId: hub.id,
      meaning: hub.meaningTh,
      origin: hub.origin,
      lobe: hub.lobe,
      hemisphere: hub.hemisphere,
      color: hub.color,
      level: 'ROOT',
      breakdown: `${hub.origin} — ${hub.meaningTh}`,
      x: pos.x,
      y: pos.y,
      z: pos.z,
    });
  });

  // Connect adjacent Root Hubs along the neural tracts & Corpus Callosum
  for (let i = 0; i < ROOT_HUBS.length; i += 1) {
    const a = ROOT_HUBS[i];
    const b = ROOT_HUBS[(i + 1) % ROOT_HUBS.length];
    addLink(a.id, b.id, 'tract', 'Neural Tract');
    if (i + 2 < ROOT_HUBS.length) {
      addLink(a.id, ROOT_HUBS[i + 2].id, 'tract', 'Corpus Callosum');
    }
  }

  // Group words per hub so we can position them in 3D dendritic clusters
  const hubBuckets = new Map(ROOT_HUBS.map((h) => [h.id, []]));

  // 2. Add all curated root-family derivatives first (high-priority educational examples)
  ROOT_HUBS.forEach((hub) => {
    hub.curatedFamily.forEach((item) => {
      const key = item.word.toLowerCase();
      const dict = OXFORD_DICTIONARY[key] || lookupWord(key);
      const nodeId = `word:${key}`;
      if (!nodesMap.has(nodeId)) {
        const node = {
          id: nodeId,
          word: key,
          displayLabel: key,
          kind: 'curated',
          hubId: hub.id,
          color: hub.color,
          spelling: dict?.spelling || key.toUpperCase().split('').join('-'),
          ipa: dict?.ipa || `/${key}/`,
          phonetic: item.phonetic || dict?.phonetic || key,
          pos: dict?.pos || item.pos,
          meaning: item.meaning || dict?.meaning || '',
          level: dict?.level || item.level || 'B1',
          breakdown: item.breakdown,
          verbForms: dict?.verbForms || null,
          example: dict?.example || '',
          memoryTip: `${item.breakdown} → แปลว่า "${item.meaning}" (ตระกูลรากศัพท์ ${hub.root})`,
          x: 0,
          y: 0,
          z: 0,
        };
        nodesMap.set(nodeId, node);
        hubBuckets.get(hub.id).push(node);
      }
      addLink(hub.id, nodeId, 'root', item.breakdown);
    });
  });

  // 3. Add ALL remaining words from OXFORD_DICTIONARY (100% coverage of all 776+ words)
  Object.entries(OXFORD_DICTIONARY).forEach(([wordKey, entry]) => {
    const clean = wordKey.toLowerCase();
    const nodeId = `word:${clean}`;
    const morph = analyzeWordMorphology(clean);
    const hub = ROOT_HUBS.find((h) => h.id === morph.hubId) || ROOT_HUBS[0];

    if (!nodesMap.has(nodeId)) {
      const node = {
        id: nodeId,
        word: clean,
        displayLabel: clean,
        kind: 'dict',
        hubId: hub.id,
        color: hub.color,
        spelling: entry.spelling,
        ipa: entry.ipa,
        phonetic: entry.phonetic,
        pos: entry.pos,
        meaning: entry.meaning,
        level: entry.level || 'A1',
        breakdown: morph.breakdown,
        stem: morph.stem,
        verbForms: entry.verbForms || null,
        example: entry.example || '',
        memoryTip: entry.memoryTip || morph.breakdown,
        x: 0,
        y: 0,
        z: 0,
      };
      nodesMap.set(nodeId, node);
      hubBuckets.get(hub.id).push(node);
    }
    addLink(hub.id, nodeId, 'root', morph.breakdown);
  });

  // 4. Position every word node around its parent Root Hub in 3D space
  hubBuckets.forEach((bucket, hubId) => {
    const hubNode = nodesMap.get(hubId);
    if (!hubNode) return;
    bucket.forEach((node, idx) => {
      const radius = node.kind === 'curated' ? 14 : 22;
      const pos = childPositionAroundHub(hubNode, idx, bucket.length, radius);
      node.x = pos.x;
      node.y = pos.y;
      node.z = pos.z;
    });
  });

  // 5. Cross-link words that share the same morphological stem (>= 4 chars)
  const stemGroups = new Map();
  nodesMap.forEach((node) => {
    if (node.kind === 'hub') return;
    const stem = (node.stem || analyzeWordMorphology(node.word).stem || '').toLowerCase();
    if (stem.length >= 4) {
      if (!stemGroups.has(stem)) stemGroups.set(stem, []);
      stemGroups.get(stem).push(node.id);
    }
  });
  stemGroups.forEach((ids, stem) => {
    if (ids.length < 2 || ids.length > 10) return;
    for (let i = 0; i < ids.length - 1; i += 1) {
      addLink(ids[i], ids[i + 1], 'family', `รากคำเดียวกัน (${stem})`);
    }
  });

  // 6. Connect key vocabulary co-occurring in the same sentence of NEWS_STORIES
  NEWS_STORIES.forEach((story) => {
    story.sentences.forEach((s) => {
      const pairs = s.wordPairs || [];
      for (let i = 0; i < pairs.length - 1; i += 1) {
        const a = `word:${pairs[i].en.toLowerCase()}`;
        const b = `word:${pairs[i + 1].en.toLowerCase()}`;
        if (nodesMap.has(a) && nodesMap.has(b)) {
          addLink(a, b, 'context', `ใช้คู่กันในข่าว ${story.level}`);
        }
      }
    });
  });

  return {
    nodes: Array.from(nodesMap.values()),
    links,
  };
}

/**
 * Generates candidate English word-family derivatives for any root/word
 * and resolves real related words via Datamuse API + Free Dictionary API.
 */
export async function expandCustomWordFamily(rawQuery, existingGraph) {
  const clean = (rawQuery || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return null;

  const morph = analyzeWordMorphology(clean);
  const hub = ROOT_HUBS.find((h) => h.id === morph.hubId) || ROOT_HUBS[0];
  const baseInfo = lookupWord(clean);

  // Fetch live definition & Thai translation for the main word, plus related word family from Datamuse
  const stemQuery = morph.stem.length >= 4 ? morph.stem : clean;
  const [liveMain, datamuseRes] = await Promise.allSettled([
    fetchLiveWord(clean, baseInfo),
    fetch(`https://api.datamuse.com/words?sp=${encodeURIComponent(stemQuery)}*&md=dp&max=10`),
  ]);

  const enrichedMain = (liveMain.status === 'fulfilled' && liveMain.value) || baseInfo;

  // Collect related derivative words (from offline dictionary stem match + Datamuse)
  const relatedWords = new Set();
  Object.keys(OXFORD_DICTIONARY).forEach((w) => {
    if (w !== clean && (w.startsWith(stemQuery) || clean.startsWith(w)) && w.length >= 3) {
      relatedWords.add(w);
    }
  });

  if (datamuseRes.status === 'fulfilled' && datamuseRes.value.ok) {
    try {
      const list = await datamuseRes.value.json();
      list.forEach((item) => {
        const w = (item.word || '').toLowerCase();
        if (/^[a-z]{3,16}$/.test(w) && w !== clean && relatedWords.size < 8) {
          relatedWords.add(w);
        }
      });
    } catch {
      // ignore network/json errors
    }
  }

  // Fallback morphological derivatives if still empty
  if (relatedWords.size === 0) {
    [`${stemQuery}ing`, `${stemQuery}ed`, `${stemQuery}er`, `${stemQuery}able`, `re${clean}`]
      .filter((w) => w !== clean)
      .slice(0, 4)
      .forEach((w) => relatedWords.add(w));
  }

  const nodeMap = new Map(existingGraph.nodes.map((n) => [n.id, n]));
  const newNodes = [...existingGraph.nodes];
  const newLinks = [...existingGraph.links];
  const hubNode = nodeMap.get(hub.id) || { x: 0, y: 0, z: 0 };

  const mainId = `word:${clean}`;
  let mainNode = nodeMap.get(mainId);
  if (!mainNode) {
    const pos = childPositionAroundHub(hubNode, newNodes.length, newNodes.length + 8, 16);
    mainNode = {
      id: mainId,
      word: clean,
      displayLabel: clean,
      kind: 'custom',
      hubId: hub.id,
      color: '#fde047',
      spelling: enrichedMain.spelling || clean.toUpperCase().split('').join('-'),
      ipa: enrichedMain.ipa || `/${clean}/`,
      phonetic: enrichedMain.phonetic || clean,
      pos: enrichedMain.pos || 'word',
      meaning: enrichedMain.meaning || '',
      level: enrichedMain.level || 'B1',
      breakdown: morph.breakdown,
      verbForms: enrichedMain.verbForms || null,
      example: enrichedMain.example || '',
      definitionEn: enrichedMain.definitionEn || '',
      audioUrl: enrichedMain.audioUrl || '',
      memoryTip: `${morph.breakdown} • เชื่อมเข้าตระกูลรากศัพท์ ${hub.root}`,
      x: pos.x,
      y: pos.y,
      z: pos.z,
    };
    newNodes.push(mainNode);
    nodeMap.set(mainId, mainNode);
  } else {
    Object.assign(mainNode, {
      meaning: enrichedMain.meaning || mainNode.meaning,
      ipa: enrichedMain.ipa || mainNode.ipa,
      definitionEn: enrichedMain.definitionEn || mainNode.definitionEn,
      audioUrl: enrichedMain.audioUrl || mainNode.audioUrl,
    });
  }

  newLinks.push({ source: hub.id, target: mainId, kind: 'root', label: morph.breakdown });

  // Spawn or link the related derivative nodes around the main node
  Array.from(relatedWords)
    .slice(0, 6)
    .forEach((relWord, idx) => {
      const relId = `word:${relWord}`;
      let relNode = nodeMap.get(relId);
      const relMorph = analyzeWordMorphology(relWord);
      if (!relNode) {
        const info = lookupWord(relWord);
        const pos = childPositionAroundHub(mainNode, idx, 6, 11);
        relNode = {
          id: relId,
          word: relWord,
          displayLabel: relWord,
          kind: 'custom',
          hubId: hub.id,
          color: hub.color,
          spelling: info.spelling,
          ipa: info.ipa,
          phonetic: info.phonetic,
          pos: info.pos,
          meaning: info.meaning,
          level: info.level || 'B1',
          breakdown: relMorph.breakdown,
          verbForms: info.verbForms || null,
          example: info.example || '',
          memoryTip: `คำในตระกูลเดียวกับ "${clean}" (${relMorph.breakdown})`,
          x: pos.x,
          y: pos.y,
          z: pos.z,
        };
        newNodes.push(relNode);
        nodeMap.set(relId, relNode);
      }
      newLinks.push({
        source: mainId,
        target: relId,
        kind: 'family',
        label: relMorph.breakdown,
      });
    });

  return {
    targetNode: mainNode,
    hubNode,
    relatedWords: Array.from(relatedWords).slice(0, 6),
    graph: { nodes: newNodes, links: newLinks },
  };
}
