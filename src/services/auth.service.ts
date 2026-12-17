import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { UserModel } from "../models/user.model.js";
import type {
  LoginInput,
  RegisterInput,
} from "../validators/auth.validation.js";
import { HttpError } from "../utils/http-error.js";

function createToken(userId: string): string {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, { expiresIn: "1d" });
}

function publicUser(user: { id: string; name: string; email: string }) {
  return { id: user.id, name: user.name, email: user.email };
}

export async function registerUser(input: RegisterInput) {
  const email = input.email.toLowerCase();
  const existingUser = await UserModel.exists({ email });
  if (existingUser) {
    throw new HttpError(409, "An account with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);
  const user = await UserModel.create({
    name: input.name,
    email,
    password: hashedPassword,
  });

  return {
    user: publicUser(user),
    token: createToken(user.id),
  };
}

export async function loginUser(input: LoginInput) {
  const email = input.email.toLowerCase();
  const user = await UserModel.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(input.password, user.password))) {
    throw new HttpError(401, "Invalid email or password");
  }

  return {
    user: publicUser(user),
    token: createToken(user.id),
  };
}

export async function getAuthenticatedUser(userId: string) {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  return publicUser(user);
}
