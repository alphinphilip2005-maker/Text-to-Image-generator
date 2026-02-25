import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="text-center pt-40 pb-20">
      <h1 className="text-5xl font-bold mb-6">
        Turn Your Words into <br />
        <span className="text-purple-400">Stunning AI Art</span>
      </h1>

      <p className="text-gray-400 mb-10">
        Generate beautiful images from simple text prompts using AI.
      </p>

      <div className="flex justify-center gap-4">
        <Link
          to="/generator"
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
        >
          Generate Now
        </Link>

        <Link
          to="/gallery"
          className="px-6 py-3 border border-purple-500 rounded-full"
        >
          Explore Gallery
        </Link>
      </div>
    </section>
  );
}
