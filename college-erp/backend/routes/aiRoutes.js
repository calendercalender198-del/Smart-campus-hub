const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");

// Simple AI endpoint reused for Chatbot, Study Planner, Resume Builder,
// Quiz Generator, Notes Generator etc - just change the "prompt" sent
// from the frontend for each feature.
router.post("/ask", protect, async (req, res) => {
  try {
    const { prompt } = req.body;
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await response.json();
    const text = data.content?.map((c) => c.text || "").join("\n") || "";
    res.json({ reply: text });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
