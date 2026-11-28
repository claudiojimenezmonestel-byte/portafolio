"use strict";

const languageControls = document.querySelector("#language");
const buttons = [...document.querySelectorAll("[data-language]")];
const copy = [...document.querySelectorAll("[data-en]")].map((element) => ({
  element,
  es: element.textContent,
  en: element.dataset.en,
}));
const labels = [...document.querySelectorAll("[data-en-label]")].map((element) => ({
  element,
  es: element.getAttribute("aria-label"),
  en: element.dataset.enLabel,
}));
const titles = {
  es: "Claudio Jiménez Monestel | Portafolio",
  en: "Claudio Jiménez Monestel | Portfolio",
};

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = titles[language];
  copy.forEach((item) => { item.element.textContent = item[language]; });
  labels.forEach((item) => { item.element.setAttribute("aria-label", item[language]); });
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

if (languageControls) {
  languageControls.hidden = false;
  buttons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
}
