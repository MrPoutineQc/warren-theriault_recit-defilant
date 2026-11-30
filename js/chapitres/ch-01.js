import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  const [terre1, terre2, iss, moon] = chapter.images;

  const paragraphesPart1 = chapter.sections[0].paragraphes
    .map((p, index) => `<p${index === 0 ? ' class="ch-01-txt-1"' : ""}>${p}</p>`)
    .join("");

  const paragraphesPart2 = chapter.sections[1].paragraphes
    .map((p) => `<p>${p}</p>`)
    .join("");

  return `
    <div class="ch-01">
      <h2>${chapter.sousTitre}</h2>

      ${paragraphesPart1}

      <h3>${chapter.sections[1].titreSection}</h3>
      ${paragraphesPart2}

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
    </div>
  `;
}

export function animate(section, chapter) {
  const doorTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section, // Utilisez directement section (#ch-01)
      pin: true,
      start: "top top",
      end: "+=1000%",
      scrub: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true,
    },
  });

  doorTimeline
    .fromTo(
      section.querySelector(".leftDoor"),
      { xPercent: -100 },
      { xPercent: 0, ease: "none", duration: 3 }
    )
    .fromTo(
      section.querySelector(".rightDoor"),
      { xPercent: 100 },
      { xPercent: 0, ease: "none", duration: 3 },
      "<"
    )
    .set(section.querySelectorAll(".earth-img, .ch-01 h2"), { opacity: 0 })
    .set(section.querySelector(".iss-img"), { opacity: 1 })
    .to({}, { duration: 3 })
    .to(section.querySelector(".doors"), {
      scale: 0.01,
      opacity: 0,
      duration: 5,
    })
    .to(
      section.querySelector(".iss-img"),
      { scale: 0.3, duration: 5 },
      "<"
    )
    .to(section.querySelector(".doors"), { opacity: 0, duration: 3 })
    .to(section.querySelector(".earth-img2"), { xPercent: -150, duration: 5 })
    .to(section.querySelector(".doors"), { xPercent: -10, duration: 2 })
    .to(section.querySelector(".moon-img"), { xPercent: -300, duration: 3 })
    .to(section.querySelectorAll(".moon-img, .doors, .iss-img"), {
      opacity: 0,
      duration: 3,
    });
}