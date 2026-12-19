/* =========================================================
   ✏️  EASY-TO-EDIT SETTINGS  (everything personal is here)
   ========================================================= */

// The 4-digit profile PIN
const PIN = "0236";

// The site stays locked behind a countdown until this moment (India time, +05:30).
const UNLOCK_AT = "2026-12-20T02:36:00+05:30";
// To test before then, open the site with ?preview=sweetiepie at the end of the link.
const PREVIEW_KEY = "sweetiepie";

// The day you two started (YYYY-MM-DD). Used for the "Day X" counter.
const START_DATE = "2026-11-18";

// Big background image on the home screen (optional — a red glow shows if missing)
const HERO_IMAGE = "photos/6.jpg";

// ▶ Play opens with these four, in this order, each with its title.
// style: "whisper" (soft and subtle) · "elegant" · "cute" · "grand" (the big finish)
const AWARDS = [
  { img: "photos/1.jpg", style: "whisper", label: "",                         title: "the most stunning in the room" },
  { img: "photos/2.jpg", style: "elegant", label: "and, of course",           title: "the most elegant in the room" },
  { img: "photos/3.jpg", style: "cute",    label: "officially certified",     title: "the cutest in the whole universe" },
  { img: "photos/4.jpg", style: "grand",   label: "and the award goes to…",   title: "the most stunning person in this universe" },
];

// …then a slideshow of the rest (the song keeps playing underneath)
const SLIDESHOW = [
  { img: "photos/5.jpg", sub: "That smile? That's the one I think about all day." },
  { img: "photos/6.jpg", sub: "Walking in like she owns the place. (She does.)" },
  { img: "photos/7.jpg", sub: "Pretty in every colour, every festival, every day." },
  { img: "photos/8.jpg", sub: "Any street, any city — you're my favourite view." },
  { img: "photos/9.jpg", sub: "Even your 'don't talk to me' look is cute, babydoo." },
  { img: "photos/10.jpg", sub: "That pout could end wars. It definitely ended me." },
  { img: "photos/11.jpg", sub: "Those eyes, over those glasses… I'm done for." },
  { img: "photos/12.jpg", sub: "Same sweet heart, same puppy love — just a little taller now." },
  { img: "photos/13.jpg", sub: "My silly goof. Never stop being you." },
  { img: "photos/14.jpg", sub: "Us. My favourite picture of all." },
  { img: "photos/15.jpg", sub: "Marked. Claimed. Yours. 💋" },
  { img: "photos/16.png", sub: "Even the filters can't keep up with you." },
];

// Videos: "the most stunning & mesmerizing view of this world".
// secs = how long each clip is. In ▶ Play they run muted under the song;
// tapping one in its row plays it full-screen with its own sound.
const VIDEOS = [
  { src: "videos/1.mp4", secs: 9.1,  label: "presenting",          title: "the most stunning & mesmerizing view of this world" },
  { src: "videos/2.mp4", secs: 10.4, label: "still can't look away", title: "the most mesmerizing view of this world" },
  { src: "videos/3.mp4", secs: 14.2, label: "and somehow…",         title: "this view is all mine 💗" },
];

// Transitions the slideshow cycles through
const SLIDE_EFFECTS = ["zoom", "left", "polaroid", "iris", "rotate", "right", "blur", "polaroid"];

// "Who's watching?" — every profile is her 💗
// photo is optional: put e.g. photos/profile1.jpg and it replaces the emoji face
const PROFILES = [
  { name: "Sweetiepie", face: "🥧", color: "#e50914", photo: "photos/profile1.jpg" },
  { name: "Cutiepie",   face: "🧁", color: "#2f80ed", photo: "photos/profile2.jpg" },
  { name: "Babypie",    face: "🍼", color: "#f2c94c", photo: "photos/profile3.jpg" },
  { name: "Honeypie",   face: "🍯", color: "#27ae60", photo: "photos/profile4.jpg" },
  { name: "Babydoo",    face: "🧸", color: "#bb6bd9", photo: "photos/profile5.jpg" },
];

// "Hall of Fame" row (replaces Continue Watching). Tap one to see it full-screen with its title.
const HALL_OF_FAME = [
  { img: "photos/10.jpg", style: "grand",   label: "all-time record",    title: "the greatest pout ever" },
  { img: "photos/11.jpg", style: "cute",    label: "no competition",     title: "the cutest ever" },
  { img: "photos/12.jpg", style: "elegant", label: "then & now",         title: "the greatest transformation" },
  { img: "photos/14.jpg", style: "elegant", label: "certified",          title: "your official admirer for life" },
  { img: "photos/15.jpg", style: "cute",    label: "signed & sealed 💋", title: "I am your property" },
  { img: "photos/16.png", style: "grand",   label: "now presenting",     title: "the filter era" },
];

