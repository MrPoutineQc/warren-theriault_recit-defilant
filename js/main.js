// GSAP Core
import { gsap } from "https://esm.sh/gsap@3.12.5";

// Plugins gratuits
import { Flip } from "https://esm.sh/gsap@3.12.5/Flip";
import { MotionPathPlugin } from "https://esm.sh/gsap@3.12.5/MotionPathPlugin";
import { Observer } from "https://esm.sh/gsap@3.12.5/Observer";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";
import { ScrollToPlugin } from "https://esm.sh/gsap@3.12.5/ScrollToPlugin";
import { TextPlugin } from "https://esm.sh/gsap@3.12.5/TextPlugin";

// Plugins Club GSAP (Versions Trial pour localhost / CodePen)
import { DrawSVGPlugin } from "https://assets.codepen.io/16327/DrawSVGPlugin3.min.js";
import { Physics2DPlugin } from "https://assets.codepen.io/16327/Physics2DPlugin3.min.js";
import { ScrambleTextPlugin } from "https://assets.codepen.io/16327/ScrambleTextPlugin3.min.js";
import { SplitText } from "https://assets.codepen.io/16327/SplitText3.min.js";

// Enregistrement de tous les plugins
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
  TextPlugin,
};
export default gsap;

import "../js/chapitres/ch-01.js";
import "../js/chapitres/ch-02.js";
import "../js/chapitres/ch-03.js";
import "../js/chapitres/ch-04.js";
import "../js/chapitres/ch-05.js";
import "../js/chapitres/ch-06.js";

particlesJS.load("particles-js", "/data/particles.json");