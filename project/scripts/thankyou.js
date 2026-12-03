const search = new URLSearchParams(window.location.search);
const firstName = search.get("first-name")?.trim() || "there";
const confirmation = document.querySelector("#confirmation-message");
const details = {
    name: search.get("first-name") && search.get("last-name")
        ? `${search.get("first-name")} ${search.get("last-name")}`
        : "Not provided",
    business: search.get("business-name") || "Not provided",
    email: search.get("email") || "Not provided",
    interest: search.get("interest") || "Not provided",
    message: search.get("message") || "Not provided",
    submitted: search.get("submitted-at") || "Not provided"
};

confirmation.textContent = `Thank you, ${firstName}. Your inquiry details are shown below.`;
document.querySelector("#submitted-name").textContent = details.name;
document.querySelector("#submitted-business").textContent = details.business;
document.querySelector("#submitted-email").textContent = details.email;
document.querySelector("#submitted-interest").textContent = details.interest;
document.querySelector("#submitted-message").textContent = details.message;
document.querySelector("#submitted-date").textContent = details.submitted;