// Top 10 reasons (shown with the giant numbers)
const TOP10 = [
  { emo: "😊", text: "Your smile fixes my whole day" },
  { emo: "🥹", text: "When you call me “baby, mera baby”" },
  { emo: "🏃‍♀️", text: "You keep up with me" },
  { emo: "🌙", text: "You become sooo cute at night" },
  { emo: "🫶", text: "How you care for everyone with your whole heart" },
  { emo: "🕊️", text: "The sukoon I have with you in all the chaos" },
  { emo: "✨", text: "You make ordinary days feel special" },
  { emo: "🎧", text: "You listen to all my yapping" },
  { emo: "🌸", text: "Literally your everything" },
  { emo: "💗", text: "You chose me" },
];

// "Our Memories" row — add as many photos as you like
const MEMORIES = [
  { img: "photos/5.jpg", caption: "my favourite smile" },
  { img: "photos/6.jpg", caption: "main character energy ✨" },
  { img: "photos/7.jpg", caption: "pujo pretty 🌸" },
  { img: "photos/8.jpg", caption: "golden hour girl" },
  { img: "photos/9.jpg", caption: "that look 😤💗" },
];

// "Love Letters" row
const LETTERS = [
  { title: "Happy 1 Month 💌", icon: "💌", body: `
    <p class="hand">My dearest Druni,</p>
    <p>It's been one month, and somehow it already feels like you've always been here. Every good morning text, every silly call, every time you laugh at my jokes (even the bad ones) — I keep them all.</p>
    <p>Thank you for choosing me, for being patient with me, and for making ordinary days feel like little adventures.</p>
    <p>This is only Season 1. I can't wait for every season after it.</p>
    <p class="hand">Forever yours 💗</p>` },
  { title: "Open when you miss me", icon: "🫂", body: `
    <p>Close your eyes for a second. That warm feeling? That's me thinking about you — because I probably am, right now.</p>
    <p>Call me. Even if it's 3am. Especially if it's 3am.</p>` },
  { title: "Open when you're sad", icon: "🌧️", body: `
    <p>Hey cutiepie. Whatever it is, it's not bigger than us.</p>
    <p>You are loved, so so much. Come here — let me hold you until the world goes quiet again. You don't have to be okay right now; just let me love you through it.</p>
    <p>I'm right here, always. Your hand in mine, your head on my shoulder, for as long as you need. 🤍</p>` },
  { title: "Open when you can't sleep", icon: "🌙", body: `
    <p>Close your eyes and imagine me right there next to you — your head on my chest, my fingers in your hair, my heartbeat slowing down to match yours.</p>
    <p>Wherever you are tonight, I'm probably awake thinking about you too. Goodnight, honeypie. Dream of us. 🌙</p>` },
];

// Seconds each award photo / slideshow photo stays on screen
const AWARD_SECONDS = 6;
const SLIDE_SECONDS = 4.5;

// Background song: save the audio file as music/our-song.mp3
const SONG_TITLE = "Line Without a Hook · Ricky Montgomery";

// The little runner that chases her cursor / finger.
// Drop a running GIF at images/runner.gif (and optionally a standing one at
// images/runner-idle.gif) and it replaces the built-in cartoon kid.
// .gif, .webp or .png all work.
const RUNNER_FILES = ["images/runner.gif", "images/runner.webp", "images/runner.png"];
const RUNNER_IDLE_FILES = ["images/runner-idle.gif", "images/runner-idle.webp", "images/runner-idle.png"];
const RUNNER_HEIGHT = 110; // how tall (px) your GIF character appears
const RUNNER_FACES = "left"; // which way your picture faces ("left" or "right"), so he turns the right way

// What the "Back" button says while it runs away
const NO_LINES = ["Back", "are you sure?", "really??", "think again 🥺", "wrong button!", "nope 🙅", "babydoo pls 🥹"];

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- helpers ---------- */
// Put an <img> into `box` only if the file actually exists; otherwise keep the placeholder.
function fillImage(box, src, onOk) {
  if (!src) return;
  const img = new Image();
  img.alt = "";
  img.onload = () => { box.appendChild(img); box.querySelector(".ph")?.remove(); onOk && onOk(img); };
  img.src = src;
}
function imageExists(src) {
  return new Promise((res) => { if (!src) return res(false); const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = src; });
}
const tints = ["#5b0d1a", "#1b2a4a", "#3d1f4f", "#4a2a0f", "#0f3d33", "#4a0f2e"];
const tint = (i) => `linear-gradient(135deg, ${tints[i % tints.length]}, #0b0b0b)`;

