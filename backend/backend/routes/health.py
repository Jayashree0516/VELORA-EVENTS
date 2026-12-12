from flask import Blueprint, jsonify
from db import get_connection

health_bp = Blueprint("health", __name__)

@health_bp.get("/api/health")
def health():
    connection = get_connection()
    connection.close()
    return jsonify({"status": "ok", "service": "VELORA EVENTS API", "database": "connected"})
