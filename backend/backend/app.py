from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config
from routes.enquiries import enquiries_bp
from routes.health import health_bp
from routes.auth import auth_bp
from routes.admin import admin_bp
from routes.contact import contact_bp
from routes.bookings import bookings_bp
from routes.public import public_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = app.config["JWT_ACCESS_TOKEN_EXPIRES"]
    JWTManager(app)
    app.config.setdefault("JSON_SORT_KEYS", False)
    frontend_origins = [
        origin.strip()
        for origin in app.config["FRONTEND_ORIGIN"].split(",")
        if origin.strip()
    ]
    CORS(app, resources={r"/api/*": {"origins": frontend_origins}})
    app.register_blueprint(health_bp)
    app.register_blueprint(enquiries_bp)
    app.register_blueprint(contact_bp)
    app.register_blueprint(bookings_bp)
    app.register_blueprint(public_bp)
    app.register_blueprint(auth_bp)
    app.register_blueprint(admin_bp)

    @app.get("/")
    def home():
        return jsonify({"message": "VELORA EVENTS backend is running."})

    @app.get("/uploads/<path:filename>")
    def uploaded_file(filename):
        return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

    @app.errorhandler(500)
    def internal_error(_error):
        return jsonify({"message": "An unexpected server error occurred."}), 500

    return app


if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=5000, debug=True)