function burst(x, y, n = 24) {
  const glyphs = ["💗", "💖", "💕", "❤️", "💘", "✨", "🍿"];
  for (let i = 0; i < n; i++) {
    const h = document.createElement("div");
    h.className = "burst";
    h.textContent = glyphs[i % glyphs.length];
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
    const d = 90 + Math.random() * 170;
    h.style.left = x + "px"; h.style.top = y + "px";
    h.style.setProperty("--dx", Math.cos(a) * d + "px");
    h.style.setProperty("--dy", Math.sin(a) * d - 60 + "px");
    h.style.setProperty("--r", Math.random() * 120 - 60 + "deg");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1500);
  }
}
const burstFrom = (el, n) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n); };

/* ---------- countdown lock ---------- */
(async function countdown() {
  const unlockAt = new Date(UNLOCK_AT).getTime();
  const params = new URLSearchParams(location.search);
  if (params.get("preview") === PREVIEW_KEY) { show("start"); return; }

  // Use the web server's clock, so changing the phone's time doesn't open it early.
  let offset = 0;
  try {
    const res = await fetch(location.href.split("#")[0], { method: "HEAD", cache: "no-store" });
    const serverDate = res.headers.get("Date");
    if (serverDate) offset = new Date(serverDate).getTime() - Date.now();
  } catch (e) { /* opened as a local file: fall back to this device's clock */ }
  const now = () => Date.now() + offset;

  if (now() >= unlockAt) { show("start"); return; }

  const pad = (n) => String(n).padStart(2, "0");
  let done = false;
  const tick = () => {
    const left = Math.max(0, Math.floor((unlockAt - now()) / 1000));
    const d = Math.floor(left / 86400);
    $("#cdD").textContent = d;
    $(".cd-days").hidden = d === 0;
    $("#cdH").textContent = pad(Math.floor((left % 86400) / 3600));
    $("#cdM").textContent = pad(Math.floor((left % 3600) / 60));
    $("#cdS").textContent = pad(left % 60);
    if (left === 0 && !done) {
      done = true;
      clearInterval(iv);
      $("#cdNote").textContent = "it's time, my love 💗";
      $("#cdClock").classList.add("zero");
      burst(innerWidth / 2, innerHeight / 2, 50);
      setTimeout(() => burst(innerWidth / 3, innerHeight / 3, 30), 500);
      setTimeout(() => burst(innerWidth * 0.66, innerHeight / 3, 30), 900);
      setTimeout(() => show("start"), 2600);
    }
  };
  tick();
  const iv = setInterval(tick, 1000);
})();

function show(id) {
  $$(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
}

/* ---------- sound: a little "ta-dum" made with WebAudio ---------- */
let actx;
function tudum() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const hit = (t, f, len, vol) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(f, actx.currentTime + t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, actx.currentTime + t + len);
      g.gain.setValueAtTime(0.0001, actx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(vol, actx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t + len);
      o.connect(g).connect(actx.destination);
      o.start(actx.currentTime + t); o.stop(actx.currentTime + t + len + 0.05);
    };
    hit(0, 110, 0.35, 0.7);
    hit(0.32, 82, 1.6, 0.9);
    hit(0.32, 164, 1.2, 0.25);
  } catch (e) { /* no sound, no problem */ }
}

/* ---------- music ---------- */
const song = $("#song");
const musicBtn = $("#musicBtn");
$("#songTitle").textContent = SONG_TITLE;
let songReady = false, toastShown = false;
song.addEventListener("canplay", () => { songReady = true; musicBtn.hidden = false; }, { once: true });

function nowPlayingToast() {
  if (toastShown) return;
  toastShown = true;
  const t = $("#nowPlaying");
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 4500);
}
function fadeIn(target = 0.55, ms = 2500) {
  const steps = 25; let k = 0;
  const iv = setInterval(() => { k++; song.volume = Math.min(target, (target * k) / steps); if (k >= steps) clearInterval(iv); }, ms / steps);
}
// Must be called straight from a tap/click so phones allow audio.
function playMusic(fade) {
  if (!song.paused) return;
  if (fade) song.volume = 0; else if (song.volume === 0 || song.volume === 1) song.volume = 0.55;
  song.play().then(() => {
    musicBtn.classList.add("playing");
    if (fade) fadeIn();
    nowPlayingToast();
  }).catch(() => {});
}
musicBtn.addEventListener("click", () => {
  if (song.paused) { song.volume = 0.55; playMusic(false); }
  else { song.pause(); musicBtn.classList.remove("playing"); }
});

