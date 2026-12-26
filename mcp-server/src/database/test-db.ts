
import { AppDataSource } from "./data-source.js";

try {
  await AppDataSource.initialize();

  console.log("MySQL connected successfully!");

  const tables = await AppDataSource.query(
    "SHOW TABLES"
  );

  console.log("Database tables:", tables);

  await AppDataSource.destroy();
} catch (error) {
  console.error("Database connection failed:", error);
  process.exitCode = 1;
}
