import { VideoBackgroundController } from "./background-controller.js";
import {
  setupCinemaPlayer,
  setupHolidayCards,
  setupIntroGate,
  setupMagneticParallax,
  setupMoodConsole,
  setupProductGallery,
  setupRevealAnimations,
  setupSceneRail,
  setupSubjectFocus,
  setupTownCards,
} from "./components.js";

const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = Array.from(document.querySelectorAll(".scene"));

const controller = new VideoBackgroundController({
  firstVideo: document.querySelector("#bg-a"),
  secondVideo: document.querySelector("#bg-b"),
  ambientGif: document.querySelector("#ambient-gif"),
});

setupSceneRail({ controller, sections });
setupIntroGate();
setupCinemaPlayer();
setupMoodConsole(controller);
setupHolidayCards(controller);
setupTownCards(controller);
setupProductGallery();
setupSubjectFocus();

function syncSceneFromViewport() {
  const activeSection =
    sections.find((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.58 && rect.bottom >= window.innerHeight * 0.38;
    }) || sections[0];

  const activeIndex = sections.indexOf(activeSection);
  document.querySelectorAll(".scene-dot").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === activeIndex);
  });

  controller.setScene({
    video: activeSection.dataset.video,
    tone: activeSection.dataset.tone,
    gif: activeSection.dataset.gif,
  });
}

if (!prefersReducedMotion) {
  setupRevealAnimations(sections);
  setupMagneticParallax();
} else {
  document.querySelectorAll(".reveal-block").forEach((block) => {
    block.style.opacity = "1";
    block.style.transform = "none";
  });
}

window.addEventListener("load", () => {
  ScrollTrigger.refresh();
  window.setTimeout(syncSceneFromViewport, 120);
});

window.addEventListener("hashchange", () => {
  window.setTimeout(syncSceneFromViewport, 120);
});
