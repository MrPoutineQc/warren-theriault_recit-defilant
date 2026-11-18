
import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

// État initial
gsap.set(".blackhole-img", {
    scale: 5,
    rotation: 0,
    opacity: 0
});

gsap.set([
    ".blackhole-title",
    ".blackhole-subtitle",
    ".blackhole-chart"
], {
    opacity: 0,
    y: 40
});

// Timeline
const galaxyTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".blackhole",
        start: "top top",
        end: "+=8000",
        scrub: 1,
        pin: ".blackhole",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        markers: true
    }
});

// APPARITION INITIALE

galaxyTimeline.to(".blackhole-img", {
    scale: 1,
    opacity: 1,
    duration: 4,
    ease: "power2.out"
});

galaxyTimeline.to(".blackhole-title", {
    opacity: 1,
    y: 0,
    duration: 2
});

galaxyTimeline.to(".blackhole-subtitle", {
    opacity: 1,
    y: 0,
    duration: 2
});

// ENTRÉE DANS LE TROU NOIR

galaxyTimeline.to([
    ".blackhole-title",
    ".blackhole-subtitle"
], {
    opacity: 0,
    y: -40,
    duration: 10
});

galaxyTimeline.to(".blackhole-img", {
    scale: 20,
    opacity: 0,
    duration: 10,
    ease: "power2.in"
});

// INTÉRIEUR DU TROU NOIR

galaxyTimeline.to(".blackhole-chart", {
    opacity: 1,
    y: 0,
    duration: 3
});

galaxyTimeline.to({}, {
    duration: 25
});

// SORTIE DU TROU NOIR

galaxyTimeline.to(".blackhole-chart", {
    opacity: 0,
    y: 0,
    duration: 3
});

galaxyTimeline.fromTo(".blackhole-img", {
    scale: 20,
    opacity: 0,
}, {
    scale: 1,
    opacity: 1,
    duration: 5,
    ease: "power2.out"
});

galaxyTimeline.to(".blackhole-title", {
    opacity: 1,
    y: 0,
    duration: 2
});

galaxyTimeline.to(".blackhole-subtitle", {
    opacity: 1,
    y: 0,
    duration: 2
});