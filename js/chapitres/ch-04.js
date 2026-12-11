// Permet d'importer les modules gsap et ScrollTrigger depuis le fichier main.js
import { gsap, ScrollTrigger } from "../main.js";

// Enregistrer le plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Permet de créer le contenu HTML pour le chapitre 4
export function createMedia(chapter) {
  const [galaxyImg] = chapter.images;

  return `
    <div class="ch-04">
      <h2 class="galaxy-title">${chapter.sousTitre}</h2>
      <p class="galaxy-subtitle">${chapter.etiquette}</p>

      <div class="galaxy-info">
        <p class="galaxy-info-text">${chapter.texte}</p>
      </div>

      <div class="galaxy-wrap">
        <div class="galaxy-perspective">
          <img class="${galaxyImg.class}" src="${galaxyImg.src}" alt="${galaxyImg.alt}" />
        </div>
      </div>
    </div>
  `;
}

// Cette fonction crée une animation, elle prend en paramètre la section et le chapitre.
export function animate(section, chapter) {
  const galaxyImg = section.querySelector(".galaxy-img");
  const galaxyTitle = section.querySelector(".galaxy-title");
  const galaxySubtitle = section.querySelector(".galaxy-subtitle");
  const galaxyInfo = section.querySelector(".galaxy-info");

  // Cette condition permet de savoir si l'image de la galaxie n'existe pas, alors on quitte la fonction pour éviter les erreurs
  if (!galaxyImg) return;

  // État initial ciblé dans la section
  gsap.set(galaxyImg, {
    scale: 5,
    rotation: 0,
    opacity: 0,
  });

  gsap.set([galaxyTitle, galaxySubtitle], {
    opacity: 0,
    y: 40,
  });

  gsap.set(".galaxy-info", { yPercent: -50 });

  // Timeline d'animation
  const galaxyTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=2500",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true,
    },
  });

  // APPARITION
  galaxyTimeline
    .to(galaxyImg, {
      scale: 1,
      opacity: 1,
      duration: 15,
      ease: "power2.out",
    })
    .to(galaxyTitle, {
      opacity: 1,
      y: 0,
      duration: 1,
    })
    .to(galaxySubtitle, {
      opacity: 1,
      y: 0,
      duration: 1,
    })
    .to(galaxyInfo, {
      opacity: 1,
      y: 0,
      duration: 1.5,
    })
    .to(galaxyImg, {
      rotation: 960,
      duration: 100,
      ease: "none",
    })

    .to({}, { duration: 5 })

    // DISPARITION
    .to(galaxyTitle, {
      opacity: 0,
      y: 0,
      duration: 1,
    })

    .to(galaxySubtitle, {
      opacity: 0,
      y: 0,
      duration: 1,
    })

    .to(galaxyInfo, {
      opacity: 0,
      y: 0,
      duration: 1.5,
    })

    .to({}, { duration: 15 })

    .to(galaxyImg, {
      scale: 0,
      opacity: 0,
      duration: 50,
      ease: "power2.out",
    })
}