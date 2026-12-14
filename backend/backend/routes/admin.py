import json
import os
import uuid

from flask import Blueprint, current_app, jsonify, request
from flask_jwt_extended import jwt_required
from werkzeug.utils import secure_filename

from db import get_connection

admin_bp = Blueprint("admin", __name__, url_prefix="/api/admin")
ALLOWED_STATUSES = {"Pending", "Confirmed", "Rejected", "Completed"}
ALLOWED_IMAGE_TYPES = {"png", "jpg", "jpeg", "webp", "gif"}


def dict_rows(sql, params=None):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        cursor.execute(sql, params or ())
        return cursor.fetchall()
    finally:
        cursor.close()
        connection.close()


def execute_write(sql, params):
    connection = get_connection()
    cursor = connection.cursor()
    try:
        cursor.execute(sql, params)
        connection.commit()
        return cursor.lastrowid
    except Exception:
        connection.rollback()
        raise
    finally:
        cursor.close()
        connection.close()


@admin_bp.get("/dashboard")
@jwt_required()
def dashboard():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        stats = {}
        for table in ("customers", "enquiries", "bookings", "contact_messages", "services", "packages", "gallery_images"):
            cursor.execute(f"SELECT COUNT(*) AS count FROM {table}")
            stats[table] = cursor.fetchone()["count"]
        cursor.execute(
            "SELECT COUNT(*) AS count FROM bookings WHERE status=%s",
            ("Pending",),
        )
        stats["pendingBookings"] = cursor.fetchone()["count"]
        cursor.execute(
            "SELECT COUNT(*) AS count FROM enquiries WHERE status=%s",
            ("Pending",),
        )
        stats["pendingEnquiries"] = cursor.fetchone()["count"]
        cursor.execute(
            "SELECT COUNT(*) AS count FROM contact_messages WHERE is_read=FALSE"
        )
        stats["unreadMessages"] = cursor.fetchone()["count"]
        cursor.execute(
            "SELECT id, event_type, event_date, event_location, status, created_at "
            "FROM bookings ORDER BY created_at DESC LIMIT 6"
        )
        recentBookings = cursor.fetchall()
        cursor.execute(
            "SELECT id, event_type, event_location, status, created_at "
            "FROM enquiries ORDER BY created_at DESC LIMIT 6"
        )
        recentEnquiries = cursor.fetchall()
        return jsonify({"stats": stats, "recentBookings": recentBookings, "recentEnquiries": recentEnquiries})
    finally:
        cursor.close()
        connection.close()


@admin_bp.get("/customers")
@jwt_required()
def customers():
    rows = dict_rows(
        "SELECT c.*, "
        "(SELECT COUNT(*) FROM enquiries e WHERE e.customer_id=c.id) AS enquiry_count, "
        "(SELECT COUNT(*) FROM bookings b WHERE b.customer_id=c.id) AS booking_count "
        "FROM customers c ORDER BY c.created_at DESC"
    )
    return jsonify({"customers": rows})


@admin_bp.get("/customers/<int:customer_id>")
@jwt_required()
def customer_detail(customer_id):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM customers WHERE id=%s", (customer_id,))
        customer = cursor.fetchone()
        if not customer:
            return jsonify({"message": "Customer not found."}), 404
        cursor.execute("SELECT * FROM enquiries WHERE customer_id=%s ORDER BY created_at DESC", (customer_id,))
        enquiries = cursor.fetchall()
        cursor.execute("SELECT * FROM bookings WHERE customer_id=%s ORDER BY created_at DESC", (customer_id,))
        bookings = cursor.fetchall()
        return jsonify({"customer": customer, "enquiries": enquiries, "bookings": bookings})
    finally:
        cursor.close()
        connection.close()


@admin_bp.get("/enquiries")
@jwt_required()
def enquiries():
    rows = dict_rows(
        "SELECT e.*, c.name, c.email, c.phone "
        "FROM enquiries e LEFT JOIN customers c ON c.id=e.customer_id "
        "ORDER BY e.created_at DESC"
    )
    return jsonify({"enquiries": rows})


