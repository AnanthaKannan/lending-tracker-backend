import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import {
  getCurrentUser,
  login,
  register,
} from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.get("/me", requireAuth, getCurrentUser);

export { authRouter };
