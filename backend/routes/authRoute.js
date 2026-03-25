import express from "express";
import { registerUser, loginUser, getUser } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleare.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/user", authMiddleware, getUser);

export default router;