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

    // Avoid autoplaying the decorative hero video when reduced motion is requested.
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
        // Stagger sibling cards slightly for a more editorial, flowing entrance.
        revealItems.forEach((item, index) => {
            const siblings = item.parentElement ? Array.from(item.parentElement.children).filter((child) => child.classList.contains("reveal")) : [];
            const siblingIndex = siblings.indexOf(item);
            item.style.setProperty("--reveal-delay", `${Math.max(0, siblingIndex) * 110}ms`);
            revealObserver.observe(item);
        });
    }

    // Duplicate the social cards to create a seamless, automatic marquee.
    const socialsTrack = document.querySelector(".socials-track");
    const socialsGroup = socialsTrack?.querySelector(".socials-group");
    if (socialsTrack && socialsGroup && !reduceMotion.matches) {
        const duplicateGroup = socialsGroup.cloneNode(true);
        duplicateGroup.setAttribute("aria-hidden", "true");
        duplicateGroup.querySelectorAll(".reveal").forEach((item) => item.classList.remove("reveal", "is-visible"));
        socialsTrack.appendChild(duplicateGroup);
    }


    // Keep gallery footage still when the visitor prefers reduced motion.
    if (reduceMotion.matches) {
        document.querySelectorAll(".campus-gallery-video video").forEach((video) => video.pause());
    }

    // Campus photo wall: accessible previous/next controls for the horizontal carousel.
    document.querySelectorAll(".campus-gallery-section").forEach((section) => {
        const track = section.querySelector(".campus-gallery-track");
        const previous = section.querySelector("[data-gallery-prev]");
        const next = section.querySelector("[data-gallery-next]");
        if (!track) return;
        const moveGallery = (direction) => {
            const card = track.querySelector(".campus-gallery-card");
            const amount = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
            track.scrollBy({ left: direction * amount, behavior: reduceMotion.matches ? "auto" : "smooth" });
        };
        previous?.addEventListener("click", () => moveGallery(-1));
        next?.addEventListener("click", () => moveGallery(1));
    });

    // Add a lightweight reading-progress line and restrained hero parallax.
    const progressBar = document.querySelector(".scroll-progress");
    const updateScrollEffects = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        if (progressBar) progressBar.style.transform = `scaleX(${progress / 100})`;
        if (heroVideo && !reduceMotion.matches && window.scrollY < window.innerHeight) {
            heroVideo.style.setProperty("--hero-scroll", `${window.scrollY * 0.16}px`);
        }
    };
    updateScrollEffects();
    window.addEventListener("scroll", updateScrollEffects, { passive: true });

    // Respect reduced-motion changes made while the page is open.
    reduceMotion.addEventListener?.("change", (event) => {
        if (heroVideo && event.matches) {
            heroVideo.pause();
            heroVideo.removeAttribute("autoplay");
            heroVideo.style.removeProperty("--hero-scroll");
        }
    });
});
