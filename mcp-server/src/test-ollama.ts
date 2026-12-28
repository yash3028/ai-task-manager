import { chatWithOllama } from "./services/ollama.js";

async function main() {

  const response = await chatWithOllama([
    {
      role: "system",
      content: "You are a helpful AI assistant.",
    },
    {
      role: "user",
      content: "What is an AI Task Manager? Explain in 3 sentences.",
    },
  ]);

  console.log("Qwen 3 Response:");
  console.log(response);
}

main().catch(console.error);