// 💌 Милое письмо для Бекзата от Айкосика

const $ = (s) => document.querySelector(s);
const rand = (a, b) => Math.random() * (b - a) + a;

/* ---------- сердечки летят вверх на фоне ---------- */
const bg = $('#bg-hearts');
function floatHeart() {
  const h = document.createElement('span');
  h.className = 'float-heart' + (Math.random() < 0.45 ? ' pink' : '');
  h.textContent = Math.random() < 0.8 ? '❤' : '✦';
  h.style.left = rand(0, 100) + 'vw';
  h.style.fontSize = rand(12, 30) + 'px';
  h.style.animationDuration = rand(7, 13) + 's';
  h.style.setProperty('--sway', rand(-60, 60) + 'px');
  h.style.setProperty('--rot', rand(-40, 40) + 'deg');
  h.addEventListener('animationend', () => h.remove());
  bg.appendChild(h);
}
setInterval(() => { if (bg.childElementCount < 40) floatHeart(); }, 450);
for (let i = 0; i < 8; i++) setTimeout(floatHeart, i * 150);

/* ---------- сердечки по нажатию ---------- */
addEventListener('pointerdown', (e) => {
  for (let i = 0; i < 5; i++) {
    const h = document.createElement('span');
    h.className = 'pop-heart';
    h.textContent = '❤';
    h.style.left = e.clientX + 'px';
    h.style.top = e.clientY + 'px';
    h.style.fontSize = rand(12, 22) + 'px';
    h.style.setProperty('--dx', rand(-50, 50) + 'px');
    h.style.animationDelay = i * 0.05 + 's';
    h.addEventListener('animationend', () => h.remove());
    document.body.appendChild(h);
  }
});

/* ---------- конфетти-сердечки ---------- */
const cv = $('#fx');
const ctx = cv.getContext('2d');
const HEART = new Path2D('M12 21C12 21 4.5 16.4 2 11.7C0.3 8.4 2.1 4 6.1 4C8.4 4 10 5.4 12 7.6C14 5.4 15.6 4 17.9 4C21.9 4 23.7 8.4 22 11.7C19.5 16.4 12 21 12 21Z');
const COLORS = ['#ff7aa2', '#e8507f', '#ffc4d6', '#ffffff', '#f7b267', '#ff9ab7'];
let W, H, parts = [];

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize);
resize();

function confetti(x, y, n = 70) {
  for (let i = 0; i < n; i++) {
    const a = rand(-Math.PI, 0) + rand(-0.4, 0.4);
    const sp = rand(4, 11);
    parts.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      rot: rand(0, 6.28),
      vr: rand(-0.15, 0.15),
      size: rand(10, 20),
      color: COLORS[i % COLORS.length],
      life: 1
    });
  }
}

(function loop() {
  ctx.clearRect(0, 0, W, H);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.x += p.vx; p.y += p.vy;
    p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.18;
    p.rot += p.vr;
    p.life -= 0.006;
    if (p.life <= 0 || p.y > H + 40) { parts.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life * 1.5);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(p.size / 24, p.size / 24);
    ctx.translate(-12, -12);
    ctx.fillStyle = p.color;
    ctx.fill(HEART);
    ctx.restore();
  }
  requestAnimationFrame(loop);
})();

/* ---------- открываем письмо ---------- */
const envelope = $('#envelope');
const scene = $('#scene');
const overlay = $('#overlay');
let opened = false;

function openLetter() {
  if (opened) return;
  opened = true;
  envelope.classList.add('open');
  $('#tapText').style.opacity = 0;

  const r = envelope.getBoundingClientRect();
  setTimeout(() => confetti(r.left + r.width / 2, r.top + r.height / 3, 60), 500);

  setTimeout(() => {
    scene.classList.add('hide');
    overlay.classList.add('show');
  }, 1700);

  setTimeout(() => {
    confetti(W * 0.2, H * 0.9, 50);
    confetti(W * 0.8, H * 0.9, 50);
  }, 2300);
  setTimeout(() => confetti(W / 2, H * 0.95, 80), 4400);
}

envelope.addEventListener('click', openLetter);
envelope.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') openLetter(); });

/* ---------- ещё раз ---------- */
$('#again').addEventListener('click', () => {
  overlay.classList.remove('show');
  scene.classList.remove('hide');
  envelope.classList.remove('open');
  $('#tapText').style.opacity = 1;
  opened = false;
});