@admin_bp.patch("/enquiries/<int:enquiry_id>/status")
@jwt_required()
def update_enquiry_status(enquiry_id):
    status = str((request.get_json(silent=True) or {}).get("status", "")).strip()
    if status not in ALLOWED_STATUSES:
        return jsonify({"message": "Invalid booking status."}), 400
    execute_write("UPDATE enquiries SET status=%s WHERE id=%s", (status, enquiry_id))
    return jsonify({"message": "Enquiry status updated.", "status": status})


@admin_bp.get("/bookings")
@jwt_required()
def bookings():
    rows = dict_rows(
        "SELECT b.*, c.name, c.email, c.phone, "
        "COALESCE(p.title, CASE WHEN b.notes LIKE 'Package preference: Custom / discuss options.%' "
        "THEN 'Custom / discuss options' END) AS package_title "
        "FROM bookings b JOIN customers c ON c.id=b.customer_id "
        "LEFT JOIN packages p ON p.id=b.package_id "
        "ORDER BY b.created_at DESC"
    )
    return jsonify({"bookings": rows})


@admin_bp.patch("/bookings/<int:booking_id>/status")
@jwt_required()
def update_booking_status(booking_id):
    status = str((request.get_json(silent=True) or {}).get("status", "")).strip()
    if status not in ALLOWED_STATUSES:
        return jsonify({"message": "Invalid booking status."}), 400
    execute_write("UPDATE bookings SET status=%s WHERE id=%s", (status, booking_id))
    return jsonify({"message": "Booking status updated.", "status": status})


@admin_bp.get("/messages")
@jwt_required()
def messages():
    rows = dict_rows("SELECT * FROM contact_messages ORDER BY created_at DESC")
    return jsonify({"messages": rows})


@admin_bp.patch("/messages/<int:message_id>/read")
@jwt_required()
def mark_message_read(message_id):
    is_read = bool((request.get_json(silent=True) or {}).get("isRead", True))
    execute_write("UPDATE contact_messages SET is_read=%s WHERE id=%s", (is_read, message_id))
    return jsonify({"message": "Message updated."})


@admin_bp.delete("/messages/<int:message_id>")
@jwt_required()
def delete_message(message_id):
    execute_write("DELETE FROM contact_messages WHERE id=%s", (message_id,))
    return jsonify({"message": "Message deleted."})


@admin_bp.get("/services")
@jwt_required()
def service_list():
    return jsonify({"services": dict_rows("SELECT * FROM services ORDER BY title ASC")})


@admin_bp.post("/services")
@jwt_required()
def create_service():
    data = request.get_json(silent=True) or {}
    title = str(data.get("title", "")).strip()
    slug = str(data.get("slug", "")).strip().lower()
    description = str(data.get("description", "")).strip()
    image_url = str(data.get("imageUrl", "")).strip() or None
    if len(title) < 2 or len(slug) < 2 or len(description) < 10:
        return jsonify({"message": "Title, slug and description are required."}), 400
    id = execute_write(
        "INSERT INTO services (title,slug,description,image_url) VALUES (%s,%s,%s,%s)",
        (title, slug, description, image_url),
    )
    return jsonify({"message": "Service created.", "id": id}), 201


@admin_bp.patch("/services/<int:service_id>")
@jwt_required()
def update_service(service_id):
    data = request.get_json(silent=True) or {}
    title = str(data.get("title", "")).strip()
    slug = str(data.get("slug", "")).strip().lower()
    description = str(data.get("description", "")).strip()
    image_url = str(data.get("imageUrl", "")).strip() or None
    is_active = bool(data.get("isActive", True))
    if len(title) < 2 or len(slug) < 2 or len(description) < 10:
        return jsonify({"message": "Title, slug and description are required."}), 400
    execute_write(
        "UPDATE services SET title=%s,slug=%s,description=%s,image_url=%s,is_active=%s WHERE id=%s",
        (title, slug, description, image_url, is_active, service_id),
    )
    return jsonify({"message": "Service updated."})


