from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Flask backend is running"
    })

@app.route("/submit", methods=["POST"])
def submit():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    return jsonify({
        "message": f"Hello {name}! Your submission was successfully received by Flask.",
        "email": email,
        "submitted_message": message
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)