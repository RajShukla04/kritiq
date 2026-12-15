import { Router } from "express";

const router = Router();
import { verifyAuth } from "../middlewares/auth.js";
import { getAllUsers } from "../controllers/user.controller.js";

router.route("/home").get(verifyAuth, getAllUsers);

export default router;
