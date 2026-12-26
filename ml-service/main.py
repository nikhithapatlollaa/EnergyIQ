from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from datetime import date
from pathlib import Path
from typing import Literal
import pandas as pd
import joblib

app = FastAPI(
    title="Energy Demand Prediction API",
    version="1.0"
)

BASE_DIR = Path(__file__).parent

model = joblib.load(BASE_DIR / "energy_model.pkl")


class PredictionRequest(BaseModel):
    region: Literal[
        "Hyderabad",
        "Delhi",
        "Mumbai",
        "Bengaluru",
        "Chennai"
    ]
    temperature: float = Field(ge=-20, le=60)
    humidity: float = Field(ge=0, le=100)
    wind_speed: float = Field(ge=0)
    prediction_date: date


@app.get("/")
def home():
    return {
        "message": "Energy Prediction API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "UP",
        "model": "Random Forest Regressor"
    }


@app.post("/predict")
def predict(request: PredictionRequest):

    prediction_date = request.prediction_date

    input_data = pd.DataFrame([{
        "region": request.region,
        "month": prediction_date.month,
        "day_of_week": prediction_date.weekday(),
        "is_weekend": int(prediction_date.weekday() >= 5),
        "temperature": request.temperature,
        "humidity": request.humidity,
        "wind_speed": request.wind_speed
    }])

    try:
        prediction = model.predict(input_data)[0]

        return {
            "region": request.region,
            "prediction_date": str(prediction_date),
            "predicted_demand": round(float(prediction), 2),
            "unit": "MWh",
            "model": "Random Forest Regressor"
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Energy prediction failed"
        )