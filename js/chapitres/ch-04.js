// Importation de GSAP & Scrolltrigger
import { gsap } from "https://esm.sh/gsap@3.12.5";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";

// Permet de déclarer ScrollTrigger dans le fichier 
gsap.registerPlugin(ScrollTrigger);

// État initial
gsap.set(".galaxy-img", {
    scale: 5,
    rotation: 0,
    opacity: 0
});

gsap.set([
    ".galaxy-title",
    ".galaxy-subtitle",
    ".galaxy-info"
], {
    opacity: 0,
    y: 40
});

const galaxyTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".ch-04",
        start: "top top",
        end: "+=2500",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        markers: true
    }
});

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