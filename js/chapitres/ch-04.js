import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  return ``;
}

export function animate(section, chapter) {
  const galaxyImg = section.querySelector(".galaxy-img");
  const galaxyTitle = section.querySelector(".galaxy-title");
  const galaxySubtitle = section.querySelector(".galaxy-subtitle");
  const galaxyInfo = section.querySelector(".galaxy-info");

  if (!galaxyImg) return;

  // État initial ciblé dans la section
  gsap.set(galaxyImg, {
    scale: 5,
    rotation: 0,
    opacity: 0,
  });

  gsap.set([galaxyTitle, galaxySubtitle, galaxyInfo], {
    opacity: 0,
    y: 40,
  });

  // Timeline d'animation
  const galaxyTimeline = gsap.timeline({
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

  galaxyTimeline
    .to(galaxyImg, {
      scale: 1,
      opacity: 1,
      duration: 15,
      ease: "power2.out",
    })
    .to(galaxyTitle, {
      opacity: 1,
      y: 0,
      duration: 1,
    })
    .to(galaxySubtitle, {
      opacity: 1,
      y: 0,
      duration: 1,
    })
    .to(galaxyInfo, {
      opacity: 1,
      y: 0,
      duration: 1.5,
    })
    .to(galaxyImg, {
      rotation: 360,
      duration: 15,
      ease: "none",
    });
}