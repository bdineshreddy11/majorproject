import torch
import timm
from torchvision import transforms
import os

# =========================
# Device (KEEP THIS ✔)
# =========================
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Using device: {DEVICE}")

# =========================
# Model Config
# =========================
NUM_CLASSES = 5
MODEL_NAME = "densenet121"

# THIS FILE'S DIRECTORY → ml/
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# MODEL FILE PATH (CORRECT)
MODEL_PATH = os.path.join(BASE_DIR, "best_model.pth")

# Safety check (VERY IMPORTANT)
if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Model file not found at: {MODEL_PATH}")

# =========================
# Load Model
# =========================
model = timm.create_model(
    MODEL_NAME,
    pretrained=False,
    num_classes=NUM_CLASSES
)

state_dict = torch.load(MODEL_PATH, map_location=DEVICE)
model.load_state_dict(state_dict)

model.to(DEVICE)
model.eval()

print("✅ DenseNet121 model loaded successfully")

# =========================
# Inference Transform (SAME AS TRAINING)
# =========================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

print("✅ Inference transform ready")
