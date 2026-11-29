import "./style.css";

// Data de lançamento. Trocar aqui quando a data real for definida.
const LAUNCH_DATE = new Date("12/20/22");

const dayEl = document.querySelector("[data-day]");
const hourEl = document.querySelector("[data-hour]");
const minuteEl = document.querySelector("[data-minute]");
const secondEl = document.querySelector("[data-second]");

function updateElapsedTime() {
  const start = new Date();
  const elapsed = LAUNCH_DATE - start;

  // Nunca exibe dias negativos quando a data já passou.
  const newDay = Math.max(0, Math.round(elapsed / 1000 / 60 / 60 / 24));
  const newhour = 24 - new Date().getHours();
  const newMinute = 60 - new Date().getMinutes();
  const newSecond = 60 - new Date().getSeconds();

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
