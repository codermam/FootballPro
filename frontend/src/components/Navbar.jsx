function Navbar() {
  return (
    <nav className="bg-white/10 backdrop-blur-md p-4 flex justify-between items-center fixed top-0 w-full z-50">
      <h1 className="text-2xl font-bold text-blue-300">⚽ FootballPro</h1>
      <div className="hidden md:flex gap-6">
        <a href="#" className="hover:text-blue-200">Home</a>
        <a href="#matches" className="hover:text-blue-200">Live Matches</a>
        <a href="#news" className="hover:text-blue-200">News</a>
      </div>
    </nav>
  );
}

export default Navbar;
