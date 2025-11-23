from flask import Blueprint, jsonify

plants_bp = Blueprint("plants", __name__)

PLANTS = [
    {
        "plant_id": 1,
        "common_name": "Tulsi",
        "scientific_name": "Ocimum sanctum",
        "ayush_system": "Ayurveda",
        "diseases": ["Cold", "Cough"]
    }
]

@plants_bp.get("/")
def get_plants():
    return jsonify(PLANTS)
