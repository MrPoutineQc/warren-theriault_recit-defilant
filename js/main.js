// GSAP Core
import { gsap } from "https://esm.sh/gsap@3.12.5";

// Plugins gratuits
import { Flip } from "https://esm.sh/gsap@3.12.5/Flip";
import { MotionPathPlugin } from "https://esm.sh/gsap@3.12.5/MotionPathPlugin";
import { Observer } from "https://esm.sh/gsap@3.12.5/Observer";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";
import { ScrollToPlugin } from "https://esm.sh/gsap@3.12.5/ScrollToPlugin";
import { TextPlugin } from "https://esm.sh/gsap@3.12.5/TextPlugin";

// Enregistrement de tous les plugins
gsap.registerPlugin(
  Flip,
  MotionPathPlugin,
  Observer,
  ScrollTrigger,
  ScrollToPlugin,
  TextPlugin
);

// Exportation de la librarie GSAP pour qu'elle puisse être utilisé dans les autres fichiers JavaScript
export {
  gsap,
  Flip,
  MotionPathPlugin,
  Observer,
  ScrollTrigger,
  ScrollToPlugin,
  TextPlugin,
};
export default gsap;

import "../js/chapitres/ch-01.js";
import "../js/chapitres/ch-02.js";
import "../js/chapitres/ch-03.js";
import "../js/chapitres/ch-04.js";
import "../js/chapitres/ch-05.js";
import "../js/chapitres/ch-06.js";

const section1 = document.querySelector(".earth");
 
if (section1) {
  ch01.animate(section1);
}