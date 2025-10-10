import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "./logger.config";

class Database {
  private static instance: Database;
  private isConnected = false;

  private constructor() {}

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public async connect(): Promise<void> {
    if (this.isConnected) {
      logger.info("⚡ MongoDB already connected, skipping reconnection.");
      return;
    }

    try {
      await mongoose.connect(env.MONGO_URI);
      this.isConnected = true;

      this.registerConnectionEvents();
    } catch (error) {
      logger.error("❌ MongoDB connection failed:", error);
      process.exit(1);
    }
  }

  public async disconnect(): Promise<void> {
    try {
      if (!this.isConnected) {
        logger.warn("⚠️ MongoDB already disconnected.");
        return;
      }

      await mongoose.disconnect();
      this.isConnected = false;
      logger.info("✅ MongoDB disconnected successfully");
    } catch (error) {
      logger.error("❌ MongoDB disconnection failed:", error);
    }
  }

  private registerConnectionEvents(): void {
    mongoose.connection.on("connected", () =>
      logger.info("🟢 Mongoose connected")
    );
    mongoose.connection.on("disconnected", () =>
      logger.warn("🟠 Mongoose disconnected")
    );
    mongoose.connection.on("reconnected", () =>
      logger.info("🟢 Mongoose reconnected")
    );
    mongoose.connection.on("error", (err) =>
      logger.error("🔴 Mongoose connection error:", err)
    );
  }
}

export default Database;
