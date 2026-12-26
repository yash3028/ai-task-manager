import "reflect-metadata";
import dotenv from "dotenv";
import { DataSource } from "typeorm";
import { Task } from "./Task.js";

dotenv.config({ path: "../.env" });

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3307),
  username: process.env.DB_USERNAME!,
  password: process.env.DB_PASSWORD!,
  database: process.env.DB_DATABASE!,

  entities: [Task],

  synchronize: true,
  logging: true,
});
