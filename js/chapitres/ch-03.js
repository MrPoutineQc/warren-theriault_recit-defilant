import { gsap, ScrollTrigger } from "../main.js";

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
  const [systemImg] = chapter.images;

  const paragraphesHtml = chapter.paragraphes
    .map((p) => `<p>${p}</p>`)
    .join("");

  return `
    <img src="${systemImg.src}" alt="${systemImg.alt}" class="${systemImg.class}" />

    <h2>${chapter.sousTitre}</h2>
    ${paragraphesHtml}
  `;
}

export function animate(section, chapter) {
  const systemImg = section.querySelector(".system-img");
  if (!systemImg) return;

  const systemTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: "top top",
      end: "+=500%",
      scrub: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      markers: true,
    },
  });

  systemTimeline
    // Pause initiale (remplace le .set avec duration)
    .to({}, { duration: 5 })
    // Apparition de l'image
    .to(systemImg, {
      opacity: 1,
      duration: 5,
    })
    // Temps de maintien à l'écran
    .to({}, { duration: 10 })
    // Disparition de l'image
    .to(systemImg, {
      opacity: 0,
      duration: 5,
    });
}