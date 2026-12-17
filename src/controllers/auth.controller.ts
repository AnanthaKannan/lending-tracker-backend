import type { RequestHandler } from "express";
import {
  getAuthenticatedUser,
  loginUser,
  registerUser,
} from "../services/auth.service.js";
import { HttpError } from "../utils/http-error.js";
import { loginSchema, registerSchema } from "../validators/auth.validation.js";

export const register: RequestHandler = async (req, res) => {
  const result = registerSchema.safeParse(req.body);
  if (!result.success) {
    throw new HttpError(400, result.error.issues[0]?.message ?? "Invalid registration details");
  }

  const response = await registerUser(result.data);
  res.status(201).json(response);
};

export const login: RequestHandler = async (req, res) => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    throw new HttpError(400, result.error.issues[0]?.message ?? "Invalid login details");
  }

  const response = await loginUser(result.data);
  res.json(response);
};

export const getCurrentUser: RequestHandler = async (req, res) => {
  if (!req.userId) {
    throw new HttpError(401, "Authentication token is required");
  }

  const user = await getAuthenticatedUser(req.userId);
  res.json({ user });
};
