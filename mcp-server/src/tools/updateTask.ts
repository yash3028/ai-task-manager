
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { AppDataSource } from "../database/data-source.js";
import { Task, TaskPriority, TaskStatus } from "../database/Task.js";

export function registerUpdateTaskTool(server: McpServer) {
  server.registerTool(
    "update_task",
    {
      description:
        "Update an existing task using its ID. You can update its title, description, due date, priority or status.",

      inputSchema: {
        id: z.number().int().positive(),
        title: z.string().trim().min(1).max(255).optional(),
        description: z.string().optional(),
        dueDate: z.string().nullable().optional(),
        priority: z.enum(TaskPriority).optional(),
        status: z.enum(TaskStatus).optional(),
      },
    },

    async ({ id, ...updates }) => {
      try {
        const taskRepository = AppDataSource.getRepository(Task);

        const task = await taskRepository.findOneBy({ id });

        if (!task) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text: `Task with ID ${id} was not found.`,
              },
            ],
          };
        }

        if (updates.dueDate) {
          const parsedDate = new Date(
            `${updates.dueDate}T00:00:00.000Z`
          );

          if (
            Number.isNaN(parsedDate.getTime()) ||
            parsedDate.toISOString().slice(0, 10) !== updates.dueDate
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

        Object.assign(task, updates);

        const updatedTask = await taskRepository.save(task);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  message: "Task updated successfully",
                  task: updatedTask,
                },
                null,
                2
              ),
            },
          ],
        };
      } catch (error) {
        console.error("Update task error:", error);

        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Failed to update task.",
            },
          ],
        };
      }
    }
  );
}