/* ---------- 0 → 1: start + logo intro ---------- */
$("#startBtn").addEventListener("click", () => {
  playMusic(true);          // song starts softly under the logo intro
  show("intro");
  const logo = $("#introLogo");
  logo.classList.remove("go"); void logo.offsetWidth; logo.classList.add("go");
  setTimeout(tudum, 350);
  setTimeout(() => show("profiles"), 2900);
});

/* ---------- 2: profiles ---------- */
function avatarHTML(p) {
  return `<div class="avatar" style="background:${p.color}"><span class="face">${p.face}</span></div>`;
}
function applyAvatarPhoto(avatarEl, p) {
  if (!p.photo) return;
  const img = new Image();
  img.onload = () => { avatarEl.innerHTML = ""; avatarEl.appendChild(img); };
  img.src = p.photo;
}
let chosen = PROFILES[0];
PROFILES.forEach((p) => {
  const b = document.createElement("button");
  b.className = "profile";
  b.innerHTML = `${avatarHTML(p)}<span class="pname">${p.name}<span class="lock-ico">🔒</span></span>`;
  applyAvatarPhoto($(".avatar", b), p);
  b.addEventListener("click", () => openPin(p));
  $("#profileList").appendChild(b);
});

/* ---------- 3: PIN lock ---------- */
const boxes = $$("#pinBoxes input");
const pinMsg = $("#pinMsg");
let wrong = 0;

function openPin(p) {
  chosen = p;
  const av = $("#pinAvatar");
  av.style.background = p.color;
  av.innerHTML = `<span class="face">${p.face}</span>`;
  applyAvatarPhoto(av, p);
  $("#pinName").textContent = p.name;
  clearPin();
  pinMsg.textContent = "Hint: only my babypie knows it 🤫";
  pinMsg.classList.remove("err");
  $("#pinBoxes").classList.remove("ok");
  show("pin");
  setTimeout(() => boxes[0].focus({ preventScroll: true }), 650);
}
function clearPin() { boxes.forEach((b) => (b.value = "")); }
function pinValue() { return boxes.map((b) => b.value).join(""); }
function firstEmpty() { return boxes.findIndex((b) => !b.value); }

function typeDigit(d) {
  const i = firstEmpty();
  if (i === -1) return;
  boxes[i].value = d;
  if (i < 3) boxes[i + 1].focus({ preventScroll: true });
  if (pinValue().length === 4) setTimeout(checkPin, 200);
}
function backspace() {
  let i = firstEmpty(); i = i === -1 ? 3 : i - 1;
  if (i >= 0) { boxes[i].value = ""; boxes[i].focus({ preventScroll: true }); }
}

boxes.forEach((b) => {
  b.addEventListener("input", () => {
    const v = b.value.replace(/\D/g, "");
    b.value = "";
    for (const ch of v) typeDigit(ch);
  });
  b.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") { e.preventDefault(); backspace(); }
  });
  b.addEventListener("focus", () => { const i = firstEmpty(); if (i !== -1 && boxes[i] !== b) boxes[i].focus({ preventScroll: true }); });
});
$("#numpad").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.act === "del") return backspace();
  if (b.dataset.act === "hint") { pinMsg.textContent = "Hint: a number that means us 💭"; pinMsg.classList.remove("err"); return; }
  typeDigit(b.textContent.trim());
});
$("#pinClose").addEventListener("click", () => show("profiles"));

function checkPin() {
  if (pinValue() === PIN) {
    $("#pinBoxes").classList.add("ok");
    pinMsg.textContent = `Welcome home, ${chosen.name.toLowerCase()} 💗`;
    pinMsg.classList.remove("err");
    burstFrom($("#pinBoxes"), 30);
    document.activeElement?.blur();
    playMusic();
    setTimeout(enterBrowse, 1200);
  } else {
    wrong++;
    const pb = $("#pinBoxes");
    pb.classList.remove("shake"); void pb.offsetWidth; pb.classList.add("shake");
    pinMsg.textContent = wrong >= 3 ? "Incorrect PIN. It starts with a 0, babypie 😘" : "Incorrect PIN. Nice try, cutiepie 🙈";
    pinMsg.classList.add("err");
    if (navigator.vibrate) navigator.vibrate(150);
    setTimeout(() => { clearPin(); boxes[0].focus({ preventScroll: true }); }, 500);
  }
}

/* ---------- 4: browse ---------- */
function enterBrowse() {
  const nav = $("#navAvatar");
  nav.style.background = chosen.color;
  nav.innerHTML = `<span class="face">${chosen.face}</span>`;
  applyAvatarPhoto(nav, chosen);
  show("browse");
}

