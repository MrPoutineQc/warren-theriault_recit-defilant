import { gsap, ScrollTrigger } from "../main.js";

export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return ``;
}

export function animate(section, chapter) {
  const moonSection = section.querySelector(".moon");
  const spriteImg = section.querySelector(".sprite-img");
  const earthImg = section.querySelector(".moon-earth-img");

  if (!moonSection || !spriteImg) return;

  // Timeline séparée qui gère uniquement le cycle d'un pas (0% à -87.5%)
  const walkCycle = gsap.to(spriteImg, {
    xPercent: -84.5, // Décalage de 7 frames sur 8 (7 * 12.5%)
    ease: "steps(7)",
    duration: 5,
    repeat: -1, // Nombre de cycles de pas complets durant le scroll
  });

  const moonTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: moonSection,
      pin: true,
      start: "top top",
      end: "+=500%",
      scrub: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true,
    },
  });

  moonTimeline
    .to(moonSection, {
      duration: 10,
    })
    .set(walkCycle, {
      xPercent: 0
    })
    // Synchronise la progression des pas avec la timeline principale
    .to(walkCycle, {
      progress: 1,
      ease: "none",
      duration: 10,
    }, "<")
    .to(earthImg, {
      opacity: 0,
      yPercent: 100,
      duration: 10,
    });
}