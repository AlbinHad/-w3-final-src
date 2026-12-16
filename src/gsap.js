import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, SplitText);

export function gsapAnimations() {
  if (document.querySelector("#mission-title")) {
    const missionTitle = SplitText.create("#mission-title", { type: "words" });
    gsap.from(missionTitle.words, {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      scrollTrigger: {
        trigger: "#mission-title",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }

  if (document.querySelector(".reveal-card")) {
    document.querySelectorAll(".reveal-card").forEach((card) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });
  }

  if (
    document.querySelector(".game-character") &&
    document.querySelector(".game-portal")
  ) {
    gsap
      .timeline({ repeat: -1, repeatDelay: 1 })
      .set(".game-character", { opacity: 1, x: 0 })
      .to(".game-portal", { scale: 1.35, duration: 1, ease: "power2.out" })
      .to(
        ".game-character",
        { x: 140, duration: 1.2, ease: "power2.inOut" },
        "-=0.5",
      )
      .to(
        ".game-character",
        { opacity: 0, duration: 0.6, ease: "power1.out" },
        "-=0.2",
      );
  }

  if (document.querySelector("#mission-route")) {
    gsap.set("#mission-dot", {
      motionPath: {
        path: "#mission-route",
        align: "#mission-route",
        alignOrigin: [0.5, 0.5],
        start: 0,
        end: 0,
      },
    });
    gsap.set(".mission-1", { opacity: 1, borderColor: "#facc15" });
    gsap.set(".mission-2", { opacity: 0.2 });
    gsap.set(".mission-3", { opacity: 0.2 });
    gsap.set(".mission-4", { opacity: 0.2 });
    gsap.set(".mission-5", { opacity: 0.2 });

    const mission = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: ".svg-section",
        start: "top top",
        end: "max",
        pin: true,
        scrub: 1,
      },
    });

    mission
      .to("#mission-dot", {
        motionPath: {
          path: "#mission-route",
          align: "#mission-route",
          alignOrigin: [0.5, 0.5],
        },
        duration: 5,
      })
      .to(
        ".mission-2",
        { opacity: 1, borderColor: "#facc15", duration: 1 },
        1,
      )
      .to(
        ".mission-3",
        { opacity: 1, borderColor: "#facc15", duration: 1 },
        2,
      )
      .to(
        ".mission-4",
        { opacity: 1, borderColor: "#facc15", duration: 1 },
        3,
      )
      .to(
        ".mission-5",
        {
          opacity: 1,
          borderColor: "#facc15",
          boxShadow: "0 0 24px #facc15",
          duration: 1,
        },
        4,
      );
  }

  if (document.querySelector(".sprite-frame")) {
    gsap.set(".sprite-frame", { backgroundPositionX: 0 });
    gsap.to(".sprite-frame", {
      y: -8,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }
}
