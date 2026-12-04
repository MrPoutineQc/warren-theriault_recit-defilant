import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  const [terre1 = {}, terre2 = {}, iss = {}, moon = {}] = chapter.images || [];

  const paragraphesHtml = (chapter.paragraphes || [])
    .map((p) => `<p class="earth-narration-step">${p}</p>`)
    .join("");

  return `
    <div class="ch-01">
      <h2>${chapter.sousTitre ?? ""}</h2>

      <h3>${chapter.sections?.[1]?.titreSection ?? ""}</h3>
      <div class="earth-narrative-stage">
        ${paragraphesHtml}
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
    </div>
  `;
}

export function animate(section, chapter) {
  const leftDoor = section.querySelector(".leftDoor");
  const rightDoor = section.querySelector(".rightDoor");
  const doors = section.querySelector(".doors");
  const issImg = section.querySelector(".iss-img");
  const earthImg2 = section.querySelector(".earth-img2");
  const moonImg = section.querySelector(".moon-img");

  // Ensure initial hidden state for ISS before doors close
  gsap.set(issImg, { opacity: 0 });

  const doorTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=1000%",
      scrub: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true, // Remove in production
    },
  });

  doorTimeline
    // 1. Close airlock doors
    .fromTo(leftDoor, { xPercent: -100 }, { xPercent: 0, ease: "none", duration: 3 })
    .fromTo(rightDoor, { xPercent: 100 }, { xPercent: 0, ease: "none", duration: 3 }, "<")

    // 2. Swap background scene behind closed doors
    .set(section.querySelectorAll(".earth-img, .ch-01 h2"), { opacity: 0 })
    .set(issImg, { opacity: 1 })
    .to({}, { duration: 3 }) // Hold closed briefly

    // 3. Zoom out from airlock to reveal ISS
    .to(doors, { scale: 0.01, opacity: 0, duration: 5 })
    .to(issImg, { scale: 0.3, duration: 5 }, "<")

    // 4. Transition past second Earth view to the Moon
    .to(earthImg2, { xPercent: -150, duration: 5 })
    .to(moonImg, { xPercent: -300, duration: 3 })
    .to([moonImg, issImg], { opacity: 0, duration: 3 });
}