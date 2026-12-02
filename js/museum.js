
const exhibits = [

    {
        id: 1,

        title: "The bone-crushing bite",

        name: "Tyrannosaurus rex",

        period: "Late Cretaceous",

        age: "68–66 million years ago",

        type: "Fossil skull",

        location: "North America",

        image: "skull.jpg",

        short: "A massive skull that reveals the power of an ancient predator.",

        description:
            "The skull of Tyrannosaurus rex reveals extraordinary adaptations for hunting and feeding. Its massive jaws contained thick, serrated teeth capable of damaging and crushing bone. Scientists study skull fossils to understand feeding behavior, muscle structure and sensory abilities.",

        fact:
            "Tyrannosaurus rex had one of the strongest estimated bite forces among terrestrial animals."
    },

    {
        id: 2,

        title: "A giant, reassembled",

        name: "Diplodocus",

        period: "Late Jurassic",

        age: "154–150 million years ago",

        type: "Skeletal reconstruction",

        location: "North America",

        image: "skeleton.jpg",

        short: "An enormous skeleton reconstructed from prehistoric remains.",

        description:
            "Diplodocus was a giant sauropod dinosaur with an exceptionally long neck and tail. Paleontologists examine fossilized bones to reconstruct its skeleton and understand how such a massive animal moved, fed and survived.",

        fact:
            "Museum skeletons often contain a combination of original fossils and carefully reconstructed casts."
    },

    {
        id: 3,

        title: "Footsteps in stone",

        name: "Dinosaur track",

        period: "Mesozoic Era",

        age: "252–66 million years ago",

        type: "Trace fossil",

        location: "Worldwide",

        image: "footprint.jpg",

        short: "Ancient footprints preserved in layers of sediment.",

        description:
            "Dinosaur footprints formed when animals walked across soft sediment. Under suitable conditions, these impressions were buried and preserved as rock. Scientists study fossil tracks to estimate movement, walking speed and possible group behavior.",

        fact:
            "A footprint is a trace fossil because it records an animal's activity rather than a part of its body."
    },

    {
        id: 4,

        title: "A river hunter's tooth",

        name: "Spinosaurus",

        period: "Cretaceous",

        age: "Approximately 100 million years ago",

        type: "Fossil tooth",

        location: "North Africa",

        image: "tooth.jpg",

        short: "A conical tooth adapted for catching slippery prey.",

        description:
            "Spinosaurus possessed long jaws and relatively straight, conical teeth. These features suggest that fish formed an important part of its diet. Fossil teeth help researchers understand how extinct animals obtained and consumed food.",

        fact:
            "Many dinosaurs replaced their teeth repeatedly throughout their lives."
    },

    {
        id: 5,

        title: "A formidable claw",

        name: "Velociraptor",

        period: "Late Cretaceous",

        age: "Approximately 75–71 million years ago",

        type: "Fossil claw",

        location: "Central and East Asia",

        image: "claw.jpg",

        short: "A curved claw belonging to a specialized predator.",

        description:
            "Velociraptor possessed an enlarged, curved claw on the second toe of each foot. Researchers suggest that these claws may have helped restrain prey. Fossil claws provide important evidence about movement and predatory adaptations.",

        fact:
            "The real Velociraptor was much smaller than the animals commonly portrayed in popular movies."
    },

    {
        id: 6,

        title: "Life inside the shell",

        name: "Dinosaur eggs",

        period: "Mesozoic Era",

        age: "Various prehistoric periods",

        type: "Fossilized eggs",

        location: "Asia and other regions",

        image: "eggs.jpg",

        short: "A prehistoric nest preserving evidence of new life.",

        description:
            "Fossilized eggs and nests provide valuable information about dinosaur reproduction. Their arrangement, shell structure and occasionally preserved embryos help paleontologists investigate nesting habits and parental behavior.",

        fact:
            "Some fossilized dinosaur eggs contain preserved embryos, allowing scientists to study development before hatching."
    },

    {
        id: 7,

        title: "The backbone of a giant",

        name: "Sauropod dinosaur",

        period: "Jurassic and Cretaceous",

        age: "201–66 million years ago",

        type: "Fossil vertebra",

        location: "Worldwide",

        image: "vertebra.jpg",

        short: "A remarkable bone from the spine of a prehistoric giant.",

        description:
            "Sauropod vertebrae supported enormous bodies, long necks and tails. Many contained internal air spaces that reduced skeletal weight. Their structure helps researchers understand the remarkable anatomy of these gigantic animals.",

        fact:
            "Air-filled spaces in certain bones are also found in modern birds."
    },

    {
        id: 8,

        title: "Unearthing the story",

        name: "Paleontological excavation",

        period: "Mesozoic fossils",

        age: "Various prehistoric periods",

        type: "Excavation reconstruction",

        location: "Fossil sites worldwide",

        image: "excavation.jpg",

        short: "Discover how scientists carefully uncover the ancient past.",

        description:
            "Paleontologists carefully remove surrounding sediment using specialized tools. Every fossil is documented before extraction. Its position and geological context provide important clues about the environment and the animal's history.",

        fact:
            "Discovering a fossil is only the beginning. Cleaning, documenting and studying specimens can take years."
    }

];


