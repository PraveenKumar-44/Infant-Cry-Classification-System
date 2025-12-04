from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import torch
import librosa
import numpy as np
from transformers import ASTFeatureExtractor, ASTForAudioClassification
import uvicorn
import tempfile

# -------------------- CONFIG --------------------
MODEL_DIR = "./final_model"
SAMPLE_RATE = 16000
MAX_DURATION = 5  # seconds
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

# Custom class names
CLASS_NAMES = ["belly_pain", "burping", "discomfort", "hungry", "tired"]

# -------------------- LOAD MODEL --------------------
feature_extractor = ASTFeatureExtractor.from_pretrained(MODEL_DIR)
model = ASTForAudioClassification.from_pretrained(MODEL_DIR).to(DEVICE)
model.eval()

# -------------------- FASTAPI APP --------------------
app = FastAPI(title="DeepInfant Cry Classifier")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # replace with ["http://localhost:3000"] for security
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/predict")
async def predict_audio(file: UploadFile = File(...)):
    # Save uploaded file temporarily
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
        tmp.write(await file.read())
        tmp_path = tmp.name

    # Load and preprocess
    y, sr = librosa.load(tmp_path, sr=SAMPLE_RATE)
    if len(y) > SAMPLE_RATE * MAX_DURATION:
        y = y[:SAMPLE_RATE * MAX_DURATION]
    else:
        y = np.pad(y, (0, SAMPLE_RATE * MAX_DURATION - len(y)))

    # Extract features
    inputs = feature_extractor(y, sampling_rate=sr, return_tensors="pt").to(DEVICE)

    # Predict
    with torch.no_grad():
        logits = model(**inputs).logits
        pred_id = torch.argmax(logits, dim=-1).item()
        confidence = torch.softmax(logits, dim=-1)[0][pred_id].item()

    result = {
        "predicted_label": CLASS_NAMES[pred_id],
        "confidence": round(float(confidence), 4)
    }

    return result

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
