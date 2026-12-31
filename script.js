const cursor = document.querySelector(".custom-cursor");

if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    document.addEventListener("mousemove", (event) => {
        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";
    });

    const clickableElements = document.querySelectorAll(
        "a, button, .project-card"
    );

    clickableElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {
            cursor.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
            cursor.classList.remove("hover");
        });

    });
}
/* PRELOADER */

window.addEventListener("load", () => {
    const preloader = document.querySelector(".preloader");

    if (preloader) {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 1200);
    }
});
/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    ".about, .projects, .contact, .project-card"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});
/* DARK AND LIGHT MODE */

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

    const savedTheme = localStorage.getItem("lumina-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        themeToggle.textContent = "☾";
    }

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        themeToggle.textContent = isLight ? "☾" : "☼";

        localStorage.setItem(
            "lumina-theme",
            isLight ? "light" : "dark"
        );

    });
}