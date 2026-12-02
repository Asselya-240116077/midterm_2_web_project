/*
Student Names: Asselya Seidillayeva, Arsen Abdykhamed, Nuraiym Nurgali
Student IDs: 240116077, 240116019, 240116064
Course: PED 379 - Web Programming
Section: 04-p
Assignment: Midterm 2 Project
*/

const form = document.getElementById("dino-ai-form");
const input = document.getElementById("ai-question");
const answer = document.getElementById("ai-answer");
const button = document.getElementById("ai-submit");

function showAnswer(state, message) {
    answer.hidden = false;
    answer.dataset.state = state;
    answer.textContent = message;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const question = input.value.trim();

    if (question === "") {
        showAnswer("error", "Please enter a question.");
        return;
    }

    if (question.length < 3 || question.length > 500) {
        showAnswer("error", "Please enter a question between 3 and 500 characters.");
        return;
    }

    button.disabled = true;
    button.textContent = "Thinking...";
    showAnswer("loading", "✦ Dino AI is thinking...");

    try {
        const response = await fetch("/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question })
        });

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (!data.answer || data.answer.trim() === "") {
            showAnswer("empty", "No answer found.");
            return;
        }

        const cleanAnswer = data.answer
            .replace(/\*\*/g, "")
            .replace(/^#{1,6}\s+/gm, "")
            .replace(/`/g, "")
            .trim();

        showAnswer("success", "✦ DINO AI\n\n" + cleanAnswer);
    } catch (error) {
        showAnswer("error", "Unable to connect to Dino AI. Please try again.");
    } finally {
        button.disabled = false;
        button.textContent = "Ask AI ↗";
    }
});