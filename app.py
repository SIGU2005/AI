from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.linear_model import LinearRegression
import numpy as np

app = Flask(__name__)
CORS(app)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json.get("numbers", "")
    nums = list(map(float, data.split(",")))

    X = np.arange(len(nums)).reshape(-1, 1)
    y = np.array(nums)

    model = LinearRegression()
    model.fit(X, y)

    next_index = [[len(nums)]]
    predicted = model.predict(next_index)[0]

    return jsonify({"prediction": predicted})

app.run(debug=True)
