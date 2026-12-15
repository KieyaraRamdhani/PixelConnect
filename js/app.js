// Pixel Connect shared interactions: mobile navigation and accessible scroll reveals.
document.addEventListener("DOMContentLoaded", () => {
    // Toggle the mobile navigation and keep its accessibility state in sync.
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", () => {
            const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
            menuButton.setAttribute("aria-expanded", String(!isExpanded));
            navLinks.classList.toggle("is-open", !isExpanded);
        });

        // Close the mobile menu after a visitor chooses a destination.
        navLinks.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                menuButton.setAttribute("aria-expanded", "false");
                navLinks.classList.remove("is-open");
            }
        });

        // Close the menu when the visitor clicks outside the navigation.
        document.addEventListener("click", (event) => {
            if (!event.target.closest(".site-header")) {
                menuButton.setAttribute("aria-expanded", "false");
                navLinks.classList.remove("is-open");
            }
        });
    }


    // Switch the floating navigation to its navy scroll state.
    const siteNav = document.querySelector(".site-nav");
    if (siteNav) {
        const updateNavOnScroll = () => {
            siteNav.classList.toggle("is-scrolled", window.scrollY > 40);
        };
        updateNavOnScroll();
        window.addEventListener("scroll", updateNavOnScroll, { passive: true });
    }
\n    // Avoid autoplaying the decorative hero video when reduced motion is requested.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const heroVideo = document.querySelector(".hero-video");
    if (heroVideo && reduceMotion.matches) {
        heroVideo.pause();
        heroVideo.removeAttribute("autoplay");
    }

    // Reveal content as it enters the viewport; keep it visible if observers are unsupported.
    const revealItems = document.querySelectorAll(".reveal");
    if (revealItems.length && "IntersectionObserver" in window && !reduceMotion.matches) {
        document.documentElement.classList.add("js-reveal");
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
    }
});
