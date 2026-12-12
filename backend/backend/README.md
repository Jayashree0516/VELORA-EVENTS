# VELORA EVENTS backend

1. Install MySQL Server and start the MySQL service.
2. In MySQL Workbench, open and execute `database/schema.sql`. It creates the `velora_events` database and all required tables. The booking feature uses the existing `bookings` table; no second booking table is needed.
3. Copy `.env.example` to `.env` and enter your MySQL password and long random secrets.
4. Create a virtual environment and install dependencies:
   - `py -m venv venv`
   - `venv\\Scripts\\activate`
   - `pip install -r requirements.txt`
5. Start the API with `python app.py`.
6. Test `http://127.0.0.1:5000/api/health`.

Run the frontend from the sibling `frontend` folder with `npm install` and `npm run dev`. The Vite default URL is `http://127.0.0.1:5173`.

## First administrator setup

Create the first administrator only once with `POST /api/auth/setup` and JSON fields `name`, `email`, and `password` (minimum 8 characters). Setup is rejected after the first administrator exists. Sign in at `/admin/login`; JWT-protected administrator routes are under `/api/admin`.

## Public submission endpoints

- `POST /api/bookings` saves a customer and booking request. Send JSON fields `name`, `email`, `phone`, `eventType`, `date` (`YYYY-MM-DD`), `location`, `guestCount`, `budget`, and optional `message`. It does not require an admin token.
- `POST /api/enquiries` saves the existing contact/event enquiry form.
- `POST /api/contact` saves a general contact message.
- Admin booking status changes use `PATCH /api/admin/bookings/<id>/status` with a JWT and JSON `{"status":"Confirmed"}`. Allowed statuses: Pending, Confirmed, Rejected, Completed.
