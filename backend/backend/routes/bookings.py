import re
from datetime import date

from flask import Blueprint, jsonify, request

from db import get_connection
from service_categories import SERVICE_CATEGORIES

bookings_bp = Blueprint("bookings", __name__, url_prefix="/api/bookings")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_RE = re.compile(r"^[0-9+() .-]{7,30}$")
CUSTOM_PACKAGE = "Package preference: Custom / discuss options."


@bookings_bp.post("")
def create_booking():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    phone = str(data.get("phone", "")).strip()
    event_type = str(data.get("eventType", "")).strip()
    service_slug = str(data.get("serviceSlug", "")).strip()
    event_date = data.get("date") or None
    location = str(data.get("location", "")).strip() or None
    guest_count = data.get("guestCount")
    budget = str(data.get("budget", "")).strip() or None
    notes = str(data.get("message", "")).strip() or None
    package_value = data.get("packageId")
    package_text = str(package_value).strip().lower() if package_value is not None else ""
    package_choice = str(data.get("packageChoice", "")).strip().lower()
    custom_package = package_text == "custom" or package_choice == "custom"
    package_id = None

    if service_slug:
        if service_slug not in SERVICE_CATEGORIES:
            return jsonify({"message": "Please select a valid service category."}), 400
        event_type = SERVICE_CATEGORIES[service_slug]
    if package_value not in (None, "") and package_text != "custom":
        if not re.fullmatch(r"\d+", package_text):
            return jsonify({"message": "Please select a valid package."}), 400
        package_id = int(package_text)
        if package_id < 1:
            return jsonify({"message": "Please select a valid package."}), 400
    if package_id is not None and custom_package:
        return jsonify({"message": "Select either a listed package or the custom option."}), 400

    if not 2 <= len(name) <= 120:
        return jsonify({"message": "Name must be between 2 and 120 characters."}), 400
    if len(email) > 190 or not EMAIL_RE.fullmatch(email):
        return jsonify({"message": "Please provide a valid email address."}), 400
    if not PHONE_RE.fullmatch(phone) or sum(character.isdigit() for character in phone) < 7:
        return jsonify({"message": "Please provide a valid phone number."}), 400
    if not event_type or len(event_type) > 120:
        return jsonify({"message": "Please select a valid event type."}), 400
    if not event_date:
        return jsonify({"message": "Please provide an event date."}), 400
    try:
        parsed_event_date = date.fromisoformat(str(event_date))
    except (TypeError, ValueError):
        return jsonify({"message": "Please provide a valid event date."}), 400
    if parsed_event_date < date.today():
        return jsonify({"message": "Event date cannot be in the past."}), 400
    if not location or len(location) > 255:
        return jsonify({"message": "Please provide an event location of no more than 255 characters."}), 400
    if guest_count in (None, ""):
        return jsonify({"message": "Please provide the number of guests."}), 400
    if isinstance(guest_count, bool) or not re.fullmatch(r"\d+", str(guest_count).strip()):
        return jsonify({"message": "Guest count must be a whole number."}), 400
    try:
        guest_count = int(guest_count)
        if guest_count < 1 or guest_count > 100000:
            raise ValueError
    except (TypeError, ValueError):
        return jsonify({"message": "Guest count must be between 1 and 100000."}), 400
    if not budget or len(budget) > 120:
        return jsonify({"message": "Please select an estimated budget range."}), 400
    if len(notes or "") > 5000:
        return jsonify({"message": "Special requests must be 5000 characters or fewer."}), 400

    connection = get_connection()
    cursor = connection.cursor()
    try:
        if package_id is not None:
            cursor.execute(
                "SELECT id FROM packages WHERE id=%s AND is_active=TRUE",
                (package_id,),
            )
            if not cursor.fetchone():
                connection.rollback()
                return jsonify({"message": "That package is no longer available. Please choose another option."}), 400

        service_id = None
        if service_slug:
            cursor.execute(
                "SELECT id FROM services WHERE slug=%s AND is_active=TRUE",
                (service_slug,),
            )
            service_row = cursor.fetchone()
            if service_row:
                service_id = service_row[0]

        cursor.execute(
            "INSERT INTO customers (name,email,phone) VALUES (%s,%s,%s) "
            "ON DUPLICATE KEY UPDATE name=VALUES(name), phone=VALUES(phone)",
            (name, email, phone),
        )
        cursor.execute("SELECT id FROM customers WHERE email=%s AND phone=%s", (email, phone))
        customer_id = cursor.fetchone()[0]
        if custom_package:
            notes = f"{CUSTOM_PACKAGE}\n\n{notes}" if notes else CUSTOM_PACKAGE
        cursor.execute(
            "INSERT INTO bookings "
            "(customer_id,service_id,package_id,event_type,event_date,event_location,guest_count,budget,notes,status) "
            "VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,'Pending')",
            (customer_id, service_id, package_id, event_type, event_date, location, guest_count, budget, notes),
        )
        booking_id = cursor.lastrowid
        connection.commit()
        return jsonify({"message": "Your booking enquiry has been received.", "bookingId": booking_id}), 201
    except Exception:
        connection.rollback()
        raise
    finally:
        cursor.close()
        connection.close()
