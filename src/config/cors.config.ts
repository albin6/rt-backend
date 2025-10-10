import cors from "cors";
import { env } from "./env";

export const corsOptions = cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
});
