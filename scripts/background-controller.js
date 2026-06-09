export class VideoBackgroundController {
  constructor({ firstVideo, secondVideo, ambientGif }) {
    this.videos = [firstVideo, secondVideo];
    this.ambientGif = ambientGif;
    this.activeIndex = 0;
    this.currentSource = firstVideo.currentSrc || firstVideo.getAttribute("src");
    this.play(firstVideo);
  }

  setScene({ video, tone, gif }) {
    if (tone) {
      document.body.dataset.tone = tone;
    }

    this.setAmbientGif(gif);

    if (!video || video === this.currentSource) {
      return;
    }

    const current = this.videos[this.activeIndex];
    const nextIndex = this.activeIndex === 0 ? 1 : 0;
    const next = this.videos[nextIndex];

    next.src = video;
    next.currentTime = 0;
    next.load();

    const playPromise = this.play(next);
    Promise.resolve(playPromise)
      .catch(() => undefined)
      .finally(() => {
        next.classList.add("is-active");
        current.classList.remove("is-active");

        window.gsap.fromTo(
          next,
          { autoAlpha: 0, scale: 1.08 },
          { autoAlpha: 1, scale: 1.02, duration: 0.9, ease: "power2.out" },
        );
        window.gsap.to(current, { autoAlpha: 0, scale: 1.06, duration: 0.9, ease: "power2.out" });
      });

    this.currentSource = video;
    this.activeIndex = nextIndex;
  }

  setAmbientGif(gif) {
    if (!this.ambientGif) {
      return;
    }

    if (!gif) {
      this.ambientGif.classList.remove("is-visible");
      return;
    }

    if (this.ambientGif.getAttribute("src") !== gif) {
      this.ambientGif.src = gif;
    }
    this.ambientGif.classList.add("is-visible");
  }

  play(video) {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    return video.play();
  }
}
