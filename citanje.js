const reader = document.querySelector(".prototype-reader");
const themeButton = document.querySelector(".reader-theme");

themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  const lightEnabled = reader.classList.toggle("prototype-reader--light");
  themeButton.setAttribute("aria-pressed", String(lightEnabled));
});
