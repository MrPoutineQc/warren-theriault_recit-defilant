import { gsap, ScrollTrigger } from "../main.js";

export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return ``;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}
// Tu peux ajouter les autres plugins au besoin
gsap.registerPlugin(ScrollTrigger);

const systemTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".system", // Cible la section parente
    pin: true, // Épingle toute la section .earth
    start: "top top",
    end: "+=500%",
    scrub: true,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    markers: true,
  },
});

systemTimeline

  .set(".system-img", {
    opacity: 0,
    duration: 5,
  })
  .to(".system-img", {
    opacity: 1,
    duration: 5,
  })
  .to(".system", {
    duration: 10,
  })
  .to(".system-img", {
    opacity: 0,
    duration: 5,
  });