@admin_bp.delete("/services/<int:service_id>")
@jwt_required()
def delete_service(service_id):
    execute_write("DELETE FROM services WHERE id=%s", (service_id,))
    return jsonify({"message": "Service deleted."})


@admin_bp.get("/packages")
@jwt_required()
def package_list():
    return jsonify({"packages": dict_rows("SELECT * FROM packages ORDER BY title ASC")})


@admin_bp.post("/packages")
@jwt_required()
def create_package():
    data = request.get_json(silent=True) or {}
    title = str(data.get("title", "")).strip()
    description = str(data.get("description", "")).strip()
    price = data.get("price") or None
    features = data.get("features") or []
    if len(title) < 2 or len(description) < 10:
        return jsonify({"message": "Title and description are required."}), 400
    id = execute_write(
        "INSERT INTO packages (title,description,price,features) VALUES (%s,%s,%s,%s)",
        (title, description, price, json.dumps(features)),
    )
    return jsonify({"message": "Package created.", "id": id}), 201


@admin_bp.patch("/packages/<int:package_id>")
@jwt_required()
def update_package(package_id):
    data = request.get_json(silent=True) or {}
    title = str(data.get("title", "")).strip()
    description = str(data.get("description", "")).strip()
    price = data.get("price") or None
    features = data.get("features") or []
    is_active = bool(data.get("isActive", True))
    if len(title) < 2 or len(description) < 10:
        return jsonify({"message": "Title and description are required."}), 400
    execute_write(
        "UPDATE packages SET title=%s,description=%s,price=%s,features=%s,is_active=%s WHERE id=%s",
        (title, description, price, json.dumps(features), is_active, package_id),
    )
    return jsonify({"message": "Package updated."})


@admin_bp.delete("/packages/<int:package_id>")
@jwt_required()
def delete_package(package_id):
    execute_write("DELETE FROM packages WHERE id=%s", (package_id,))
    return jsonify({"message": "Package deleted."})


@admin_bp.get("/gallery")
@jwt_required()
def gallery_list():
    return jsonify({"images": dict_rows("SELECT * FROM gallery_images ORDER BY created_at DESC")})


@admin_bp.post("/gallery")
@jwt_required()
def upload_gallery_image():
    file = request.files.get("image")
    title = str(request.form.get("title", "")).strip()
    category = str(request.form.get("category", "")).strip() or None
    alt_text = str(request.form.get("altText", "")).strip() or None
    if not file or not file.filename or len(title) < 2:
        return jsonify({"message": "A title and image file are required."}), 400
    original = secure_filename(file.filename)
    extension = original.rsplit(".", 1)[-1].lower() if "." in original else ""
    if extension not in ALLOWED_IMAGE_TYPES:
        return jsonify({"message": "Only PNG, JPG, JPEG, WEBP and GIF files are allowed."}), 400
    filename = f"{uuid.uuid4().hex}.{extension}"
    os.makedirs(current_app.config["UPLOAD_FOLDER"], exist_ok=True)
    file.save(os.path.join(current_app.config["UPLOAD_FOLDER"], filename))
    image_path = f"/uploads/{filename}"
    id = execute_write(
        "INSERT INTO gallery_images (title,image_path,category,alt_text) VALUES (%s,%s,%s,%s)",
        (title, image_path, category, alt_text),
    )
    return jsonify({"message": "Image uploaded.", "id": id, "imagePath": image_path}), 201


@admin_bp.delete("/gallery/<int:image_id>")
@jwt_required()
def delete_gallery_image(image_id):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        cursor.execute("SELECT image_path FROM gallery_images WHERE id=%s", (image_id,))
        image = cursor.fetchone()
        if not image:
            return jsonify({"message": "Image not found."}), 404
        filename = os.path.basename(str(image["image_path"]))
        file_path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
        if os.path.isfile(file_path):
            os.remove(file_path)
        cursor.execute("DELETE FROM gallery_images WHERE id=%s", (image_id,))
        connection.commit()
        return jsonify({"message": "Image deleted."})
    except Exception:
        connection.rollback()
        raise
    finally:
        cursor.close()
        connection.close()
