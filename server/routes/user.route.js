import express from "express";
import { Router } from "express";
const router = Router();
import { verifyAuth } from "../middlewares/auth.js";

import {
  getAllUsers,
  signUp,
  Login,
  LogOut,
} from "../controllers/user.controller.js";

router.route("/all").get(verifyAuth, getAllUsers);
router.route("/usr").post(signUp);
router.route("/login").post(Login);
router.route("/logout").post(LogOut);
export default router;
