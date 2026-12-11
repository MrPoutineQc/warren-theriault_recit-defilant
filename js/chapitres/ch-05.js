// Permet d'importer les modules gsap et ScrollTrigger depuis le fichier main.js
import { gsap, ScrollTrigger } from "../main.js";

// Permet d'importer les modules Chart et registerables depuis le CDN de Chart.js
import { Chart, registerables } from "https://cdn.jsdelivr.net/npm/chart.js@4.6.1/+esm";

// Enregistrer le plugin ScrollTrigger et les composants de Chart.js
Chart.register(...registerables);
gsap.registerPlugin(ScrollTrigger);

// Permet de créer le contenu HTML pour le chapitre 5
export function createMedia(chapter) {
  const [blackholeImg] = chapter.images;

  return `
    <div class="ch-05">
      <div class="blackhole-info">
        <h2 class="blackhole-title">${chapter.sousTitre}</h2>
        <p class="blackhole-subtitle">${chapter.etiquette}</p>
      </div>

      <div class="blackhole-wrap">
        <img class="${blackholeImg.class}" src="${blackholeImg.src}" alt="${blackholeImg.alt}" />
      </div>

      <div class="blackhole-chart">
        <h2>${chapter.graphique.titre}</h2>
        <p class="blackhole-description">${chapter.graphique.description}</p>
        <div class="blackhole-chart-wrap">
          <canvas id="${chapter.graphique.canvasId}"></canvas>
        </div>
      </div>
    </div>
  `;
}

// Cette fonction crée une animation, elle prend en paramètre la section et le chapitre.
export function animate(section, chapter) {
  const blackholeImg = section.querySelector(".blackhole-img");
  const blackholeTitle = section.querySelector(".blackhole-title");
  const blackholeSubtitle = section.querySelector(".blackhole-subtitle");
  const blackholeChart = section.querySelector(".blackhole-chart");
  const ctx = section.querySelector("#blackholeChart");
  
  // Cette condition permet de savoir si l'image du trou noir n'existe pas, alors on quitte la fonction pour éviter les erreurs
  if (!blackholeImg) return;

  // État initial
  gsap.set(blackholeImg, {
    scale: 5,
    rotation: 0,
    opacity: 0,
  });

  gsap.set([blackholeTitle, blackholeSubtitle, blackholeChart], {
    opacity: 0,
    y: 40,
  });

  // Timeline
  const blackholeTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=8500",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true,
    },
  });

  blackholeTimeline
    // APPARITION INITIALE
    .to(blackholeImg, {
      scale: 1,
      opacity: 1,
      duration: 4,
      ease: "power2.out",
    })
    .to(blackholeTitle, {
      opacity: 1,
      y: 0,
      duration: 2,
    })
    .to(blackholeSubtitle, {
      opacity: 1,
      y: 0,
      duration: 2,
    })

    // ENTRÉE DANS LE TROU NOIR
    .to([blackholeTitle, blackholeSubtitle], {
      opacity: 0,
      y: -40,
      duration: 10,
    })
    .to(blackholeImg, {
      scale: 20,
      opacity: 0,
      duration: 10,
      ease: "power2.in",
    })

    // INTÉRIEUR DU TROU NOIR
    .to(blackholeChart, {
      opacity: 1,
      y: 0,
      duration: 3,
    })
    .to({}, { duration: 10 })

    // SORTIE DU TROU NOIR
    .to(blackholeChart, {
      opacity: 0,
      y: 0,
      duration: 3,
    })
    .fromTo(
      blackholeImg,
      { scale: 20, opacity: 0 },
      { scale: 1, opacity: 1, duration: 5, ease: "power2.out" }
    )
    .to(blackholeTitle, {
      opacity: 1,
      y: 0,
      duration: 5,
    })
    .to(blackholeSubtitle, {
      opacity: 1,
      y: 0,
      duration: 5,
    })


    // DISPARATION
    .to(blackholeTitle, {
      opacity: 0,
      y: 0,
      duration: 2,
    })
    .to(blackholeSubtitle, {
      opacity: 0,
      y: 0,
      duration: 2,
    })

    .to(blackholeImg, {
      scale: 0,
      opacity: 0,
      duration: 4,
      ease: "power2.out",
    })

    .to({}, { duration: 5 })


  // --- INITIALISATION DU GRAPHIQUE CHART.JS ---
  if (ctx) {
    const styles = getComputedStyle(document.documentElement);
    // Cette constance permet de récupérer les variables CSS dans le fichier styles.css pour les utiliser dans le graphique Chart.js
    const getVar = (value) => styles.getPropertyValue(value).trim();

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Terre", "Soleil", "Sagittarius A*", "M87*"],
        datasets: [
          {
            label: "Rayon de Schwarzschild (échelle illustrative)",
            data: [0.009, 3, 12000000, 19000000000],
            backgroundColor: getVar("--ui-active-glow"),
            borderColor: getVar("--ui-active"),
            borderWidth: 2,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: getVar("--ui-text-hover"),
            },
          },
        },
        scales: {
          x: {
            ticks: { color: getVar("--ui-text") },
            grid: { color: getVar("--ui-border") },
          },
          y: {
            type: "logarithmic",
            ticks: { color: getVar("--ui-text") },
            grid: { color: getVar("--ui-border") },
          },
        },
      },
    });
  }
}