// INITIALIZE MUSEUM

export function initMuseum() {

    const grid = document.getElementById("museum-grid");

    const modal = document.getElementById("museum-modal");

    const closeButton =
        document.getElementById("museum-modal-close");


    // RENDER MUSEUM CARDS

    function renderMuseum() {

        grid.innerHTML = "";

        exhibits.forEach(exhibit => {

            const card = document.createElement("article");

            card.className = "museum-card";

            card.innerHTML = `

                <div class="museum-card-image">

                    <img
                        src="assets/images/museum/${exhibit.image}"
                        alt="${exhibit.name} exhibit"
                        loading="lazy"
                    >

                </div>

                <div class="museum-card-content">

                    <p class="museum-card-number">

                        EXHIBIT ${String(exhibit.id).padStart(2, "0")}

                    </p>

                    <h3>${exhibit.title}</h3>

                    <p class="museum-card-name">
                        ${exhibit.name}
                    </p>

                    <p class="museum-card-period">
                        ${exhibit.period} · ${exhibit.type}
                    </p>

                    <p class="museum-card-description">
                        ${exhibit.short}
                    </p>

                    <button
                        type="button"
                        class="museum-link"
                        data-exhibit="${exhibit.id}"
                    >

                        Examine the exhibit →

                    </button>

                </div>

            `;

            grid.appendChild(card);

        });

    }


    // OPEN EXHIBIT DETAILS

    function openExhibit(id) {

        const exhibit = exhibits.find(
            item => item.id === id
        );

        if (!exhibit) return;


        document.getElementById(
            "museum-modal-number"
        ).textContent =
            `MUSEUM EXHIBIT / ${String(id).padStart(2, "0")}`;


        document.getElementById(
            "museum-modal-title"
        ).textContent = exhibit.title;


        const image =
            document.getElementById("museum-modal-image");

        image.src =
            `assets/images/museum/${exhibit.image}`;

        image.alt = `${exhibit.name} exhibit`;


        document.getElementById(
            "museum-modal-period"
        ).textContent =
            `${exhibit.period} · ${exhibit.age}`;


        document.getElementById(
            "museum-modal-type"
        ).textContent = exhibit.type;


        document.getElementById(
            "museum-modal-location"
        ).textContent = exhibit.location;


        document.getElementById(
            "museum-modal-description"
        ).textContent = exhibit.description;


        document.getElementById(
            "museum-modal-fact"
        ).textContent = exhibit.fact;


        modal.showModal();

        modal.scrollTop = 0;

    }


    // EVENT DELEGATION

    grid.addEventListener("click", event => {

        const button =
            event.target.closest(".museum-link");

        if (button) {

            openExhibit(
                Number(button.dataset.exhibit)
            );

        }

    });


    // CLOSE MODAL

    closeButton.addEventListener("click", () => {

        modal.close();

    });


    // CLOSE WHEN CLICKING OUTSIDE

    modal.addEventListener("click", event => {

        if (event.target !== modal) return;

        const rect = modal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            modal.close();

        }

    });


    // INITIAL RENDER

    renderMuseum();

}
