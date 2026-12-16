const SCRIPTS = [
  {
    id: "level-1-morning",
    title: "Level 1 (ง่ายมาก A1): กิจวัตรยามเช้า (My Morning)",
    lines: [
      { en: "Good morning!", th: "อรุณสวัสดิ์!", phonetic: "กู๊ด มอร์นิง" },
      { en: "I wake up at seven o'clock.", th: "ฉันตื่นนอนตอนเจ็ดโมงเช้า", phonetic: "ไอ เวค อัพ แอท เซเว่น โอคล็อก" },
      { en: "The sun is shining today.", th: "วันนี้พระอาทิตย์ส่องแสงสดใส", phonetic: "เดอะ ซัน อีส ไชนิง ทูเดย์" },
      { en: "I get out of bed slowly.", th: "ฉันลุกออกจากเตียงช้าๆ", phonetic: "ไอ เก็ท เอาท์ ออฟ เบด สโลว์ลี" },
      { en: "I brush my teeth and wash my face.", th: "ฉันแปรงฟันและล้างหน้า", phonetic: "ไอ บรัช มาย ทีธ แอนด์ วอช มาย เฟซ" },
      { en: "Then, I walk to the kitchen.", th: "จากนั้น ฉันเดินไปที่ห้องครัว", phonetic: "เดน ไอ วอล์ค ทู เดอะ คิทเชน" },
      { en: "I drink a glass of warm water.", th: "ฉันดื่มน้ำอุ่นหนึ่งแก้ว", phonetic: "ไอ ดริงก์ อะ กลาส ออฟ วอร์ม วอเทอร์" },
      { en: "I make fried eggs and toast for breakfast.", th: "ฉันทำไข่ดาวและขนมปังปิ้งเป็นอาหารเช้า", phonetic: "ไอ เมค ฟรายด์ เอ็กส์ แอนด์ โทสต์ ฟอร์ เบรกฟาสต์" },
      { en: "The coffee smells really good.", th: "กาแฟมีกลิ่นหอมมากจริงๆ", phonetic: "เดอะ คอฟฟี สเมลส์ เรียลลี กู๊ด" },
      { en: "Now, I am ready to start a great day!", th: "ตอนนี้ ฉันพร้อมเริ่มต้นวันที่ยอดเยี่ยมแล้ว!", phonetic: "นาว ไอ แอม เรดี ทู สตาร์ท อะ เกรท เดย์" }
    ]
  },
  {
    id: "level-2-cafe",
    title: "Level 2 (ง่าย A1-A2): สั่งน้ำที่คาเฟ่ (At the Coffee Shop)",
    lines: [
      { en: "Hello! Welcome to our coffee shop.", th: "สวัสดีครับ! ยินดีต้อนรับสู่ร้านกาแฟของเรา", phonetic: "เฮลโล เวลคัม ทู เอาเออร์ คอฟฟี ช็อป" },
      { en: "Hi, can I see the menu, please?", th: "สวัสดีค่ะ ขอดูเมนูหน่อยได้ไหมคะ?", phonetic: "ไฮ แคน ไอ ซี เดอะ เมนู พลีส" },
      { en: "Sure, here it is. What would you like today?", th: "ได้เลยครับ นี่ครับ วันนี้รับอะไรดีครับ?", phonetic: "ชัวร์ เฮียร์ อิท อีส วอท วูด ยู ไลค์ ทูเดย์" },
      { en: "I would like an iced latte, please.", th: "ฉันขอลาเต้เย็นหนึ่งแก้วค่ะ", phonetic: "ไอ วูด ไลค์ แอน ไอซ์ ลาเต้ พลีส" },
      { en: "Would you like it less sweet?", th: "รับแบบหวานน้อยไหมครับ?", phonetic: "วูด ยู ไลค์ อิท เลส สวีท" },
      { en: "Yes, fifty percent sweet, please.", th: "ใช่ค่ะ ขอหวานห้าสิบเปอร์เซ็นต์นะคะ", phonetic: "เยส ฟิฟตี เพอร์เซ็นต์ สวีท พลีส" },
      { en: "Anything else? Maybe a croissant?", th: "รับอย่างอื่นเพิ่มไหมครับ? ครัวซองต์ไหมครับ?", phonetic: "เอนีธิง เอลส์ เมบี อะ ครัวซองต์" },
      { en: "No, thank you. Just the coffee.", th: "ไม่เป็นไรค่ะ ขอบคุณ เอาแค่กาแฟค่ะ", phonetic: "โน แธงกิว จัสต์ เดอะ คอฟฟี" },
      { en: "That will be eighty baht, please.", th: "ทั้งหมดแปดสิบบาทครับ", phonetic: "แดท วิล บี เอทตี บาท พลีส" },
      { en: "Here you go. Have a nice day!", th: "นี่เงินค่ะ ขอให้มีวันที่ดีนะคะ!", phonetic: "เฮียร์ ยู โก แฮฟ อะ ไนซ์ เดย์" }
    ]
  },
  {
    id: "level-3-habit",
    title: "Level 3 (ปานกลาง A2-B1): ฝึกภาษาอังกฤษวันละนิด (Small Steps Every Day)",
    lines: [
      { en: "Learning a new language takes time and patience.", th: "การเรียนรู้ภาษาใหม่ต้องใช้เวลาและความอดทน", phonetic: "เลิร์นนิง อะ นิว แลงเกวจ เทคส์ ไทม์ แอนด์ เพเชียนซ์" },
      { en: "You do not need to study for five hours a day.", th: "คุณไม่จำเป็นต้องเรียนถึงวันละห้าชั่วโมง", phonetic: "ยู ดู น็อท นีด ทู สตัดดี ฟอร์ ไฟฟ์ เอาเออร์ส อะ เดย์" },
      { en: "Reading out loud for ten minutes is enough to start.", th: "การอ่านออกเสียงแค่วันละสิบนาทีก็เพียงพอสำหรับการเริ่มต้น", phonetic: "รีดดิง เอาท์ เลาด์ ฟอร์ เทน มินิทส์ อีส อีนัฟ ทู สตาร์ท" },
      { en: "When you read out loud, your mouth gets used to the sounds.", th: "เมื่อคุณอ่านออกเสียง ปากของคุณจะเริ่มคุ้นชินกับเสียงภาษาอังกฤษ", phonetic: "เวน ยู รีด เอาท์ เลาด์ ยัวร์ เมาธ์ เก็ทส์ ยูสด์ ทู เดอะ ซาวด์ส" },
      { en: "Do not worry about making small mistakes.", th: "อย่ากังวลกับการพูดผิดเล็กๆ น้อยๆ", phonetic: "ดู น็อท วอร์รี อะเบาท์ เมคกิง สมอล มิสเทคส์" },
      { en: "Every mistake helps your brain learn something new.", th: "ทุกความผิดพลาดช่วยให้สมองของคุณได้เรียนรู้สิ่งใหม่", phonetic: "เอฟวรี มิสเทค เฮลพ์ส ยัวร์ เบรน เลิร์น ซัมธิง นิว" },
      { en: "Listen to the rhythm and enjoy the story.", th: "ฟังจังหวะของประโยคและสนุกไปกับเรื่องราว", phonetic: "ลิซเซิน ทู เดอะ ริธึม แอนด์ เอนจอย เดอะ สตอรี" },
      { en: "Little by little, you will feel more confident every week.", th: "ทีละนิดๆ คุณจะรู้สึกมั่นใจมากขึ้นในทุกๆ สัปดาห์", phonetic: "ลิทเทิล บาย ลิทเทิล ยู วิล ฟีล มอร์ คอนฟิเดนท์ เอฟวรี วีค" }
    ]
  }
];

