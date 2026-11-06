import { gsap } from "https://esm.sh/gsap@3.12.5";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";

// Tu peux ajouter les autres plugins au besoin
gsap.registerPlugin(ScrollTrigger);

// Création de la timeline liée au scroll
const doorTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".ch-01",
    start: "top top",
    end: "+=1000",      // Distance de scroll en pixels (vitesse de fermeture)
    scrub: true,         // Un petit scrub de 0.5s adoucit l'inertie du scroll
    pin: true,          // Bloque la section pendant l'animation
    anticipatePin: 1,   // Évite un petit saut désagréable au moment du pin
    invalidateOnRefresh: true, // Recalcule en cas de resize de la fenêtre
    markers: false      // Mettre à true pour régler le timing
  }
});

// Animation de fermeture
doorTimeline
  .fromTo(".leftDoor", 
    { xPercent: -100 }, 
    { xPercent: 0, ease: "none" }, 
    0 // Départ au début de la timeline
  )
  .fromTo(".rightDoor", 
    { xPercent: 100 }, 
    { xPercent: 0, ease: "none" }, 
    0 // "<" ou 0 : les deux s'exécutent exactement en même temps
  )
  .to(".earth-img", {
    opacity: 0,
    duration: 0.3
  })
  .to({}, {
    duration: 2
  })
  .to(".doors", {
    scale: 0.1,
    duration: 2
  })
  .to(".earth-img2", {
    xPercent: -500,
    duration: 3,
  });