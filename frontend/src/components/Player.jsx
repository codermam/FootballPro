import { useState, useEffect } from "react";

function Player() {
  const [players, setPlayers] = useState([]); // store players
  const [loading, setLoading] = useState(true); // loading state

  // Fetch players from backend
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/players");
        const data = await res.json();
        setPlayers(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching players:", err);
        setLoading(false);
      }
    };

    fetchPlayers();

    // Optional: poll every 10 seconds to refresh players
    const interval = setInterval(fetchPlayers, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="players" className="py-12 text-center">
      <h3 className="text-3xl font-bold mb-6">Players</h3>

      {loading ? (
        <p className="text-gray-200">Loading players...</p>
      ) : players.length === 0 ? (
        <p className="text-gray-200">No players found.</p>
      ) : (
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          {players.map((player) => (
            <div
              key={player._id}
              className="bg-gray-800/70 p-4 rounded-lg flex justify-between items-center"
            >
              <span className="text-white font-medium">
                {player.name} – {player.position}
              </span>
              <span className="text-green-400">{player.team}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Player;
