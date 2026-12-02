
const API_URL =
    "https://en.wikipedia.org/api/rest_v1/page/summary/";

let requestId = 0;

export async function loadDinosaurInfo(name) {

    const currentRequest = ++requestId;

    const status = document.getElementById("api-status");
    const content = document.getElementById("api-content");
    const source = document.getElementById("api-source");

    // LOADING STATE

    status.textContent = "Loading encyclopedia information...";
    status.dataset.state = "loading";

    content.textContent = "";
    source.hidden = true;

    try {

        const title = name === "Tyrannosaurus rex"
        ? "Tyrannosaurus"
        : name;

        const response = await fetch(
            API_URL + encodeURIComponent(title)
        );

        // Ignore outdated requests

        if (currentRequest !== requestId) return;

        // EMPTY STATE

        if (response.status === 404) {

            status.textContent =
                "No additional information found.";

            status.dataset.state = "empty";

            return;

        }

        // HTTP ERROR

        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );

        }

        // JSON PARSING

        const data = await response.json();

        if (currentRequest !== requestId) return;

        if (!data.extract || data.type === "disambiguation") {

            status.textContent =
                "No additional information found.";

            status.dataset.state = "empty";

            return;

        }

        // SUCCESS STATE

        status.textContent =
            "Encyclopedia information loaded successfully.";

        status.dataset.state = "success";

        content.textContent = data.extract;

        source.href =
            data.content_urls?.desktop?.page ||
            "https://en.wikipedia.org/wiki/" +
            encodeURIComponent(title);

        source.hidden = false;

    } catch (error) {

        if (currentRequest !== requestId) return;

        // ERROR STATE

        status.textContent =
            "Unable to load information. Please try again later.";

        status.dataset.state = "error";

        console.warn("API request failed:", error.message);

    }

}
