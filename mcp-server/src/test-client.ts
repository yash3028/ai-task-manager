
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const transport = new StdioClientTransport({
  command: "node",
  args: ["dist/index.js"],
});

const client = new Client({
  name: "todo-test-client",
  version: "1.0.0",
});

try {
  await client.connect(transport);

  const tools = await client.listTools();
  console.log("Available tools:", tools.tools);

  const result = await client.callTool({
    name: "hello",
    arguments: {
      name: "Yashwanth",
    },
  });

  console.log("Tool response:", result);
} finally {
  await client.close();
}
