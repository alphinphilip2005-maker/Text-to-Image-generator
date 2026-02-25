from diffusers import StableDiffusionPipeline
import torch
import os
from datetime import datetime

model_id = "runwayml/stable-diffusion-v1-5"
device = "cuda" if torch.cuda.is_available() else "cpu"

pipe = StableDiffusionPipeline.from_pretrained(
    model_id,
    torch_dtype=torch.float16 if device == "cuda" else torch.float32
).to(device)

def generate_image(prompt):
    enhanced_prompt = f"{prompt}, realistic photography, highly detailed, 4k, sharp focus"

    image = pipe(enhanced_prompt, num_inference_steps=25).images[0]

    filename = f"{datetime.now().strftime('%Y%m%d%H%M%S')}.png"
    folder = "generated_images"
    os.makedirs(folder, exist_ok=True)

    path = os.path.join(folder, filename)
    image.save(path)

    return filename
