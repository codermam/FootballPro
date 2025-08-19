import express from "express";
import { getPlayers, createPlayer, updatePlayer, deletePlayer } from "../controllers/playerController.js";
const router = express.Router();

router.get("/",getPlayers);
router.post("/", createPlayer);
router.put("/:id", updatePlayer);    // ✅ edit player
router.delete("/:id", deletePlayer); // ✅ delete player


export default router;