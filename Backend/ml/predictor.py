import torch
from PIL import Image
from .model_loader import model, transform, DEVICE

# Update labels as per your dataset
CLASS_NAMES = [
    "Eosinophil",
    "Lymphocyte",
    "Monocyte",
    "Neutrophil",
    "Basophil"
]

def predict_image(image_path: str):
    image = Image.open(image_path).convert("RGB")
    image = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        outputs = model(image)
        pred_idx = outputs.argmax(dim=1).item()
        confidence = torch.softmax(outputs, dim=1)[0][pred_idx].item()

    return {
        "class": CLASS_NAMES[pred_idx],
        "confidence": round(confidence * 100, 2)
    }
