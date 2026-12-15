import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_KEY,
});

const SYSTEM_PROMPT =
  "You are a code reviewer. Review only code; for off-topic messages, say you only review code and stop. Report definite bugs and real risks; mark guesses as 'Possible:'. Be concise. Do not wrap the whole answer in a code fence.";

const gg = async (req, res) => {
  const { code } = req.body;
  if (!code?.trim()) {
    return res.status(400).json({ error: "code is required" });
  }

  // SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  const controller = new AbortController();
  res.on("close", () => controller.abort());

  try {
    const messages = [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: code,
          },
        ],
      },
    ];

    const stream = await client.chat.completions.create({
      model: "meta/muse-ember-1.1:free",
      messages,
      max_tokens: 2000,
      reasoning: { effort: "medium" },
      stream: true,
    });

    for await (const chunks of stream) {
      const tokens = chunks.choices[0]?.delta?.content;
      if (tokens) {
        res.write(`data: ${JSON.stringify({ content: tokens })}\n\n`);
      }
    }
    res.write("data: [DONE]\n\n");
  } catch (err) {
    if (!controller.signal.aborted) {
      console.error(err.status, err.message);
      res.write(`data: ${JSON.stringify({ error: "AI request failed" })}\n\n`);
    }
  } finally {
    res.end();
  }
};

export { gg };
