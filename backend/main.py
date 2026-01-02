from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import cv2
from keras.models import model_from_json

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # You can replace * with your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
with open("signlanguagedetectionmodel48x48 (3).json", "r") as f:
    model = model_from_json(f.read())

model.load_weights("signlanguagedetectionmodel48x48 (3).h5")
labels = ['Fine', 'Hello', 'I Love You', 'No', 'Pray', 'Where', 'Why', 'Yes', 'blank']

def preprocess_image(image_bytes):
    img_array = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(img_array, cv2.IMREAD_GRAYSCALE)
    img = cv2.resize(img, (48, 48))
    img = img.reshape(1, 48, 48, 1).astype('float32') / 255.0
    return img

@app.post("/predict/")
async def predict(file: UploadFile = File(...)):
    image_data = await file.read()
    img = preprocess_image(image_data)
    prediction = model.predict(img)
    label = labels[np.argmax(prediction)]
    confidence = float(np.max(prediction)) * 100
    return {"label": label, "confidence": round(confidence, 2)}

