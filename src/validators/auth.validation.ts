import { z } from "zod";

const passwordSchema = (minimumLength: number) =>
  z
    .string()
    .min(minimumLength)
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Password must be at most 72 bytes",
    );

export const registerSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  password: passwordSchema(8),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: passwordSchema(1),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
