from datetime import date
import re

from flask import Blueprint, jsonify, request
from db import get_connection
from service_categories import SERVICE_CATEGORIES

enquiries_bp = Blueprint("enquiries", __name__, url_prefix="/api/enquiries")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_RE = re.compile(r"^[0-9+() .-]{7,30}$")

@enquiries_bp.post("")
def create_enquiry():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    phone = str(data.get("phone", "")).strip()
    event_type = str(data.get("eventType", "")).strip()
    service_slug = str(data.get("serviceSlug", "")).strip()
    event_date = data.get("date") or None
    location = str(data.get("location", "")).strip() or None
    message = str(data.get("message", "")).strip()

    if service_slug:
        if service_slug not in SERVICE_CATEGORIES:
            return jsonify({"message": "Please select a valid service category."}), 400
        event_type = SERVICE_CATEGORIES[service_slug]

    if not 2 <= len(name) <= 120:
        return jsonify({"message": "Name must be between 2 and 120 characters."}), 400
    if len(email) > 190 or not EMAIL_RE.fullmatch(email):
        return jsonify({"message": "Please provide a valid email address."}), 400
    if not PHONE_RE.fullmatch(phone) or sum(character.isdigit() for character in phone) < 7:
        return jsonify({"message": "Please provide a valid phone number."}), 400
    if not event_type or len(event_type) > 120 or len(message) < 10 or len(message) > 5000:
        return jsonify({"message": "Please provide valid details in all required fields."}), 400
    if len(location or "") > 255:
        return jsonify({"message": "Event location must be 255 characters or fewer."}), 400
    if event_date:
        try:
            date.fromisoformat(event_date)
        except (TypeError, ValueError):
            return jsonify({"message": "Please provide a valid event date."}), 400

    connection = get_connection()
    cursor = connection.cursor()
    try:
        cursor.execute(
            "INSERT INTO customers (name, email, phone) VALUES (%s, %s, %s) "
            "ON DUPLICATE KEY UPDATE name=VALUES(name)",
            (name, email, phone),
        )
        cursor.execute("SELECT id FROM customers WHERE email=%s AND phone=%s", (email, phone))
        customer_id = cursor.fetchone()[0]
        cursor.execute(
            "INSERT INTO enquiries (customer_id, event_type, event_date, event_location, message) "
            "VALUES (%s, %s, %s, %s, %s)",
            (customer_id, event_type, event_date, location, message),
        )
        enquiry_id = cursor.lastrowid
        connection.commit()
        return jsonify({"message": "Your enquiry has been received. Our team will contact you soon.", "enquiryId": enquiry_id}), 201
    except Exception:
        connection.rollback()
        raise
    finally:
        cursor.close()
        connection.close()
