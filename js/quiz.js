
/* ===================================
   MINI QUIZ AND MUSEUM TICKET
=================================== */

const questions = [

    {
        question: "Which of these animals was NOT a dinosaur?",

        options: [
            "Triceratops",
            "Pteranodon",
            "Stegosaurus",
            "Tyrannosaurus rex"
        ],

        correct: 1,

        explanation:
            "Pteranodon was a flying reptile called a pterosaur, not a dinosaur."
    },

    {
        question: "During which period did Stegosaurus live?",

        options: [
            "Triassic",
            "Cretaceous",
            "Jurassic",
            "Ice Age"
        ],

        correct: 2,

        explanation:
            "Stegosaurus lived during the Late Jurassic period."
    },

    {
        question: "Which dinosaur had three facial horns?",

        options: [
            "Triceratops",
            "Diplodocus",
            "Allosaurus",
            "Spinosaurus"
        ],

        correct: 0,

        explanation:
            "Triceratops is famous for its three facial horns and large skull frill."
    },

    {
        question: "What was the main diet of Brachiosaurus?",

        options: [
            "Fish",
            "Other dinosaurs",
            "Insects",
            "Plants"
        ],

        correct: 3,

        explanation:
            "Brachiosaurus was a herbivore that fed on prehistoric vegetation."
    },

    {
        question: "Approximately when did non-avian dinosaurs become extinct?",

        options: [
            "230 million years ago",
            "66 million years ago",
            "10 million years ago",
            "1 million years ago"
        ],

        correct: 1,

        explanation:
            "Non-avian dinosaurs became extinct approximately 66 million years ago."
    }

];


const STORAGE_KEY = "dino-quiz-progress-v1";


