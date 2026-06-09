export function setupSceneRail({ controller, sections }) {
  const dots = Array.from(document.querySelectorAll(".scene-dot"));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = document.querySelector(dot.dataset.jump);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  sections.forEach((section, index) => {
    window.ScrollTrigger.create({
      trigger: section,
      start: "top 58%",
      end: "bottom 42%",
      onEnter: () => activateScene(index, section, dots, controller),
      onEnterBack: () => activateScene(index, section, dots, controller),
    });
  });
}

function activateScene(index, section, dots, controller) {
  dots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === index));
  controller.setScene({
    video: section.dataset.video,
    tone: section.dataset.tone,
    gif: section.dataset.gif,
  });
}

export function setupMoodConsole(controller) {
  const buttons = Array.from(document.querySelectorAll(".mood-button"));
  const wink = document.querySelector("#wink-sfx");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      if (wink) {
        wink.currentTime = 0;
        wink.volume = 0.35;
        wink.play().catch(() => undefined);
      }
      controller.setScene({
        video: button.dataset.video,
        tone: button.dataset.tone,
        gif: button.dataset.gif,
      });
    });
  });
}

export function setupHolidayCards(controller) {
  const cards = Array.from(document.querySelectorAll(".holiday-card"));

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((item) => item.classList.toggle("is-focused", item === card));
      controller.setScene({
        video: card.dataset.video,
        tone: card.dataset.tone,
      });
    });
  });
}

export function setupTownCards(controller) {
  const cards = Array.from(document.querySelectorAll(".town-card"));

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((item) => item.classList.toggle("is-focused", item === card));
      controller.setScene({
        video: card.dataset.video,
        tone: card.dataset.tone,
      });
    });
  });
}

export function setupProductGallery() {
  const hero = document.querySelector("#product-hero-image");
  const buttons = Array.from(document.querySelectorAll(".product-view"));

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!hero || !button.dataset.productImage) {
        return;
      }

      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      hero.src = button.dataset.productImage;
      window.gsap.fromTo(
        hero,
        { autoAlpha: 0, y: -12, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: "power2.out" },
      );
    });
  });
}

export function setupCinemaPlayer() {
  const player = document.querySelector("#cinema-player");
  const items = Array.from(document.querySelectorAll(".cinema-item"));

  if (!player || !items.length) {
    return;
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        document.body.classList.toggle("cinema-player-in-view", Boolean(entry?.isIntersecting));
      },
      { threshold: 0.12 },
    );
    observer.observe(player);
  }

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const source = item.dataset.video;
      if (!source) {
        return;
      }

      items.forEach((button) => button.classList.toggle("is-active", button === item));
      player.pause();
      player.src = source;
      player.load();
      player.play().catch(() => undefined);

      if (window.gsap) {
        window.gsap.fromTo(
          ".cinema-player-shell",
          { boxShadow: "0 26px 80px rgba(8, 17, 29, 0.18)" },
          { boxShadow: "0 34px 110px rgba(142, 234, 255, 0.34)", duration: 0.42, yoyo: true, repeat: 1 },
        );
      }
    });
  });
}

