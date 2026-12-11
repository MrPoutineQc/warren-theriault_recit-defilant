import { gsap, ScrollTrigger, TextPlugin } from "../main.js";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export function createMedia(chapter) {
  const paragraphesHtml = chapter.paragraphes
    .map((p) => `<p class="solar-narration-step">${p}</p>`)
    .join("");

  return `
    <div class="ch-03">
      <div class="solar-hero">
        <!-- Panneau d'information en haut à gauche (sans bloquer le scroll) -->
        <aside class="planet-card" aria-live="polite" hidden>
          <button type="button" class="planet-card-close" aria-label="Fermer">&times;</button>
          <span class="planet-card-type" id="planetCardType"></span>
          <h3 id="planetCardTitle"></h3>
          <ul class="planet-stats">
            <li><strong>Diamètre :</strong> <span id="planetDiameter"></span></li>
            <li><strong>Distance au Soleil :</strong> <span id="planetDistance"></span></li>
            <li><strong>Révolution :</strong> <span id="planetOrbit"></span></li>
          </ul>
          <p id="planetDescription"></p>
        </aside>

        <header class="solar-header">
          <h2 class="solar-title" data-text="${chapter.sousTitre}"></h2>
          <p class="solar-subtitle">Cliquez sur une planète pour découvrir ses secrets</p>
        </header>

        <div class="solar-lineup" role="region" aria-label="Planètes du système solaire">
          <button type="button" class="planet-btn sun" data-planet="soleil" aria-label="Soleil">
            <img src="./assets/images/chapitres/ch-03/soleil.webp" alt="Soleil" width="420" height="420" />
          </button>

          <button type="button" class="planet-btn mercury" data-planet="mercure" aria-label="Mercure">
            <img src="./assets/images/chapitres/ch-03/mercure.webp" alt="Mercure" width="38" height="38" />
          </button>

          <button type="button" class="planet-btn venus" data-planet="venus" aria-label="Vénus">
            <img src="./assets/images/chapitres/ch-03/venus.webp" alt="Vénus" width="68" height="68" />
          </button>

          <button type="button" class="planet-btn earth-planet" data-planet="terre" aria-label="Terre">
            <img src="./assets/images/chapitres/ch-03/terre.webp" alt="Terre" width="90" height="90" />
          </button>

          <button type="button" class="planet-btn mars" data-planet="mars" aria-label="Mars">
            <img src="./assets/images/chapitres/ch-03/mars.webp" alt="Mars" width="60" height="60" />
          </button>

          <button type="button" class="planet-btn jupiter" data-planet="jupiter" aria-label="Jupiter">
            <img src="./assets/images/chapitres/ch-03/jupiter.webp" alt="Jupiter" width="165" height="165" />
          </button>

          <button type="button" class="planet-btn saturn" data-planet="saturne" aria-label="Saturne">
            <img src="./assets/images/chapitres/ch-03/saturne.webp" alt="Saturne" width="230" height="135" />
          </button>

          <button type="button" class="planet-btn uranus" data-planet="uranus" aria-label="Uranus">
            <img src="./assets/images/chapitres/ch-03/uranus.webp" alt="Uranus" width="84" height="84" />
          </button>

          <button type="button" class="planet-btn neptune" data-planet="neptune" aria-label="Neptune">
            <img src="./assets/images/chapitres/ch-03/neptune.webp" alt="Neptune" width="82" height="82" />
          </button>
        </div>

        <!-- Textes narratifs superposés dans la scène épinglée -->
        <div class="solar-narrative-stage">
          ${paragraphesHtml}
        </div>
      </div>
    </div>
  `;
}

