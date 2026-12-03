const tipsUrl = new URL("../data/bookkeeping-tips.json", import.meta.url);
const tipGrid = document.querySelector("#tip-grid");
const statusMessage = document.querySelector("#tips-status");
const searchInput = document.querySelector("#tip-search");
const categorySelect = document.querySelector("#tip-category");
const savedOnlyCheckbox = document.querySelector("#saved-only");
const savedCount = document.querySelector("#saved-count");
const detailDialog = document.querySelector("#tip-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogDetails = document.querySelector("#dialog-details");
const dialogAction = document.querySelector("#dialog-action");
const storageKey = "clearledger-saved-tips";
let tips = [];

function getSavedTips() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.error("Could not read saved tips from local storage.", error);
        return [];
    }
}

function saveTipIds(ids) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(ids));
    } catch (error) {
        statusMessage.textContent = "Your browser could not save favorites. Check its storage settings.";
        console.error("Could not save tips to local storage.", error);
    }
}

function createTipCard(tip, savedIds) {
    const article = document.createElement("article");
    article.className = "tip-card";

    const category = document.createElement("p");
    category.className = "tip-category";
    category.textContent = tip.category;

    const heading = document.createElement("h2");
    heading.textContent = tip.title;

    const frequency = document.createElement("p");
    frequency.className = "tip-frequency";
    frequency.textContent = `Review: ${tip.frequency}`;

    const summary = document.createElement("p");
    summary.className = "tip-summary";
    summary.textContent = tip.summary;

    const action = document.createElement("p");
    action.className = "tip-action";
    action.textContent = `Try this: ${tip.nextStep}`;

    const controls = document.createElement("div");
    controls.className = "tip-card-controls";

    const detailsButton = document.createElement("button");
    detailsButton.className = "button button-secondary";
    detailsButton.type = "button";
    detailsButton.dataset.action = "details";
    detailsButton.dataset.tipId = tip.id;
    detailsButton.textContent = "More details";

    const saveButton = document.createElement("button");
    saveButton.className = "button button-save";
    saveButton.type = "button";
    saveButton.dataset.action = "save";
    saveButton.dataset.tipId = tip.id;
    const isSaved = savedIds.includes(tip.id);
    saveButton.setAttribute("aria-pressed", String(isSaved));
    saveButton.textContent = isSaved ? "Saved" : "Save tip";

    controls.append(detailsButton, saveButton);
    article.append(category, heading, frequency, summary, action, controls);
    return article;
}

function updateSavedCount(savedIds) {
    savedCount.textContent = `${savedIds.length} saved ${savedIds.length === 1 ? "tip" : "tips"}`;
}

function renderTips() {
    const savedIds = getSavedTips();
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categorySelect.value;

    const visibleTips = tips.filter((tip) => {
        const matchesSearch = `${tip.title} ${tip.summary} ${tip.category}`.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "all" || tip.category === selectedCategory;
        const matchesSaved = !savedOnlyCheckbox.checked || savedIds.includes(tip.id);
        return matchesSearch && matchesCategory && matchesSaved;
    });

    tipGrid.replaceChildren(...visibleTips.map((tip) => createTipCard(tip, savedIds)));
    updateSavedCount(savedIds);
    statusMessage.textContent = visibleTips.length
        ? `Showing ${visibleTips.length} of ${tips.length} bookkeeping tips.`
        : "No tips match those filters. Try another search or category.";
}

function openTipDetails(tipId) {
    const tip = tips.find((item) => item.id === tipId);
    if (!tip) return;

    dialogTitle.textContent = tip.title;
    dialogCategory.textContent = `${tip.category} · ${tip.frequency}`;
    dialogDetails.textContent = tip.details;
    dialogAction.textContent = `A first step: ${tip.nextStep}`;
    detailDialog.showModal();
}

function toggleSavedTip(tipId) {
    const savedIds = getSavedTips();
    const updatedIds = savedIds.includes(tipId)
        ? savedIds.filter((id) => id !== tipId)
        : [...savedIds, tipId];

    saveTipIds(updatedIds);
    renderTips();
}

async function loadTips() {
    try {
        const response = await fetch(tipsUrl);
        if (!response.ok) throw new Error(`Tips request failed (${response.status}).`);
        const data = await response.json();
        if (!Array.isArray(data) || data.length < 15) {
            throw new Error("The tips data file must contain at least 15 items.");
        }

        tips = data;
        renderTips();
        tipGrid.setAttribute("aria-busy", "false");
    } catch (error) {
        tipGrid.setAttribute("aria-busy", "false");
        statusMessage.textContent = "Tips could not be loaded. Open this page through Live Server and check the data file.";
        console.error(error);
    }
}

searchInput.addEventListener("input", renderTips);
categorySelect.addEventListener("change", renderTips);
savedOnlyCheckbox.addEventListener("change", renderTips);

tipGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    if (button.dataset.action === "save") toggleSavedTip(button.dataset.tipId);
    if (button.dataset.action === "details") openTipDetails(button.dataset.tipId);
});

detailDialog.addEventListener("click", (event) => {
    if (event.target === detailDialog) detailDialog.close();
});

loadTips();
