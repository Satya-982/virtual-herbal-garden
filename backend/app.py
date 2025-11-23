from flask import Flask
from flask_cors import CORS
from routes.plants import plants_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(plants_bp, url_prefix="/api/plants")

@app.route("/")
def home():
    return {"message": "Virtual Herbal Garden API running"}

if __name__ == "__main__":
    app.run(debug=True)
