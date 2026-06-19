// services/claudeService.js
// ⚠️  POC ONLY: API key is stored client-side.
// Before any public release, move this call to a backend proxy.

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const CLAUDE_MODEL = "claude-sonnet-4-6";

/**
 * Analyzes a screenshot and returns plain-English navigation steps.
 * @param {string} base64Image - Base64-encoded image (no data URI prefix)
 * @param {string} mimeType - e.g. "image/jpeg" or "image/png"
 * @param {string} userQuestion - Optional extra context from the user
 */
export async function analyzeScreenshot(base64Image, mimeType = "image/jpeg", userQuestion = "") {
  const apiKey = process.env.EXPO_PUBLIC_CLAUDE_API_KEY;

  if (!apiKey) {
    throw new Error("Missing EXPO_PUBLIC_CLAUDE_API_KEY in environment variables.");
  }

  const prompt = userQuestion
    ? `The user is confused and asks: "${userQuestion}"\n\nLook at this screenshot and give them clear, simple, numbered steps to solve their problem. Use plain everyday language — no tech jargon. If you can see the screen they're on, reference specific buttons or labels visible in the image.`
    : `The user is confused by what they see in this screenshot. Describe what app or screen this appears to be, then give them clear, simple, numbered steps explaining what they can do here and how to navigate it. Use plain everyday language — no tech jargon. Be friendly and patient, as if helping a family member.`;

  const response = await fetch(CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mimeType,
                data: base64Image,
              },
            },
            {
              type: "text",
              text: prompt,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error?.error?.message || "Failed to analyze screenshot.");
  }

  const data = await response.json();
  return data.content?.[0]?.text ?? "Sorry, I couldn't understand that screen. Try again with a clearer screenshot.";
}

/**
 * Answers a plain-text "How do I..." question without a screenshot.
 * @param {string} question - The user's question
 */
export async function answerQuestion(question) {
  const apiKey = process.env.EXPO_PUBLIC_CLAUDE_API_KEY;

  if (!apiKey) {
    throw new Error("Missing EXPO_PUBLIC_CLAUDE_API_KEY in environment variables.");
  }

  const response = await fetch(CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `The user is not very tech-savvy and needs help navigating an app or website. They ask: "${question}"\n\nGive them clear, simple, numbered steps. Use plain everyday language — no tech jargon. Be friendly and patient. If you're not sure which version of an app they have, give the most common answer and note it may look slightly different on their device.`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error?.error?.message || "Failed to get an answer.");
  }

  const data = await response.json();
  return data.content?.[0]?.text ?? "Sorry, I couldn't find an answer. Try rephrasing your question.";
}
