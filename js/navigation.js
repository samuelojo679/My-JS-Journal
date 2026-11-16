(function () {
    "use strict";

    const body = document.body;
    const base = body.dataset.base || "";
    const currentPage = body.dataset.page || "";
    const pages = [
        { id: "home", label: "Home", href: "index.html" },
        { id: "about", label: "About", href: "about.html" },
        { id: "projects", label: "Projects", href: "projects.html" },
        { id: "journey", label: "Learning Journey", href: "journey.html" },
        { id: "contact", label: "Contact", href: "contact.html" }
    ];

    const headerTarget = document.getElementById("site-header");
    const footerTarget = document.getElementById("site-footer");

    if (!document.querySelector(".whatsapp-float")) {
        const whatsappLink = document.createElement("a");
        whatsappLink.className = "whatsapp-float";
        whatsappLink.href = "https://wa.me/2348167935322?text=Hello%20Samuel%2C%20I%20found%20your%20JS%20Journal%20and%20would%20like%20to%20connect.";
        whatsappLink.target = "_blank";
        whatsappLink.rel = "noopener noreferrer";
        whatsappLink.setAttribute("aria-label", "Message Samuel O. Ojo on WhatsApp");
        whatsappLink.title = "Message on WhatsApp";
        whatsappLink.innerHTML = '<i class="bi bi-whatsapp" aria-hidden="true"></i>';
        body.appendChild(whatsappLink);
    }

    if (headerTarget) {
        const navLinks = pages.map(function (page) {
            const active = page.id === currentPage;
            return '<a href="' + base + page.href + '"' + (active ? ' aria-current="page"' : "") + ">" + page.label + "</a>";
        }).join("");

        headerTarget.innerHTML =
            '<header class="site-header">' +
                '<div class="container journal-container header-inner">' +
                    '<a class="brand-lockup" href="' + base + 'index.html" aria-label="My JS Journal home">' +
                        '<span class="brand-mark" aria-hidden="true">JS</span><span>My JS Journal</span>' +
                    "</a>" +
                    '<button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="primary-navigation">' +
                        '<i class="bi bi-list" aria-hidden="true"></i>' +
                    "</button>" +
                    '<nav class="site-nav" id="primary-navigation" aria-label="Main navigation">' + navLinks + "</nav>" +
                    '<div class="header-social" aria-label="Social profiles">' +
                        '<a class="social-link" href="https://github.com/samuelojo679" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><i class="bi bi-github" aria-hidden="true"></i></a>' +
                        '<a class="social-link" href="https://ng.linkedin.com/in/samuel-ojo-679orchid" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><i class="bi bi-linkedin" aria-hidden="true"></i></a>' +
                        '<a class="social-link" href="https://x.com/samorchid02?s=1" target="_blank" rel="noopener noreferrer" aria-label="X profile"><i class="bi bi-twitter-x" aria-hidden="true"></i></a>' +
                    "</div>" +
                "</div>" +
            "</header>";

        const toggle = headerTarget.querySelector(".menu-toggle");
        const navigation = headerTarget.querySelector(".site-nav");

        toggle.addEventListener("click", function () {
            const isOpen = toggle.getAttribute("aria-expanded") === "true";
            toggle.setAttribute("aria-expanded", String(!isOpen));
            toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
            toggle.querySelector("i").className = isOpen ? "bi bi-list" : "bi bi-x-lg";
            navigation.classList.toggle("is-open", !isOpen);
        });

        navigation.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                navigation.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open navigation menu");
                toggle.querySelector("i").className = "bi bi-list";
            }
        });

        if (currentPage === "home") {
            const hero = document.querySelector(".hero-section");

            if (hero && "IntersectionObserver" in window) {
                const heroObserver = new IntersectionObserver(function (entries) {
                    body.classList.toggle("nav-revealed", !entries[0].isIntersecting);
                }, { threshold: 0 });

                heroObserver.observe(hero);
            } else if (hero) {
                const updateNavigation = function () {
                    body.classList.toggle("nav-revealed", hero.getBoundingClientRect().bottom <= 0);
                };

                window.addEventListener("scroll", updateNavigation, { passive: true });
                updateNavigation();
            }
        }
    }

    if (footerTarget) {
        footerTarget.innerHTML =
            '<footer class="site-footer">' +
                '<div class="container journal-container">' +
                    '<div class="footer-main">' +
                        '<div>' +
                            '<a class="brand-lockup footer-brand" href="' + base + 'index.html" aria-label="My JS Journal home">' +
                                '<span class="brand-mark" aria-hidden="true">JS</span><span>My JS Journal</span>' +
                            "</a>" +
                            '<p class="footer-description">A record of learning JavaScript through practical projects, problem-solving and steady progress.</p>' +
                        "</div>" +
                        '<nav class="footer-navigation" aria-label="Footer navigation">' +
                            '<div class="footer-column"><h2>Explore</h2>' +
                                '<a href="' + base + 'index.html">Home</a>' +
                                '<a href="' + base + 'about.html">About</a>' +
                                '<a href="' + base + 'projects.html">Projects</a>' +
                            "</div>" +
                            '<div class="footer-column"><h2>More</h2>' +
                                '<a href="' + base + 'journey.html">Learning Journey</a>' +
                                '<a href="' + base + 'contact.html">Contact</a>' +
                            "</div>" +
                            '<div class="footer-column"><h2>Connect</h2>' +
                                '<a href="mailto:samuelojooladipupo@gmail.com">Email</a>' +
                                '<a href="https://wa.me/2348167935322" target="_blank" rel="noopener noreferrer">WhatsApp</a>' +
                                '<a href="https://github.com/samuelojo679" target="_blank" rel="noopener noreferrer">GitHub</a>' +
                                '<a href="https://ng.linkedin.com/in/samuel-ojo-679orchid" target="_blank" rel="noopener noreferrer">LinkedIn</a>' +
                                '<a href="https://x.com/samorchid02?s=1" target="_blank" rel="noopener noreferrer">X</a>' +
                            "</div>" +
                        "</nav>" +
                    "</div>" +
                    '<div class="footer-bottom">' +
                        '<span>© <span data-current-year></span> Samuel O. Ojo · My JS Journal</span>' +
                        '<a class="sqi-affiliation" href="https://sqi.edu.ng/" target="_blank" rel="noopener noreferrer" aria-label="Visit SQI College of ICT website">' +
                            '<span class="sqi-logo-frame"><img class="sqi-logo" src="' + base + 'assets/images/branding/sqi-logo.png" alt=""></span>' +
                            '<span class="sqi-affiliation-copy"><strong>SQI College of ICT</strong><small>My learning institution</small></span>' +
                            '<i class="bi bi-arrow-right-short" aria-hidden="true"></i>' +
                        "</a>" +
                    "</div>" +
                "</div>" +
            "</footer>";
    }
}());
