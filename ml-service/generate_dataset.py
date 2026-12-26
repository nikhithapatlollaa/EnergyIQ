import pandas as pd
import numpy as np
from pathlib import Path

np.random.seed(42)

regions = {
    "Hyderabad": 900,
    "Delhi": 1050,
    "Mumbai": 1200,
    "Bengaluru": 1100,
    "Chennai": 950
}

dates = pd.date_range(
    start="2024-01-01",
    end="2025-12-31"
)

data = []

for region, base_demand in regions.items():

    for date in dates:

        month = date.month
        day_of_week = date.dayofweek
        is_weekend = int(day_of_week >= 5)

        seasonal_factor = np.sin(
            2 * np.pi * (month - 2) / 12
        )

        temperature = (
            28 + 7 * seasonal_factor
            + np.random.normal(0, 3)
        )

        humidity = np.random.uniform(30, 90)
        wind_speed = np.random.uniform(5, 30)

        energy_demand = (
            base_demand
            + 12 * (temperature - 25)
            + 1.5 * humidity
            - 2 * wind_speed
            - 80 * is_weekend
            + np.random.normal(0, 30)
        )

        data.append({
            "date": date.strftime("%Y-%m-%d"),
            "region": region,
            "month": month,
            "day_of_week": day_of_week,
            "is_weekend": is_weekend,
            "temperature": round(temperature, 2),
            "humidity": round(humidity, 2),
            "wind_speed": round(wind_speed, 2),
            "energy_demand": round(energy_demand, 2)
        })

df = pd.DataFrame(data)

output = Path(__file__).parent / "energy_dataset.csv"

df.to_csv(output, index=False)

print("Dataset generated successfully!")
print("Total records:", len(df))
print(df.head())