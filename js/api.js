/*
Student Names: Asselya Seidillayeva, Arsen Abdykhamed, Nuraiym Nurgali
Student IDs: 240116077, 240116019, 240116064
Course: PED 379 - Web Programming
Section: 04-p
Assignment: Midterm 2 Project
*/

const API_URL = "https://en.wikipedia.org/api/rest_v1/page/summary/";

let requestId = 0;

export async function loadDinosaurInfo(name) {
    const currentRequest = ++requestId;
    const status = document.getElementById("api-status");
    const content = document.getElementById("api-content");
    const source = document.getElementById("api-source");

    // Loading state
    status.textContent = "Loading encyclopedia information...";
    status.dataset.state = "loading";
    content.textContent = "";
    source.hidden = true;

    try {
        const title = name === "Tyrannosaurus rex"
            ? "Tyrannosaurus"
            : name;

        const response = await fetch(API_URL + encodeURIComponent(title));

        // Ignore outdated requests
        if (currentRequest !== requestId) return;

        // Empty state
        if (response.status === 404) {
            status.textContent = "No additional information found.";
            status.dataset.state = "empty";
            return;
        }

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (currentRequest !== requestId) return;

        if (!data.extract || data.type === "disambiguation") {
            status.textContent = "No additional information found.";
            status.dataset.state = "empty";
            return;
        }

        // Success state
        status.textContent = "Encyclopedia information loaded successfully.";
        status.dataset.state = "success";
        content.textContent = data.extract;

        source.href =
            data.content_urls?.desktop?.page ||
            "https://en.wikipedia.org/wiki/" + encodeURIComponent(title);

        source.hidden = false;

    } catch (error) {
        if (currentRequest !== requestId) return;

        // Error state
        status.textContent = "Unable to load information. Please try again later.";
        status.dataset.state = "error";
        console.warn("API request failed:", error.message);
    }
}