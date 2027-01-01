import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { AppDataSource } from "./database/data-source.js";
import { registerCreateTaskTool } from "./tools/createTask.js";
import { registerGetTasksTool } from "./tools/getTasks.js";
import { registerUpdateTaskTool } from "./tools/updateTask.js";

await AppDataSource.initialize();

console.error("Database connected successfully!");

const server = new McpServer({
  name: "todo-mcp-server",
  version: "1.0.0",
});

registerCreateTaskTool(server);
registerGetTasksTool(server);
registerUpdateTaskTool(server);

const transport = new StdioServerTransport();

await server.connect(transport);