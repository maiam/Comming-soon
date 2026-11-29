import "./style.css";

// Data provisória: fim do ano corrente. Sempre aponta para a meia-noite que encerra 31/12
// (00:00 de 1º de janeiro). Trocar esta função quando a data real for definida.
function getTargetDate(now) {
  return new Date(now.getFullYear() + 1, 0, 1);
}

const countdownEl = document.querySelector("[data-countdown]");
const pad = (n) => String(n).padStart(2, "0");

// Atualiza o texto do contador a cada segundo, com tempo restante sem valores negativos.
function updateCountdown() {
  const now = new Date();
  const remaining = Math.max(0, getTargetDate(now) - now);

  const days = Math.floor(remaining / 1000 / 60 / 60 / 24);
  const hours = Math.floor((remaining / 1000 / 60 / 60) % 24);
  const minutes = Math.floor((remaining / 1000 / 60) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);

  countdownEl.textContent = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;

  setTimeout(() => {
    updateCountdown();
  }, 1000);
}

updateCountdown();

// Efeito de cursor: pontos dourados deixados onde o mouse passou.
// Só com mouse de precisão (em toque, o navegador emite eventos de mouse de
// compatibilidade). Com prefers-reduced-motion, o rastro é desligado.
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lastTrailAt = 0;
document.addEventListener("mousemove", (event) => {
  if (!finePointer || reduceMotion) return;

  // Intervalo mínimo de 45 ms entre pontos: no máximo ~22 por segundo.
  const now = Date.now();
  if (now - lastTrailAt < 45) return;
  lastTrailAt = now;

  const dot = document.createElement("div");
  dot.className = "trail-dot";
  dot.style.left = event.clientX + "px";
  dot.style.top = event.clientY + "px";
  dot.addEventListener("animationend", () => dot.remove());
  document.body.appendChild(dot);
});

// Estrelas sobre a imagem. Posições em fração da imagem (0–1), então acompanham o
// redimensionamento. Piscam sempre; perto do mouse acendem e se afastam um pouco.
// Só com mouse de precisão há reação ao mouse. Com reduced-motion, desenha uma vez.
const heroEl = document.querySelector(".hero");
const sparkleCanvas = document.querySelector(".sparkles");
const sctx = sparkleCanvas.getContext("2d");
const REACT_RADIUS = 120;
const STAR_COUNT = 28;
// Caixa da pílula em fração da imagem, medida do elemento (muda entre horizontal e vertical).
// Não colocar estrelas ali, para não ficar atrás do rótulo.
const pillEl = document.querySelector(".hero-pill");
function measurePillBox() {
  const h = heroEl.getBoundingClientRect();
  const p = pillEl.getBoundingClientRect();
  return {
    x0: (p.left - h.left) / h.width,
    x1: (p.right - h.left) / h.width,
    y0: (p.top - h.top) / h.height,
    y1: (p.bottom - h.top) / h.height,
  };
}
const PILL_BOX = measurePillBox();

const stars = [];
while (stars.length < STAR_COUNT) {
  const x = 0.03 + Math.random() * 0.94;
  const y = 0.03 + Math.random() * 0.94;
  const inPill = x > PILL_BOX.x0 && x < PILL_BOX.x1 && y > PILL_BOX.y0 && y < PILL_BOX.y1;
  if (inPill) continue;
  stars.push({
    x,
    y,
    size: 1.5 + Math.random() * 2.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.8 + Math.random() * 1.4,
  });
}

let heroW = 0;
let heroH = 0;
let pointer = null; // posição do mouse dentro da imagem, ou null

