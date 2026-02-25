import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-black/40 backdrop-blur-md fixed w-full top-0 z-50">
      <div className="flex items-center gap-2 text-purple-400 font-bold text-xl">
        <Sparkles /> ImaginAI
      </div>

      <div className="flex gap-6 text-gray-300">
        <Link to="/">Home</Link>
        <Link to="/generator">Generator</Link>
        <Link to="/gallery">Gallery</Link>
      </div>

      <Link
        to="/generator"
        className="px-5 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-white"
      >
        Get Started
      </Link>
    </nav>
  );
}
