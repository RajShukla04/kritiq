import { Router } from "express";

const router = Router();
import { gg } from "../lib/ai.js";

router.route("/review/").post(gg);

export default router;
