import re

from flask import Blueprint, jsonify, request

from db import get_connection

contact_bp = Blueprint("contact", __name__, url_prefix="/api/contact")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@contact_bp.post("")
def create_message():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    phone = str(data.get("phone", "")).strip() or None
    subject = str(data.get("subject", "")).strip() or None
    message = str(data.get("message", "")).strip()

    if len(name) < 2 or not EMAIL_RE.match(email) or len(message) < 10:
        return jsonify({"message": "Please provide a valid name, email and message."}), 400

    connection = get_connection()
    cursor = connection.cursor()
    try:
        cursor.execute(
            "INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (%s,%s,%s,%s,%s)",
            (name, email, phone, subject, message),
        )
        connection.commit()
        return jsonify({"message": "Thank you. Your message has been received.", "id": cursor.lastrowid}), 201
    except Exception:
        connection.rollback()
        raise
    finally:
        cursor.close()
        connection.close()
