import re

import bcrypt
from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required

from db import get_connection

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@auth_bp.post("/setup")
def setup_admin():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if len(name) < 2 or not EMAIL_RE.match(email) or len(password) < 8:
        return jsonify({"message": "Name, valid email and an 8-character password are required."}), 400

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        cursor.execute("SELECT id FROM admins LIMIT 1")
        if cursor.fetchone():
            return jsonify({"message": "An administrator account already exists."}), 403
        password_hash = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
        cursor.execute(
            "INSERT INTO admins (name, email, password_hash) VALUES (%s, %s, %s)",
            (name, email, password_hash),
        )
        connection.commit()
        admin_id = cursor.lastrowid
        token = create_access_token(identity=str(admin_id), additional_claims={"email": email, "role": "admin"})
        return jsonify({"message": "Administrator created.", "token": token, "admin": {"id": admin_id, "name": name, "email": email}}), 201
    except Exception:
        connection.rollback()
        raise
    finally:
        cursor.close()
        connection.close()


@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))
    if not email or not password:
        return jsonify({"message": "Email and password are required."}), 400

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        cursor.execute("SELECT id, name, email, password_hash FROM admins WHERE email=%s", (email,))
        admin = cursor.fetchone()
        if not admin or not bcrypt.checkpw(password.encode("utf-8"), admin["password_hash"].encode("utf-8")):
            return jsonify({"message": "Invalid email or password."}), 401
        token = create_access_token(
            identity=str(admin["id"]),
            additional_claims={"email": admin["email"], "role": "admin"},
        )
        return jsonify({
            "token": token,
            "admin": {"id": admin["id"], "name": admin["name"], "email": admin["email"]},
        })
    finally:
        cursor.close()
        connection.close()


@auth_bp.get("/me")
@jwt_required()
def me():
    admin_id = int(get_jwt_identity())
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        cursor.execute("SELECT id, name, email FROM admins WHERE id=%s", (admin_id,))
        admin = cursor.fetchone()
        if not admin:
            return jsonify({"message": "Administrator not found."}), 404
        return jsonify({"admin": admin})
    finally:
        cursor.close()
        connection.close()
