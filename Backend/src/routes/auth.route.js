import express from "express";
import { checkAuth, login, logout, verifyEmail } from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();

router.post("/login",login)
router.post("/logout",logout)
router.post("/verify-email",verifyEmail)
router.get("/check",verifyToken,checkAuth)



export default router
