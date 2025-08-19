import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LiveMatches from "./components/LiveMatches";
import Admin from "./components/Admin";   // ✅
import Footer from "./components/Footer";
import Player from "./components/Player";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-500 to-cyan-600 text-white font-sans">
      <Navbar />
      <Hero />
      <LiveMatches />
      <Player></Player>
      <Admin />  {/* ✅ New Admin Section */}
      <Footer />
    </div>
  );
}

export default App;
