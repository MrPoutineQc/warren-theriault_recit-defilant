import { gsap } from "https://esm.sh/gsap@3.12.5";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";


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

const doorTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".ch-01",
    start: "top top",
    end: "+=1000%",
    scrub: true,
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    markers: true
  }
});

doorTimeline
  // Fermeture des portes
  .fromTo(".leftDoor",
    { xPercent: -100 },
    { xPercent: 0, ease: "none", duration: 3 }
  )

  .fromTo(".rightDoor",
    { xPercent: 100 },
    { xPercent: 0, ease: "none", duration: 3 },
    "<"
  )

  // Disparition de la Terre
  .to(".earth-img", {
    opacity: 0,
    duration: 2
  })

  // Pause
  .to({}, { duration: 3 })

  // Réduction des portes
  .to(".doors", {
    scale: 0.1,
    duration: 3
  })

  // Déplacement de la Terre
  .to(".earth-img2", {
    xPercent: -150,
    duration: 5
  })

  // Déplacement des portes
  .to(".doors", {
    xPercent: -10,
    duration: 2
  })

  // Déplacement de la Lune
  .to(".moon-img", {
    xPercent: -300,
    duration: 3
  });

ScrollTrigger.refresh();