# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pickle

app = Flask(__name__)
CORS(app)  # Enable CORS so that your React app can access the API

# Load your trained model (adjust the path to your model file)
with open("model.pkl", "rb") as f:
    model = pickle.load(f)

@app.route("/predict", methods=["GET"])
def predict():
    # Optionally capture userId (for future per-user predictions)
    user_id = request.args.get("userId")
    if user_id:
        app.logger.info(f"Received prediction request for user: {user_id}")

    # Get the month from query parameters
    try:
        month = float(request.args.get("month"))
    except (TypeError, ValueError):
        return jsonify({"error": "Invalid or missing 'month' parameter"}), 400

    # Predict using your model
    prediction = model.predict(np.array([[month]]))
    return jsonify({"predicted_net_income": float(prediction[0])})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
