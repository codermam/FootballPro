import Match from "../models/Match.js";

// GET all matches
export const getMatches = async (req, res) => {
  try {
    const matches = await Match.find();
    res.json(matches);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// POST create new match
export const createMatch = async (req, res) => {
  try {
    const { team1, team2 } = req.body;
    const newMatch = new Match({ team1, team2 });
    const saved = await newMatch.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: "Invalid data" });
  }
  
};
// PUT update match
export const updateMatch = async (req, res) => {
  try {
    const updated = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Match not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Update failed" });
  }
};

// DELETE match
export const deleteMatch = async (req, res) => {
  try {
    const deleted = await Match.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Match not found" });
    res.json({ message: "Match deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};

