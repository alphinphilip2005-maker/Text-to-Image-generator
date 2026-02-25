import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Sparkles, ChevronDown, Loader2, Download } from "lucide-react";

const styles = ["Realistic", "Anime", "Fantasy", "3D", "Cyberpunk"];

const suggestions = [
  "A futuristic city floating in the sky",
  "An anime girl in a magical forest",
  "A dragon emerging from crystal caves",
  "A space station orbiting a purple nebula",
  "An enchanted castle on a mountain peak",
  "A robot samurai in neon-lit streets",
];

const Generator = () => {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [showStyles, setShowStyles] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Generate image
  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setGeneratedImage(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: `${prompt}, style: ${style}`,
        }),
      });

      const data = await response.json();
      setGeneratedImage(data.image_url);
    } catch (error) {
      console.error("Error generating image:", error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">

          {/* Heading */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 gradient-text">
              AI Image Generator
            </h1>
            <p className="text-muted-foreground">
              Describe your imagination and watch it come to life
            </p>
          </div>

          {/* Generator Card */}
          <div className="glass rounded-2xl p-6 md:p-8 neon-border">

            {/* Prompt Input */}
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your imagination... e.g. A futuristic city floating in the sky"
              className="w-full bg-muted/50 border border-border rounded-xl p-4 text-foreground placeholder:text-muted-foreground resize-none h-32 focus:outline-none"
            />

            {/* Character count */}
            <div className="mt-2 text-xs text-muted-foreground">
              {prompt.length} characters
            </div>

            {/* Suggestions */}
            <div className="mt-6">
              <p className="text-xs text-muted-foreground mb-2">
                Try a suggestion:
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setPrompt(s)}
                    className="text-xs px-3 py-1.5 rounded-full border border-border bg-muted/30 text-muted-foreground hover:text-foreground transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Style Selector */}
            <div className="mt-6 relative">
              <button
                onClick={() => setShowStyles(!showStyles)}
                className="w-full flex items-center justify-between bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm text-foreground"
              >
                <span>
                  Style: <span className="text-neon-purple">{style}</span>
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showStyles && (
                <div className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-xl border border-border z-20">
                  {styles.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setStyle(s);
                        setShowStyles(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-muted/40 text-sm"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full mt-6 gradient-bg py-4 rounded-xl font-semibold text-primary-foreground flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Image
                </>
              )}
            </button>
          </div>

          {/* Result Section */}
          {generatedImage && (
            <div className="mt-8 glass rounded-2xl p-6 neon-border">
              <img
                src={generatedImage}
                alt="Generated"
                className="w-full rounded-xl"
              />

              <a
                href={generatedImage}
                download
                className="mt-4 block text-center glass neon-border py-3 rounded-xl font-medium hover:bg-muted/40 transition-all"
              >
                <Download className="inline w-4 h-4 mr-2" />
                Download Image
              </a>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Generator;
