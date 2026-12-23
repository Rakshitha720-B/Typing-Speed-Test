from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
results = []

@app.route('/')
def home():
    return "Typing Speed Test Backend Running!"

@app.route('/save-result', methods=['POST'])
def save_result():
    data = request.json
    results.append({
        "name": data.get('name'),
        "wpm": data.get('wpm'),
        "accuracy": data.get('accuracy')
    })
    return jsonify({"message": "Result Saved!"})

@app.route('/leaderboard', methods=['GET'])
def leaderboard():
    top = sorted(results, key=lambda x: x['wpm'], reverse=True)[:10]
    return jsonify(top)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
