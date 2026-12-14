import getpass

import bcrypt

from app import create_app
from db import get_connection


ADMIN_EMAIL = "admin@velora.events"
MIN_PASSWORD_BYTES = 8
MAX_PASSWORD_BYTES = 72


def main():
    password = getpass.getpass("New admin password: ")
    confirmation = getpass.getpass("Confirm new admin password: ")
    password_bytes = password.encode("utf-8")

    if password != confirmation:
        raise SystemExit("Passwords do not match. No changes were made.")
    if not MIN_PASSWORD_BYTES <= len(password_bytes) <= MAX_PASSWORD_BYTES:
        raise SystemExit(
            f"Choose a password between {MIN_PASSWORD_BYTES} and "
            f"{MAX_PASSWORD_BYTES} UTF-8 bytes. No changes were made."
        )

    password_hash = bcrypt.hashpw(password_bytes, bcrypt.gensalt()).decode("utf-8")
    app = create_app()

    with app.app_context():
        connection = get_connection()
        try:
            cursor = connection.cursor()
            try:
                cursor.execute(
                    "UPDATE admins SET password_hash = %s WHERE email = %s",
                    (password_hash, ADMIN_EMAIL),
                )
                if cursor.rowcount != 1:
                    connection.rollback()
                    raise RuntimeError(
                        "Expected exactly one existing admin record; no password was changed."
                    )
                connection.commit()
            except Exception:
                connection.rollback()
                raise
            finally:
                cursor.close()
        finally:
            connection.close()

    print(f"Password updated for the existing admin account: {ADMIN_EMAIL}")


if __name__ == "__main__":
    main()
