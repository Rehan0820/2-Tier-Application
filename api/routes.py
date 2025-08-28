from flask import Blueprint, jsonify, request
import mysql.connector

routes = Blueprint("routes", __name__)

# Database connection function
def get_db_connection():
    conn = mysql.connector.connect(
        host="localhost",     # Change to "db" if using Docker
        user="root",
        password="root",
        database="myappdb"
    )
    return conn

@routes.route("/")
def home():
    return jsonify({"message": "Welcome to My 2-Tier App!"})

@routes.route("/users", methods=["GET"])
def get_users():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users;")
    users = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(users)

@routes.route("/users", methods=["POST"])
def add_user():
    data = request.json
    name = data.get("name")

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO users (name) VALUES (%s);", (name,))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "User added successfully!"})
