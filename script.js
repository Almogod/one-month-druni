/* =========================================================
   ✏️  EASY-TO-EDIT SETTINGS
   ========================================================= */

// The 4-digit secret code
const PASSCODE = "0236";

// The day you two started (YYYY-MM-DDTHH:MM). Change this to your real date!
const START_DATE = "2026-11-18T00:00";

// Her nicknames — they type themselves out on the welcome screen
const NICKNAMES = ["sweetiepie", "cutiepie", "babypie", "honeypie", "babydoo"];

// Flip cards: things you love about her
const REASONS = [
  "Your smile fixes my whole day",
  "The way you say my name",
  "How you laugh at my silly jokes",
  "You make me want to be better",
  "Your voice before you sleep",
  "Literally everything, cutiepie",
];

// Photos: drop the files in the /photos folder and list them here.
// If a file is missing, a cute placeholder shows instead.
const PHOTOS = [
  { src: "photos/1.jpg", caption: "our first pic 💗" },
  { src: "photos/2.jpg", caption: "my favourite smile" },
  { src: "photos/3.jpg", caption: "that day ✨" },
  { src: "photos/4.jpg", caption: "us being us" },
  { src: "photos/5.jpg", caption: "sweetiepie 🥧" },
  { src: "photos/6.jpg", caption: "forever ♾️" },
];

// Messages the "No" button shows while it runs away
const NO_LINES = ["No", "are you sure?", "really??", "think again 🥺", "wrong button!", "nope, try Yes", "babydoo pls 🥹"];

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const scenes = $$(".scene");
let current = 0;

/* ---------- background floating hearts ---------- */
(function floatingHearts() {
  const box = $(".bg-hearts");
  const glyphs = ["♥", "♡", "❤", "💗"];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.textContent = glyphs[i % glyphs.length];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 12 + Math.random() * 26 + "px";
    s.style.animationDuration = 10 + Math.random() * 14 + "s";
    s.style.animationDelay = -Math.random() * 20 + "s";
    box.appendChild(s);
  }
})();

/* ---------- heart burst ---------- */
function burst(x, y, n = 24) {
  const glyphs = ["💗", "💖", "💕", "❤️", "💘", "✨"];
  for (let i = 0; i < n; i++) {
    const h = document.createElement("div");
    h.className = "burst";
    h.textContent = glyphs[i % glyphs.length];
    const angle = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const dist = 90 + Math.random() * 160;
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    h.style.setProperty("--dy", Math.sin(angle) * dist - 60 + "px");
    h.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1400);
  }
}
function burstFrom(el, n) {
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, n);
}

/* ---------- scene navigation ---------- */
const progress = $("#progress");
scenes.forEach(() => progress.appendChild(document.createElement("span")));

function go(i) {
  scenes[current].classList.remove("active");
  current = i;
  scenes[current].classList.add("active");
  $$("span", progress).forEach((d, k) => d.classList.toggle("on", k === current));
  progress.classList.toggle("hidden", current === 0);
  onEnter(scenes[current].id);
}
$$("[data-next]").forEach((b) => b.addEventListener("click", () => go(current + 1)));
progress.classList.add("hidden");

function onEnter(id) {
  if (id === "scene-welcome") startNicknames();
  if (id === "scene-counter") startCounter();
  if (id === "scene-finale") {
    setTimeout(() => burst(innerWidth / 2, innerHeight / 2.4, 40), 300);
  }
}

/* ---------- lock screen ---------- */
let code = "";
const dots = $$("#dots span");
const hint = $("#lockHint");
const hints = [
  "psst… only my babypie knows it 🤫",
  "hint: it's a number that means us 💭",
  "nope 🙈 try again, cutiepie",
];
let wrongTries = 0;

function renderDots() {
  dots.forEach((d, i) => d.classList.toggle("on", i < code.length));
}

function press(k) {
  if (k === "del") { code = code.slice(0, -1); renderDots(); return; }
  if (k === "heart") { hint.textContent = "hint: it's a number that means us 💭"; hint.classList.remove("err"); return; }
  if (code.length >= 4) return;
  code += k;
  renderDots();
  if (code.length === 4) setTimeout(check, 180);
}

function check() {
  if (code === PASSCODE) {
    $("#dots").classList.add("ok");
    $("#lockIcon").classList.add("open");
    hint.textContent = "welcome home, sweetiepie 💗";
    hint.classList.remove("err");
    burstFrom($("#lockIcon"), 30);
    tryPlayMusic();
    setTimeout(() => go(1), 1100);
  } else {
    wrongTries++;
    const d = $("#dots");
    d.classList.remove("shake"); void d.offsetWidth; d.classList.add("shake");
    hint.textContent = wrongTries > 2 ? "it starts with a 0, babypie 😘" : hints[2];
    hint.classList.add("err");
    if (navigator.vibrate) navigator.vibrate(120);
    setTimeout(() => { code = ""; renderDots(); }, 450);
  }
}

