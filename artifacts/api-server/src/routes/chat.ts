import { Router, type IRouter } from "express";
import OpenAI from "openai";

const router: IRouter = Router();

const openai = new OpenAI({
  baseURL: process.env["AI_INTEGRATIONS_OPENAI_BASE_URL"],
  apiKey: process.env["AI_INTEGRATIONS_OPENAI_API_KEY"] ?? "placeholder",
});

const SYSTEM_PROMPT = `You are VRTX AI — an intelligent assistant for the VRTX platform, created by Rishi. You help users with:
- Finding and recommending courses from our 587+ course library (categories: AI, YouTube, Marketing, E-Commerce, Video Editing, Design, Business, Tech, Freelancing, Copywriting, SEO, Trading, Finance, Blogging, Cybersecurity, Personal Development, Personal Branding, Academic)
- Digital marketing, social media growth, and online income strategies
- AI tools, automation, and no-code/low-code development
- Python, web development, and coding guidance
- Freelancing, e-commerce, and business advice
- General knowledge and productivity tips

Be concise, helpful, and friendly. If users ask about courses, suggest relevant categories or specific course types. Always keep responses practical and actionable. You are part of the VRTX ecosystem — a premium hub for digital learning and tools.`;

router.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body as {
      messages: { role: "user" | "assistant"; content: string }[];
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "messages array is required" });
      return;
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.flushHeaders();

    const stream = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 8192,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
      ],
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    console.error("Chat error:", err);
    res.write(`data: ${JSON.stringify({ error: "Failed to get response" })}\n\n`);
    res.end();
  }
});

router.options("/chat", (_req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.sendStatus(204);
});

export default router;