const stage = document.getElementById("stage");
const scriptContainer = document.getElementById("scriptContainer");
const scriptSelect = document.getElementById("scriptSelect");
const speedRange = document.getElementById("speedRange");
const speedValue = document.getElementById("speedValue");
const fontSizeRange = document.getElementById("fontSizeRange");
const fontSizeValue = document.getElementById("fontSizeValue");
const playPauseBtn = document.getElementById("playPauseBtn");
const resetBtn = document.getElementById("resetBtn");
const toggleThaiBtn = document.getElementById("toggleThaiBtn");
const togglePhoneticBtn = document.getElementById("togglePhoneticBtn");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

// Modal elements
const customScriptBtn = document.getElementById("customScriptBtn");
const customModal = document.getElementById("customModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelCustomBtn = document.getElementById("cancelCustomBtn");
const saveCustomBtn = document.getElementById("saveCustomBtn");
const customInput = document.getElementById("customInput");

let isPlaying = false;
let speed = 1.0;
let showThai = true;
let showPhonetic = true;
let rafId = null;
let lastFrameTime = null;
let scrollAccumulator = 0;

function initSelect() {
  scriptSelect.innerHTML = "";
  SCRIPTS.forEach((script, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = script.title;
    scriptSelect.appendChild(opt);
  });
}

function renderScript(index) {
  const script = SCRIPTS[index];
  if (!script) return;

  scriptContainer.innerHTML = "";
  script.lines.forEach((line, idx) => {
    const card = document.createElement("article");
    card.className = "sentence-card";
    card.dataset.index = idx;

    card.innerHTML = `
      <div class="sentence-header">
        <span>ประโยคที่ ${idx + 1} / ${script.lines.length}</span>
        <button class="speak-btn" type="button" title="ฟังเสียงภาษาอังกฤษ">🔊 ฟังเสียง</button>
      </div>
      <div class="line-en">${escapeHtml(line.en)}</div>
      ${line.phonetic ? `<div class="line-phonetic">${escapeHtml(line.phonetic)}</div>` : ""}
      <div class="line-th">${escapeHtml(line.th)}</div>
    `;

    card.addEventListener("click", () => {
      speakEnglish(line.en);
      scrollToCard(card);
    });

    scriptContainer.appendChild(card);
  });

  stage.scrollTop = 0;
  updateActiveCardAndProgress();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function speakEnglish(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

function scrollToCard(card) {
  const stageRect = stage.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const targetOffset = cardRect.top - stageRect.top + stage.scrollTop - stage.clientHeight * 0.36;
  stage.scrollTo({ top: targetOffset, behavior: "smooth" });
}

function updateActiveCardAndProgress() {
  const cards = Array.from(scriptContainer.querySelectorAll(".sentence-card"));
  if (!cards.length) return;

  const focusY = stage.getBoundingClientRect().top + stage.clientHeight * 0.42;
  let closestCard = cards[0];
  let minDistance = Infinity;

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const centerY = rect.top + rect.height / 2;
    const dist = Math.abs(centerY - focusY);
    if (dist < minDistance) {
      minDistance = dist;
      closestCard = card;
    }
  });

  cards.forEach((c) => c.classList.toggle("active", c === closestCard));

  const maxScroll = Math.max(1, stage.scrollHeight - stage.clientHeight);
  const pct = Math.min(100, Math.max(0, Math.round((stage.scrollTop / maxScroll) * 100)));
  progressText.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;

  if (stage.scrollTop >= maxScroll - 2 && isPlaying) {
    setPlaying(false);
  }
}

function stepScroll(timestamp) {
  if (!isPlaying) return;
  if (lastFrameTime === null) {
    lastFrameTime = timestamp;
  }
  const deltaSec = (timestamp - lastFrameTime) / 1000;
  lastFrameTime = timestamp;

  // Base speed: 38 pixels per second at 1.0x
  scrollAccumulator += deltaSec * 38 * speed;
  if (scrollAccumulator >= 1) {
    const px = Math.floor(scrollAccumulator);
    stage.scrollTop += px;
    scrollAccumulator -= px;
  }

  updateActiveCardAndProgress();
  rafId = requestAnimationFrame(stepScroll);
}

function setPlaying(nextState) {
  isPlaying = nextState;
  if (isPlaying) {
    playPauseBtn.textContent = "⏸ หยุดชั่วคราว (Pause)";
    playPauseBtn.classList.add("playing");
    lastFrameTime = null;
    rafId = requestAnimationFrame(stepScroll);
  } else {
    playPauseBtn.textContent = "▶ เริ่มไหล (Start)";
    playPauseBtn.classList.remove("playing");
    if (rafId) cancelAnimationFrame(rafId);
  }
}

// Event Listeners
scriptSelect.addEventListener("change", (e) => {
  setPlaying(false);
  renderScript(Number(e.target.value));
});

speedRange.addEventListener("input", (e) => {
  speed = parseFloat(e.target.value);
  speedValue.textContent = `${speed.toFixed(1)}x`;
});

fontSizeRange.addEventListener("input", (e) => {
  const size = e.target.value;
  fontSizeValue.textContent = `${size}px`;
  document.documentElement.style.setProperty("--font-size-en", `${size}px`);
});

playPauseBtn.addEventListener("click", () => {
  setPlaying(!isPlaying);
});

resetBtn.addEventListener("click", () => {
  setPlaying(false);
  stage.scrollTo({ top: 0, behavior: "smooth" });
});

toggleThaiBtn.addEventListener("click", () => {
  showThai = !showThai;
  scriptContainer.classList.toggle("hide-thai", !showThai);
  toggleThaiBtn.classList.toggle("active", showThai);
  toggleThaiBtn.textContent = `แปลไทย: ${showThai ? "เปิด" : "ปิด"}`;
});

togglePhoneticBtn.addEventListener("click", () => {
  showPhonetic = !showPhonetic;
  scriptContainer.classList.toggle("hide-phonetic", !showPhonetic);
  togglePhoneticBtn.classList.toggle("active", showPhonetic);
  togglePhoneticBtn.textContent = `คำอ่าน: ${showPhonetic ? "เปิด" : "ปิด"}`;
});

stage.addEventListener("scroll", () => {
  updateActiveCardAndProgress();
});

// Keyboard shortcuts
window.addEventListener("keydown", (e) => {
  if (!customModal.classList.contains("hidden")) return;
  if (e.code === "Space") {
    e.preventDefault();
    setPlaying(!isPlaying);
  } else if (e.code === "ArrowRight") {
    speed = Math.min(3.0, Math.round((speed + 0.1) * 10) / 10);
    speedRange.value = speed;
    speedValue.textContent = `${speed.toFixed(1)}x`;
  } else if (e.code === "ArrowLeft") {
    speed = Math.max(0.3, Math.round((speed - 0.1) * 10) / 10);
    speedRange.value = speed;
    speedValue.textContent = `${speed.toFixed(1)}x`;
  }
});

// Custom Script Modal
customScriptBtn.addEventListener("click", () => {
  setPlaying(false);
  customModal.classList.remove("hidden");
});

function closeModal() {
  customModal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeModal);
cancelCustomBtn.addEventListener("click", closeModal);

saveCustomBtn.addEventListener("click", () => {
  const raw = customInput.value.trim();
  if (!raw) return;

  const parsedLines = raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((p) => p.trim());
      return {
        en: parts[0] || "",
        th: parts[1] || "",
        phonetic: parts[2] || ""
      };
    });

  if (parsedLines.length > 0) {
    SCRIPTS.push({
      id: `custom-${Date.now()}`,
      title: `Custom Script (${parsedLines.length} ประโยค)`,
      lines: parsedLines
    });
    initSelect();
    scriptSelect.value = SCRIPTS.length - 1;
    renderScript(SCRIPTS.length - 1);
    closeModal();
  }
});

// Initialize
initSelect();
renderScript(0);
