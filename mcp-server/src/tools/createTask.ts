
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { AppDataSource } from "../database/data-source.js";
import { Task, TaskPriority, TaskStatus } from "../database/Task.js";

export function registerCreateTaskTool(server: McpServer) {
  server.registerTool(
    "create_task",
    {
      description:
        "Create a new task with a title, description, deadline and priority.",

      inputSchema: {
        title: z.string().trim().min(1).max(255),
        description: z.string().optional(),
        dueDate: z.string().optional(),
        priority: z.enum(TaskPriority).optional(),
      },
    },

    async ({ title, description, dueDate, priority }) => {
      try {
        if (dueDate) {
          const parsedDate = new Date(`${dueDate}T00:00:00.000Z`);

          if (
            Number.isNaN(parsedDate.getTime()) ||
            parsedDate.toISOString().slice(0, 10) !== dueDate
          ) {
            return {
              isError: true,
              content: [
                {
                  type: "text",
                  text: "Invalid date. Use YYYY-MM-DD format.",
                },
              ],
            };
          }
        }

        const taskRepository = AppDataSource.getRepository(Task);

        const task = taskRepository.create({
          title,
          description: description ?? null,
          dueDate: dueDate ?? null,
          priority: priority ?? TaskPriority.MEDIUM,
          status: TaskStatus.PENDING,
        });

        const savedTask = await taskRepository.save(task);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  message: "Task created successfully",
                  task: savedTask,
                },
                null,
                2
              ),
            },
          ],
        };
      } catch (error) {
        console.error("Create task error:", error);

        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Failed to create task.",
            },
          ],
        };
      }
    }
  );
}
