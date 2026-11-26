import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  return ``;
}

export function animate(section, chapter) {
  const universeTitle = section.querySelector(".universe-title");
  const universeFinal = section.querySelector(".universe-final");
  const universeFinalText = section.querySelector(".universe-final-text");

  if (!universeTitle) return;

  gsap.set([universeTitle, universeFinalText], {
    opacity: 0,
    y: 40,
  });

  const universeTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=2500",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true,
    },
  });

  universeTimeline
    .to(universeTitle, {
      opacity: 1,
      y: 0,
      duration: 1,
    })
    .to(universeFinal, {
      opacity: 1,
      y: 0,
      duration: 1,
    })
    .to(universeFinalText, {
      opacity: 1,
      y: 0,
      duration: 1,
    })
    .to(universeTitle, {
      opacity: 0,
      y: 0,
      duration: 1,
    });
}