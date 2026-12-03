const contactForm = document.querySelector("#contact-form");
const submittedAt = document.querySelector("#submitted-at");

contactForm.addEventListener("submit", () => {
    submittedAt.value = new Date().toISOString();
});
