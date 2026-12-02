/*
Student Names: [Full names]
Student IDs: [Student IDs]
Course: PED 379 - Web Programming
Section: [Section]
Assignment: Midterm 2 Project
Project: Dino Time Machine
*/

require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json({ limit: "10kb" }));

// Serve frontend files
app.use("/assets", express.static(
    path.join(__dirname, "assets")
));

app.use("/js", express.static(
    path.join(__dirname, "js")
));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/styles.css", (req, res) => {
    res.sendFile(path.join(__dirname, "styles.css"));
});

app.get("/app.js", (req, res) => {
    res.sendFile(path.join(__dirname, "app.js"));
});

// AI endpoint
app.post("/api/ask", async (req, res) => {
    const question = req.body?.question;

    if (
        typeof question !== "string" ||
        !question.trim() ||
        question.length > 500
    ) {
        return res.status(400).json({
            error: "Please enter a valid question."
        });
    }

    if (!process.env.GROQ_API_KEY) {
        return res.status(500).json({
            error: "AI service is not configured."
        });
    }

    try {
        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization":
                        `Bearer ${process.env.GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: process.env.GROQ_MODEL
                        || "openai/gpt-oss-20b",

                    messages: [
                        {
                            role: "system",
                            content: `
You are Dino AI, a friendly educational
paleontology assistant.

Answer questions about dinosaurs,
fossils, prehistoric animals,
evolution and geological periods.

Provide accurate, clear and interesting
answers for students.

Respond in the user's language.

If a question is unrelated to prehistoric
life, politely redirect the user.

Do not invent scientific facts.
Explain uncertainty when necessary.
Keep answers concise.
Use plain text only.
Do not use Markdown symbols or asterisks.
Keep answers under 150 words.
                            `
                        },
                        {
                            role: "user",
                            content: question.trim()
                        }
                    ],

                    max_completion_tokens: 1024
                }),

                signal: AbortSignal.timeout(30000)
            }
        );

        if (!response.ok) {
            console.error("Groq status:", response.status);

            return res.status(502).json({
                error: "AI service is temporarily unavailable."
            });
        }

        const data = await response.json();

        const answer =
            data.choices?.[0]?.message?.content;

        res.json({
            answer: answer?.trim() || ""
        });

    } catch (error) {
        console.error("AI error:", error.message);

        res.status(500).json({
            error: "Unable to connect to the AI service."
        });
    }
});

// Start server
app.listen(PORT, "127.0.0.1", () => {
    console.log(
        `Dino Time Machine running at http://localhost:${PORT}`
    );
});