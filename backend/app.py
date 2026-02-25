from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from generate import generate_image
import os

app = Flask(__name__)
CORS(app)

OUTPUT_FOLDER = "generated_images"

@app.route("/generate", methods=["POST"])
def generate():
    data = request.json
    prompt = data.get("prompt", "")

    if not prompt:
        return jsonify({"error": "Prompt is required"}), 400

    filename = generate_image(prompt)

    image_url = f"http://127.0.0.1:5000/generated_images/{filename}"

    return jsonify({
        "image_url": image_url
    })

@app.route("/generated_images/<filename>")
def get_image(filename):
    return send_from_directory(OUTPUT_FOLDER, filename)

@app.route("/gallery")
def gallery():
    images = os.listdir(OUTPUT_FOLDER)
    images.reverse()
    return jsonify(images)

if __name__ == "__main__":
    app.run(debug=True)