// nav goes solid on scroll
$("#browse").addEventListener("scroll", (e) => $("#nav").classList.toggle("solid", e.target.scrollTop > 40));

// hero image
imageExists(HERO_IMAGE).then((ok) => {
  if (ok) $("#heroBg").style.background = `url("${HERO_IMAGE}") center 40% / cover no-repeat`;
});

// day counter
const day = Math.max(1, Math.floor((Date.now() - new Date(START_DATE + "T00:00").getTime()) / 86400000) + 1);
$("#dayCount").textContent = day;

// row: hall of fame
HALL_OF_FAME.forEach((a, k) => {
  const t = document.createElement("button");
  t.className = "award-tile";
  t.innerHTML = `<div class="poster"><span class="ph">💗</span><span class="n-mark">D</span>
      <span class="trophy fame">🔥 HALL OF FAME</span><span class="aw-title">${a.title}</span></div>`;
  fillImage($(".poster", t), a.img);
  t.addEventListener("click", () => playAward(a, k));
  $("#trackFame").appendChild(t);
});

// row: top 10
TOP10.forEach((r, i) => {
  const t = document.createElement("button");
  t.className = "t10";
  t.innerHTML = `<span class="num">${i + 1}</span>
    <div class="poster" style="background:${tint(i + 2)}"><span class="n-mark">D</span><span class="emo">${r.emo}</span>${r.text}</div>`;
  t.addEventListener("click", () => {
    burstFrom(t, 10);
    openModal({ i: i + 2, icon: r.emo, title: `#${i + 1} in Reasons I Love You Today`,
      meta: `<span class="match">Top 10</span><span>Trending in my heart</span>`, text: `<p style="font-size:1.25rem">${r.text}.</p>` });
  });
  $("#trackTop10").appendChild(t);
});

// row: memories
MEMORIES.forEach((m, i) => {
  const t = document.createElement("button");
  t.className = "tile";
  t.innerHTML = `
    <div class="thumb" style="background:${tint(i + 3)}"><span class="ph">📸</span><span class="n-mark">D</span></div>
    <div class="tile-info"><b>${m.caption}</b>Memory #${i + 1}</div>`;
  fillImage($(".thumb", t), m.img);
  t.addEventListener("click", () => openModal({ img: m.img, i: i + 3, icon: "📸", title: m.caption,
    meta: `<span class="match">A core memory</span>`, text: "" }));
  $("#trackMemories").appendChild(t);
});

// row: letters
LETTERS.forEach((l, i) => {
  const t = document.createElement("button");
  t.className = "tile letter-tile";
  t.innerHTML = `
    <div class="thumb"><span class="ph">${l.icon}</span><span class="n-mark">D</span><span class="label">${l.title}</span></div>
    <div class="tile-info"><b>${l.title}</b>Only on Druniflix</div>`;
  t.addEventListener("click", () => openModal({ i: i, icon: l.icon, title: l.title,
    meta: `<span class="match">Love Letter</span><span>Read time: forever</span>`, text: l.body }));
  $("#trackLetters").appendChild(t);
});

// hero buttons
$("#moreInfo").addEventListener("click", () => openModal({
  img: HERO_IMAGE, i: 0, icon: "💗", title: "One Month of Us",
  meta: `<span class="match">100% Match</span><span>2026</span><span class="rating">U/A 💗</span><span>1 Season</span>`,
  text: `<p>Starring <b>Drunika</b> as the love of his life, and <b>him</b> as the luckiest guy in the world.</p>
         <p><b>Genres:</b> Romantic · Cute · Chaotic · Feel-good</p>
         <p><b>This show is:</b> Heart-melting, Binge-worthy, Renewed forever</p>`,
  play: playMovie,
}));
$("#playMovie").addEventListener("click", playMovie);

/* ---------- modal ---------- */
const modal = $("#modal");
let modalPlay = null;
function openModal({ img, i = 0, icon = "💗", meta = "", title, text, play }) {
  const media = $("#modalMedia");
  media.innerHTML = `<span class="ph">${icon}</span>`;
  media.style.background = tint(i);
  fillImage(media, img);
  $("#modalMeta").innerHTML = meta;
  $("#modalTitle").textContent = title;
  $("#modalText").innerHTML = text;
  modalPlay = play || null;
  $("#modalPlay").hidden = !play;
  modal.hidden = false;
}
function closeModal() { modal.hidden = true; }
$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
$("#modalPlay").addEventListener("click", () => { closeModal(); modalPlay && modalPlay(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); if (!player.hidden) stopPlayer(); } });

/* ---------- player ---------- */
const player = $("#player");
const stage = $("#stage");
const subtitle = $("#subtitle");
let timers = [], onEnd = null;

