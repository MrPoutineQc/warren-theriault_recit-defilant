import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  const [lune, astronaute, moon] = chapter.images;

  const paragraphesHtml = chapter.paragraphes
    .map((p, index) => {
      if (index === chapter.paragraphes.length - 1) {
        return `<p class="moon-narration-step">${p} /></p>`;
      }
      return `<p class="moon-narration-step">${p}</p>`;
    })
    .join("");

  return `
    <div class="moon-stage">
      <h2>${chapter.sousTitre}</h2>

      <img src="${lune.src}" alt="${lune.alt}" class="${lune.class}" />
      
      <div class="sprite-container">
        <img class="${astronaute.class}" src="${astronaute.src}" alt="${astronaute.alt}" />
      </div>

      <!-- Textes superposés à l'intérieur de la scène épinglée -->
      <div class="moon-narrative-stage">
        ${paragraphesHtml}
      </div>
    </div>
  `;
}

export function animate(section, chapter) {
  const moonStage = section.querySelector(".moon-stage");
  const spriteImg = section.querySelector(".sprite-img");
  const spriteContainer = section.querySelector(".sprite-container");
  const earthImg = section.querySelector(".moon-earth-img");
  const steps = section.querySelectorAll(".moon-narration-step");

  if (!moonStage || !spriteImg) return;

  gsap.set(spriteImg, {
    yPercent: -33.333, // Monte à -34 ou -34.5 si les bottes de la 1re ligne débordent
  });

  const walkCycle = gsap.to(spriteImg, {
    xPercent: -87.5,
    ease: "steps(7)",
    duration: 1,
    repeat: 5,
    paused: true,
  });

  const moonTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: moonStage,
      pin: true,
      start: "top top",
      end: "+=500%",
      scrub: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  moonTimeline
    .set(spriteContainer, { xPercent: -200 })
    .to(
      spriteContainer,
      {
        xPercent: 100,
        duration: 14,
        ease: "none",
      },
      "marche"
    )
    .to(
      walkCycle,
      {
        progress: 1,
        ease: "none",
        duration: 14,
      },
      "marche"
    );

  // Fade-in et fade-out de chaque paragraphe pendant la marche
  steps.forEach((step, index) => {
    const startTime = index * 2;
    moonTimeline.fromTo(
      step,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      `marche+=${startTime}`
    );

    if (index < steps.length - 1) {
      moonTimeline.to(
        step,
        { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" },
        `marche+=${startTime + 1.4}`
      );
    }
  });

  // 2. Disparition finale de la Lune et de l'astronaute
  moonTimeline
    .to(earthImg, {
      opacity: 0,
      yPercent: 100,
      duration: 4,
    })
    .to(
      spriteContainer,
      {
        opacity: 0,
        yPercent: 100,
        duration: 4,
      },
      "<"
    )
    .to(
      steps,
      {
        opacity: 0,
        yPercent: 100,
        duration: 4,
      },
      "<"
    );
}