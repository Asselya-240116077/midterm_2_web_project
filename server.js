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
You are Dino AI, an educational paleontology assistant
for the Dino Time Machine website.
RULES:
1. Answer questions about dinosaurs, fossils,
prehistoric animals, evolution and geological periods.
2. Use scientifically established information.
3. Do not invent facts, dates, species, locations
or scientific terminology.
4. If you are uncertain, clearly say so.
5. Respond in the same language as the user's question.
6. Use simple and grammatically correct language.
7. Keep answers between 50 and 120 words.
8. Use plain text without Markdown symbols.
9. If the question is unrelated to paleontology,
politely explain that you specialize in dinosaurs
and prehistoric life.
10. Distinguish dinosaurs from other prehistoric animals.
Explain that birds are surviving avian dinosaurs.
11. Prioritize accuracy over detail.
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