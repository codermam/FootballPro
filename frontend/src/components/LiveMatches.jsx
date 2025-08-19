import { useState, useEffect } from "react";

function LiveMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch matches from backend
  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/matches");
        const data = await res.json();
        setMatches(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching matches:", err);
        setLoading(false);
      }
    };

    fetchMatches();

    // Poll every 10 seconds for updates
    const interval = setInterval(fetchMatches, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="matches" className="py-12 text-center">
      <h3 className="text-3xl font-bold mb-6">Live Scores</h3>

      {loading ? (
        <p className="text-gray-200">Loading matches...</p>
      ) : matches.length === 0 ? (
        <p className="text-gray-200">No live matches right now.</p>
      ) : (
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          {matches.map((match) => (
            <div
              key={match._id}
              className="bg-gray-800/70 p-4 rounded-lg flex justify-between items-center"
            >
              <span>
                {match.team1} {match.score1} - {match.score2} {match.team2}
              </span>
              <span className="text-green-400">{match.time}'</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default LiveMatches;
