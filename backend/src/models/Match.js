import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({
  team1: { type: String, required: true },
  team2: { type: String, required: true },
  score1: { type: Number, default: 0 },
  score2: { type: Number, default: 0 },
  time: { type: Number, default: 0 }, // minute of the match
}, { timestamps: true });

export default mongoose.model("Match", matchSchema);
