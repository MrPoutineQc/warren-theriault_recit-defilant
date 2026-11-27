// GSAP Core
import { gsap } from "https://esm.sh/gsap@3.12.5";

// Chart.js

import {
  Chart,
  registerables,
} from "https://cdn.jsdelivr.net/npm/chart.js@4.6.1/+esm";
Chart.register(...registerables);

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
  TextPlugin,
);

// Exportation de la librarie GSAP et Chart pour qu'elle puisse être utilisé dans les autres fichiers JavaScript
export {
  gsap,
  Flip,
  MotionPathPlugin,
  Observer,
  ScrollTrigger,
  ScrollToPlugin,
  TextPlugin,
  Chart,
};

export default gsap;

import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

// ----- Initialisation au chargement du DOM ----- //
window.addEventListener("DOMContentLoaded", () => {
  const section1 = document.querySelector(".earth");
  if (section1) {
    ch01.animate(section1);
  }

  const section2 = document.querySelector(".moon");
  if (section2) {
    ch02.animate?.(section2);
  }

  const section3 = document.querySelector(".system");
  if (section3) {
    ch03.animate?.(section3);
  }

  const section4 = document.querySelector(".galaxy");
  if (section4) {
    ch04.animate?.(section4);
  }
  const section5 = document.querySelector(".blackhole");
  if (section5) {
    ch05.animate?.(section5);
  }
  const section6 = document.querySelector(".universe");
  if (section6) {
    ch06.animate?.(section6);
  }
});

// Fetch JSON

async function loadProjects() {
  const response = await fetch("data/data.json");
  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }
  return await response.json();
}

function renderChapters(chapters) {
  const main = document.querySelector("main");

  chapters.forEach((chapitre) => {
    main.insertAdjacentHTML(
      "beforeend",
      `
      <article>
        <h2>${chapitre.title}</h2>
      </article>
      `
    );
  });
}

async function init() {
  try {
    const data = await loadProjects();
    renderChapters(data.chapters);
    console.log(data.chapters)
  } catch (error) {
    console.error(error);
    document.querySelector(".projects__grid").innerHTML =
      "<p>Les projets n’ont pas pu être chargés.</p>";
  }
}

init();

// ----- Permet de lire le fichier JSON de la configuration des Particules ----- //
particlesJS.load("particles-js", "data/particles.json", function () {
  console.log("callback - particles.js config loaded");
});

// ----- COMPOSANT VUE.JS ----- //
const chaptersNodeList = document.querySelectorAll(".chapitre");

const chaptersArr = Array.from(chaptersNodeList).map((section) => ({
  id: section.id,
  titre: section.querySelector("h2").textContent,
}));

console.log(chaptersArr);

window.nav = createNavigation(chaptersArr);
window.bar = createProgressBar();

// Fonction de création de la navigation
function createNavigation(chaptersArr) {
  return Vue.createApp({
    data() {
      return {
        chapters: chaptersArr,
        activeChapterIndex: 0,
      };
    },

    methods: {
      // Cette méthode est appelée quand on clique sur un chapitre, et fait défiler la page jusqu'à ce chapitre
      goTo(id) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        document.getElementById(id).scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
        });
      },

      // Cette méthode est appelée à chaque scroll, et met à jour activeChapterIndex
      updateActive() {
        const middle = window.innerHeight / 2;
        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);
          if (section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      },
    },

    mounted() {
      // À chaque scroll, le navigateur appelle updateActive
      window.addEventListener("scroll", this.updateActive);
      // Et une première fois tout de suite : sinon, activeChapterIndex reste à 0
      this.updateActive();
    },
  }).mount("#navigation");
}

// Fonction de création de la barre de progression
function createProgressBar() {
  return Vue.createApp({
    data() {
      return {
        progress: 0,
      };
    },

    methods: {
      // Cette méthode est appelée à chaque scroll, et met à jour progress
      updateProgress() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.progress = max > 0 ? window.scrollY / max : 0;
      },
    },

    mounted() {
      // À chaque scroll, le navigateur appelle updateProgress
      window.addEventListener("scroll", this.updateProgress);
      // Et une première fois tout de suite : sinon, progress reste à 0
      this.updateProgress();
    },
  }).mount("#barre-progression");
}

// const LAUNCH_URL = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=1";

// async function loadNextLaunch() {
//   const response = await fetch(LAUNCH_URL);
//   if (!response.ok) {
//     throw new Error("Lancement introuvable (" + response.status + ")");
//   }
//   const data = await response.json();
//   console.log(data); // d'abord, regardez ce qui arrive
//   return data.results[0].name; // 1 seule valeur (le nom du prochain lancement)
// }
