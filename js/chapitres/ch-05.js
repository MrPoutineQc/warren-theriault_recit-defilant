import { gsap, ScrollTrigger } from "../main.js";
import { Chart, registerables } from "https://cdn.jsdelivr.net/npm/chart.js@4.6.1/+esm";

Chart.register(...registerables);
gsap.registerPlugin(ScrollTrigger);

// État initial
gsap.set(".blackhole-img", {
    scale: 5,
    rotation: 0,
    opacity: 0
});

gsap.set([
    ".blackhole-title",
    ".blackhole-subtitle",
    ".blackhole-chart"
], {
    opacity: 0,
    y: 40
});

// Timeline
const blackholeTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".blackhole",
        start: "top top",
        end: "+=8000",
        scrub: 1,
        pin: ".blackhole",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        markers: true
    }
});

// APPARITION INITIALE
blackholeTimeline.to(".blackhole-img", {
    scale: 1,
    opacity: 1,
    duration: 4,
    ease: "power2.out"
});

blackholeTimeline.to(".blackhole-title", {
    opacity: 1,
    y: 0,
    duration: 2
});

blackholeTimeline.to(".blackhole-subtitle", {
    opacity: 1,
    y: 0,
    duration: 2
});

// ENTRÉE DANS LE TROU NOIR
blackholeTimeline.to([
    ".blackhole-title",
    ".blackhole-subtitle"
], {
    opacity: 0,
    y: -40,
    duration: 10
});

blackholeTimeline.to(".blackhole-img", {
    scale: 20,
    opacity: 0,
    duration: 10,
    ease: "power2.in"
});

// INTÉRIEUR DU TROU NOIR
blackholeTimeline.to(".blackhole-chart", {
    opacity: 1,
    y: 0,
    duration: 3
});

blackholeTimeline.to({}, {
    duration: 25
});

// SORTIE DU TROU NOIR
blackholeTimeline.to(".blackhole-chart", {
    opacity: 0,
    y: 0,
    duration: 3
});

blackholeTimeline.fromTo(".blackhole-img", {
    scale: 20,
    opacity: 0
}, {
    scale: 1,
    opacity: 1,
    duration: 5,
    ease: "power2.out"
});

blackholeTimeline.to(".blackhole-title", {
    opacity: 1,
    y: 0,
    duration: 2
});

blackholeTimeline.to(".blackhole-subtitle", {
    opacity: 1,
    y: 0,
    duration: 2
});

// --- INITIALISATION DU GRAPHIQUE CHART.JS ---
const ctx = document.getElementById("blackholeChart");

if (ctx) {
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Terre", "Soleil", "Sagittarius A*", "M87*"],
            datasets: [
                {
                    label: "Rayon de Schwarzschild (échelle illustrative)",
                    data: [0.009, 3, 12000000, 19000000000],
                    backgroundColor: "rgba(168, 85, 247, 0.5)",
                    borderColor: "rgba(192, 132, 252, 1)",
                    borderWidth: 2,
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: "#cbd5e1" },
                    grid: { color: "rgba(255, 255, 255, 0.1)" }
                },
                y: {
                    type: "logarithmic",
                    ticks: { color: "#cbd5e1" },
                    grid: { color: "rgba(255, 255, 255, 0.1)" }
                }
            }
        }
    });
}