import pandas as pd
import numpy as np
import joblib

from pathlib import Path
from sklearn.ensemble import RandomForestRegressor
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error
from sklearn.metrics import r2_score

BASE_DIR = Path(__file__).parent

# Load dataset
df = pd.read_csv(BASE_DIR / "energy_dataset.csv")

# Input features
features = [
    "region",
    "month",
    "day_of_week",
    "is_weekend",
    "temperature",
    "humidity",
    "wind_speed"
]

# Split data chronologically
train = df[df["date"] < "2025-10-01"]
test = df[df["date"] >= "2025-10-01"]

X_train = train[features]
y_train = train["energy_demand"]

X_test = test[features]
y_test = test["energy_demand"]

# Convert region names into numerical features
preprocessor = ColumnTransformer(
    transformers=[
        ("region", OneHotEncoder(handle_unknown="ignore"),
         ["region"])
    ],
    remainder="passthrough"
)

# Create Random Forest model
model = RandomForestRegressor(
    n_estimators=50,
    random_state=42,
    n_jobs=1
)

# Create ML pipeline
pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", model)
])

# Train model
pipeline.fit(X_train, y_train)

# Make predictions
predictions = pipeline.predict(X_test)

# Evaluate model
mae = mean_absolute_error(y_test, predictions)
rmse = np.sqrt(mean_squared_error(y_test, predictions))
r2 = r2_score(y_test, predictions)

print("Model trained successfully!")
print("Training records:", len(X_train))
print("Testing records:", len(X_test))

print("\nModel Performance:")
print("MAE:", round(mae, 2))
print("RMSE:", round(rmse, 2))
print("R2 Score:", round(r2, 4))

# Save trained pipeline
joblib.dump(pipeline, BASE_DIR / "energy_model.pkl")

print("\nModel saved as energy_model.pkl")