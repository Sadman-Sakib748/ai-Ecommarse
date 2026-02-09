import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const r = await ai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }],
    });

    return res.json({
      reply: r.choices[0].message.content,
      source: "ai",
    });
  } catch (error) {
    console.error("AI ERROR:", error.code || error.message);

    // 🔥 QUOTA / RATE LIMIT FALLBACK
    if (
      error.code === "insufficient_quota" ||
      error.status === 429
    ) {
      return res.json({
        reply:
          "🤖 AI is currently busy or unavailable. Please browse products or try again later.",
        source: "fallback",
      });
    }

    return res.status(500).json({
      error: "AI service failed",
    });
  }
};
