import express, { Application, Request, Response, NextFunction } from "express";
import { applySecurityMiddleware, corsOptions, rateLimiter } from "./config";
import userRouter from "./presentation/routes/user.routes";

export class AppBuilder {
  private readonly app: Application;

  constructor() {
    this.app = express();
    this.configureMiddleware();
    this.configureRoutes();
    this.configureErrorHandling();
  }

  private configureMiddleware(): void {
    this.app.use(express.json({ limit: "10kb" }));
    this.app.use(express.urlencoded({ extended: true }));
    applySecurityMiddleware(this.app);
    this.app.use(corsOptions);
    this.app.use(rateLimiter);
  }

  private configureRoutes(): void {
    this.app.get("/health", (req: Request, res: Response) => {
      res.json({ status: "OK" });
    });

    this.app.use("/api/users", userRouter);

    this.app.use((req: Request, res: Response) => {
      res.status(404).json({ error: "Route not found" });
    });
  }

  private configureErrorHandling(): void {
    this.app.use(
      (err: Error, req: Request, res: Response, _next: NextFunction) => {
        console.error(err.stack);
        res.status(500).json({ error: "Internal Server Error" });
      }
    );
  }

  public getApp(): Application {
    return this.app;
  }
}
