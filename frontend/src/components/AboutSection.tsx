export default function AboutSection() {
  return (
    <section className="text-center py-20">
      <h2 className="text-3xl font-bold mb-10">
        What is <span className="text-purple-400">Text to Image AI?</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <div className="p-6 border border-purple-500 rounded-xl">
          <h3 className="font-bold">Step 1</h3>
          <p>Enter your prompt</p>
        </div>

        <div className="p-6 border border-purple-500 rounded-xl">
          <h3 className="font-bold">Step 2</h3>
          <p>AI Processes</p>
        </div>

        <div className="p-6 border border-purple-500 rounded-xl">
          <h3 className="font-bold">Step 3</h3>
          <p>Image Generated</p>
        </div>
      </div>
    </section>
  );
}