$("#keypad").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) press(b.dataset.k);
});
document.addEventListener("keydown", (e) => {
  if (current !== 0) return;
  let btn = null;
  if (/^[0-9]$/.test(e.key)) btn = $(`#keypad [data-k="${e.key}"]`);
  if (e.key === "Backspace") btn = $('#keypad [data-k="del"]');
  if (!btn) return;
  btn.classList.add("press");
  setTimeout(() => btn.classList.remove("press"), 120);
  press(btn.dataset.k);
});

/* ---------- typing nicknames ---------- */
let nickTimer = null;
function startNicknames() {
  if (nickTimer) return;
  const el = $("#nick");
  let w = 0, c = NICKNAMES[0].length, deleting = false;
  const tick = () => {
    const word = NICKNAMES[w];
    el.textContent = word.slice(0, c);
    let delay = deleting ? 60 : 110;
    if (!deleting && c === word.length) { deleting = true; delay = 1500; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % NICKNAMES.length; delay = 300; }
    else c += deleting ? -1 : 1;
    nickTimer = setTimeout(tick, delay);
  };
  nickTimer = setTimeout(tick, 1400);
}

/* ---------- envelope ---------- */
const envelope = $("#envelope");
function openEnvelope() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  burstFrom(envelope, 16);
  setTimeout(() => $("#scene-letter").classList.add("opened"), 900);
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") openEnvelope(); });

/* ---------- counter ---------- */
let counterTimer = null;
function startCounter() {
  if (counterTimer) return;
  const start = new Date(START_DATE).getTime();
  const upd = () => {
    let s = Math.max(0, Math.floor((Date.now() - start) / 1000));
    $("#cDays").textContent = Math.floor(s / 86400);
    $("#cHours").textContent = Math.floor((s % 86400) / 3600);
    $("#cMins").textContent = Math.floor((s % 3600) / 60);
    $("#cSecs").textContent = s % 60;
  };
  upd();
  counterTimer = setInterval(upd, 1000);
}

/* ---------- reasons cards ---------- */
const fronts = ["💗", "🥧", "🌸", "💌", "🧸", "✨"];
REASONS.forEach((r, i) => {
  const card = document.createElement("button");
  card.className = "card";
  card.innerHTML = `<div class="card-inner">
      <div class="card-face card-front"><div>${fronts[i % fronts.length]}<small>#${i + 1}</small></div></div>
      <div class="card-face card-back">${r}</div>
    </div>`;
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
    if (card.classList.contains("flipped")) burstFrom(card, 8);
  });
  $("#cards").appendChild(card);
});

/* ---------- polaroids ---------- */
PHOTOS.forEach((p) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid";
  fig.innerHTML = `<div class="ph">💗</div><p>${p.caption}</p>`;
  const img = new Image();
  img.alt = p.caption;
  img.onload = () => {
    const ph = $(".ph", fig);
    ph.textContent = "";
    ph.appendChild(img);
    fig.style.cursor = "zoom-in";
    fig.addEventListener("click", () => openLightbox(p.src));
  };
  img.src = p.src;
  $("#polaroids").appendChild(fig);
});

function openLightbox(src) {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `<img src="${src}" alt="">`;
  lb.addEventListener("click", () => lb.remove());
  document.body.appendChild(lb);
}

/* ---------- the question ---------- */
const noBtn = $("#noBtn");
const yesBtn = $("#yesBtn");
let noCount = 0;
function runAway(e) {
  if (e) e.preventDefault();
  noCount++;
  noBtn.textContent = NO_LINES[noCount % NO_LINES.length];
  noBtn.classList.add("runaway");
  const pad = 20;
  const w = noBtn.offsetWidth, h = noBtn.offsetHeight;
  noBtn.style.left = pad + Math.random() * (innerWidth - w - pad * 2) + "px";
  noBtn.style.top = pad + Math.random() * (innerHeight - h - pad * 2) + "px";
  yesBtn.style.transform = `scale(${Math.min(1 + noCount * 0.12, 1.9)})`;
}
noBtn.addEventListener("mouseenter", runAway);
noBtn.addEventListener("touchstart", runAway, { passive: false });
noBtn.addEventListener("click", runAway);

yesBtn.addEventListener("click", () => {
  burstFrom(yesBtn, 40);
  noBtn.style.display = "none";
  setTimeout(() => go(current + 1), 700);
});

/* ---------- finale ---------- */
$("#replay").addEventListener("click", () => {
  // reset the bits that should replay
  envelope.classList.remove("open");
  $("#scene-letter").classList.remove("opened");
  $$(".card").forEach((c) => c.classList.remove("flipped"));
  noBtn.style.display = ""; noBtn.classList.remove("runaway"); noBtn.textContent = "No";
  yesBtn.style.transform = ""; noCount = 0;
  go(1);
});
document.addEventListener("click", (e) => {
  if (current === scenes.length - 1 && !e.target.closest("button")) burst(e.clientX, e.clientY, 12);
});

/* ---------- music ---------- */
const song = $("#song");
const musicBtn = $("#musicBtn");
song.addEventListener("canplaythrough", () => { musicBtn.hidden = false; }, { once: true });
function tryPlayMusic() {
  song.play().then(() => musicBtn.classList.add("playing")).catch(() => {});
}
musicBtn.addEventListener("click", () => {
  if (song.paused) tryPlayMusic();
  else { song.pause(); musicBtn.classList.remove("playing"); }
});
