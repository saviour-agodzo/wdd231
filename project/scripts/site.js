const yearElement = document.querySelector("#current-year");
const modifiedElement = document.querySelector("#last-modified");
const videoContainer = document.querySelector("[data-video-url]");

if (yearElement) yearElement.textContent = String(new Date().getFullYear());
if (modifiedElement) modifiedElement.textContent = document.lastModified;

if (videoContainer) {
    const videoUrl = videoContainer.dataset.videoUrl.trim();

    if (videoUrl) {
        const videoLink = document.createElement("a");
        videoLink.href = videoUrl;
        videoLink.target = "_blank";
        videoLink.rel = "noopener noreferrer";
        videoLink.textContent = "Watch the project demonstration video";
        videoContainer.replaceChildren(videoLink);
    }
}
