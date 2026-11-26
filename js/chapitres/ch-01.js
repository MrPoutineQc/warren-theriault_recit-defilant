import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  return ``;
}

export function animate(section, chapter) {
  const doorTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section, // Utilisez directement section (#ch-01)
      pin: true,
      start: "top top",
      end: "+=1000%",
      scrub: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true,
    },
  });

  doorTimeline
    .fromTo(
      section.querySelector(".leftDoor"),
      { xPercent: -100 },
      { xPercent: 0, ease: "none", duration: 3 }
    )
    .fromTo(
      section.querySelector(".rightDoor"),
      { xPercent: 100 },
      { xPercent: 0, ease: "none", duration: 3 },
      "<"
    )
    .set(section.querySelectorAll(".earth-img, .ch-01 h2"), { opacity: 0 })
    .set(section.querySelector(".iss-img"), { opacity: 1 })
    .to({}, { duration: 3 })
    .to(section.querySelector(".doors"), {
      scale: 0.01,
      opacity: 0,
      duration: 5,
    })
    .to(
      section.querySelector(".iss-img"),
      { scale: 0.3, duration: 5 },
      "<"
    )
    .to(section.querySelector(".doors"), { opacity: 0, duration: 3 })
    .to(section.querySelector(".earth-img2"), { xPercent: -150, duration: 5 })
    .to(section.querySelector(".doors"), { xPercent: -10, duration: 2 })
    .to(section.querySelector(".moon-img"), { xPercent: -300, duration: 3 })
    .to(section.querySelectorAll(".moon-img, .doors, .iss-img"), {
      opacity: 0,
      duration: 3,
    });
}