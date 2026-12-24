from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

from database import get_connection, create_tables

app = Flask(__name__)
CORS(app)

# Create database tables
create_tables()


# HOME API
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Welcome to TypeStar Backend!"
    })


# REGISTER API
@app.route("/api/register", methods=["POST"])
def register():

    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({
            "message": "All fields are required"
        }), 400

    if len(password) < 8:
        return jsonify({
            "message": "Password must contain at least 8 characters"
        }), 400

    password_hash = generate_password_hash(password)

    conn = get_connection()

    try:
        conn.execute("""
            INSERT INTO users (name, email, password_hash)
            VALUES (?, ?, ?)
        """, (name, email, password_hash))

        conn.commit()

        return jsonify({
            "message": "Registration successful!"
        }), 201

    except Exception as e:
        if "UNIQUE constraint failed" in str(e):
            return jsonify({
                "message": "Email already registered"
            }), 409

        return jsonify({
            "message": "Registration failed"
        }), 500

    finally:
        conn.close()


# LOGIN API
@app.route("/api/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    conn = get_connection()

    try:
        user = conn.execute("""
            SELECT * FROM users WHERE email = ?
        """, (email,)).fetchone()

        if user and check_password_hash(
            user["password_hash"], password
        ):
            return jsonify({
                "message": "Login successful!",
                "user": {
                    "id": user["id"],
                    "name": user["name"],
                    "email": user["email"]
                }
            }), 200

        return jsonify({
            "message": "Invalid email or password"
        }), 401

    finally:
        conn.close()


# SAVE TYPING RESULT API
@app.route("/api/results", methods=["POST"])
def save_result():

    data = request.get_json(silent=True) or {}

    user_id = data.get("user_id")
    wpm = data.get("wpm")
    accuracy = data.get("accuracy")
    mistakes = data.get("mistakes")

    if any(value is None for value in
           [user_id, wpm, accuracy, mistakes]):
        return jsonify({
            "message": "All result fields are required"
        }), 400

    try:
        user_id = int(user_id)
        wpm = float(wpm)
        accuracy = float(accuracy)
        mistakes = int(mistakes)

        if (user_id <= 0 or wpm < 0 or
            not 0 <= accuracy <= 100 or mistakes < 0):
            raise ValueError()

    except (ValueError, TypeError):
        return jsonify({
            "message": "Invalid result values"
        }), 400

    conn = get_connection()

    try:
        user = conn.execute(
            "SELECT id FROM users WHERE id = ?",
            (user_id,)
        ).fetchone()

        if not user:
            return jsonify({
                "message": "User not found"
            }), 404

        conn.execute("""
            INSERT INTO typing_results
            (user_id, wpm, accuracy, mistakes)
            VALUES (?, ?, ?, ?)
        """, (user_id, wpm, accuracy, mistakes))

        conn.commit()

        return jsonify({
            "message": "Typing result saved successfully!"
        }), 201

    finally:
        conn.close()


# VIEW USER TYPING RESULTS API
@app.route("/api/results/<int:user_id>", methods=["GET"])
def get_results(user_id):

    conn = get_connection()

    try:
        results = conn.execute("""
            SELECT wpm, accuracy, mistakes, test_date
            FROM typing_results
            WHERE user_id = ?
            ORDER BY id DESC
        """, (user_id,)).fetchall()

        return jsonify([
            dict(result) for result in results
        ]), 200

    finally:
        conn.close()


if __name__ == "__main__":
    app.run(debug=True)