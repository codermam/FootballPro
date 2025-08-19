import { useState, useEffect } from "react";

function Admin() {
  const [activeTab, setActiveTab] = useState("matches");

  // ---------------- Matches ----------------
  const [matchForm, setMatchForm] = useState({
    team1: "",
    team2: "",
    score1: 0,
    score2: 0,
    time: 0,
  });
  const [matches, setMatches] = useState([]);
  const [matchEditingId, setMatchEditingId] = useState(null);

  const fetchMatches = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/matches");
      const data = await res.json();
      setMatches(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const handleMatchChange = (e) => {
    setMatchForm({ ...matchForm, [e.target.name]: e.target.value });
  };

  const handleMatchSubmit = async (e) => {
    e.preventDefault();
    const method = matchEditingId ? "PUT" : "POST";
    const url = matchEditingId
      ? `http://localhost:5000/api/matches/${matchEditingId}`
      : "http://localhost:5000/api/matches";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(matchForm),
      });
      if (res.ok) {
        setMatchForm({ team1: "", team2: "", score1: 0, score2: 0, time: 0 });
        setMatchEditingId(null);
        fetchMatches();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMatchEdit = (match) => {
    setMatchForm(match);
    setMatchEditingId(match._id);
  };

  const handleMatchDelete = async (id) => {
    if (!window.confirm("Delete this match?")) return;
    try {
      await fetch(`http://localhost:5000/api/matches/${id}`, { method: "DELETE" });
      fetchMatches();
    } catch (err) {
      console.error(err);
    }
  };

  // ---------------- Players ----------------
  const [playerForm, setPlayerForm] = useState({ name: "", position: "", team: "" });
  const [players, setPlayers] = useState([]);
  const [playerEditingId, setPlayerEditingId] = useState(null);

  const fetchPlayers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/players");
      const data = await res.json();
      setPlayers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  const handlePlayerChange = (e) => {
    setPlayerForm({ ...playerForm, [e.target.name]: e.target.value });
  };

  const handlePlayerSubmit = async (e) => {
    e.preventDefault();
    const method = playerEditingId ? "PUT" : "POST";
    const url = playerEditingId
      ? `http://localhost:5000/api/players/${playerEditingId}`
      : "http://localhost:5000/api/players";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(playerForm),
      });
      if (res.ok) {
        setPlayerForm({ name: "", position: "", team: "" });
        setPlayerEditingId(null);
        fetchPlayers();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePlayerEdit = (player) => {
    setPlayerForm(player);
    setPlayerEditingId(player._id);
  };

  const handlePlayerDelete = async (id) => {
    if (!window.confirm("Delete this player?")) return;
    try {
      await fetch(`http://localhost:5000/api/players/${id}`, { method: "DELETE" });
      fetchPlayers();
    } catch (err) {
      console.error(err);
    }
  };

  // ---------------- Render ----------------
  return (
    <section className="py-12 text-center">
      <h3 className="text-3xl font-bold mb-6">Admin Panel</h3>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setActiveTab("matches")}
          className={`px-6 py-2 rounded-lg ${
            activeTab === "matches" ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          Matches
        </button>
        <button
          onClick={() => setActiveTab("players")}
          className={`px-6 py-2 rounded-lg ${
            activeTab === "players" ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          Players
        </button>
      </div>

      {/* Matches Tab */}
      {activeTab === "matches" && (
        <div>
          <form
            onSubmit={handleMatchSubmit}
            className="bg-gray-800/70 p-6 rounded-lg max-w-md mx-auto flex flex-col gap-4"
          >
            <input type="text" name="team1" placeholder="Team 1" value={matchForm.team1} onChange={handleMatchChange} required className="p-2 rounded bg-gray-700 text-white" />
            <input type="text" name="team2" placeholder="Team 2" value={matchForm.team2} onChange={handleMatchChange} required className="p-2 rounded bg-gray-700 text-white" />
            <input type="number" name="score1" placeholder="Score 1" value={matchForm.score1} onChange={handleMatchChange} className="p-2 rounded bg-gray-700 text-white" />
            <input type="number" name="score2" placeholder="Score 2" value={matchForm.score2} onChange={handleMatchChange} className="p-2 rounded bg-gray-700 text-white" />
            <input type="number" name="time" placeholder="Match Time" value={matchForm.time} onChange={handleMatchChange} className="p-2 rounded bg-gray-700 text-white" />
            <button type="submit" className="px-6 py-3 bg-white/20 rounded-lg hover:bg-white hover:text-blue-600 transition">
              {matchEditingId ? "Update Match" : "Add Match"}
            </button>
          </form>

          <div className="mt-8 max-w-2xl mx-auto flex flex-col gap-4">
            {matches.map((match) => (
              <div key={match._id} className="bg-gray-800/70 p-4 rounded-lg flex justify-between items-center">
                <span>{match.team1} {match.score1} - {match.score2} {match.team2} ({match.time}')</span>
                <div className="flex gap-2">
                  <button onClick={() => handleMatchEdit(match)} className="px-3 py-1 bg-yellow-400 text-black rounded">Edit</button>
                  <button onClick={() => handleMatchDelete(match._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Players Tab */}
      {activeTab === "players" && (
        <div>
          <form
            onSubmit={handlePlayerSubmit}
            className="bg-gray-800/70 p-6 rounded-lg max-w-md mx-auto flex flex-col gap-4"
          >
            <input type="text" name="name" placeholder="Player Name" value={playerForm.name} onChange={handlePlayerChange} required className="p-2 rounded bg-gray-700 text-white" />
            <input type="text" name="position" placeholder="Position" value={playerForm.position} onChange={handlePlayerChange} required className="p-2 rounded bg-gray-700 text-white" />
            <input type="text" name="team" placeholder="Team" value={playerForm.team} onChange={handlePlayerChange} required className="p-2 rounded bg-gray-700 text-white" />
            <button type="submit" className="px-6 py-3 bg-white/20 rounded-lg hover:bg-white hover:text-blue-600 transition">
              {playerEditingId ? "Update Player" : "Add Player"}
            </button>
          </form>

          <div className="mt-8 max-w-2xl mx-auto flex flex-col gap-3">
            {players.map((player) => (
              <div key={player._id} className="bg-gray-800/70 p-4 rounded-lg flex justify-between items-center">
                <span>{player.name} - {player.position} ({player.team})</span>
                <div className="flex gap-2">
                  <button onClick={() => handlePlayerEdit(player)} className="px-3 py-1 bg-yellow-400 text-black rounded">Edit</button>
                  <button onClick={() => handlePlayerDelete(player._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Admin;
