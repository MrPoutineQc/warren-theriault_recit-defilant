import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  // Votre HTML ici...
  return ``;
}

export function animate(section, chapter) {
  const moonStage = section.querySelector(".moon-stage");
  const spriteImg = section.querySelector(".sprite-img");
  const spriteContainer = section.querySelector(".sprite-container");
  const earthImg = section.querySelector(".moon-earth-img");

  if (!moonStage || !spriteImg) return;

  gsap.set(spriteImg, {
    yPercent: -33.333, // Monte à -34 ou -34.5 si les bottes de la 1re ligne débordent
  });

  const walkCycle = gsap.to(spriteImg, {
    xPercent: -87.5,
    ease: "steps(7)",
    duration: 1,
    repeat: 5,
    paused: true,
  });

  const moonTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: moonStage, // Épingle l'écran de 100vh de l'astronaute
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
    .set(spriteContainer, {
      xPercent: -200
    })
    .to(
      spriteContainer,
      {
        xPercent: 100,
        duration: 10,
      }
    )
    .to(walkCycle, {
      progress: 1,
      ease: "none",
      duration: 10,
    },"<")
    .to(earthImg, {
      opacity: 0,
      yPercent: 100,
      duration: 10,
    })
    .to(spriteContainer, {
      opacity: 0,
      yPercent: 100,
      duration: 10,
    }, "<");
}
