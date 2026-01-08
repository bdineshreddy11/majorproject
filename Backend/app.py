from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
import uuid

from ml.predictor import predict_image

app = FastAPI(title="Blood Cell Classification API")

# CORS (Frontend access)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Upload folder
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# ✅ MAIN ANALYSIS ENDPOINT
@app.post("/analyze")
async def analyze_image(file: UploadFile = File(...)):
    # Save uploaded image
    ext = file.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{ext}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # ML Prediction
    result = predict_image(file_path)

    return {
        "class": result["class"],
        
    }
