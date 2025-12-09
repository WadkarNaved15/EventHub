import { Router } from "express";
import { getPerformers } from "../utils/performers.js";

const router = Router();

router.get("/", async(req, res) => {
    const performers = await getPerformers();
    res.json(performers);
});

export default router;