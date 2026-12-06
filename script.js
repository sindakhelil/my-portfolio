
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for your message! I will contact you soon.");

    contactForm.reset();
});
