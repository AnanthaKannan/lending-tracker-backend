import mongoose from "mongoose";
import { app } from "./app.js";
import { connectToDatabase } from "./config/database.js";
import { env } from "./config/env.js";

async function startServer(): Promise<void> {
  await connectToDatabase();

  const server = app.listen(env.PORT, () => {
    console.info(`API listening on port ${env.PORT}`);
  });

  const shutdown = (signal: string) => {
    console.info(`${signal} received; shutting down`);
    server.close(() => {
      void mongoose.disconnect().then(() => process.exit(0));
    });
  };

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

startServer().catch((error: unknown) => {
  console.error("Failed to start server", error);
  process.exitCode = 1;
});
