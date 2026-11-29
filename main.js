import "./style.css";

// Data provisória: fim do ano corrente. Sempre aponta para a meia-noite de 31/12,
// ou seja, o próximo 1º de janeiro. Trocar esta função quando a data real for definida.
function getTargetDate(now) {
  return new Date(now.getFullYear() + 1, 0, 1);
}

const dayEl = document.querySelector("[data-day]");
const hourEl = document.querySelector("[data-hour]");
const minuteEl = document.querySelector("[data-minute]");
const secondEl = document.querySelector("[data-second]");

function updateElapsedTime() {
  const now = new Date();
  // Tempo restante até o alvo, sem valores negativos.
  const remaining = Math.max(0, getTargetDate(now) - now);

  const newDay = Math.floor(remaining / 1000 / 60 / 60 / 24);
  const newhour = Math.floor((remaining / 1000 / 60 / 60) % 24);
  const newMinute = Math.floor((remaining / 1000 / 60) % 60);
  const newSecond = Math.floor((remaining / 1000) % 60);

  if (newDay < 10) {
    dayEl.innerText = "0" + newDay;
  } else {
    dayEl.innerText = newDay;
  }

  if (newhour < 10) {
    hourEl.innerText = " 0" + newhour;
  } else {
    hourEl.innerText = " " + newhour;
  }

  if (newMinute < 10) {
    minuteEl.innerText = " 0" + newMinute;
  } else {
    minuteEl.innerText = " " + newMinute;
  }

  if (newSecond < 10) {
    secondEl.innerText = " 0" + newSecond;
  } else {
    secondEl.innerText = " " + newSecond;
  }

  setTimeout(() => {
    updateElapsedTime();
  }, 1000);
}

// Efeito de cursor: rastro coral que segue o mouse e uma frase escondida
// que aparece ao passar sobre o contador. Desligado com reduced-motion.
const clockEl = document.querySelector(".clock");
const secretEl = document.querySelector("[data-secret]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lastTrailAt = 0;
document.addEventListener("mousemove", (event) => {
  if (reduceMotion) return;

  // Limita a criação de pontos a ~22 por segundo.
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

clockEl.addEventListener("mouseenter", () => secretEl.classList.add("visible"));
clockEl.addEventListener("mouseleave", () => secretEl.classList.remove("visible"));

updateElapsedTime();
