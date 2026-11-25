// Importation de GSAP & Scrolltrigger
import { gsap, ScrollTrigger } from "../main.js";

// Permet de déclarer ScrollTrigger dans le fichier 
gsap.registerPlugin(ScrollTrigger);


gsap.set([
    ".universe-title",
    ".universe-final-text"
], {
    opacity: 0,
    y: 40
});

// Timeline d'animation
const universeTimeline = gsap.timeline({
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

universeTimeline.to(".universe-title", {
    opacity: 1,
    y: 0,
    duration: 1
});

universeTimeline.to(".universe-final", {
    opacity: 1,
    y: 0,
    duration: 1
});

universeTimeline.to(".universe-final-text", {
    opacity: 1,
    y: 0,
    duration: 1
});

universeTimeline.to(".universe-title", {
    opacity: 0,
    y: 0,
    duration: 1
});

