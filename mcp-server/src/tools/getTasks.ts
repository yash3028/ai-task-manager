
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { AppDataSource } from "../database/data-source.js";
import { Task, TaskStatus } from "../database/Task.js";

export function registerGetTasksTool(server: McpServer) {
  server.registerTool(
    "get_tasks",
    {
      description:
        "Retrieve tasks from the task manager. Optionally filter by task status.",

      inputSchema: {
        status: z.enum(TaskStatus).optional(),
      },
    },

    async ({ status }) => {
      try {
        const taskRepository = AppDataSource.getRepository(Task);

        const tasks = await taskRepository.find({
          where: status ? { status } : {},
          order: {
            createdAt: "DESC",
          },
        });

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  message:
                    tasks.length > 0
                      ? "Tasks retrieved successfully"
                      : "No tasks found",
                  count: tasks.length,
                  tasks,
                },
                null,
                2
              ),
            },
          ],
        };
      } catch (error) {
        console.error("Get tasks error:", error);

        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Failed to retrieve tasks.",
            },
          ],
        };
      }
    }
  );
}
