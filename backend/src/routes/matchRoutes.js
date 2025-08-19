import express from "express";
import { getMatches, createMatch,updateMatch, deleteMatch } from "../controllers/matchController.js";

const router = express.Router();

router.get("/", getMatches);
router.post("/", createMatch);
router.put("/:id", updateMatch);
router.delete("/:id", deleteMatch);

export default router;
