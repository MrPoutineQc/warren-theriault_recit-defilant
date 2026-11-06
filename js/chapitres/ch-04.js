// Importation de GSAP & Scrolltrigger
import { gsap } from "https://esm.sh/gsap@3.12.5";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";

// Permet de déclarer ScrollTrigger dans le fichier 
gsap.registerPlugin(ScrollTrigger);

// Animation galaxy
gsap.set(".galaxy-img", {
    rotationY: 0,
    transformPerspective: 1000,
    transformOrigin: "center center"
});

gsap.to(".galaxy-img", {
    rotationZ: 345,
    duration: 360,
    repeat: -1,
    ease: "none"
});
