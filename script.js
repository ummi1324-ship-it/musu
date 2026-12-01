// ================================================================
// PERSONALIZATION SETTINGS — edit these values for your best friend
// ================================================================
const FRIEND_NAME = "Bestie";
const SECRET_PASSWORD = "bestie"; // Change this before sharing the website
const SECRET_MESSAGE = "Surprise! No matter how busy life gets, you'll always have a special place in my heart. Thank you for being you. ♡";

// Personalize the name everywhere.
document.querySelectorAll(".friend-name").forEach(el => el.textContent = FRIEND_NAME);
document.querySelector("#heroName").textContent = FRIEND_NAME;
document.title = `For ${FRIEND_NAME} — Happy Birthday ♡`;

// ---------------- Birthday countdown ----------------
const dateInput = document.querySelector("#birthdayDate");
const storedDate = localStorage.getItem("bestieBirthdayDate");
if (storedDate) dateInput.value = storedDate;
dateInput.addEventListener("change", () => {
  localStorage.setItem("bestieBirthdayDate", dateInput.value);
  updateCountdown();
});
function updateCountdown() {
  const output = document.querySelector("#countdownStatus");
  if (!dateInput.value) {
    ["days","hours","minutes","seconds"].forEach(id => document.getElementById(id).textContent = "—");
    output.textContent = "Choose a date to begin the countdown 💗";
    return;
  }
  const now = new Date();
  const [year, month, day] = dateInput.value.split("-").map(Number);
  let target = new Date(year, month - 1, day, 0, 0, 0);
  // If this year's date has passed, count toward the next birthday.
  if (target < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
    target = new Date(now.getFullYear() + 1, month - 1, day, 0, 0, 0);
  }
  const diff = target - now;
  if (diff <= 0 || (target.toDateString() === now.toDateString())) {
    document.querySelector("#countdown").innerHTML = '<div class="birthday-today">🎉 IT’S YOUR DAY! 🎉</div>';
    output.textContent = "Today is all about you!";
    return;
  }
  const vals = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff % 86400000 / 3600000),
    minutes: Math.floor(diff % 3600000 / 60000),
    seconds: Math.floor(diff % 60000 / 1000)
  };
  Object.entries(vals).forEach(([id, val]) => document.getElementById(id).textContent = String(val).padStart(2,"0"));
  output.textContent = `Counting down to ${target.toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"})} 💗`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ---------------- Photo gallery + local uploads ----------------
const photoModal = new bootstrap.Modal(document.querySelector("#photoModal"));
function wirePhotoTile(tile) {
  tile.addEventListener("click", () => {
    document.querySelector("#modalPhoto").src = tile.dataset.src || tile.querySelector("img").src;
    document.querySelector("#modalCaption").textContent = tile.dataset.caption || "A favourite memory ♡";
    photoModal.show();
  });
}
document.querySelectorAll(".photo-tile").forEach(wirePhotoTile);
document.querySelector("#photoUpload").addEventListener("change", event => {
  const files = [...event.target.files].filter(f => f.type.startsWith("image/"));
  const grid = document.querySelector("#photoGrid");
  files.forEach(file => {
    const url = URL.createObjectURL(file);
    const col = document.createElement("div");
    col.className = "col-6 col-lg-4";
    const button = document.createElement("button");
    button.className = "photo-tile";
    button.dataset.src = url;
    button.dataset.caption = file.name;
    const img = document.createElement("img");
    img.src = url; img.alt = "Uploaded friendship memory";
    const label = document.createElement("span"); label.textContent = "Your memory ♡";
    button.append(img,label); col.append(button); grid.append(col); wirePhotoTile(button);
  });
  event.target.value = "";
});

// ---------------- 3D cake: tap to blow out candles ----------------
const cake = document.querySelector("#cake3d");
function blowCandles() {
  if (cake.classList.contains("blown")) return;
  cake.classList.add("blown");
  document.querySelector("#cakeMessage").textContent = "Wish made! May it come true. ✨💗";
  document.querySelector("#relightCake").hidden = false;
  launchFireworks(90);
}
cake.addEventListener("click", blowCandles);
cake.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blowCandles(); } });
document.querySelector("#relightCake").addEventListener("click", () => {
  cake.classList.remove("blown");
  document.querySelector("#cakeMessage").textContent = "Candles are glowing again. Make another wish 💗";
  document.querySelector("#relightCake").hidden = true;
});

// ---------------- Reveal reasons ----------------
document.querySelectorAll(".reason-card").forEach(card => {
  const original = card.querySelector("b").textContent;
  card.addEventListener("click", () => {
    const open = card.classList.toggle("open");
    card.querySelector("b").textContent = open ? card.dataset.message : original;
    card.querySelector("small").textContent = open ? "A little truth ♡" : "Open note ↗";
  });
});

// ---------------- Birthday letter ----------------
document.querySelector("#letterToggle").addEventListener("click", () => {
  const letter = document.querySelector("#birthdayLetter");
  const open = letter.classList.toggle("open");
  document.querySelector("#letterToggle").textContent = open ? "Fold the letter" : "Open your letter";
});

