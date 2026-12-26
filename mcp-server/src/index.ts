import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "todo-mcp-server",
  version: "1.0.0",
});

server.registerTool(
  "hello",
  {
    description: "Returns a greeting message",
    inputSchema: {
      name: z.string().describe("Name of the user"),
    },
  },
  async ({ name }) => {
    return {
      content: [
        {
          type: "text",
          text: `Hello ${name}! Welcome to the AI Task Manager.`,
        },
      ],
    };
  },
);

const transport = new StdioServerTransport();

await server.connect(transport);