export function initQuiz() {

    const content =
        document.getElementById("quiz-content");

    const counter =
        document.getElementById("quiz-counter");

    const progress =
        document.getElementById("quiz-progress-bar");

    const ticket =
        document.getElementById("museum-ticket");

    const ticketNumber =
        document.getElementById("ticket-number");

    const storageWarning =
        document.getElementById("quiz-storage-warning");


    // DEFAULT QUIZ STATE

    let state = {

        attempts: 0,

        current: null,

        ticket: null

    };


    // LOAD SAVED PROGRESS

    try {

        const saved =
            localStorage.getItem(STORAGE_KEY);

        if (saved) {

            const parsed = JSON.parse(saved);

            if (
                parsed &&
                Number.isInteger(parsed.attempts) &&
                parsed.attempts >= 0
            ) {

                state = parsed;

            }

        }

    } catch (error) {

        storageWarning.hidden = false;

        console.warn("Unable to load quiz progress.");

    }


    // SAVE PROGRESS

    function saveProgress() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(state)
            );

        } catch (error) {

            storageWarning.hidden = false;

            console.warn("Unable to save quiz progress.");

        }

    }


    // GENERATE UNIQUE TICKET ID

    function generateTicketId() {

        const bytes = new Uint8Array(4);

        crypto.getRandomValues(bytes);

        const code = Array.from(bytes)
            .map(number =>
                number.toString(16).padStart(2, "0")
            )
            .join("")
            .toUpperCase();

        return `DINO-${code}`;

    }


    // UPDATE TICKET

    function renderTicket() {

        ticket.hidden = !state.ticket;

        if (state.ticket) {

            ticketNumber.textContent =
                state.ticket.id;

        }

    }


    // START SCREEN

    function renderStart() {

        counter.textContent = "00 / 05";

        progress.style.width = "0%";

        content.innerHTML = `

            <div class="quiz-start">

                <span class="quiz-small-label">
                    READY TO EXPLORE?
                </span>

                <h3>Test your prehistoric knowledge.</h3>

                <p>
                    Answer five questions and discover
                    how much you know about the ancient world.
                </p>

                <p class="quiz-attempt-text">

                    ${
                        state.attempts === 0
                        ? "Your first attempt is eligible for a free museum ticket."
                        : "You can practice again. The ticket reward is limited to the first attempt."
                    }

                </p>

                <button type="button"
                    class="quiz-primary-button"
                    data-action="start">

                    Start quiz →

                </button>

            </div>

        `;

        renderTicket();

    }


    // START A NEW ATTEMPT

    function startQuiz() {

        if (
            state.current &&
            !state.current.finished
        ) {

            renderQuestion();

            return;

        }

        state.attempts++;

        state.current = {

            attempt: state.attempts,

            index: 0,

            answers: [],

            finished: false

        };

        saveProgress();

        renderQuestion();

    }


    // RENDER QUESTION

    function renderQuestion() {

        const current = state.current;

        const question =
            questions[current.index];

        const selected =
            current.answers[current.index];

        const answered =
            selected !== undefined;


        counter.textContent =

            `${String(current.index + 1).padStart(2, "0")} / 05`;


        progress.style.width =

            `${current.answers.length / questions.length * 100}%`;


        const letters = ["A", "B", "C", "D"];


        const optionsHTML =
            question.options.map((option, index) => {

                let answerClass = "";

                if (answered) {

                    if (index === question.correct) {

                        answerClass = "correct";

                    } else if (index === selected) {

                        answerClass = "incorrect";

                    }

                }

                return `

                    <button type="button"
                        class="quiz-option ${answerClass}"
                        data-answer="${index}"
                        ${answered ? "disabled" : ""}>

                        <span class="option-letter">
                            ${letters[index]}
                        </span>

                        <span>${option}</span>

                    </button>

                `;

            }).join("");


        content.innerHTML = `

            <p class="quiz-small-label">
                ATTEMPT ${String(current.attempt).padStart(2, "0")}
            </p>

            <h3 class="quiz-question">
                ${question.question}
            </h3>

            <div class="quiz-options">
                ${optionsHTML}
            </div>

            <div class="quiz-feedback" aria-live="polite">

                ${
                    answered

                    ? `

                        <p class="${
                            selected === question.correct
                            ? "feedback-correct"
                            : "feedback-incorrect"
                        }">

                            <strong>

                                ${
                                    selected === question.correct
                                    ? "Correct!"
                                    : "Not quite!"
                                }

                            </strong>

                            ${question.explanation}

                        </p>

                    `

                    : `

                        <p>
                            Choose one answer to reveal
                            the correct result.
                        </p>

                    `
                }

            </div>

            <div class="quiz-bottom">

                <span>
                    Question ${current.index + 1} of 5
                </span>

                <button type="button"
                    class="quiz-primary-button"
                    data-action="next"
                    ${answered ? "" : "disabled"}>

                    ${
                        current.index === questions.length - 1
                        ? "See results →"
                        : "Next question →"
                    }

                </button>

            </div>

        `;

        renderTicket();

    }


    // SELECT AN ANSWER

    function selectAnswer(answer) {

        const current = state.current;

        if (!current || current.finished) return;

        if (
            current.answers[current.index]
            !== undefined
        ) return;

        if (
            !Number.isInteger(answer) ||
            answer < 0 ||
            answer > 3
        ) return;


        current.answers[current.index] = answer;

        saveProgress();

        renderQuestion();

    }


    // NEXT QUESTION

    function nextQuestion() {

        const current = state.current;

        if (!current || current.finished) return;

        if (
            current.answers[current.index]
            === undefined
        ) return;


        if (current.index < questions.length - 1) {

            current.index++;

            saveProgress();

            renderQuestion();

        } else {

            finishQuiz();

        }

    }


    // CALCULATE SCORE

    function calculateScore() {

        return state.current.answers.reduce(
            (score, answer, index) => {

                if (
                    answer === questions[index].correct
                ) {

                    return score + 1;

                }

                return score;

            },
            0
        );

    }


    // FINISH QUIZ

    function finishQuiz() {

        if (
            state.current.answers.length
            !== questions.length
        ) return;


        const score = calculateScore();

        const firstAttempt =
            state.current.attempt === 1;


        // ONLY FIRST ATTEMPT AND PERFECT SCORE

        if (
            firstAttempt &&
            score === questions.length &&
            !state.ticket
        ) {

            state.ticket = {

                id: generateTicketId(),

                score: score,

                attempt: 1,

                date: new Date().toISOString()

            };

        }


        state.current.finished = true;

        saveProgress();

        renderResults();

    }


    // SHOW QUIZ RESULTS

    function renderResults() {

        const score = calculateScore();

        const attempt = state.current.attempt;

        const wonTicket =
            attempt === 1 && score === 5;


        counter.textContent = "05 / 05";

        progress.style.width = "100%";


        let title;

        let message;


        if (wonTicket) {

            title = "Outstanding, paleontologist!";

            message =
                "A perfect score on your first attempt! You have earned a free virtual museum ticket.";

        } else if (score === 5) {

            title = "Perfect score!";

            message =
                "Excellent knowledge! The museum ticket reward is only available on the first attempt.";

        } else if (score >= 3) {

            title = "Great exploration!";

            message =
                "You know your prehistoric world well. Keep exploring and try again.";

        } else {

            title = "Keep exploring!";

            message =
                "Every discovery starts somewhere. Explore the field guides and try again.";

        }


        content.innerHTML = `

            <div class="quiz-results">

                <p class="quiz-small-label">
                    EXPEDITION COMPLETE
                </p>

                <div class="quiz-score">
                    ${score}<span>/5</span>
                </div>

                <h3>${title}</h3>

                <p>${message}</p>

                <p class="quiz-attempt-text">
                    Attempt ${attempt}
                </p>

                ${
                    attempt === 1 && score < 5

                    ? `

                        <p class="reward-unavailable">
                            The first-attempt reward opportunity
                            has ended. You can still retake
                            the quiz without limits.
                        </p>

                    `

                    : ""
                }

                <button type="button"
                    class="quiz-primary-button"
                    data-action="start">

                    Retake quiz ↻

                </button>

                <a href="#explorer"
                    class="quiz-explore-link">

                    Continue exploring →

                </a>

            </div>

        `;

        renderTicket();

    }


    // DOWNLOAD TICKET AS SVG

    function downloadTicket() {

        if (!state.ticket) return;


        const svg = `

<svg xmlns="http://www.w3.org/2000/svg"
     width="1000"
     height="550"
     viewBox="0 0 1000 550">

    <rect width="1000" height="550"
        rx="30" fill="#183D32"/>

    <rect x="25" y="25"
        width="950" height="500"
        rx="20"
        fill="none"
        stroke="#D5EF75"
        stroke-width="2"/>

    <text x="65" y="80"
        font-family="Arial"
        font-weight="bold"
        font-size="25"
        fill="#D5EF75">
        DINO / TIME MACHINE
    </text>

    <text x="65" y="145"
        font-family="Arial"
        font-size="17"
        fill="#D5EF75">
        EXCLUSIVE EXPLORER REWARD
    </text>

    <text x="65" y="215"
        font-family="Georgia"
        font-size="55"
        fill="#F6F3E8">
        Free Museum Ticket
    </text>

    <text x="65" y="265"
        font-family="Arial"
        font-size="23"
        fill="#D2DBC9">
        Congratulations, paleontologist!
    </text>

    <line x1="65" y1="300"
        x2="935" y2="300"
        stroke="#527065"
        stroke-dasharray="10 8"/>

    <text x="65" y="345"
        font-family="Arial"
        font-size="16"
        fill="#D2DBC9">QUIZ SCORE</text>

    <text x="65" y="395"
        font-family="Georgia"
        font-size="42"
        fill="#D5EF75">5/5</text>

    <text x="375" y="345"
        font-family="Arial"
        font-size="16"
        fill="#D2DBC9">ATTEMPT</text>

    <text x="375" y="395"
        font-family="Georgia"
        font-size="42"
        fill="#D5EF75">01</text>

    <text x="680" y="345"
        font-family="Arial"
        font-size="16"
        fill="#D2DBC9">ADMISSION</text>

    <text x="680" y="395"
        font-family="Georgia"
        font-size="42"
        fill="#D5EF75">FREE</text>

    <text x="65" y="455"
        font-family="Arial"
        font-size="21"
        fill="#F6F3E8">
        ${state.ticket.id}
    </text>

    <text x="65" y="495"
        font-family="Arial"
        font-size="15"
        fill="#D2DBC9">
        Educational virtual museum pass. Not valid for physical admission.
    </text>

</svg>

        `;


        const blob = new Blob(
            [svg],
            { type: "image/svg+xml;charset=utf-8" }
        );


        const url =
            URL.createObjectURL(blob);


        const link =
            document.createElement("a");


        link.href = url;

        link.download =
            `${state.ticket.id}-Museum-Ticket.svg`;


        document.body.appendChild(link);

        link.click();

        link.remove();


        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 1000);

    }


    // EVENT DELEGATION

    content.addEventListener("click", event => {

        const answerButton =
            event.target.closest("[data-answer]");

        const actionButton =
            event.target.closest("[data-action]");


        if (answerButton) {

            selectAnswer(
                Number(answerButton.dataset.answer)
            );

        }


        if (actionButton) {

            const action =
                actionButton.dataset.action;


            if (action === "start") {

                startQuiz();

            }


            if (action === "next") {

                nextQuestion();

            }

        }

    });


    // DOWNLOAD EVENT

    document.getElementById("download-ticket")
        .addEventListener("click", downloadTicket);


    // RESTORE QUIZ AFTER PAGE REFRESH

    if (state.current) {

        if (state.current.finished) {

            renderResults();

        } else {

            renderQuestion();

        }

    } else {

        renderStart();

    }

}