// ---------------- Friendship quiz ----------------
// Replace the questions and answers with real memories between you two.
const quizQuestions = [
  {q:"What makes an ordinary day feel special?", options:["A random conversation","A perfect outfit","A fancy restaurant"], answer:0, fact:"The best memories can start with the simplest conversation."},
  {q:"What is the most important part of a strong friendship?", options:["Always agreeing","Showing up for each other","Taking perfect photos"], answer:1, fact:"Real friendship means supporting each other, even when life gets difficult."},
  {q:"What should we collect more of this year?", options:["Unforgettable memories","Unread messages"," excuses to cancel"], answer:0, fact:"Here's to many more memories together!"}
];
let quizIndex = 0, quizScore = 0, quizLocked = false, quizFinished = false;
const qEl = document.querySelector("#quizQuestion"), optionsEl = document.querySelector("#quizOptions");
const nextBtn = document.querySelector("#quizNext");
function renderQuestion() {
  const q = quizQuestions[quizIndex]; quizLocked = false; quizFinished = false;
  document.querySelector("#quizCounter").textContent = `QUESTION ${quizIndex+1} OF ${quizQuestions.length}`;
  document.querySelector("#quizProgress").style.width = `${quizIndex/quizQuestions.length*100}%`;
  qEl.textContent = q.q; optionsEl.innerHTML = ""; nextBtn.disabled = true; nextBtn.textContent = "Next →";
  document.querySelector("#quizFeedback").textContent = "";
  q.options.forEach((option, i) => {
    const btn = document.createElement("button"); btn.className = "quiz-option"; btn.textContent = option;
    btn.addEventListener("click", () => chooseAnswer(i, btn)); optionsEl.append(btn);
  });
}
function chooseAnswer(index, button) {
  if (quizLocked) return; quizLocked = true;
  const q = quizQuestions[quizIndex], all = [...optionsEl.children];
  all.forEach((b,i) => { b.disabled = true; if(i===q.answer)b.classList.add("correct"); });
  if(index===q.answer) { quizScore++; document.querySelector("#quizFeedback").textContent = "You got it! ♡ " + q.fact; }
  else { button.classList.add("wrong"); document.querySelector("#quizFeedback").textContent = "A sweet thought: " + q.fact; }
  nextBtn.disabled = false;
  nextBtn.textContent = quizIndex === quizQuestions.length-1 ? "See result ♡" : "Next →";
}
nextBtn.addEventListener("click", () => {
  if (quizFinished) { quizIndex = 0; quizScore = 0; renderQuestion(); return; }
  if (!quizLocked) return;
  if (quizIndex < quizQuestions.length-1) { quizIndex++; renderQuestion(); }
  else {
    quizFinished = true;
    document.querySelector("#quizProgress").style.width = "100%";
    qEl.textContent = `You scored ${quizScore} out of ${quizQuestions.length}!`;
    optionsEl.innerHTML = `<p class="muted">No matter the score, you're always a bestie in our book. 💗</p>`;
    document.querySelector("#quizFeedback").textContent = "Friendship level: priceless.";
    nextBtn.textContent = "Play again"; nextBtn.disabled = false;
  }
});
renderQuestion();

// ---------------- Virtual gift boxes ----------------
document.querySelectorAll(".gift-box").forEach(box => box.addEventListener("click", () => {
  if (box.classList.contains("opened")) return;
  box.classList.add("opened"); box.querySelector("span").textContent = "💖";
  const reveal = document.querySelector("#giftReveal");
  reveal.hidden = false; reveal.textContent = box.dataset.gift; launchFireworks(55);
}));
document.querySelector("#resetGifts").addEventListener("click", () => {
  document.querySelectorAll(".gift-box").forEach((box,i) => {box.classList.remove("opened");box.querySelector("span").textContent=["🎁","🎀","💝"][i];});
  document.querySelector("#giftReveal").hidden = true;
});

// ---------------- Password-protected surprise ----------------
// Front-end password checks are playful only. Do not put real secrets here.
document.querySelector("#secretForm").addEventListener("submit", event => {
  event.preventDefault();
  const entered = document.querySelector("#secretPassword").value;
  const feedback = document.querySelector("#secretFeedback");
  if (entered.toLowerCase() === SECRET_PASSWORD.toLowerCase()) {
    document.querySelector("#secretMessage").textContent = SECRET_MESSAGE;
    document.querySelector("#secretMessage").hidden = false;
    feedback.textContent = "Unlocked! This message is just for you. ♡";
    feedback.style.color = "#ffb6c9";
    launchFireworks(70);
  } else {
    feedback.textContent = "Not quite! Try the special password again.";
    feedback.style.color = "#ff9aa8";
  }
});