function slideEl({ img, video, card, award, fx, i }) {
  const s = document.createElement("div");
  s.className = "slide" + (fx ? " fx-" + fx : "");
  s.style.background = tint(i || 0);
  if (card) s.innerHTML = `<div class="slide-card"><div class="ep">${card.ep}</div><h2>${card.title}</h2></div>`;
  else s.innerHTML = `<span class="ph">💗</span>`;
  if (video) {
    s.querySelector(".ph")?.remove();
    s.insertAdjacentHTML("afterbegin",
      `<video class="slide-vid blur" src="${video}" muted playsinline preload="auto"></video><video class="slide-vid main" src="${video}" muted playsinline preload="auto"></video>`);
  }
  if (award) {
    s.classList.add("has-award");
    s.insertAdjacentHTML("beforeend",
      `<div class="award award-${award.style}">${award.label ? `<small>${award.label}</small>` : ""}<h3>${award.title}</h3></div>`);
  }
  if (img) {
    imageExists(img).then((ok) => {
      if (!ok) return;
      s.insertAdjacentHTML("afterbegin",
        `<div class="slide-img blur" style="background-image:url('${img}')"></div><div class="slide-img fit" style="background-image:url('${img}')"></div>`);
      s.querySelector(".ph")?.remove();
    });
  }
  return s;
}

function runPlayer(title, slides, perSlide, end) {
  stopPlayer(true);
  $("#playerTitle").textContent = title;
  stage.innerHTML = "";
  const els = slides.map((sl) => { const e = slideEl(sl); stage.appendChild(e); return e; });
  player.hidden = false;
  onEnd = end;
  $("#skipIntro").classList.toggle("gone", !slides[0].card);
  const starts = [];
  let total = 0;
  slides.forEach((sl) => { starts.push(total); total += sl.ms || perSlide; });
  const bar = $("#barFill");
  bar.style.transition = "none"; bar.style.width = "0";
  requestAnimationFrame(() => { bar.style.transition = `width ${total}ms linear`; bar.style.width = "100%"; });

  const showSlide = (k) => {
    els.forEach((e, j) => {
      e.classList.toggle("on", j === k);
      e.querySelectorAll("video").forEach((v) => {
        if (j === k) {
          v.currentTime = 0;
          if (slides[k].sound && v.classList.contains("main")) { v.muted = false; duckSong(true); }
          v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
        } else v.pause();
      });
    });
    const sub = slides[k].sub;
    subtitle.innerHTML = sub ? `<span class="sub-in">${sub}</span>` : "";
    if (slides[k].fx) floatHearts(7);
    if (k > 0) $("#skipIntro").classList.add("gone");
    const a = slides[k].award;
    if (a && (a.style === "cute" || a.style === "grand")) {
      timers.push(setTimeout(() => burst(innerWidth / 2, innerHeight * 0.72, a.style === "grand" ? 36 : 20), 1600));
    }
  };
  slides.forEach((_, k) => timers.push(setTimeout(() => showSlide(k), starts[k])));
  timers.push(setTimeout(() => { const cb = onEnd; stopPlayer(); cb && cb(); }, total + 400));

  $("#skipIntro").onclick = () => {
    // jump straight to slide 1
    stopPlayer(true);
    runPlayer(title, slides.slice(1), perSlide, end);
  };
}
function stopPlayer(keepOpen) {
  timers.forEach(clearTimeout); timers = [];
  stage.querySelectorAll("video").forEach((v) => v.pause());
  duckSong(false);
  if (!keepOpen) { player.hidden = true; stage.innerHTML = ""; subtitle.innerHTML = ""; onEnd = null; }
}
$("#playerBack").addEventListener("click", () => stopPlayer());

// little hearts & sparkles drifting up over the slideshow
function floatHearts(n) {
  const glyphs = ["💗", "✨", "💕", "🤍", "💖"];
  for (let j = 0; j < n; j++) {
    const h = document.createElement("span");
    h.className = "float-up";
    h.textContent = glyphs[j % glyphs.length];
    h.style.left = 5 + Math.random() * 90 + "%";
    h.style.fontSize = 14 + Math.random() * 18 + "px";
    h.style.animationDelay = Math.random() * 1.8 + "s";
    h.style.setProperty("--sway", (Math.random() * 60 - 30) + "px");
    player.appendChild(h);
    setTimeout(() => h.remove(), 6500);
  }
}

