
// TIMEFOLD - Interactive History Archive

// Historical Timeline Data

const events = [
    {
        year: "3000 BCE",
        title: "Ancient Egyptian Civilization",
        description: "The development of one of the world's earliest civilizations."
    },
    {
        year: "2560 BCE",
        title: "Great Pyramid of Giza",
        description: "The construction of the famous Great Pyramid in Egypt."
    },
    {
        year: "500 BCE",
        title: "Ancient Greek Civilization",
        description: "Philosophy, mathematics and democratic ideas flourished."
    },
    {
        year: "1498 CE",
        title: "Sea Route to India",
        description: "Vasco da Gama reached India by sea."
    },
    {
        year: "1969 CE",
        title: "Moon Landing",
        description: "Apollo 11 carried the first humans to the Moon."
    },
    {
        year: "2020 CE",
        title: "Digital Transformation",
        description: "Digital technology became increasingly important worldwide."
    }
];

// Display Timeline

const timelineContainer =
    document.getElementById("timelineContainer");

events.forEach(event => {
    const item = document.createElement("div");

    item.className = "timeline-item";

    const year = document.createElement("h3");
    year.textContent = event.year + " - " + event.title;

    const description = document.createElement("p");
    description.textContent = event.description;

    item.appendChild(year);
    item.appendChild(description);

    timelineContainer.appendChild(item);
});


// Compare Historical Eras

const eraInfo = {
    "Ancient Egypt": {
        period: "c. 3100 BCE onward",
        details: "Known for pyramids, hieroglyphics, pharaohs and the Nile civilization."
    },

    "Ancient Greece": {
        period: "c. 800 BCE onward",
        details: "Known for philosophy, mathematics, architecture and early democracy."
    },

    "Medieval Period": {
        period: "c. 500–1500 CE",
        details: "A period of kingdoms, trade networks and major cultural developments."
    },

    "Modern Era": {
        period: "c. 1500 CE onward",
        details: "Marked by scientific developments, industrialization and digital technology."
    }
};

document.getElementById("compareBtn")
.addEventListener("click", function() {

    const first = document.getElementById("era1").value;
    const second = document.getElementById("era2").value;

    const result = document.getElementById("compareResult");

    if (first === second) {
        result.textContent = "Please select two different historical eras.";
        return;
    }

    result.innerHTML = "";

    [first, second].forEach(era => {

        const heading = document.createElement("h3");
        heading.textContent = era;

        const period = document.createElement("p");
        period.textContent = "Period: " + eraInfo[era].period;

        const details = document.createElement("p");
        details.textContent = eraInfo[era].details;

        result.appendChild(heading);
        result.appendChild(period);
        result.appendChild(details);

    });

});


// Saved Journey

const saveInput = document.getElementById("saveInput");
const saveBtn = document.getElementById("saveBtn");
const savedList = document.getElementById("savedList");

let savedEvents = [];

try {
    savedEvents = JSON.parse(
        localStorage.getItem("timefoldSaved") || "[]"
    );

    if (!Array.isArray(savedEvents)) {
        savedEvents = [];
    }
} catch {
    savedEvents = [];
}


// Save Event

function saveJourney() {

    const value = saveInput.value.trim();

    if (value === "") {
        alert("Please enter a historical event.");
        return;
    }

    savedEvents.push(value);

    localStorage.setItem(
        "timefoldSaved",
        JSON.stringify(savedEvents)
    );

    saveInput.value = "";

    displaySaved();
}


// Display Saved Events

function displaySaved() {

    savedList.innerHTML = "";

    if (savedEvents.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No saved events yet.";
        savedList.appendChild(message);
        return;
    }

    savedEvents.forEach((event, index) => {

        const item = document.createElement("div");
        item.className = "saved-item";

        const title = document.createElement("span");
        title.textContent = event;

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "REMOVE";

        remove.addEventListener("click", () => {

            savedEvents.splice(index, 1);

            localStorage.setItem(
                "timefoldSaved",
                JSON.stringify(savedEvents)
            );

            displaySaved();
        });

        item.appendChild(title);
        item.appendChild(remove);

        savedList.appendChild(item);
    });
}


// Button Events

saveBtn.addEventListener("click", saveJourney);

saveInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        saveJourney();
    }
});


// Initialize Website

displaySaved();

console.log("TIMEFOLD Website Loaded Successfully!");
