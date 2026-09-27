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
const mobileNavLinks = document.querySelector(".nav-links");
const mobileNavActions = document.querySelector(".nav-actions");

menuToggle.addEventListener("click", () => {
    mobileNavLinks.classList.toggle("open");
    mobileNavActions.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        mobileNavLinks.classList.remove("open");
        mobileNavActions.classList.remove("open");
    });
});