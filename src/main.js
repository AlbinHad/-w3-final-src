import "./clean.css";
import { gsapAnimations } from "./gsap.js";
import "./contact.js";
import "./galerie.js";

const html = document.documentElement;
const themeController = document.querySelector(".theme-controller");
const itchWidgetLight = document.querySelector("#itch-widget-light");
const itchWidgetDark = document.querySelector("#itch-widget-dark");
let savedTheme = localStorage.getItem("theme");

if (!savedTheme) {
  savedTheme = "light";
}

function applyTheme(theme) {
  let selectedTheme = "light";

  if (theme === "dark") {
    selectedTheme = "dark";
  }
  html.setAttribute("data-theme", selectedTheme);
  if (themeController) {
    themeController.checked = selectedTheme === "dark";
  }
  localStorage.setItem("theme", selectedTheme);
  html.classList.toggle("scheme-dark", selectedTheme === "dark");
  html.classList.toggle("scheme-light", selectedTheme === "light");

  if (itchWidgetLight && itchWidgetDark) {
    if (selectedTheme === "dark") {
      itchWidgetLight.classList.add("hidden");
      itchWidgetLight.classList.remove("block");
      itchWidgetDark.classList.remove("hidden");
      itchWidgetDark.classList.add("block");
    } else {
      itchWidgetLight.classList.remove("hidden");
      itchWidgetLight.classList.add("block");
      itchWidgetDark.classList.add("hidden");
      itchWidgetDark.classList.remove("block");
    }
  }

  const sunIcon = document.querySelector("#theme-icon-sun");
  const moonIcon = document.querySelector("#theme-icon-moon");
  if (sunIcon && moonIcon) {
    if (selectedTheme === "dark") {
      sunIcon.classList.remove("text-primary");
      sunIcon.classList.add("opacity-50");
      moonIcon.classList.add("text-primary");
      moonIcon.classList.remove("opacity-50");
    } else {
      sunIcon.classList.add("text-primary");
      sunIcon.classList.remove("opacity-50");
      moonIcon.classList.remove("text-primary");
      moonIcon.classList.add("opacity-50");
    }
  }
}

applyTheme(savedTheme);

if (themeController) {
  themeController.addEventListener("change", () => {
    if (themeController.checked) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  });
}

const ambience = document.querySelector("#ambience");
const soundButton = document.querySelector("#sound-toggle");

if (ambience) ambience.volume = 0.15;

if (soundButton && ambience) {
  const setSoundIcon = (playing) => {
    let iconClass = "icon-volume-x";
    let ariaLabel = "Activer la musique";

    if (playing) {
      iconClass = "icon-volume-2";
      ariaLabel = "Désactiver la musique";
    }

    soundButton.innerHTML = `<span class="${iconClass} grid size-5 place-items-center text-xl leading-none" aria-hidden="true"></span>`;
    if (playing) {
      soundButton.setAttribute("aria-pressed", "true");
    } else {
      soundButton.setAttribute("aria-pressed", "false");
    }
    soundButton.setAttribute("aria-label", ariaLabel);
  };

  setSoundIcon(false);

  soundButton.addEventListener("click", () => {
    if (ambience.paused) {
      ambience.play();
      setSoundIcon(true);
    } else {
      ambience.pause();
      setSoundIcon(false);
    }
  });
}

gsapAnimations();
