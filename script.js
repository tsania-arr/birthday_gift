/* ================= PENGATURAN MUDAH (UBAH DI SINI) ================= */
const SECRET_PASSCODE = "2512"; // Ganti dengan tanggal lahir / kode rahasia (4 digit)

const MEMORIES_DATA = [
  { img:"assets/foto1.png", caption: "Always Sweet & Cute 💕" },
  { img:"assets/foto2.png", caption: "Favorite Coffee Date" },
  { img:"assets/foto3.png", caption: "Best Friend Forever ✨" },
  { img:"assets/foto4.png", caption: "Unforgettable Day!" },
  { img:"assets/foto5.png", caption: "Happy Moments Together" }
];

const LETTER_CONTENT = `Happy birthday to my favourite Si Kecilll! 🤍

Semoga tahun ini membawa semua hal baik yang kamu impikan dan lebih banyak kebahagiaan lagi. Terima kasih sudah membuat hari-hariku jauh lebih indah dan berarti.

Aku beruntung banget bisa mengenalmu, dan nggak sabar untuk bikin lebih banyak kenangan bareng.

Happy birthday! Love you more than you know. 💖🎂`;

/* ================= 1. COUNTDOWN & TIRAI ================= */
let secLeft = 57;
const countdownEl = document.getElementById("countdown-text");
const secHand = document.getElementById("sec-hand");

const timer = setInterval(() => {
  secLeft++;
  if (secLeft < 60) {
    countdownEl.textContent = `11:59:${secLeft}`;
    secHand.style.transform = `translateX(-50%) rotate(${secLeft * 6}deg)`;
  } else {
    clearInterval(timer);
    countdownEl.textContent = "12:00:00";
    secHand.style.transform = `translateX(-50%) rotate(360deg)`;
    setTimeout(() => {
      document.getElementById("curtain-screen").classList.add("open");
    }, 700);
  }
}, 1000);

/* ================= NAVIGASI LAYAR ================= */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* ================= 2. PASSCODE LOGIC ================= */
let currentPin = "";

function renderPin() {
  const boxes = document.querySelectorAll(".pin-box");
  boxes.forEach((box, idx) => {
    box.textContent = currentPin[idx] ? "•" : "";
  });
}

function pressKey(num) {
  if (currentPin.length < 4) {
    currentPin += num;
    renderPin();
    if (currentPin.length === 4) setTimeout(checkPin, 220);
  }
}

function clearPin() {
  currentPin = currentPin.slice(0, -1);
  renderPin();
}

function checkPin() {
  if (currentPin === SECRET_PASSCODE) {
    document.getElementById("pass-sticker").textContent = "🎉";
    launchConfetti(60);
    setTimeout(() => showScreen("screen-prompt"), 400);
  } else {
    const dots = document.getElementById("pin-dots");
    dots.classList.add("shake");
    document.getElementById("pass-sticker").textContent = "❌";
    document.getElementById("pass-hint").textContent = "Oops! Wrong Passcode! Try again, cutie! 💖";
    setTimeout(() => {
      dots.classList.remove("shake");
      currentPin = "";
      renderPin();
    }, 650);
  }
}

/* ================= 3. PROMPT INTERAKTIF ================= */
let promptStep = 1;

function handlePromptNo() {
  document.getElementById("prompt-sticker").textContent = "🥺";
  document.getElementById("prompt-sub").textContent = "Are you sure? 🥺 Please say YES! 💖";
}

function handlePromptYes() {
  if (promptStep === 1) {
    promptStep = 2;
    document.getElementById("prompt-title").textContent = "Are you really excited?";
    document.getElementById("prompt-sticker").textContent = "😆";
    document.getElementById("prompt-sub").textContent = "Pilih salah satu tombol di bawah ini!";
    document.getElementById("prompt-buttons").innerHTML = `
      <button class="pill-btn" onclick="handlePromptYes()">YES!</button>
      <button class="pill-btn" onclick="handlePromptYes()">YESSS!! 💖</button>
    `;
  } else {
    launchConfetti(80);
    showScreen("screen-gifts");
  }
}

/* ================= 4 & 5. MYSTERY GIFTS & GALLERY ================= */
let galleryIndex = 0;

function renderGallery() {
  const track = document.getElementById("gallery-track");
  track.innerHTML = "";
  const visibleCount = window.innerWidth <= 680 ? 1 : 3;

  for (let i = 0; i < visibleCount; i++) {
    const item = MEMORIES_DATA[(galleryIndex + i) % MEMORIES_DATA.length];
    track.innerHTML += `
      <div class="polaroid">
        <img src="${item.img}" alt="${item.caption}" class="polaroid-img" />
        <p>${item.caption}</p>
      </div>
    `;
  }
}

window.addEventListener("resize", renderGallery);

function shiftGallery(dir) {
  galleryIndex = (galleryIndex + dir + MEMORIES_DATA.length) % MEMORIES_DATA.length;
  renderGallery();
}

renderGallery();

let typingTimer;

function startTypewriter() {
  clearInterval(typingTimer);
  const el = document.getElementById("typewriter-text");
  el.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    el.textContent += LETTER_CONTENT[i];
    i++;
    if (i >= LETTER_CONTENT.length) clearInterval(typingTimer);
  }, 32);
}

function openGift(type) {
  if (type === "memories") showScreen("screen-memories");
  if (type === "letter") {
    showScreen("screen-letter");
    launchConfetti(40);
    startTypewriter();
  }
  if (type === "cake") showScreen("screen-cake");
}

/* ================= 7. BIRTHDAY CAKE ================= */
function blowCandle(candleEl) {
  candleEl.classList.add("blown");
  const remaining = document.querySelectorAll(".candle:not(.blown)").length;
  if (remaining === 0) {
    document.getElementById("cake-title").textContent = "HAPPY BIRTHDAY! 🎉";
    document.getElementById("wish-msg").textContent = "May your year be as sweet, bright, and wonderful as this birthday cake! 💖";
    launchConfetti(140);
  } else {
    document.getElementById("wish-msg").textContent = `Sisa ${remaining} lilin lagi!`;
  }
}

function relightCandles() {
  document.querySelectorAll(".candle").forEach(c => c.classList.remove("blown"));
  document.getElementById("cake-title").textContent = "MAKE A WISH ✨";
  document.getElementById("wish-msg").textContent = "Tap setiap lilin untuk meniupnya!";
}

/* ================= CONFETTI ANIMATION ================= */
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(count = 80) {
  const colors = ["#ff5c8a", "#ffd166", "#06d6a0", "#118ab2", "#b497d6", "#ef476f"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 100,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2.5 + Math.random() * 4,
      speedX: (Math.random() - 0.5) * 4,
      rot: Math.random() * 360
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, idx) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rot += 4;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
    if (p.y > canvas.height + 20) particles.splice(idx, 1);
  });
  requestAnimationFrame(animateConfetti);
}
animateConfetti();