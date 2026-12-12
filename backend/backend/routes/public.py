from flask import Blueprint, jsonify

from db import get_connection

public_bp = Blueprint("public", __name__, url_prefix="/api")


def public_rows(sql):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    try:
        cursor.execute(sql)
        return cursor.fetchall()
    finally:
        cursor.close()
        connection.close()


@public_bp.get("/services")
def services():
    rows = public_rows(
        "SELECT id,title,slug,description,image_url FROM services "
        "WHERE is_active=TRUE ORDER BY title ASC"
    )
    return jsonify({"services": rows})


@public_bp.get("/packages")
def packages():
    rows = public_rows(
        "SELECT id,title,description,price,features,is_active FROM packages "
        "WHERE is_active=TRUE ORDER BY title ASC"
    )
    return jsonify({"packages": rows})


@public_bp.get("/gallery")
def gallery():
    rows = public_rows(
        "SELECT id,title,image_path,category,alt_text FROM gallery_images "
        "WHERE is_active=TRUE ORDER BY created_at DESC"
    )
    return jsonify({"images": rows})
