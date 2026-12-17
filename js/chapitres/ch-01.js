import { gsap, ScrollTrigger, prochainLancement } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  const [terre1, terre2, iss, moon] = chapter.images;

  const allParagraphes = [
    ...chapter.sections[0].paragraphes,
    ...chapter.sections[1].paragraphes,
  ];

  const paragraphesHtml = allParagraphes
    .map((p) => `<p class="earth-narration-step">${p}</p>`)
    .join("");

  return `
    <div class="ch-01">
      <h2>${chapter.sousTitre}</h2>

      <!-- Prochain lancement (API The Space Devs) -->
      <div class="launch-info" aria-live="polite">
        <span class="launch-label">Prochain lancement</span>
        <span class="launch-name">Chargement…</span>
        <span class="launch-date"></span>
      </div>

      <img src="${terre1.src}" alt="${terre1.alt}" class="${terre1.class}" />
      <img src="${terre2.src}" alt="${terre2.alt}" class="${terre2.class}" />

      <div class="iss-container">
        <img src="${iss.src}" alt="${iss.alt}" class="${iss.class}" />

        <div class="doors">
          <div class="sas-frame">
            <div class="sas-light"></div>

            <div class="door-panel leftDoor">
              <div class="hazard-stripe"></div>
              <div class="window-half window-left"></div>
            </div>

            <div class="door-panel rightDoor">
              <div class="hazard-stripe"></div>
              <div class="window-half window-right"></div>
            </div>
          </div>
        </div>
      </div>

      <img src="${moon.src}" alt="${moon.alt}" class="${moon.class}" />

      <div class="earth-narrative-stage">
        ${paragraphesHtml}
      </div>
    </div>
  `;
}

export function animate(section, chapter) {
  const leftDoor = section.querySelector(".leftDoor");
  const rightDoor = section.querySelector(".rightDoor");
  const doors = section.querySelector(".doors");
  const issImg = section.querySelector(".iss-img");
  const earthImg1 = section.querySelector(".earth-img");
  const earthImg2 = section.querySelector(".earth-img2");
  const moonImg = section.querySelector(".moon-img");
  const title = section.querySelector(".ch-01 h2");
  const steps = section.querySelectorAll(".earth-narration-step");
  const launchBox = section.querySelector(".launch-info");

  if (!section || !leftDoor || !rightDoor) return;

  // Récupération du prochain lancement via l'API
  const launchName = launchBox.querySelector(".launch-name");
  const launchDate = launchBox.querySelector(".launch-date");

  prochainLancement().then((lancement) => {
    if (!lancement) {
      launchName.textContent = "Information indisponible";
      return;
    }

    launchName.textContent = lancement.nom;

    if (lancement.date) {
      const date = new Date(lancement.date).toLocaleString("fr-FR", {
        dateStyle: "long",
        timeStyle: "short",
      });
      launchDate.textContent = `Décollage prévu : ${date}`;
    }
  });

  const doorTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=800%",
      scrub: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // 1. Fermeture du sas et voyage orbital
  doorTimeline
    .fromTo(
      leftDoor,
      { xPercent: -100 },
      { xPercent: 0, ease: "none", duration: 3 },
      "debut"
    )
    .fromTo(
      rightDoor,
      { xPercent: 100 },
      { xPercent: 0, ease: "none", duration: 3 },
      "debut"
    )
    .set([earthImg1, title, launchBox], { opacity: 0 })
    .set(issImg, { opacity: 1 })
    .to({}, { duration: 1.5 })
    .to(
      doors,
      {
        scale: 0.01,
        opacity: 0,
        duration: 4,
      },
      "voyage"
    )
    .to(
      issImg,
      { scale: 0.3, duration: 4 },
      "voyage"
    )
    .to(earthImg2, { xPercent: -150, duration: 5 }, "voyage+=1")
    .to(moonImg, { xPercent: -300, duration: 4 }, "voyage+=3");

  // 2. Apparition et disparition des paragraphes (identique à ch-02)
  steps.forEach((step, index) => {
    const startTime = index * 2;
    doorTimeline.fromTo(
      step,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      `debut+=${startTime}`
    );

    if (index < steps.length - 1) {
      doorTimeline.to(
        step,
        { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" },
        `debut+=${startTime + 1.4}`
      );
    }
  });

  // 3. Disparition finale vers le bas (identique à ch-02)
  doorTimeline
    .to([moonImg, issImg], {
      opacity: 0,
      yPercent: 100,
      duration: 3,
    })
    .to(
      steps,
      {
        opacity: 0,
        yPercent: 100,
        duration: 3,
      },
      "<"
    );
}