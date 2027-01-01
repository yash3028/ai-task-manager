import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { chatWithOllama, type OllamaMessage } from "./services/ollama.js";

async function main() {
  const rl = readline.createInterface({
    input,
    output,
  });

  const userMessage = await rl.question("\nWhat would you like to do? ");

  rl.close();
  const client = new Client({
    name: "todo-ai-agent",
    version: "1.0.0",
  });

  const transport = new StdioClientTransport({
    command: "npx",
    args: ["tsx", "src/index.ts"],
  });

  try {
    await client.connect(transport);

    console.log("Connected to MCP server!");

    const tools = await client.listTools();

    const ollamaTools = tools.tools.map((tool) => {
      const schema = tool.inputSchema as {
        properties?: Record<string, unknown>;
        required?: string[];
      };

      return {
        type: "function",
        function: {
          name: tool.name,
          description: tool.description ?? "",
          parameters: {
            type: "object",
            properties: schema.properties ?? {},
            required: schema.required ?? [],
          },
        },
      };
    });

    console.log("\nTools sent to Qwen:");
    console.log(JSON.stringify(ollamaTools, null, 2));

    const messages: OllamaMessage[] = [
      {
        role: "system",
        content:
          "You are an AI task manager. When the user asks to create a task, use the create_task function.",
      },
      {
        role: "user",
        content: userMessage,
      },
    ];

    const response = await chatWithOllama(messages, ollamaTools);

    const toolCalls = response.message.tool_calls;

    if (!toolCalls || toolCalls.length === 0) {
      console.log("\nQwen response:", response.message.content);
      return;
    }

    const toolResults = [];

    for (const toolCall of toolCalls) {
      console.log("\nExecuting tool:", toolCall.function.name);

      const result = await client.callTool({
        name: toolCall.function.name,
        arguments: toolCall.function.arguments,
      });

      console.log("\nMCP Tool Result:");
      console.log(JSON.stringify(result, null, 2));

      toolResults.push({
        toolCall,
        result,
      });
    }

    const finalMessages: OllamaMessage[] = [
      {
        role: "system" as const,
        content:
          "You are a helpful AI task manager. Explain the result of the operation clearly to the user. Never claim an operation succeeded if the tool result indicates an error.",
      },
      {
        role: "user" as const,
        content: userMessage,
      },
      {
        role: "assistant" as const,
        content: response.message.content,
        tool_calls: toolCalls,
      },
      ...toolResults.map(({ toolCall, result }) => ({
        role: "tool" as const,
        content: JSON.stringify(result),
        tool_name: toolCall.function.name,
      })),
    ];

    const finalResponse = await chatWithOllama(finalMessages);

    console.log("\nFinal AI Response:");
    console.log(finalResponse.message.content);
  } finally {
    await client.close();
  }
}

main().catch(console.error);
