import { json } from 'express';
import Player from '../models/Player.js'

export const getPlayers = async (req,res) =>{
    try {
        const players = await Player.find();
        res.json(players);
    } catch (error) {
        res.status(500).json({message:"Server Error"});
        
    }
};


export const createPlayer = async (req, res) => {
  try {
    const { name, position, team } = req.body;
    const newPlayer = new Player({ name, position, team });
    const savedPlayer = await newPlayer.save();
    res.status(201).json(savedPlayer);
  } catch (error) {
    res.status(400).json({ message: "Failed to add player" });
  }
};

export const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPlayer = await Player.findByIdAndUpdate(id, req.body, {
      new: true,      // return updated document
      runValidators: true, // validate schema rules
    });

    if (!updatedPlayer) {
      return res.status(404).json({ message: "Player not found" });
    }

    res.json(updatedPlayer);
  } catch (error) {
    console.error("❌ Error updating player:", error);
    res.status(400).json({ message: "Failed to update player" });
  }
};

// DELETE remove a player
export const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPlayer = await Player.findByIdAndDelete(id);

    if (!deletedPlayer) {
      return res.status(404).json({ message: "Player not found" });
    }

    res.json({ message: "🗑️ Player deleted" });
  } catch (error) {
    console.error("❌ Error deleting player:", error);
    res.status(500).json({ message: "Failed to delete player" });
  }
};
