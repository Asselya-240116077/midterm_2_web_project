
import { dinosaurs } from "./dinosaurs.js";
import { loadDinosaurInfo } from "./api.js";

export function initExplorer() {

    const grid = document.getElementById("dinosaur-grid");
    const search = document.getElementById("dino-search");
    const emptyState = document.getElementById("empty-state");
    const note = document.getElementById("explorer-note");

    const periodButtons = document.querySelectorAll("[data-period]");
    const dietButtons = document.querySelectorAll("[data-diet]");

    const modal = document.getElementById("dino-modal");

    let selectedPeriod = "all";
    let selectedDiet = "all";
    let searchQuery = "";


    // RENDER DINOSAUR CARDS

    function renderDinosaurs(items) {

        grid.innerHTML = "";

        items.forEach(dino => {

            const card = document.createElement("article");

            card.className = "dino-card";

            card.innerHTML = `
                <div class="dino-image-wrapper">

                    <span class="dino-number">
                        ${String(dino.id).padStart(2, "0")}
                    </span>

                    <img
                        class="dino-image"
                        src="assets/images/dinosaurs/${dino.image}"
                        alt="${dino.name} reconstruction"
                        loading="lazy"
                    >

                </div>

                <div class="dino-card-content">

                    <h3>${dino.name}</h3>

                    <p class="dino-meta">
                        ${dino.period} · ${dino.diet} · ${dino.length}
                    </p>

                    <p class="dino-short">
                        ${dino.short}
                    </p>

                    <button
                        type="button"
                        class="dino-link"
                        data-id="${dino.id}"
                    >
                        Open field guide →
                    </button>

                </div>
            `;

            grid.appendChild(card);

        });

        emptyState.hidden = items.length !== 0;
        grid.hidden = items.length === 0;

        note.textContent =
            `Showing ${items.length} of ${dinosaurs.length} remarkable species.`;

    }


    // COMBINED FILTERS

    function applyFilters() {

        const filtered = dinosaurs.filter(dino => {

            const matchesName = dino.name
                .toLowerCase()
                .includes(searchQuery);

            const matchesPeriod =
                selectedPeriod === "all" ||
                dino.period === selectedPeriod;

            const matchesDiet =
                selectedDiet === "all" ||
                dino.diet === selectedDiet;

            return matchesName &&
                   matchesPeriod &&
                   matchesDiet;

        });

        renderDinosaurs(filtered);

    }


    // SEARCH

    search.addEventListener("input", event => {

        searchQuery = event.target.value
            .trim()
            .toLowerCase();

        applyFilters();

    });


    // ACTIVE FILTER BUTTON

    function updateActive(buttons, selected) {

        buttons.forEach(button => {

            const isActive = button === selected;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }


    // PERIOD FILTER

    periodButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedPeriod = button.dataset.period;

            updateActive(periodButtons, button);

            applyFilters();

        });

    });


    // DIET FILTER

    dietButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedDiet = button.dataset.diet;

            updateActive(dietButtons, button);

            applyFilters();

        });

    });


    // RESET FILTERS

    document
        .getElementById("reset-filters")
        .addEventListener("click", () => {

            selectedPeriod = "all";
            selectedDiet = "all";
            searchQuery = "";

            search.value = "";

            updateActive(periodButtons, periodButtons[0]);
            updateActive(dietButtons, dietButtons[0]);

            applyFilters();

        });


    // OPEN DINOSAUR DETAILS

    function openDetails(id) {

        const dino = dinosaurs.find(
            item => item.id === id
        );

        if (!dino) return;

        document.getElementById("modal-number").textContent =
            `SPECIES FIELD GUIDE / ${String(id).padStart(2, "0")}`;

        document.getElementById("modal-name").textContent =
            dino.name;

        const image = document.getElementById("modal-image");

        image.src =
            `assets/images/dinosaurs/${dino.image}`;

        image.alt = `${dino.name} reconstruction`;

        document.getElementById("modal-period").textContent =
            `${dino.period.toUpperCase()} PERIOD`;

        document.getElementById("modal-length").textContent =
            dino.length;

        document.getElementById("modal-diet").textContent =
            dino.diet;

        document.getElementById("modal-type").textContent =
            dino.type;

        document.getElementById("modal-description").textContent =
            dino.description;

        modal.showModal();

        modal.scrollTop = 0;

        loadDinosaurInfo(dino.name);

    }


    // EVENT DELEGATION

    grid.addEventListener("click", event => {

        const button = event.target.closest(".dino-link");

        if (button) {

            openDetails(Number(button.dataset.id));

        }

    });


    // CLOSE MODAL

    document
        .getElementById("modal-close")
        .addEventListener("click", () => {

            modal.close();

        });

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.close();

        }

    });


    // INITIAL RENDER

    applyFilters();

}
