const searchButton = document.querySelector("#searchButton");
const searchOverlay = document.querySelector("#searchOverlay");
const searchClose = document.querySelector(".search-close");
const searchInput = document.querySelector("#searchInput");

function openSearch() {
    searchOverlay.classList.add("open");
    searchOverlay.setAttribute("aria-hidden", "false");
    window.setTimeout(() => searchInput.focus(), 200);
}

function closeSearch() {
    searchOverlay.classList.remove("open");
    searchOverlay.setAttribute("aria-hidden", "true");
}

searchButton.addEventListener("click", openSearch);
searchClose.addEventListener("click", closeSearch);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSearch();
});

document.querySelectorAll(".heart").forEach((button) => {
    button.addEventListener("click", () => {
        button.classList.toggle("active");
        button.textContent = button.classList.contains("active") ? "♥" : "♡";
    });
});
