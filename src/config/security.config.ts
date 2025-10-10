import helmet from "helmet";
import compression from "compression";
import express from "express";

export const applySecurityMiddleware = (app: express.Application): void => {
  app.use(helmet());
  app.use(compression());
};
