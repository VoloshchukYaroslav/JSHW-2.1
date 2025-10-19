// --- Завдання 1: Слайдер ---
const slider = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const resizeImage = _.debounce(() => {
  const scale = slider.value / 100;
  image.style.width = `${300 * scale}px`;
  image.style.height = `${300 * scale}px`;
}, 150); // debounce 150 мс

slider.addEventListener("input", resizeImage);

// --- Завдання 2: Переміщення блоку ---
const box = document.getElementById("box");

const moveBox = _.debounce((event) => {
  const x = event.clientX;
  const y = event.clientY;
  box.style.transform = `translate(${x - 25}px, ${y - 25}px)`;
}, 100); // debounce 100 мс

document.addEventListener("mousemove", moveBox);