export function setupIntroGate() {
  const gate = document.querySelector("#intro-gate");
  const skip = document.querySelector("#skip-intro");
  const bgm = document.querySelector("#bgm");
  const soundToggle = document.querySelector("#sound-toggle");
  const soundLabel = soundToggle?.querySelector(".sound-label");
  let closing = false;
  let closed = false;
  let introFallback;
  let closeFallback;

  if (!gate) {
    return;
  }

  const shouldSkipIntro = window.location.search.includes("skipIntro=1") || window.location.search.includes("skipIntro=true");

  if (shouldSkipIntro) {
    gate.hidden = true;
    gate.style.display = "none";
    document.body.classList.add("intro-complete");
  }

  const clearTimer = (timer) => {
    if (timer) {
      window.clearTimeout(timer);
    }
  };

  const setSoundState = (isOn) => {
    document.body.classList.toggle("sound-on", isOn);
    soundToggle?.setAttribute("aria-pressed", String(isOn));
    if (soundLabel) {
      soundLabel.textContent = isOn ? "Sound on" : "Sound off";
    }
  };

  const tryPlay = (audio, volume = 1) => {
    if (!audio) {
      return Promise.resolve();
    }
    audio.volume = volume;
    return audio.play().catch(() => undefined);
  };

  const closeGate = () => {
    if (closing || closed) {
      return;
    }
    closing = true;
    clearTimer(introFallback);
    gate.style.pointerEvents = "none";

    const finishClose = () => {
      if (closed) {
        return;
      }
      closed = true;
      clearTimer(closeFallback);
      gate.hidden = true;
      gate.style.display = "none";
      document.body.classList.add("intro-complete");
    };

    closeFallback = window.setTimeout(finishClose, 950);

    if (!window.gsap) {
      finishClose();
      return;
    }

    window.gsap
      .timeline({
        defaults: { duration: 0.62, ease: "power3.inOut" },
        onComplete: finishClose,
      })
      .to(".transition-window", { autoAlpha: 0, y: -26, scale: 1.04 })
      .to(".opening-gate", { autoAlpha: 0 }, "<0.18");
  };

  skip?.addEventListener("click", () => closeGate());

  soundToggle?.addEventListener("click", () => {
    if (!bgm || bgm.paused) {
      tryPlay(bgm, 0.24).then(() => setSoundState(Boolean(bgm && !bgm.paused)));
      return;
    }

    bgm.pause();
    setSoundState(false);
  });

  if (!shouldSkipIntro) {
    introFallback = window.setTimeout(closeGate, 4300);

    if (window.gsap) {
      window.gsap
        .timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => window.setTimeout(closeGate, 620),
        })
        .from(".transition-window", { autoAlpha: 0, y: 34, scale: 0.96, duration: 0.72 })
        .from(".gate-stars span", { autoAlpha: 0, scale: 0.4, stagger: 0.08, duration: 0.42 }, "<0.05")
        .from(".transit-copy > *", { autoAlpha: 0, y: 18, stagger: 0.09, duration: 0.5 }, "<0.1")
        .from(".signal-screen", { clipPath: "inset(48% 0 48% 0)", duration: 0.58 }, "<0.12")
        .fromTo(".transit-progress span", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left", duration: 2.35, ease: "none" }, "<0.1");
    }
  }

  if (window.gsap) {
    window.gsap.to(".scan-line", {
      yPercent: 118,
      duration: 1.6,
      repeat: -1,
      ease: "none",
    });
  }
}

export function setupSubjectFocus() {
  const nodes = Array.from(document.querySelectorAll(".asset-node"));
  const caption = document.querySelector(".focus-caption");

  nodes.forEach((node) => {
    node.addEventListener("click", () => {
      nodes.forEach((item) => item.classList.toggle("is-focused", item === node));
      if (caption) {
        caption.textContent = node.dataset.focusCopy || "Subject isolated.";
      }
    });
  });
}

export function setupMagneticParallax() {
  const floatTargets = Array.from(
    document.querySelectorAll(".asset-node, .holiday-card, .town-card, .mission-panel, .boot-card, .product-hero-card"),
  );

  window.addEventListener(
    "pointermove",
    (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      floatTargets.forEach((target, index) => {
        const depth = index % 2 === 0 ? 14 : -10;
        window.gsap.to(target, {
          x: x * depth,
          y: y * depth * 0.7,
          rotate: x * 1.2,
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    },
    { passive: true },
  );
}

export function setupRevealAnimations(sections) {
  sections.forEach((section) => {
    const blocks = Array.from(section.querySelectorAll(".reveal-block"));

    if (section.dataset.scene === "0") {
      window.gsap.fromTo(
        blocks,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          delay: 0.12,
          ease: "power3.out",
          stagger: 0.08,
        },
      );
      return;
    }

    window.gsap.from(blocks, {
      y: 34,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.08,
      immediateRender: false,
      scrollTrigger: {
        trigger: section,
        start: "top 62%",
        end: "bottom 38%",
        toggleActions: "play reverse play reverse",
      },
    });
  });

  window.gsap.to(".soft-orbit", {
    rotate: "+=18",
    duration: 8,
    ease: "none",
    repeat: -1,
    yoyo: true,
  });
}