function playMovie() {
  playMusic(false); // in case the song isn't on yet
  const slides = [{ card: { ep: "DRUNIFLIX PRESENTS", title: "One Month of Us" }, i: 0, ms: 3500 }];
  AWARDS.forEach((a, k) => slides.push({ img: a.img, award: a, i: k, ms: AWARD_SECONDS * 1000 }));
  slides.push({ card: { ep: "AND NOW", title: "The Most Stunning & Mesmerizing View of This World" }, i: 1, ms: 3500 });
  VIDEOS.forEach((v, k) => slides.push({ video: v.src, award: { style: "mesmer", label: v.label, title: v.title }, i: k, ms: v.secs * 1000 }));
  slides.push({ card: { ep: "AND NOW", title: "A Few More of My Favourites" }, i: 2, ms: 3000 });
  SLIDESHOW.forEach((p, k) => slides.push({ img: p.img, sub: p.sub, fx: SLIDE_EFFECTS[k % SLIDE_EFFECTS.length], i: k + 3, ms: SLIDE_SECONDS * 1000 }));
  slides.push({ card: { ep: "HAPPY 1 MONTH", title: "My Sweetiepie 💗" }, i: 0, ms: 3500 });
  runPlayer("One Month of Us", slides, 4500, () => { $("#still").hidden = false; });
}

function playAward(a, k) {
  playMusic(false);
  runPlayer(`🏆 ${a.title}`, [{ img: a.img, award: a, i: k, ms: AWARD_SECONDS * 1000 }], 0, null);
}

// fade the song out while a video plays with its own sound, and bring it back after
let ducked = false, duckIv = null;
function duckSong(on) {
  if (on === ducked) return;
  ducked = on;
  clearInterval(duckIv);
  if (on) {
    if (song.paused) { ducked = false; return; }
    duckIv = setInterval(() => { song.volume = Math.max(0, song.volume - 0.05); if (song.volume <= 0.01) { clearInterval(duckIv); song.pause(); } }, 40);
  } else if (songReady) {
    song.volume = 0; song.play().then(() => fadeIn(0.55, 1500)).catch(() => {});
  }
}

function playVideo(v, k) {
  runPlayer(`✨ ${v.title}`, [{ video: v.src, sound: true, award: { style: "mesmer", label: v.label, title: v.title }, i: k, ms: v.secs * 1000 + 300 }], 0, null);
}

// row: the most mesmerizing view (looping silent previews)
VIDEOS.forEach((v, k) => {
  const t = document.createElement("button");
  t.className = "award-tile video-tile";
  t.innerHTML = `<div class="poster"><video src="${v.src}" muted loop playsinline autoplay preload="auto"></video>
      <span class="n-mark">D</span><span class="trophy mesmer">✨ MESMERIZING</span><span class="play-ico">▶</span>
      <span class="aw-title">${v.title}</span></div>`;
  t.addEventListener("click", () => playVideo(v, k));
  $("#trackVideos").appendChild(t);
});

// row: award winners
AWARDS.forEach((a, k) => {
  const t = document.createElement("button");
  t.className = "award-tile";
  t.innerHTML = `<div class="poster"><span class="ph">🏆</span><span class="n-mark">D</span>
      <span class="trophy">🏆 WINNER</span><span class="aw-title">${a.title}</span></div>`;
  fillImage($(".poster", t), a.img);
  t.addEventListener("click", () => playAward(a, k));
  $("#trackAwards").appendChild(t);
});

// finale: her photos keep drifting by behind the message
(function finaleSlideshow() {
  const box = $("#finaleBg");
  const pics = [...AWARDS.map((a) => a.img), ...SLIDESHOW.map((p) => p.img)];
  pics.forEach((src) => { const d = document.createElement("div"); d.style.backgroundImage = `url('${src}')`; box.appendChild(d); });
  let k = 0;
  const layers = [...box.children];
  setInterval(() => {
    if ($("#finale").hidden) return;
    layers.forEach((l, j) => l.classList.toggle("on", j === k));
    k = (k + 1) % layers.length;
  }, 3500);
  layers[0] && layers[0].classList.add("on");
})();

/* ---------- are you still watching? ---------- */
const yesBtn = $("#yesBtn"), noBtn = $("#noBtn");
let noCount = 0;
function runAway(e) {
  e && e.preventDefault();
  noCount++;
  noBtn.textContent = NO_LINES[noCount % NO_LINES.length];
  noBtn.classList.add("runaway");
  const pad = 16, w = noBtn.offsetWidth, h = noBtn.offsetHeight;
  noBtn.style.left = pad + Math.random() * (innerWidth - w - pad * 2) + "px";
  noBtn.style.top = pad + Math.random() * (innerHeight - h - pad * 2) + "px";
  yesBtn.style.transform = `scale(${Math.min(1 + noCount * 0.1, 1.7)})`;
}
noBtn.addEventListener("mouseenter", runAway);
noBtn.addEventListener("touchstart", runAway, { passive: false });
noBtn.addEventListener("click", runAway);

