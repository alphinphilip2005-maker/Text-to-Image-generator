import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Gallery = () => {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/gallery")
      .then(res => res.json())
      .then(data => setImages(data));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-10 gradient-text">
            Gallery
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <div key={i} className="glass rounded-xl overflow-hidden">
                <img
                  src={`http://127.0.0.1:5000/generated_images/${img}`}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
