// GSAP & Chart.js
import { gsap } from "https://esm.sh/gsap@3.12.5";
import { Chart, registerables } from "https://cdn.jsdelivr.net/npm/chart.js@4.6.1/+esm";
import { Flip } from "https://esm.sh/gsap@3.12.5/Flip";
import { MotionPathPlugin } from "https://esm.sh/gsap@3.12.5/MotionPathPlugin";
import { Observer } from "https://esm.sh/gsap@3.12.5/Observer";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";
import { ScrollToPlugin } from "https://esm.sh/gsap@3.12.5/ScrollToPlugin";
import { TextPlugin } from "https://esm.sh/gsap@3.12.5/TextPlugin";

// Enregistrer les plugins GSAP et les composants de Chart.js
Chart.register(...registerables);
gsap.registerPlugin(Flip, MotionPathPlugin, Observer, ScrollTrigger, ScrollToPlugin, TextPlugin);

// Permet d'exporter les différents modules pour les plugins GSAP
export { gsap, Flip, MotionPathPlugin, Observer, ScrollTrigger, ScrollToPlugin, TextPlugin, Chart };
export default gsap;

// Modules des chapitres
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06];

async function loadChapters() {
  const response = await fetch("data/data.json"); // attend que le json soit load
  const data = await response.json();  // attend le json
  console.log(data.chapters);  // regarde si le json est load
  return data.chapters; // retourne les données des chapitres
}


// Création des chapitres
function createChapter(chapter, chapterModule) {
  return `
    <section id="${chapter.id}" class="chapitre ${chapter.classe}">
      <h2 hidden>${chapter.titre}</h2>
      ${chapterModule.createMedia(chapter)}
    </section>
  `;
}

async function init() {
  const chapters = await loadChapters();  // attend que les chapitres load

  chapters.forEach((chapter, index) => {
    console.log(index + 1, chapter.titre);
  });


  // Étape 5 : Titres + contenu généré par chaque module
  document.querySelector("#recit").innerHTML = chapters  // Écrit les données du json
    .map((chapter, i) => createChapter(chapter, chapterModules[i]))
    .join("");

  // 2. Attente des polices et lancement des animations
  await document.fonts.ready;
  chapters.forEach((chapter, i) => {
    const section = document.querySelector(`#${chapter.id}`);
    chapterModules[i].animate?.(section, chapter);
  });

  ScrollTrigger.refresh();

  // 3. Initialisation de Vue.js
  window.nav = createNavigation(chapters);
  window.bar = createProgressBar();
}

init();

// ----- Particules & Vue.js (inchangés) ----- //

// permet de charger le fichier JSON de configuration pour les particules
particlesJS.load("particles-js", "data/particles.json");

// Cette fonction crée la navigation, elle prend en paramètre le tableau des chapitres.
function createNavigation(chaptersArr) {
  return Vue.createApp({
    // Permet de stocker les chapitres et l'index du chapitre actif dans les données de l'application Vue.js.
    data() {
      return { chapters: chaptersArr, activeChapterIndex: 0 };
    },
    methods: {
      // Cette méthode permet de faire défiler la page jusqu'à l'élément avec l'ID spécifié.
      goTo(id) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(id).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      },
      // Cette méthode met à jour l'index du chapitre actif en fonction de la position de défilement de la fenêtre.
      updateActive() {
        const middle = window.innerHeight / 2;
        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);
          if (section && section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      },
    },
    // Cette méthode ajoute un écouteur d'événement pour le défilement de la fenêtre et appelle la méthode "updateActive" pour mettre à jour l'index du chapitre actif.
    mounted() {
      window.addEventListener("scroll", this.updateActive);
      this.updateActive();
    },
  }).mount("#navigation");
}

// Cette fonction crée la barre de progression.
function createProgressBar() {
  return Vue.createApp({
    data() {
      return { progress: 0 };
    },
    // Cette méthode calcule la progression du défilement de la page et met à jour la propriété "progress" en conséquence.
    methods: {
      updateProgress() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.progress = max > 0 ? window.scrollY / max : 0;
      },
    },
    // Cette méthode ajoute un écouteur d'événement pour le défilement de la fenêtre et appelle la méthode "updateProgress" pour mettre à jour la progression.
    mounted() {
      window.addEventListener("scroll", this.updateProgress);
      this.updateProgress();
    },
  }).mount("#barre-progression");
}

const url = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=1";

async function prochainLancement() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Lancement introuvable (${response.status})`);
    }

    const data = await response.json();
    console.log(data); // D'abord, regardez ce qui arrive

    const nomLancement = data.results?.[0]?.name;
    console.log(nomLancement);

    return nomLancement; // 1 seule valeur (le nom du prochain lancement)
  } catch (error) {
    console.error("Erreur lors de la récupération :", error);
  }
}

// Exemple d'appel de la fonction :
prochainLancement();
