
// Smooth reveal animation

const sections = document.querySelectorAll(
    '.hero, .videos, .about, .contact'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});

/* CREATE FLOATING PARTICLES */

const particleContainer = document.getElementById("particles");

if (particleContainer &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration =
            (Math.random() * 10 + 8) + "s";

        particle.style.animationDelay =
            (Math.random() * 10) + "s";

        particleContainer.appendChild(particle);
    }
}

/* LOADING SCREEN */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 700);
    }
});

/* MOUSE GLOW */

const mouseGlow = document.getElementById("mouseGlow");

if (mouseGlow &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    document.addEventListener("mousemove", (event) => {
        mouseGlow.style.left = event.clientX + "px";
        mouseGlow.style.top = event.clientY + "px";
    });
}
