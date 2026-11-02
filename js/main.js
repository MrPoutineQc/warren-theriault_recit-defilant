// Importation de la librarie GSAP
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Observer } from "gsap/Observer";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { TextPlugin } from "gsap/TextPlugin";

// Enregistrement des plugins
gsap.registerPlugin(
  DrawSVGPlugin,
  Flip,
  MotionPathPlugin,
  Observer,
  Physics2DPlugin,
  ScrambleTextPlugin,
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  TextPlugin
);

// Exportation de la librarie GSAP pour qu'elle puisse être utilisé dans les autres fichiers JavaScript
export {
  gsap,
  DrawSVGPlugin,
  Flip,
  MotionPathPlugin,
  Observer,
  Physics2DPlugin,
  ScrambleTextPlugin,
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  TextPlugin
};
export default gsap;

import "../js/chapitres/ch-01.js";
import "../js/chapitres/ch-02.js";
import "../js/chapitres/ch-03.js";
import "../js/chapitres/ch-04.js";
import "../js/chapitres/ch-05.js";
import "../js/chapitres/ch-06.js";
