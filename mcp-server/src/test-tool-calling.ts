
import { chatWithOllama } from "./services/ollama.js";

async function main() {
  const response = await chatWithOllama(
    [
      {
        role: "user",
        content:
          "Create a task called Learn Docker with description Understand Docker networking and priority high.",
      },
    ],
    [
      {
        type: "function",
        function: {
          name: "create_task",
          description: "Create a new task in the task manager.",
          parameters: {
            type: "object",
            properties: {
              title: { type: "string" },
              description: { type: "string" },
              priority: {
                type: "string",
                enum: ["low", "medium", "high"],
              },
            },
            required: ["title", "description", "priority"],
          },
        },
      },
    ]
  );

  console.log("Normal response:", response.message.content);
  console.log("Tool calls:", response.message.tool_calls);
}

main().catch(console.error);