export function animate(section, chapter) {
  const hero = section.querySelector(".solar-hero");
  const titleEl = section.querySelector(".solar-title");
  const subtitleEl = section.querySelector(".solar-subtitle");
  const solarLineup = section.querySelector(".solar-lineup");
  const steps = section.querySelectorAll(".solar-narration-step");

  // 1. Écriture du titre avec TextPlugin + fade-in du sous-titre
  gsap.fromTo(
    subtitleEl,
    { opacity: 0, y: 15 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.3,
      scrollTrigger: {
        trigger: hero,
        start: "top top",
      },
    }
  );

  gsap.to(titleEl, {
    duration: 1.4,
    text: titleEl.dataset.text,
    ease: "none",
    opacity: 1,
    scrollTrigger: {
      trigger: hero,
      start: "top top",
    },
  });

  gsap.to(solarLineup, {
    duration: 1.4,
    ease: "none",
    opacity: 1,
    scrollTrigger: {
      trigger: hero,
      start: "top top",
    },
  });

  // 2. Timeline en mode PIN (les planètes sont déjà là dès le départ)
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      pin: true,
      start: "top top",
      end: "+=450%",
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // Léger travelling de l'alignement des planètes vers la gauche
  tl.to(
    section.querySelector(".solar-lineup"),
    {
      xPercent: -4,
      duration: steps.length * 2,
      ease: "none",
    },
    "narration"
  );

  // Fade-in et fade-out séquentiel de chaque paragraphe pendant le pin
  steps.forEach((step, index) => {
    const startTime = index * 2;
    tl.fromTo(
      step,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
      `narration+=${startTime}`
    );

    if (index < steps.length - 1) {
      tl.to(
        step,
        { opacity: 0, y: -20, duration: 0.6, ease: "power2.in" },
        `narration+=${startTime + 1.4}`
      );
    }
  });

  // 3. Logique de clic sur les planètes (panneau en haut à gauche)
  const planetsData = {
    soleil: {
      type: "Étoile (Naine jaune)",
      nom: "Le Soleil",
      diametre: "1 392 700 km (109 × la Terre)",
      distance: "0 km (Centre du Système solaire)",
      orbite: "230 millions d'années",
      description: "Étoile au cœur de notre système, il concentre 99,86 % de toute la masse du Système solaire et maintient les planètes en orbite par sa gravité."
    },
    mercure: {
      type: "Planète tellurique",
      nom: "Mercure",
      diametre: "4 879 km",
      distance: "57,9 millions de km (0,39 UA)",
      orbite: "88 jours terrestres",
      description: "La plus petite et la plus proche du Soleil. Dépourvue d'atmosphère dense, sa surface subit des écarts de -180 °C à 430 °C."
    },
    venus: {
      type: "Planète tellurique",
      nom: "Vénus",
      diametre: "12 104 km",
      distance: "108,2 millions de km (0,72 UA)",
      orbite: "225 jours terrestres",
      description: "De taille proche de la Terre, son atmosphère de CO₂ provoque un effet de serre extrême (465 °C en surface)."
    },
    terre: {
      type: "Planète tellurique",
      nom: "La Terre",
      diametre: "12 742 km",
      distance: "149,6 millions de km (1 UA)",
      orbite: "365,25 jours",
      description: "Notre point de départ. La seule planète connue abritant de l'eau liquide en surface et une biosphère active."
    },
    mars: {
      type: "Planète tellurique",
      nom: "Mars",
      diametre: "6 779 km",
      distance: "227,9 millions de km (1,52 UA)",
      orbite: "687 jours terrestres",
      description: "La planète rouge, teintée par l'oxyde de fer. Elle abrite Olympus Mons, le plus grand volcan du Système solaire (21 km de haut)."
    },
    jupiter: {
      type: "Géante gazeuse",
      nom: "Jupiter",
      diametre: "139 820 km (11 × la Terre)",
      distance: "778,5 millions de km (5,2 UA)",
      orbite: "11,86 ans terrestres",
      description: "La plus massive des planètes. Son champ gravitationnel sert de fronde aux sondes spatiales vers les confins du système."
    },
    saturne: {
      type: "Géante gazeuse",
      nom: "Saturne",
      diametre: "116 460 km (9,1 × la Terre)",
      distance: "1,43 milliard de km (9,58 UA)",
      orbite: "29,45 ans terrestres",
      description: "Célèbre pour ses anneaux composés de milliards de fragments de glace et de roche s'étendant sur près de 280 000 km."
    },
    uranus: {
      type: "Géante de glaces",
      nom: "Uranus",
      diametre: "50 724 km (4 × la Terre)",
      distance: "2,87 milliards de km (19,2 UA)",
      orbite: "84 ans terrestres",
      description: "Son axe de rotation est incliné à 98°, ce qui la fait littéralement rouler sur son orbite autour du Soleil."
    },
    neptune: {
      type: "Géante de glaces",
      nom: "Neptune",
      diametre: "49 244 km (3,9 × la Terre)",
      distance: "4,5 milliards de km (30,1 UA)",
      orbite: "164,8 ans terrestres",
      description: "La planète la plus éloignée du Soleil, balayée par des vents supersoniques dépassant 2 000 km/h."
    }
  };

  const card = section.querySelector(".planet-card");
  const closeBtn = section.querySelector(".planet-card-close");
  const buttons = section.querySelectorAll(".planet-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = planetsData[btn.dataset.planet];
      if (!info) return;

      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      section.querySelector("#planetCardType").textContent = info.type;
      section.querySelector("#planetCardTitle").textContent = info.nom;
      section.querySelector("#planetDiameter").textContent = info.diametre;
      section.querySelector("#planetDistance").textContent = info.distance;
      section.querySelector("#planetOrbit").textContent = info.orbite;
      section.querySelector("#planetDescription").textContent = info.description;

      card.hidden = false;
    });
  });

  closeBtn.addEventListener("click", () => {
    card.hidden = true;
    buttons.forEach((b) => b.classList.remove("is-active"));
  });
}