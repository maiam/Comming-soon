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

updateElapsedTime();
