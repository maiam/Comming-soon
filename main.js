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
