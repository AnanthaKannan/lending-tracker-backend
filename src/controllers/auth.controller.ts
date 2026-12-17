import bcrypt from "bcryptjs";
import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env.js";
import { UserModel } from "../models/user.model.js";
import { HttpError } from "../utils/http-error.js";

const registerSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).refine(
    (password) => Buffer.byteLength(password, "utf8") <= 72,
    "Password must be at most 72 bytes",
  ),
});

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).refine(
    (password) => Buffer.byteLength(password, "utf8") <= 72,
    "Password must be at most 72 bytes",
  ),
});

function createToken(userId: string): string {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, { expiresIn: "1d" });
}

function publicUser(user: { id: string; name: string; email: string }) {
  return { id: user.id, name: user.name, email: user.email };
}

export const register: RequestHandler = async (req, res) => {
  const result = registerSchema.safeParse(req.body);
  if (!result.success) {
    throw new HttpError(400, result.error.issues[0]?.message ?? "Invalid registration details");
  }

  const { name, email, password } = result.data;
  const existingUser = await UserModel.exists({ email: email.toLowerCase() });
  if (existingUser) {
    throw new HttpError(409, "An account with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await UserModel.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
  });

  res.status(201).json({
    user: publicUser(user),
    token: createToken(user.id),
  });
};

export const login: RequestHandler = async (req, res) => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    throw new HttpError(400, result.error.issues[0]?.message ?? "Invalid login details");
  }

  const email = result.data.email.toLowerCase();
  const user = await UserModel.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(result.data.password, user.password))) {
    throw new HttpError(401, "Invalid email or password");
  }

  res.json({
    user: publicUser(user),
    token: createToken(user.id),
  });
};

export const getCurrentUser: RequestHandler = async (req, res) => {
  const user = await UserModel.findById(req.userId);
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  res.json({ user: publicUser(user) });
};
