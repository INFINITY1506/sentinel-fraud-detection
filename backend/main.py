from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import xgboost as xgb
import os
import contextlib

model = None

@contextlib.asynccontextmanager
async def lifespan(app: FastAPI):
    global model
    # Load model on startup
    model_path = os.path.join(os.path.dirname(__file__), 'fraud_model.pkl')
    try:
        if os.path.exists(model_path):
            with open(model_path, 'rb') as f:
                model = pickle.load(f)
            print("Model loaded successfully.")
        else:
            print(f"Model file not found at {model_path}")
    except Exception as e:
        print(f"Error loading model: {e}")
    yield

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Transaction(BaseModel):
    user_id: str
    amount: float
    hour_of_day: int
    user_age: int

@app.post("/predict")
async def predict(transaction: Transaction):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    # Features: amount, hour_of_day, user_age
    features = [[transaction.amount, transaction.hour_of_day, transaction.user_age]]
    
    try:
        # model.predict_proba returns [[prob_0, prob_1]]
        probs = model.predict_proba(features)
        fraud_score = float(probs[0][1])
        return {"user_id": transaction.user_id, "fraud_score": fraud_score}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {e}")
