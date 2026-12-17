import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { apiRouter } from "./routes/index.js";
import { HttpError } from "./utils/http-error.js";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

if (env.NODE_ENV !== "test") {
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
}

app.use("/api", apiRouter);
app.use((_req, _res, next) => next(new HttpError(404, "Route not found")));
app.use(errorHandler);
