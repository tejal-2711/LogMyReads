//route for AI summary feature
import express from "express";
import { fetchSummary } from "../services/wiki.js";
import { getSession } from "../services/llama.js";

const router = express.Router();

router.post("/api/summary", async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Book title is required" });
  try {
    const baseSummary = await fetchSummary(title);
    const prompt = `
Here’s an overview of "${title}":
${baseSummary}

Please craft a concise and engaging 3–5 sentence summary to help someone decide whether to read it.
`;
    const session = getSession();
    const aiSummary = await session.prompt(prompt);
    res.json({ summary: aiSummary.trim() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "AI generation error" });
  }
});

export default router;
