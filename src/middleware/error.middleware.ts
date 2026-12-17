import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";
import { HttpError } from "../utils/http-error.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof HttpError) {
    res.status(error.statusCode).json({ error: error.message });
    return;
  }

  if (error instanceof mongoose.Error.ValidationError) {
    res.status(400).json({ error: error.message });
    return;
  }

  if (error instanceof mongoose.Error.CastError) {
    res.status(400).json({ error: "Invalid resource identifier" });
    return;
  }

  if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
    res.status(409).json({ error: "An account with this email already exists" });
    return;
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error" });
};
