const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

const emailInput = document.getElementById("cf-email");

emailInput.addEventListener("invalid", () => {
    emailInput.setCustomValidity("Please enter a valid email address.");
});

emailInput.addEventListener("input", () => {
    emailInput.setCustomValidity("");
});

emailjs.init("gtJfTtxXRPC9gbA86");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    emailjs.sendForm("service_ch1sa8x", "template_toa64mj", contactForm)
        .then(() => {
            formStatus.textContent = "Thank you! You will be notified soon.";
            formStatus.className = "form-status success";
            contactForm.reset();
        })
        .catch(() => {
            formStatus.textContent = "Something went wrong. Please try again.";
            formStatus.className = "form-status error";
        });
});

const menuToggle = document.getElementById("menuToggle");
const navInner = document.querySelector(".nav-inner");

menuToggle.addEventListener("click", () => {
    const isOpen = navInner.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navInner.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navInner.classList.contains("menu-open")) {
        navInner.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.focus();
    }
});
