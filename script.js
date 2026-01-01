/* =========================
   KATA RANDOM SAAT KLIK
========================= */
const randomTexts = [
  "hehe 😆",
  "ih lucuuu",
  "random banget sii kamuu",
  "senyum dulu dongg",
  "kok imut sii",
  "haiii cayanggg",
  "💗💙💗"
];

document.addEventListener("click", function (e) {
  const text = document.createElement("span");
  text.innerText = randomTexts[Math.floor(Math.random() * randomTexts.length)];

  text.style.position = "fixed";
  text.style.left = e.clientX + "px";
  text.style.top = e.clientY + "px";
  text.style.color = Math.random() > 0.5 ? "#ff6fae" : "#6fa8ff";
  text.style.fontSize = "14px";
  text.style.fontFamily = "Fredoka, sans-serif";
  text.style.pointerEvents = "none";
  text.style.animation = "pop 1s ease forwards";

  document.body.appendChild(text);

  setTimeout(() => {
    text.remove();
  }, 1000);
});

/* =========================
   TOMBOL NGAMBEEK
========================= */
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

  // NGAMBEEK cuma buat DESKTOP
  if (window.matchMedia("(hover: hover)").matches) {
    btn.addEventListener("mouseenter", () => {
      const x = Math.random() * 30 - 15;
      const y = Math.random() * 30 - 15;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0,0)";
    });
  }

});


/* =========================
   CONFETTI IMUT
========================= */
function createConfetti(amount = 30) {
  for (let i = 0; i < amount; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.borderRadius = "50%";
    confetti.style.background =
      Math.random() > 0.5 ? "#ff9ecf" : "#9ecbff";
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-10px";
    confetti.style.opacity = "0.9";
    confetti.style.animation = "fall 2.5s linear forwards";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 2500);
  }
}


window.addEventListener("load", () => {
  createConfetti(80);
});

/* CURSOR HEART */
let lastHeart = 0;

document.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastHeart < 60) return;
  lastHeart = now;

  const heart = document.createElement("div");
  heart.innerText = Math.random() > 0.5 ? "💗" : "💙";
  heart.style.position = "fixed";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  heart.style.pointerEvents = "none";
  heart.style.fontSize = "12px";
  heart.style.animation = "pop 0.8s ease forwards";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 800);
});


/* THEME TOGGLE */
const toggle = document.getElementById("themeToggle");

if (toggle) {
  toggle.addEventListener("change", () => {
    document.body.style.background = toggle.checked
      ? "linear-gradient(135deg, #dbe9ff, #ffd6e8)"
      : "linear-gradient(135deg, #ffd6e8, #dbe9ff)";
  });
}


/* CAKE INTERACTION */
const lightBtn = document.getElementById("lightBtn");
const candle = document.getElementById("candle");
const cakeText = document.getElementById("cakeText");

if (lightBtn && candle && cakeText) {
  let lit = false;

  lightBtn.addEventListener("click", () => {
    if (!lit) {
      const flame = document.createElement("div");
      flame.className = "flame";
      candle.appendChild(flame);

      cakeText.innerText = "doanya disimpen ya 🤫";
      createConfetti(60);
      lit = true;
    } else {
      candle.innerHTML = "";
      cakeText.innerText = "tiup lagi juga gapapa 😆";
      lit = false;
    }
  });
}


function typeText(element, speed = 40) {
  const text = element.textContent; // use textContent to preserve whitespace
  element.textContent = "";
  let i = 0;

  const typing = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(typing);
  }, speed);
}

document.querySelectorAll(".card p").forEach((p, i) => {
  setTimeout(() => typeText(p), i * 400);
});

const bgm = document.getElementById("bgm");
let playing = false;

const soundBtn = document.querySelector('.sound-btn');

function updateSoundButton() {
  if (!soundBtn) return;
  soundBtn.textContent = playing ? '🔊' : '🔇';
  soundBtn.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
}

function toggleSound() {
  if (!bgm) return;
  if (!playing) {
    const p = bgm.play();
    if (p && p.then) p.catch(() => {}); // ignore play promise rejection
    playing = true;
  } else {
    bgm.pause();
    playing = false;
  }
  updateSoundButton();
}

// Initialize button state on load
updateSoundButton();
const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".next");
let currentPage = 0;

nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    pages[currentPage].classList.remove("active");
    pages[currentPage].classList.add("prev");

    currentPage++;

    if (pages[currentPage]) {
      pages[currentPage].classList.add("active");
    }
  });
});
// =====================
// GALLERY ZOOM
// =====================
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".img-modal .close");

document.querySelectorAll(".gallery-img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});


/* =========================
   BACKGROUND PARTICLES
   Lightweight canvas particles, subtle and performant
========================= */
(function () {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;
  let particles = [];
  const colors = ['#ffd6e8', '#ff9ecf', '#9ecbff', '#ffe4f1'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = Math.floor(window.innerWidth * dpr);
    h = canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
  }

  function createParticles(count) {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.6 + Math.random() * 3.2,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        alpha: 0.5 + Math.random() * 0.6,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  let last = 0;
  function loop(ts) {
    const delta = ts - last;
    last = ts;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.globalCompositeOperation = 'lighter';
    for (let p of particles) {
      p.x += p.vx * (delta * 0.06);
      p.y += p.vy * (delta * 0.06);

      if (p.x < -30) p.x = window.innerWidth + 30;
      if (p.x > window.innerWidth + 30) p.x = -30;
      if (p.y < -30) p.y = window.innerHeight + 30;
      if (p.y > window.innerHeight + 30) p.y = -30;

      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 14;
      ctx.shadowColor = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(loop);
  }

  function init() {
    resize();
    const base = Math.max(18, Math.floor(window.innerWidth / 60));
    const count = window.matchMedia('(max-width: 600px)').matches ? Math.floor(base * 0.6) : base;
    createParticles(count);
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => {
    // debounce simple
    clearTimeout(window._particleResize);
    window._particleResize = setTimeout(() => {
      resize();
      const base = Math.max(18, Math.floor(window.innerWidth / 60));
      const count = window.matchMedia('(max-width: 600px)').matches ? Math.floor(base * 0.6) : base;
      createParticles(count);
    }, 120);
  });

  // Respect reduced motion
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mq && mq.matches) return;

  init();
})();
