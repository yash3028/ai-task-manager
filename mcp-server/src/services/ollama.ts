export interface OllamaToolCall {
  id: string;
  function: {
    index?: number;
    name: string;
    arguments: Record<string, unknown>;
  };
}

export interface OllamaMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string;

  tool_calls?: OllamaToolCall[];

  tool_name?: string;
}

export interface OllamaResponse {
  model: string;
  message: OllamaMessage;
  done: boolean;
}

export async function chatWithOllama(
  messages: OllamaMessage[],
  tools?: object[],
): Promise<OllamaResponse> {
  const response = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "qwen3:1.7b",
      messages,
      tools,
      stream: false,
      think: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama error: ${response.status}`);
  }

  return (await response.json()) as OllamaResponse;
}
