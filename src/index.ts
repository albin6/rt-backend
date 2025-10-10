import "reflect-metadata";
import "dotenv/config";
import { registerDependencies } from "./di/index";

registerDependencies();

import "./di/resolve";
import { env } from "./config/env";
import { AppBuilder } from "./app";
import Database from "./config/db.config";
import { logger } from "./config/logger.config";

export class Server {
  private readonly app;
  private readonly port: number | string;

  constructor(port: number | string) {
    const appBuilder = new AppBuilder();
    this.app = appBuilder.getApp();
    this.port = port;
  }

  public async start(): Promise<void> {
    try {
      // Connect to database before starting the server
      await Database.getInstance().connect();
      logger.info("✅ Database connected successfully");

      this.app.listen(this.port, () => {
        logger.info(`🚀 Server running on http://localhost:${this.port}`);
      });
    } catch (error) {
      logger.error("❌ Failed to start server:", error);
      process.exit(1);
    }
  }
}

(async () => {
  const PORT = env.PORT;
  const server = new Server(PORT);
  await server.start();
})();
