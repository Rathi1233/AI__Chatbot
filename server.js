require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Chat route
app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        console.log("User:", userMessage);

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "openai/gpt-3.5-turbo", // free model
                messages: [
                    { role: "user", content: userMessage }
                ]
            })
        });

        const data = await response.json();

        console.log("FULL RESPONSE:", JSON.stringify(data, null, 2));

        const reply =
            data.choices?.[0]?.message?.content ||
            "⚠️ No response";

        console.log("Bot:", reply);

        res.json({ reply });

    } catch (error) {
        console.error(error);
        res.json({
            reply: "⚠️ Error connecting to OpenRouter"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});