
const eras = {

    triassic: {

        title: "Triassic period",

        date: "252–201 million years ago",

        subtitle: "The dawn of the dinosaurs.",

        image: "triassic.jpg",

        climate:
            "Generally hot and dry, with seasonal rainfall.",

        plants:
            "Conifers, cycads, ferns and early seed plants.",

        geography:
            "Most land was united in the supercontinent Pangaea.",

        event:
            "The first dinosaurs appeared and began to diversify.",

        species:
            "Plateosaurus, Coelophysis, Herrerasaurus."

    },

    jurassic: {

        title: "Jurassic period",

        date: "201–145 million years ago",

        subtitle: "The age of truly towering giants.",

        image: "jurassic.jpg",

        climate:
            "Generally warm, with humid forests in many regions.",

        plants:
            "Towering conifers, cycads and abundant ferns.",

        geography:
            "Pangaea began to break apart into separate continents.",

        event:
            "Giant sauropods diversified, and early birds appeared.",

        species:
            "Brachiosaurus, Stegosaurus, Diplodocus, Allosaurus."

    },

    cretaceous: {

        title: "Cretaceous period",

        date: "145–66 million years ago",

        subtitle: "The final chapter of the dinosaur age.",

        image: "cretaceous.jpg",

        climate:
            "Generally warm, with high global sea levels.",

        plants:
            "Flowering plants diversified alongside ancient forests.",

        geography:
            "Continents became increasingly separated.",

        event:
            "Ended with a mass extinction that eliminated non-avian dinosaurs.",

        species:
            "Tyrannosaurus rex, Triceratops, Spinosaurus, Ankylosaurus."

    }

};


export function initTimeMachine() {

    const buttons = document.querySelectorAll(".era-tab");

    const image = document.getElementById("era-image");


    function renderEra(eraName) {

        const era = eras[eraName];

        if (!era) return;


        // UPDATE IMAGE

        image.src =
            `assets/images/eras/${era.image}`;

        image.alt =
            `${era.title} prehistoric landscape`;


        // UPDATE INFORMATION

        document.getElementById("era-title").textContent =
            era.title;

        document.getElementById("era-date").textContent =
            era.date;

        document.getElementById("era-subtitle").textContent =
            era.subtitle;

        document.getElementById("era-climate").textContent =
            era.climate;

        document.getElementById("era-plants").textContent =
            era.plants;

        document.getElementById("era-geography").textContent =
            era.geography;

        document.getElementById("era-event").textContent =
            era.event;

        document.getElementById("era-species").textContent =
            era.species;


        // UPDATE ACTIVE BUTTON

        buttons.forEach(button => {

            const isActive =
                button.dataset.era === eraName;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }


    // BUTTON CLICK EVENTS

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            renderEra(button.dataset.era);

        });

    });


    // DEFAULT PERIOD

    renderEra("jurassic");

}