function resizeSparkles() {
  const rect = heroEl.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  heroW = rect.width;
  heroH = rect.height;
  sparkleCanvas.width = Math.round(heroW * dpr);
  sparkleCanvas.height = Math.round(heroH * dpr);
  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawStar(x, y, size, alpha) {
  sctx.globalAlpha = 0.35 + alpha * 0.65;
  const glow = sctx.createRadialGradient(x, y, 0, x, y, size * 3);
  glow.addColorStop(0, "rgba(255, 220, 140, 0.9)");
  glow.addColorStop(1, "rgba(255, 200, 100, 0)");
  sctx.fillStyle = glow;
  sctx.beginPath();
  sctx.arc(x, y, size * 3, 0, Math.PI * 2);
  sctx.fill();

  sctx.strokeStyle = "#fff6d6";
  sctx.lineWidth = 1;
  sctx.beginPath();
  sctx.moveTo(x - size * 2, y);
  sctx.lineTo(x + size * 2, y);
  sctx.moveTo(x, y - size * 2);
  sctx.lineTo(x, y + size * 2);
  sctx.stroke();
  sctx.globalAlpha = 1;
}

function drawSparkles(seconds) {
  sctx.clearRect(0, 0, heroW, heroH);
  for (const s of stars) {
    let x = s.x * heroW;
    let y = s.y * heroH;
    let alpha = 0.5 + 0.5 * Math.sin(seconds * s.speed + s.phase);

    if (pointer) {
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d < REACT_RADIUS) {
        const k = 1 - d / REACT_RADIUS;
        alpha = Math.min(1, alpha + k);
        if (d > 0) {
          x += (dx / d) * k * 14;
          y += (dy / d) * k * 14;
        }
      }
    }
    drawStar(x, y, s.size * (0.6 + alpha * 0.6), alpha);
  }
}

// Paralaxe leve: a camada de estrelas anda mais devagar que a imagem ao rolar.
let scrollY = window.scrollY;
window.addEventListener("scroll", () => {
  scrollY = window.scrollY;
}, { passive: true });

function sparkleFrame(time) {
  drawSparkles(time / 1000);
  sparkleCanvas.style.transform = `translate3d(0, ${scrollY * 0.1}px, 0)`;
  requestAnimationFrame(sparkleFrame);
}

// Redimensionar o canvas limpa o desenho; com reduced-motion, redesenha a imagem estática.
function onSparkleResize() {
  resizeSparkles();
  if (reduceMotion) drawSparkles(0);
}

onSparkleResize();
new ResizeObserver(onSparkleResize).observe(heroEl);

if (!reduceMotion) {
  requestAnimationFrame(sparkleFrame);
}

if (finePointer) {
  window.addEventListener("mousemove", (event) => {
    const rect = heroEl.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
    pointer = inside ? { x, y } : null;
  });
  window.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) pointer = null;
  });
}

// Toque: sem mouse, o dedo na imagem faz o mesmo que o cursor nas estrelas.
// A reação some 0,7 s depois de soltar o dedo.
let touchReleaseTimer = null;
function setPointerFromTouch(touch) {
  const rect = heroEl.getBoundingClientRect();
  pointer = { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
}
// targetTouches: só os dedos que começaram sobre a imagem, não todos na tela.
heroEl.addEventListener("touchstart", (event) => {
  clearTimeout(touchReleaseTimer);
  if (event.targetTouches[0]) setPointerFromTouch(event.targetTouches[0]);
}, { passive: true });
heroEl.addEventListener("touchmove", (event) => {
  if (event.targetTouches[0]) setPointerFromTouch(event.targetTouches[0]);
}, { passive: true });
// touchcancel (gesto do sistema, zoom ou rolagem nativa) também solta a reação.
function releaseTouchPointer() {
  clearTimeout(touchReleaseTimer);
  touchReleaseTimer = setTimeout(() => {
    pointer = null;
  }, 700);
}
heroEl.addEventListener("touchend", releaseTouchPointer, { passive: true });
heroEl.addEventListener("touchcancel", releaseTouchPointer, { passive: true });

// Toque na pílula (sem mouse de precisão): mostra o contador por 4 segundos.
if (!finePointer) {
  let showTimer = null;
  pillEl.addEventListener("click", () => {
    pillEl.classList.add("show");
    clearTimeout(showTimer);
    showTimer = setTimeout(() => pillEl.classList.remove("show"), 4000);
  });
}
