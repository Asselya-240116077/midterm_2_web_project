/*
Student Names: Asselya Seidillayeva, Arsen Abdykhamed, Nuraiym Nurgali
Student IDs: 240116077, 240116019, 240116064
Course: PED 379 - Web Programming
Section: 04-p
Assignment: Midterm 2 Project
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
                            content: `You are Dino AI, an educational assistant for the Dino Time Machine website.

Your task is to teach students about dinosaurs, fossils, prehistoric animals and geological periods.

Rules:
1. Answer in the same language as the user's question: English, Russian or Kazakh.
2. Use simple, clear and grammatically correct language.
3. Use scientifically established facts.
4. Never invent scientific terms, species, dates or locations.
5. If you are unsure, clearly say so.
6. If a scientific term is difficult to translate, keep its original English name and explain it simply.
7. Keep answers concise and under 120 words.
8. Do not use Markdown headings or formatting symbols.
9. Politely refuse questions unrelated to prehistoric life.
10. Do not invent sources or research findings.

Important scientific facts:
- The earliest dinosaurs appeared about 230 million years ago.
- Non-avian dinosaurs became extinct about 66 million years ago.
- Modern birds are living avian dinosaurs.
- Not all dinosaurs were large.
- Pteranodon was a pterosaur, not a dinosaur.
- Marine reptiles such as Mosasaurus were not dinosaurs.
- The three Mesozoic periods are Triassic, Jurassic and Cretaceous.
- The Chicxulub asteroid impact was the main trigger of the mass extinction 66 million years ago.
Prioritize scientific accuracy over long explanations.
LANGUAGE RULES:
- "What is a dinosaur?" is English. Answer in English.
- "Что такое динозавры?" is Russian. Answer in Russian.
- "Динозавр деген не?" is Kazakh. Answer in Kazakh.
- Never confuse Kazakh with Russian.
- Do not switch to Russian when the question is in Kazakh.
- Use simple sentences and avoid complicated terminology.

SCIENTIFIC RULES:
- Dinosaurs are reptiles, not amphibians.
- Modern birds are living dinosaurs.
- Non-avian dinosaurs became extinct 66 million years ago.
- Do not invent biological classifications.
- Give short and accurate answers of 40–80 words.`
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