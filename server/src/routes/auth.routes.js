import { Router } from "express";
import { login, register, ping } from "../controllers/auth.controller.js";

const router = Router();

// router.post("/ping", ping);
router.get("/register", register);
router.post("/login", login);

export default router;
