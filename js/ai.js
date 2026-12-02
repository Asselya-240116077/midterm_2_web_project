/*
Student Names: [Full names]
Student IDs: [Student IDs]
Course: PED 379 - Web Programming
Section: [Section]
Assignment: Midterm 2 Project
*/

const form = document.getElementById("dino-ai-form");
const input = document.getElementById("ai-question");
const answer = document.getElementById("ai-answer");
const button = document.getElementById("ai-submit");

// Display API states
function showAnswer(state, message) {
    answer.hidden = false;
    answer.dataset.state = state;
    answer.textContent = message;
}

// Submit AI question
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const question = input.value.trim();

    // Validation
    if (question.length < 3 || question.length > 500) {
        showAnswer(
            "error",
            "Please enter a question between 3 and 500 characters."
        );
        return;
    }

    // Loading
    button.disabled = true;
    button.textContent = "Thinking...";

    showAnswer(
        "loading",
        "✦ Dino AI is thinking..."
    );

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

        // Empty state
        if (!data.answer?.trim()) {
            showAnswer("empty", "No answer found.");
            return;
        }

        // Clean AI response
        const cleanAnswer = data.answer
            .replace(/\*\*/g, "")
            .replace(/^#{1,6}\s+/gm, "")
            .replace(/`/g, "")
            .trim();

        // Success
        showAnswer(
            "success",
            "✦ DINO AI\n\n" + cleanAnswer
        );
    } catch (error) {

        // Error
        showAnswer(
            "error",
            "Unable to connect to Dino AI. Please try again."
        );

    } finally {

        button.disabled = false;
        button.textContent = "Ask AI ↗";

    }

});