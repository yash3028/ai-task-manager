import { Client } from "@modelcontextprotocol/sdk/client/index.js";

import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const client = new Client({
  name: "todo-mcp-client",
  version: "1.0.0",
});

const transport = new StdioClientTransport({
  command: "npx",
  args: ["tsx", "src/index.ts"],
});

async function main() {
  try {
    await client.connect(transport);

    console.log("Connected to MCP server!");

    const tools = await client.listTools();

    console.log(
      "Available tools:",
      tools.tools.map((tool) => tool.name),
    );

    const result = await client.callTool({
      name: "create_task",
      arguments: {
        title: "Learn MCP Client Integration",
        description: "Connect MCP client with MCP server",
        dueDate: "2026-12-28",
        priority: "high",
      },
    });

    console.log("Create task response:");
    console.log(result);
  } finally {
    await client.close();
  }
}

main().catch(console.error);
