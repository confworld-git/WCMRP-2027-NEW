import express from "express";
import { webinarData } from "../controllers/webinarController.js";

const router = express.Router();

router.post("/", webinarData);

export default router;