// ---------------- Birthday wishes wall with localStorage ----------------
const WISH_KEY = "bestieBirthdayWishes";
function getWishes(){ try{return JSON.parse(localStorage.getItem(WISH_KEY)||"[]");}catch{return [];} }
function renderWishes(){
  const wall = document.querySelector("#wishesWall"); wall.innerHTML = "";
  getWishes().slice().reverse().forEach(wish => {
    const note = document.createElement("article"); note.className = "wish-note";
    note.style.setProperty("--tilt", `${(Math.random()*2-1).toFixed(1)}deg`);
    const p = document.createElement("p"); p.textContent = wish.message;
    const strong = document.createElement("strong"); strong.textContent = `♡ ${wish.name}`;
    const small = document.createElement("small"); small.textContent = wish.date;
    note.append(p,strong,small); wall.append(note);
  });
  if (!wall.children.length) wall.innerHTML = '<p class="muted text-center">Your first birthday wish can go here. Be the first to leave some love! ♡</p>';
}
document.querySelector("#wishForm").addEventListener("submit", event => {
  event.preventDefault();
  const message = document.querySelector("#wishText").value.trim();
  const name = document.querySelector("#wishName").value.trim() || "A friend";
  if(!message) return;
  const wishes = getWishes(); wishes.push({name,message,date:new Date().toLocaleDateString()});
  localStorage.setItem(WISH_KEY, JSON.stringify(wishes));
  document.querySelector("#wishText").value = ""; renderWishes();
});
renderWishes();

// ---------------- Birthday message generator (template-based) ----------------
const messageTemplates = {
  sweet: name => `Happy birthday, ${name}! I hope your day is filled with soft moments, genuine smiles, and all the love you give to everyone around you. You deserve the sweetest things in life. ♡`,
  funny: name => `Happy birthday, ${name}! You're not getting older, you're becoming a limited edition. Thanks for being my favourite source of chaos, laughter, and questionable decisions. Stay iconic! 🎂`,
  emotional: name => `${name}, I hope you never doubt how deeply appreciated you are. Your friendship has added warmth to so many ordinary days. May this year be gentle with your heart and generous with your dreams. Happy birthday. ♡`,
  short: name => `Happy birthday, ${name}! Keep glowing, keep smiling, and never forget how loved you are. 🌷`
};
document.querySelector("#generateWish").addEventListener("click", () => {
  const tone = document.querySelector("#wishTone").value;
  document.querySelector("#generatedWish").textContent = messageTemplates[tone](FRIEND_NAME);
  document.querySelector("#copyWish").disabled = false;
});
document.querySelector("#copyWish").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(document.querySelector("#generatedWish").textContent); document.querySelector("#copyWish").textContent="Copied! ♡"; }
  catch { document.querySelector("#copyWish").textContent="Select and copy the message"; }
});

// ---------------- Interactive card ----------------
document.querySelector("#birthdayCard").addEventListener("click", event => {
  const card = event.currentTarget, open = card.classList.toggle("open");
  card.setAttribute("aria-expanded", String(open));
});

// ---------------- Music toggle ----------------
const audio = document.querySelector("#birthdayAudio"), musicBtn = document.querySelector("#musicToggle");
musicBtn.addEventListener("click", async () => {
  if(audio.paused) {
    try { await audio.play(); musicBtn.textContent="Ⅱ Pause"; }
    catch { alert("Add your licensed MP3 as assets/birthday-song.mp3 to enable music."); }
  } else { audio.pause(); musicBtn.textContent="♫ Music"; }
});

// ---------------- Fireworks canvas ----------------
const canvas = document.querySelector("#fireworksCanvas"), ctx = canvas.getContext("2d");
let particles = [], raf = null, canvasW = 0, canvasH = 0;
function sizeCanvas(){ const rect=canvas.getBoundingClientRect(); const dpr=Math.min(devicePixelRatio||1,2); canvas.width=rect.width*dpr; canvas.height=rect.height*dpr; canvasW=rect.width; canvasH=rect.height; ctx.setTransform(dpr,0,0,dpr,0,0); }
sizeCanvas(); addEventListener("resize",sizeCanvas);
function burst(x,y,count=55){
  const hue=Math.random()*360;
  for(let i=0;i<count;i++){const angle=Math.PI*2*i/count, speed=1.2+Math.random()*4.2;particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:55+Math.random()*35,max:90,hue,size:1.5+Math.random()*2.5});}
}
function animateFireworks(){
  ctx.clearRect(0,0,canvasW,canvasH);
  particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life--;ctx.beginPath();ctx.fillStyle=`hsla(${p.hue},85%,75%,${Math.max(0,p.life/p.max)})`;ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});
  particles=particles.filter(p=>p.life>0);
  if(particles.length) raf=requestAnimationFrame(animateFireworks); else {ctx.clearRect(0,0,canvasW,canvasH);raf=null;}
}
function launchFireworks(count=70){
  const rect=canvas.getBoundingClientRect();
  for(let i=0;i<3;i++) setTimeout(()=>{burst(Math.random()*rect.width,Math.random()*rect.height*.65+30,count);if(!raf)animateFireworks();},i*230);
}
document.querySelector("#fireworksButton").addEventListener("click",()=>launchFireworks(75));
document.querySelector("#finalFireworks").addEventListener("click",()=>launchFireworks(100));
