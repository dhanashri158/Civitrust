from flask import Flask, jsonify, request

app = Flask(__name__)

# Dummy prediction logic (we'll upgrade later)
def predict_risk():
    return {
        "risk_score": 0.72,
        "risk_level": "High"
    }

@app.route("/")
def home():
    return "CiviTrust+ Backend Running 🚀"

@app.route("/predict")
def predict():
    result = predict_risk()
    return jsonify(result)

@app.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json.get("message", "").lower()

    if "risk" in user_msg:
        response = "The current societal risk level is high due to economic instability."
    elif "why" in user_msg:
        response = "Risk is high due to factors like unemployment and inflation."
    else:
        response = "I can help you understand societal stability predictions."

    return jsonify({"response": response})

if __name__ == "__main__":
    app.run(debug=True)