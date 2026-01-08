from flask import Flask, request, jsonify
import torch
from PIL import Image
from torchvision import transforms
import io

app = Flask(__name__)

model = torch.load("model.pth", map_location="cpu")
model.eval()

transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor()
])

classes = ["Basophil", "Eosinophil", "Lymphocyte", "Monocyte", "Neutrophil"]

@app.route("/predict", methods=["POST"])
def predict():
    file = request.files["image"]
    img = Image.open(io.BytesIO(file.read())).convert("RGB")
    img = transform(img).unsqueeze(0)

    with torch.no_grad():
        out = model(img)
        prob = torch.softmax(out, dim=1)
        conf, idx = torch.max(prob, 1)

    return jsonify({
        "class": classes[idx.item()],
        "confidence": round(conf.item()*100, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)
