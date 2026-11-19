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
    ".universe-final",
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
galaxyTimeline.to(".galaxy-img", {
    scale: 1,
    opacity: 1,
    duration: 3,
    ease: "power2.out"
});

galaxyTimeline.to(".galaxy-title", {
    opacity: 1,
    y: 0,
    duration: 1
});

galaxyTimeline.to(".galaxy-subtitle", {
    opacity: 1,
    y: 0,
    duration: 1
});

galaxyTimeline.to(".galaxy-info", {
    opacity: 1,
    y: 0,
    duration: 1.5
});

galaxyTimeline.to(".galaxy-img", {
    rotation: 360,
    duration: 8,
    ease: "none"
});
