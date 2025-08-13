// chatbot.ts

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function sendMessageToOpenRouter(
  messages: ChatMessage[],
  model: string = "mistralai/mistral-7b-instruct"
): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  const url = import.meta.env.VITE_API_URL; // ✅ Safe

  if (!apiKey) {
    throw new Error("OpenRouter API key is missing in .env file");
  }

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      messages
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter API error: ${errorText}`);
  }

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content;
  return reply || "No response from assistant.";
}

