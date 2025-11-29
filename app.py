from flask import Flask, request, jsonify
from flask_cors import CORS
from textblob import TextBlob

app = Flask(__name__)
CORS(app)

@app.route("/analyze", methods=["POST"])
def analyze():
    try:
        user_text = request.json["text"]
        blob = TextBlob(user_text)

        polarity = blob.sentiment.polarity

        # Sentiment Category
        if polarity > 0:
            sentiment = "Positive 😊"
        elif polarity < 0:
            sentiment = "Negative 😞"
        else:
            sentiment = "Neutral 😐"

        confidence = round(abs(polarity) * 100, 2)

        return jsonify({
            "sentiment": sentiment,
            "polarity": polarity,
            "confidence": confidence
        })

    except Exception as e:
        return jsonify({"error": str(e)})

app.run(debug=True)
