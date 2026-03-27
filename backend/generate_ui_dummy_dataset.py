"""
Create a UI-only dummy dataset with house-specific appliance availability.

This does NOT overwrite the original dataset. It creates:
1) model/appliance_usage_dataset_ui_dummy.csv
2) model/house_appliance_map_ui_dummy.json
"""

import json
import os
import pandas as pd


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INPUT_DATA_PATH = os.path.join(BASE_DIR, "model", "appliance_usage_dataset.csv")
OUTPUT_DATA_PATH = os.path.join(BASE_DIR, "model", "appliance_usage_dataset_ui_dummy.csv")
OUTPUT_MAP_PATH = os.path.join(BASE_DIR, "model", "house_appliance_map_ui_dummy.json")

BASE_APPLIANCES = [
    "AC",
    "Lights",
    "Fan",
    "Washing Machine",
    "Microwave",
    "Oven",
    "Dishwasher",
    "Dryer",
    "Motor",
    "Electric Stove",
    "Refrigerator",
    "TV",
    "Water Heater",
    "Air Purifier",
    "Humidifier",
    "Dehumidifier",
]

APPLIANCE_NAME_TO_COLUMN = {
    "AC": "ac",
    "Lights": "lights",
    "Fan": "fans",
    "Washing Machine": "washing_machine",
    "Microwave": "microwave",
    "Oven": "oven",
    "Dishwasher": "dishwasher",
    "Dryer": "dryer",
    "Motor": "motor",
    "Electric Stove": "stove",
    "Refrigerator": "refrigerator",
    "TV": "tv",
    "Water Heater": "water_heater",
    "Air Purifier": "air_purifier",
    "Humidifier": "humidifier",
    "Dehumidifier": "dehumidifier",
}

TOTAL_HOUSES = 20
MIN_APPLIANCES_PER_HOUSE = 8
MAX_APPLIANCES_PER_HOUSE = 16


def create_seeded_random(seed):
    state = seed

    def random():
        nonlocal state
        state = (state * 1664525 + 1013904223) & 0xFFFFFFFF
        return state / 4294967296

    return random


def shuffle_with_seed(items, seed):
    arr = list(items)
    random = create_seeded_random(seed)
    for i in range(len(arr) - 1, 0, -1):
        j = int(random() * (i + 1))
        arr[i], arr[j] = arr[j], arr[i]
    return arr


def build_house_appliance_map():
    mapping = {}
    count_range = MAX_APPLIANCES_PER_HOUSE - MIN_APPLIANCES_PER_HOUSE + 1

    for house_id in range(1, TOTAL_HOUSES + 1):
        randomized = shuffle_with_seed(BASE_APPLIANCES, house_id * 9973)
        appliance_count = MIN_APPLIANCES_PER_HOUSE + (house_id % count_range)
        mapping[f"House_{house_id}"] = randomized[:appliance_count]

    return mapping


def main():
    print(f"Loading source dataset: {INPUT_DATA_PATH}")
    df = pd.read_csv(INPUT_DATA_PATH)

    house_appliance_map = build_house_appliance_map()
    all_house_specific_cols = set(APPLIANCE_NAME_TO_COLUMN.values())

    print("Applying house-specific appliance availability...")
    for house_label, appliances in house_appliance_map.items():
        available_cols = {
            APPLIANCE_NAME_TO_COLUMN[name]
            for name in appliances
            if name in APPLIANCE_NAME_TO_COLUMN
        }
        unavailable_cols = all_house_specific_cols - available_cols
        house_mask = df["house_id"] == house_label
        for col in unavailable_cols:
            if col in df.columns:
                df.loc[house_mask, col] = 0.0

    print(f"Saving UI dummy dataset: {OUTPUT_DATA_PATH}")
    df.to_csv(OUTPUT_DATA_PATH, index=False)

    print(f"Saving house appliance map: {OUTPUT_MAP_PATH}")
    with open(OUTPUT_MAP_PATH, "w", encoding="utf-8") as f:
        json.dump(house_appliance_map, f, indent=2)

    print("Done.")
    print(f"Rows: {len(df):,}")
    print(f"Houses configured: {len(house_appliance_map)}")
    print("Appliance count range per house: 8-16")


if __name__ == "__main__":
    main()
