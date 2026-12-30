import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
import { pool } from "../config/db.js";

const router = Router();

router.get("/register", register);
router.post("/login", login);

export default router;
