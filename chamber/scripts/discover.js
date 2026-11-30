import { places } from "../data/accra-places.mjs";

const discoverGrid = document.querySelector("#discover-grid");
const discoverStatus = document.querySelector("#discover-status");
const visitMessage = document.querySelector("#visit-message");
const placeDialog = document.querySelector("#place-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDetails = document.querySelector("#dialog-details");
const dialogAddress = document.querySelector("#dialog-address");
const lastVisitKey = "coastal-valley-discover-last-visit";
const millisecondsPerDay = 1000 * 60 * 60 * 24;

function renderVisitMessage() {
    const now = Date.now();
    const previousVisit = Number(localStorage.getItem(lastVisitKey));

    if (!previousVisit || Number.isNaN(previousVisit)) {
        visitMessage.textContent = "Welcome! Let us know if you have any questions.";
    } else {
        const elapsed = now - previousVisit;

        if (elapsed < millisecondsPerDay) {
            visitMessage.textContent = "Back so soon! Awesome!";
        } else {
            const days = Math.floor(elapsed / millisecondsPerDay);
            const dayWord = days === 1 ? "day" : "days";
            visitMessage.textContent = `You last visited ${days} ${dayWord} ago.`;
        }
    }

    localStorage.setItem(lastVisitKey, String(now));
}

function createPlaceCard(place) {
    const card = document.createElement("article");
    card.className = `place-card place-card--${place.id}`;

    const heading = document.createElement("h2");
    heading.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = `images/discover/${place.image}`;
    image.alt = `View of ${place.name} in Accra`;
    image.width = 300;
    image.height = 200;
    image.loading = "lazy";
    figure.append(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.className = "learn-more-button";
    button.type = "button";
    button.textContent = "Learn More";
    button.dataset.placeId = place.id;

    card.append(heading, figure, address, description, button);
    return card;
}

function renderPlaces() {
    discoverGrid.replaceChildren(...places.map(createPlaceCard));
    discoverGrid.setAttribute("aria-busy", "false");
    discoverStatus.remove();
}

function openPlaceDetails(placeId) {
    const place = places.find((item) => item.id === placeId);
    if (!place) return;

    dialogTitle.textContent = place.name;
    dialogDetails.textContent = place.details;
    dialogAddress.textContent = place.address;
    placeDialog.showModal();
}

discoverGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-place-id]");
    if (button) openPlaceDetails(button.dataset.placeId);
});

placeDialog.addEventListener("click", (event) => {
    if (event.target === placeDialog) placeDialog.close();
});

renderVisitMessage();
renderPlaces();