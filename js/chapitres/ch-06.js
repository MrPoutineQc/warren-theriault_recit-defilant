// Importation de GSAP & Scrolltrigger
import { gsap, ScrollTrigger } from "../main.js";

// Permet de déclarer ScrollTrigger dans le fichier 
gsap.registerPlugin(ScrollTrigger);

// État initial
gsap.set(".galaxy-img", {
    scale: 5,
    rotation: 0,
    opacity: 0
});


gsap.set([
    ".universe-title",
    ".universe-final-text"
], {
    opacity: 0,
    y: 40
});

// Timeline d'animation
const galaxyTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".universe",
        start: "top top",
        end: "+=2500",
        scrub: 1,
        pin: ".universe",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        markers: true
    }
});

// APPARITION INITIALE (Image & texte)

galaxyTimeline.to(".universe-title", {
    opacity: 1,
    y: 0,
    duration: 1
});

galaxyTimeline.to(".universe-subtitle", {
    opacity: 1,
    y: 0,
    duration: 1
});


galaxyTimeline.to(".universe-final", {
    opacity: 1,
    y: 0,
    duration: 1
});

galaxyTimeline.to(".universe-final-text", {
    opacity: 1,
    y: 0,
    duration: 1
});