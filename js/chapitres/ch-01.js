const ch01 = document.querySelector(".ch-01")
const LeftDoor = document.querySelector(".leftDoor")
const RightDoor = document.querySelector(".rightDoor")

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".ch-01",
    start: "top top",
    end: "+=1500",
    scrub: 1,
    pin: true,
    markers: true
  }
});


tl.from(".ch-01 h2", {
  opacity: 0,
  y: 80,
  duration: 1
});

tl.to(".leftDoor", {
  xPercent: -100,
  duration: 2
}, "open");

tl.to(".rightDoor", {
  xPercent: 100,
  duration: 2
}, "open");