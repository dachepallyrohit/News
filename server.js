require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const OpenAI = require("openai");

const app = express();
const port = process.env.AI_SERVER_PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "200kb" }));

app.use(
  "/api/summarize",
  rateLimit({
    windowMs: 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "ai-summary" });
});

app.post("/api/summarize", async (req, res) => {
  try {
    const { title = "", description = "", content = "" } = req.body || {};

    const combinedInput = `${title}\n\n${description}\n\n${content}`.trim();

    if (!combinedInput) {
      return res.status(400).json({ error: "No article text provided." });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res
        .status(500)
        .json({ error: "OPENAI_API_KEY is missing in server environment." });
    }

    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const openai = getOpenAIClient();

    if (!openai) {
      return res
        .status(500)
        .json({ error: "OPENAI_API_KEY is missing in server environment." });
    }

    const response = await openai.responses.create({
      model,
      input: [
        {
          role: "system",
          content:
            "You summarize news in simple human language. Do not add facts. Keep it concise and neutral.",
        },
        {
          role: "user",
          content: `Summarize this news in 2-3 short bullet points. If article text is insufficient, reply exactly: Not enough content.\n\n${combinedInput}`,
        },
      ],
      max_output_tokens: 160,
      temperature: 0.3,
    });

    const summary = (response.output_text || "").trim();

    if (!summary) {
      return res.status(502).json({ error: "Model returned empty summary." });
    }

    return res.json({ summary });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to generate summary.",
      details: error?.message || "Unknown error",
    });
  }
});

app.listen(port, () => {
  console.log(`AI summary server listening on port ${port}`);
});