yesBtn.addEventListener("click", () => {
  burstFrom(yesBtn, 40);
  setTimeout(() => {
    $("#still").hidden = true;
    $("#finale").hidden = false;
    burst(innerWidth / 2, innerHeight / 2.5, 50);
    setTimeout(() => burst(innerWidth / 3, innerHeight / 3, 30), 600);
    setTimeout(() => burst(innerWidth * 0.66, innerHeight / 3, 30), 1100);
  }, 500);
});
$("#finale").addEventListener("click", (e) => { if (!e.target.closest("button")) burst(e.clientX, e.clientY, 14); });
$("#backHome").addEventListener("click", () => {
  $("#finale").hidden = true;
  noBtn.classList.remove("runaway"); noBtn.style.left = noBtn.style.top = ""; noBtn.textContent = "Back";
  yesBtn.style.transform = ""; noCount = 0;
});

/* ---------- little runner that chases the cursor / finger ---------- */
(function runner() {
  const el = $("#runner");
  const art = $("#runnerArt");
  let W = 64, H = 84;
  let x = 30, y = innerHeight - H - 30;     // current position (top-left)
  let tx = x, ty = y;                       // target
  let vx = 0, vy = 0;
  let running = false, idleSince = performance.now(), lastLove = 0;
  let gifRun = null, gifIdle = null;

  // swap in GIFs if they exist
  const firstExisting = async (list) => { for (const f of list) if (await imageExists(f)) return f; return null; };
  firstExisting(RUNNER_FILES).then(async (run) => {
    if (!run) return;
    gifRun = run;
    gifIdle = await firstExisting(RUNNER_IDLE_FILES);
    art.innerHTML = `<img src="${run}" alt="">`;
    const img = art.querySelector("img");
    img.onload = () => {
      // size the runner box to the GIF's shape
      H = RUNNER_HEIGHT; W = Math.round(H * (img.naturalWidth / img.naturalHeight || 1));
      el.style.width = W + "px"; el.style.height = H + "px";
      img.onload = null;
    };
    el.classList.add("gif");
    setArt();
  });
  function setArt() {
    if (!gifRun) return;
    const want = running || !gifIdle ? gifRun : gifIdle;
    const img = art.querySelector("img");
    if (img && !img.src.endsWith(want)) img.src = want;
  }

  // keep a little distance so it runs up *next to* the pointer, not under it
  function aim(px, py) {
    const side = px > x + W / 2 ? -1 : 1;
    tx = px - W / 2 + side * 46;
    ty = py - H + 30;
  }
  addEventListener("pointermove", (e) => aim(e.clientX, e.clientY), { passive: true });
  addEventListener("pointerdown", (e) => {
    aim(e.clientX, e.clientY);
    // tap near him → he jumps with a heart
    const dx = e.clientX - (x + W / 2), dy = e.clientY - (y + H / 2);
    if (Math.hypot(dx, dy) < 70) {
      el.classList.remove("jump", "love"); void el.offsetWidth; el.classList.add("jump", "love");
    }
  }, { passive: true });
  addEventListener("resize", () => { tx = Math.min(tx, innerWidth - W); ty = Math.min(ty, innerHeight - H); });

  function tick(now) {
    tx = Math.max(0, Math.min(innerWidth - W, tx));
    ty = Math.max(0, Math.min(innerHeight - H, ty));
    const dx = tx - x, dy = ty - y;
    const dist = Math.hypot(dx, dy);
    // springy chase with a top speed — excited but not teleporting
    vx = vx * 0.82 + dx * 0.018;
    vy = vy * 0.82 + dy * 0.018;
    const sp = Math.hypot(vx, vy), max = 11;
    if (sp > max) { vx *= max / sp; vy *= max / sp; }
    x += vx; y += vy;

    const nowRunning = dist > 6 && sp > 0.6;
    if (nowRunning !== running) {
      running = nowRunning;
      el.classList.toggle("running", running);
      if (!running) idleSince = now;
      setArt();
    }
    if (Math.abs(vx) > 0.4) {
      const facesLeft = gifRun ? RUNNER_FACES === "left" : false;
      el.classList.toggle("left", facesLeft ? vx > 0 : vx < 0);
    }
    // happy heart when he catches up and waits
    if (!running && now - idleSince > 900 && now - lastLove > 3200) {
      lastLove = now;
      el.classList.remove("love"); void el.offsetWidth; el.classList.add("love");
    }
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  setTimeout(() => el.classList.add("ready"), 300);
})();
