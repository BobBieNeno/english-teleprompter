const ex = (question, answer, wrong, explanation) => ({ question, answer, options: [answer, ...wrong], explanation });

export const ADVANCED_GRAMMAR = [
  {
    id: 'third-mixed-conditional',
    level: 'B2',
    nameEn: 'Third & Mixed Conditionals',
    nameTh: 'สมมติเรื่องในอดีตที่แก้ไม่ได้แล้ว',
    formula: 'If + S + had + V.3, S + would have + V.3  /  would + V.1 (ผลถึงปัจจุบัน)',
    whenToUse:
      'ใช้พูดถึงอดีตที่ไม่ได้เกิดขึ้นจริง แบบ Third ผลลัพธ์อยู่ในอดีต ส่วนแบบ Mixed ผลลัพธ์ยังส่งถึงปัจจุบัน จึงใช้ would + V.1',
    mistake: {
      wrong: 'If I would have studied, I would have passed.',
      right: 'If I had studied, I would have passed.',
      why: 'ฝั่ง If ห้ามใช้ would ให้ใช้ had + V.3',
    },
    examples: [
      { en: 'If we had left earlier, we would have caught the train.', th: 'ถ้าเราออกเร็วกว่านี้ เราคงขึ้นรถไฟทัน' },
      { en: 'If I had saved more money, I would own a house now.', th: 'ถ้าฉันเก็บเงินมากกว่านี้ ตอนนี้ฉันคงมีบ้านแล้ว' },
    ],
    exercises: [
      ex('If she _______ the map, she would not have got lost.', 'had checked', ['checked', 'would check', 'has checked'], 'ผลลัพธ์เป็น would not have + V.3 ฝั่ง If จึงต้องเป็น had + V.3'),
      ex('If you had told me, I _______ you with the move.', 'would have helped', ['will help', 'had helped', 'would helped'], 'Third Conditional ฝั่งผลลัพธ์ใช้ would have + V.3'),
      ex('If I had learned to code at school, I _______ a better job now.', 'would have', ['would have had', 'will have', 'had had'], 'มีคำว่า now แสดงว่าผลลัพธ์อยู่ในปัจจุบัน จึงเป็น Mixed Conditional ใช้ would + V.1'),
    ],
  },
  {
    id: 'wish-if-only',
    level: 'B2',
    nameEn: 'Wish / If only',
    nameTh: 'อยากให้เป็นอย่างอื่น หรือเสียดาย',
    formula: 'S + wish + S + V.2 (ปัจจุบัน)  /  had + V.3 (อดีต)  /  would + V.1 (อยากให้เปลี่ยนพฤติกรรม)',
    whenToUse: 'ใช้บอกความเสียดายหรือความอยากให้ความจริงเปลี่ยนไป โดยถอยกริยาลงไปหนึ่ง Tense จากความจริงเสมอ',
    mistake: {
      wrong: 'I wish I can speak French.',
      right: 'I wish I could speak French.',
      why: 'เรื่องปัจจุบันต้องถอย can เป็น could',
    },
    examples: [
      { en: 'I wish my flat were closer to the office.', th: 'ฉันอยากให้ห้องพักอยู่ใกล้ออฟฟิศกว่านี้' },
      { en: 'If only we had booked the tickets last week.', th: 'น่าเสียดาย เราน่าจะจองตั๋วตั้งแต่สัปดาห์ที่แล้ว' },
    ],
    exercises: [
      ex('I am so tired today. I wish I _______ to bed earlier last night.', 'had gone', ['went', 'go', 'would go'], 'last night เป็นอดีต จึงใช้ wish + had + V.3'),
      ex('It is raining again. I wish it _______ raining.', 'would stop', ['stops', 'will stop', 'had stopped'], 'อยากให้สถานการณ์ตรงหน้าเปลี่ยน ใช้ wish + would + V.1'),
      ex('He wishes he _______ more free time these days.', 'had', ['has', 'will have', 'had had'], 'these days เป็นปัจจุบัน จึงถอยจาก has เป็น had'),
    ],
  },
  {
    id: 'modal-perfect',
    level: 'B2',
    nameEn: 'Modal Perfect (must / should / can’t have + V.3)',
    nameTh: 'เดาหรือวิจารณ์เรื่องที่ผ่านไปแล้ว',
    formula: 'S + must / might / can’t / should + have + V.3',
    whenToUse:
      'must have = ต้องทำไปแล้วแน่ๆ, might have = อาจจะทำไปแล้ว, can’t have = เป็นไปไม่ได้ว่าทำ, should have = น่าจะทำแต่ไม่ได้ทำ',
    mistake: {
      wrong: 'He must forgot his phone at home.',
      right: 'He must have forgotten his phone at home.',
      why: 'เดาเรื่องอดีตต้องมี have + V.3 หลัง must',
    },
    examples: [
      { en: 'The lights are off, so they must have gone home.', th: 'ไฟปิดหมดแล้ว พวกเขาคงกลับบ้านกันไปแล้ว' },
      { en: 'You should have told me about the problem sooner.', th: 'คุณน่าจะบอกฉันเรื่องปัญหานี้เร็วกว่านี้' },
    ],
    exercises: [
      ex('The ground is wet. It _______ last night.', 'must have rained', ['should have rained', 'can’t have rained', 'must rain'], 'มีหลักฐานชัด (พื้นเปียก) จึงมั่นใจว่าเกิดขึ้นแล้ว ใช้ must have + V.3'),
      ex('She _______ the email. I have not sent it yet!', 'can’t have read', ['must have read', 'should have read', 'must read'], 'ยังไม่ได้ส่งอีเมล จึงเป็นไปไม่ได้ว่าอ่านแล้ว ใช้ can’t have + V.3'),
      ex('We missed the flight. We _______ home earlier.', 'should have left', ['must have left', 'can’t have left', 'should leave'], 'เสียดายที่ไม่ได้ทำ ใช้ should have + V.3'),
    ],
  },
  {
    id: 'causative',
    level: 'B2',
    nameEn: 'Causative (have / get something done)',
    nameTh: 'ให้คนอื่นทำให้',
    formula: 'S + have / get + สิ่งของ + V.3  •  S + have + คน + V.1  •  S + get + คน + to + V.1',
    whenToUse: 'ใช้เมื่อเราไม่ได้ลงมือเอง แต่จ้างหรือขอให้คนอื่นทำ เช่น ตัดผม ซ่อมรถ ล้างแอร์',
    mistake: {
      wrong: 'I cut my hair at the salon yesterday.',
      right: 'I had my hair cut at the salon yesterday.',
      why: 'I cut my hair แปลว่าตัดผมตัวเอง ถ้าช่างตัดให้ต้องใช้ had my hair cut',
    },
    examples: [
      { en: 'We had the air conditioner cleaned last week.', th: 'เราจ้างช่างมาล้างแอร์เมื่อสัปดาห์ที่แล้ว' },
      { en: 'She got her brother to fix the laptop.', th: 'เธอขอให้พี่ชายซ่อมแล็ปท็อปให้' },
    ],
    exercises: [
      ex('I need to have my car _______ before the trip.', 'repaired', ['repair', 'repairing', 'to repair'], 'have + สิ่งของ + V.3'),
      ex('Can you get someone _______ this heavy box?', 'to move', ['move', 'moved', 'moving'], 'get + คน + to + V.1'),
      ex('The teacher had the students _______ their essays again.', 'write', ['to write', 'wrote', 'writes'], 'have + คน + V.1 ไม่มี to'),
    ],
  },
  {
    id: 'future-perfect-continuous',
    level: 'B2',
    nameEn: 'Future Perfect & Future Continuous',
    nameTh: 'จะทำเสร็จแล้ว หรือจะกำลังทำอยู่ในอนาคต',
    formula: 'S + will have + V.3 (เสร็จก่อน)  /  S + will be + V-ing (กำลังทำอยู่ตอนนั้น)',
    whenToUse: 'by + เวลา มักคู่กับ will have + V.3 ส่วน at + เวลาในอนาคต หรือ this time tomorrow มักคู่กับ will be + V-ing',
    mistake: {
      wrong: 'By Friday, I will finish already the report.',
      right: 'By Friday, I will have finished the report.',
      why: 'จะเสร็จแล้วก่อนถึงวันศุกร์ ต้องใช้ will have + V.3',
    },
    examples: [
      { en: 'By December, I will have worked here for five years.', th: 'พอถึงเดือนธันวาคม ฉันจะทำงานที่นี่ครบห้าปี' },
      { en: 'This time tomorrow, we will be flying over the sea.', th: 'เวลานี้ของวันพรุ่งนี้ เราจะกำลังบินอยู่เหนือทะเล' },
    ],
    exercises: [
      ex('By the time you arrive, we _______ dinner.', 'will have finished', ['will finishing', 'finished', 'have finish'], 'เสร็จก่อนอีกเหตุการณ์ในอนาคต ใช้ will have + V.3'),
      ex('Do not call at nine. I _______ an interview then.', 'will be having', ['will have had', 'had', 'am had'], 'กำลังทำอยู่ ณ เวลาหนึ่งในอนาคต ใช้ will be + V-ing'),
      ex('Next month, they _______ married for ten years.', 'will have been', ['will be being', 'were', 'have be'], 'นับระยะเวลาสะสมถึงจุดหนึ่งในอนาคต ใช้ will have + V.3 (been)'),
    ],
  },
  {
    id: 'reporting-verbs',
    level: 'B2',
    nameEn: 'Reporting Verb Patterns',
    nameTh: 'กริยารายงานคำพูดแต่ละตัวใช้ต่างกัน',
    formula: 'suggest + V-ing  •  urge / advise + คน + to + V.1  •  accuse + คน + of + V-ing  •  deny + V-ing',
    whenToUse: 'ใช้แทน say / tell เพื่อบอกเจตนาของผู้พูด แต่ละคำมีโครงสร้างตามหลังไม่เหมือนกัน ต้องจำเป็นชุด',
    mistake: {
      wrong: 'He suggested me to take a break.',
      right: 'He suggested taking a break.',
      why: 'suggest ไม่ตามด้วยคน + to ให้ใช้ V-ing หรือ that + S + V.1',
    },
    examples: [
      { en: 'My doctor advised me to drink less coffee.', th: 'หมอแนะนำให้ฉันดื่มกาแฟน้อยลง' },
      { en: 'The driver denied using his phone.', th: 'คนขับปฏิเสธว่าไม่ได้ใช้โทรศัพท์' },
    ],
    exercises: [
      ex('She suggested _______ the meeting to Monday.', 'moving', ['to move', 'us to move', 'moved'], 'suggest + V-ing'),
      ex('They accused him _______ the files.', 'of deleting', ['to delete', 'for delete', 'deleting of'], 'accuse + คน + of + V-ing'),
      ex('The police urged drivers _______ slowly in the fog.', 'to go', ['going', 'go', 'of going'], 'urge + คน + to + V.1'),
    ],
  },
  {
    id: 'reporting-passive',
    level: 'C1',
    nameEn: 'Reporting Passive (is said to / is believed to have)',
    nameTh: 'รายงานข่าวโดยไม่ระบุแหล่งที่มา',
    formula: 'S + is said / believed / reported + to + V.1 (ตอนนี้)  /  to have + V.3 (อดีต)',
    whenToUse: 'พบบ่อยมากในข่าวและงานวิชาการ ใช้เมื่อไม่อยากระบุว่าใครพูด หรือไม่ต้องการยืนยันด้วยตัวเอง',
    mistake: {
      wrong: 'It is said him to be rich.',
      right: 'He is said to be rich.',
      why: 'ใช้คนเป็นประธานได้เลย หรือใช้ It is said that he is rich',
    },
    examples: [
      { en: 'The company is believed to be losing money.', th: 'เชื่อกันว่าบริษัทนี้กำลังขาดทุน' },
      { en: 'The minister is reported to have resigned.', th: 'มีรายงานว่ารัฐมนตรีลาออกแล้ว' },
    ],
    exercises: [
      ex('The painting is thought _______ over 300 years old.', 'to be', ['being', 'that is', 'to have'], 'is thought to + V.1 ใช้กับเรื่องปัจจุบัน'),
      ex('Two hikers are reported _______ missing since yesterday.', 'to have been', ['to being', 'have been', 'that been'], 'มี since yesterday จึงใช้ to have + V.3'),
      ex('_______ that the new law will save lives.', 'It is hoped', ['It hopes', 'It is hoping', 'He is hoped'], 'ถ้าตามด้วย that + ประโยค ให้ขึ้นต้นด้วย It is + V.3'),
    ],
  },
  {
    id: 'participle-clauses',
    level: 'C1',
    nameEn: 'Participle Clauses',
    nameTh: 'ย่อประโยคให้กระชับด้วย V-ing / V.3',
    formula: 'V-ing ..., S + V  •  V.3 ..., S + V  •  Having + V.3 ..., S + V',
    whenToUse: 'V-ing ใช้เมื่อประธานเป็นผู้กระทำ, V.3 เมื่อประธานถูกกระทำ, Having + V.3 เมื่อทำเสร็จก่อนอีกเหตุการณ์',
    mistake: {
      wrong: 'Walking to work, the rain started.',
      right: 'Walking to work, I got caught in the rain.',
      why: 'ประธานหลังจุลภาคต้องเป็นคนที่เดิน ฝนเดินไปทำงานไม่ได้',
    },
    examples: [
      { en: 'Knowing the risks, she still accepted the job.', th: 'ทั้งที่รู้ความเสี่ยง เธอก็ยังรับงานนั้น' },
      { en: 'Built in 1920, the station needs urgent repairs.', th: 'สถานีนี้สร้างในปี 1920 จึงต้องซ่อมแซมด่วน' },
    ],
    exercises: [
      ex('_______ by the noise, the baby started to cry.', 'Frightened', ['Frightening', 'Having frightened', 'To frighten'], 'ทารกเป็นฝ่ายถูกทำให้ตกใจ จึงใช้ V.3'),
      ex('_______ the report, he sent it to his boss.', 'Having finished', ['Finished', 'Having finish', 'Being finished'], 'ทำรายงานเสร็จก่อนแล้วจึงส่ง ใช้ Having + V.3'),
      ex('_______ what to say, I stayed silent.', 'Not knowing', ['Not known', 'Do not know', 'Not know'], 'รูปปฏิเสธคือ Not + V-ing'),
    ],
  },
  {
    id: 'negative-inversion',
    level: 'C1',
    nameEn: 'Inversion after Negative Adverbials',
    nameTh: 'สลับกริยาช่วยมาไว้หน้าประธานเพื่อเน้น',
    formula: 'Never / Rarely / Not only / No sooner / Only when ... + กริยาช่วย + S + V',
    whenToUse: 'ใช้ในงานเขียนทางการ สุนทรพจน์ และข่าว เพื่อเน้นความหนักแน่น ในบทสนทนาทั่วไปใช้น้อย',
    mistake: {
      wrong: 'Never I have seen such a beautiful place.',
      right: 'Never have I seen such a beautiful place.',
      why: 'เมื่อ Never อยู่หน้าประโยค ต้องย้าย have มาไว้หน้าประธาน',
    },
    examples: [
      { en: 'Rarely do we get a chance like this.', th: 'น้อยครั้งมากที่เราจะได้โอกาสแบบนี้' },
      { en: 'Only when he called did I understand the problem.', th: 'ต้องรอจนเขาโทรมานั่นแหละ ฉันถึงเข้าใจปัญหา' },
    ],
    exercises: [
      ex('Not only _______ late, but he also forgot the documents.', 'was he', ['he was', 'did he', 'he did be'], 'late เป็นคำคุณศัพท์ ใช้ was และสลับเป็น was he'),
      ex('No sooner had we sat down _______ the phone rang.', 'than', ['when', 'then', 'that'], 'No sooner คู่กับ than เสมอ'),
      ex('Under no circumstances _______ share your password.', 'should you', ['you should', 'you do', 'should'], 'Under no circumstances เป็นวลีเชิงปฏิเสธ ต้องสลับเป็น should you'),
    ],
  },
  {
    id: 'cleft-sentences',
    level: 'C1',
    nameEn: 'Cleft Sentences (It was ... that / What ... is)',
    nameTh: 'แยกประโยคเพื่อเน้นใจความ',
    formula: 'It is / was + ส่วนที่เน้น + that / who + ...  •  What + S + V + is / was + ...',
    whenToUse: 'ใช้เมื่ออยากชี้ให้ชัดว่า "สิ่งนี้แหละ" คือคำตอบ หรือแก้ความเข้าใจผิด',
    mistake: {
      wrong: 'What I need it is more time.',
      right: 'What I need is more time.',
      why: 'What I need เป็นประธานทั้งก้อนแล้ว ไม่ต้องใส่ it ซ้ำ',
    },
    examples: [
      { en: 'It was my sister who taught me to swim.', th: 'คนที่สอนฉันว่ายน้ำคือพี่สาวของฉัน' },
      { en: 'What surprised us was the price.', th: 'สิ่งที่ทำให้เราประหลาดใจคือราคา' },
    ],
    exercises: [
      ex('_______ I love about this city is the food.', 'What', ['That', 'Which', 'It'], 'What + ประโยค ทำหน้าที่เป็นประธาน แปลว่าสิ่งที่'),
      ex('It was in 2019 _______ they opened the first shop.', 'that', ['what', 'which', 'then'], 'It was + เวลา + that'),
      ex('What the team needs _______ a clear plan.', 'is', ['are', 'it is', 'be'], 'What ทั้งก้อนเป็นประธานเอกพจน์ ใช้ is'),
    ],
  },
  {
    id: 'subjunctive',
    level: 'C1',
    nameEn: 'Subjunctive (recommend that he be ...)',
    nameTh: 'กริยาช่อง 1 ไม่ผันหลังคำเรียกร้อง',
    formula: 'S + recommend / insist / demand + that + S + V.1  •  It is essential + that + S + V.1',
    whenToUse: 'ใช้ในภาษาทางการเมื่อต้องการเรียกร้อง แนะนำ หรือบอกว่าจำเป็น กริยาหลัง that เป็นช่อง 1 กับทุกประธาน รวมถึง be',
    mistake: {
      wrong: 'I recommend that he sees a doctor.',
      right: 'I recommend that he see a doctor.',
      why: 'หลัง recommend that ใช้ V.1 ไม่เติม s แม้ประธานเป็น he',
    },
    examples: [
      { en: 'It is essential that every member be on time.', th: 'จำเป็นอย่างยิ่งที่สมาชิกทุกคนต้องตรงต่อเวลา' },
      { en: 'They demanded that the company pay for the damage.', th: 'พวกเขาเรียกร้องให้บริษัทจ่ายค่าเสียหาย' },
    ],
    exercises: [
      ex('The lawyer insisted that her client _______ silent.', 'remain', ['remains', 'to remain', 'remaining'], 'insist that + S + V.1 ไม่เติม s'),
      ex('It is vital that the data _______ protected.', 'be', ['is being', 'to be', 'been'], 'It is vital that + S + be + V.3'),
      ex('We propose that the event _______ until May.', 'be delayed', ['delays', 'to delay', 'delaying'], 'propose that + S + be + V.3 เมื่อประธานถูกกระทำ'),
    ],
  },
  {
    id: 'formal-conditionals-concession',
    level: 'C1',
    nameEn: 'Formal Conditionals & Concession',
    nameTh: 'ตัด if ออก และ "ไม่ว่าจะ...แค่ไหน"',
    formula: 'Were / Had / Should + S + ..., S + would ...  •  However + Adj + S + V, ...',
    whenToUse: 'ใช้ในอีเมลทางการ สัญญา และข่าว Should you need... คือ If you need... แบบสุภาพ ส่วน However + Adj เท่ากับ No matter how',
    mistake: {
      wrong: 'Should you will need help, please call us.',
      right: 'Should you need help, please call us.',
      why: 'Should มาแทน If แล้ว กริยาหลังประธานเป็น V.1 ไม่ใช้ will',
    },
    examples: [
      { en: 'Should you have any questions, feel free to email me.', th: 'หากมีข้อสงสัย ส่งอีเมลหาฉันได้เลย' },
      { en: 'However hard he tries, he never complains.', th: 'ไม่ว่าเขาจะพยายามหนักแค่ไหน เขาก็ไม่เคยบ่น' },
    ],
    exercises: [
      ex('_______ I known about the traffic, I would have taken the train.', 'Had', ['If', 'Have', 'Should'], 'ตัด If ออกจาก If I had known แล้วย้าย Had มาหน้า'),
      ex('_______ you require a receipt, please ask the staff.', 'Should', ['Would', 'Had', 'Were'], 'Should + S + V.1 เท่ากับ If you require แบบสุภาพ'),
      ex('However _______ the task seems, do not give up.', 'difficult', ['difficulty', 'difficultly', 'much difficult'], 'However + Adj + S + V เพราะ seems ต้องการคำคุณศัพท์'),
    ],
  },
];
