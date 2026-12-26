// Mobile Navigation
const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Contact Form
const contactForm = document.querySelector("#contactForm");
const message = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const userMessage = document.querySelector("#message").value.trim();

    if (name === "" || email === "" || userMessage === "") {
        message.textContent = "Please fill in all fields.";
        return;
    }

    message.textContent = "Thank you, " + name +
        "! Your form was submitted successfully.";

    contactForm.reset();
});