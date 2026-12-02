# ASSO Website (React + Django REST Framework)

A starter full-stack website for Attappady Social Service Organisation (ASSO). It includes a public website, project and gallery management, visitor enquiry inbox, JWT-protected administrator login, and creation of additional administrator accounts. All administrator accounts created through the dashboard have equal access.

## Important before publishing

- The current ASSO mark in the header is a text placeholder reading `ASSO`, not the organisation's official logo. Replace it with the approved logo image when ASSO supplies the original high-resolution logo. The old WordPress site's logo was not available as a reliably downloadable image during this build.
- Confirm the organisation's approved history, mission, vision, address, phone and email before launch. Some text in the About and Contact pages is deliberately marked as placeholder content.
- The project list shown on the old WordPress site is historical. Do not assume those projects are currently active; administrators should verify and add current project details.
- This is a local-development starter, not yet a production deployment. Before launch set a strong `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=0`, correct `DJANGO_ALLOWED_HOSTS`, HTTPS, secure media storage/backups and a production database such as PostgreSQL. Use a production server (not Django `runserver`).

## Requirements

- Python 3.10+
- Node.js 18+
- npm

## 1. Start the backend

Open VS Code. Open the `asso-website` folder. Open a terminal and run:

```bash
cd backend
python -m venv venv
```

Activate the environment:

**Windows PowerShell**
```powershell
.\venv\Scripts\Activate.ps1
```

**macOS / Linux**
```bash
source venv/bin/activate
```

Install packages and initialise the database:

```bash
pip install -r requirements.txt
python manage.py makemigrations projects feedback gallery
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Create the first administrator using the prompts from `createsuperuser`. Keep that password private. The backend runs at `http://127.0.0.1:8000`.

## 2. Start the frontend

Open a second terminal in VS Code:

```bash
cd frontend
npm install
```

Create a file named `.env` inside the `frontend` folder with:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Then run:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 3. Sign in and manage the website

- Open `http://localhost:5173/admin/login`.
- Sign in with the Django superuser username and password created above.
- Use the dashboard to add projects, upload project cover photos, change status, feature projects, upload gallery photos, and read/delete visitor enquiries.
- Open **Administrators** in the dashboard to create another admin account. Every account created there has the same content-management permissions. The new admin can sign in at `/admin/login` using the username and password you set.
- Admin accounts are also Django staff accounts and can access the Django admin at `http://127.0.0.1:8000/django-admin/`. Restrict this URL in production if the organisation does not need it.

## API overview

- `POST /api/auth/token/` — obtain access and refresh tokens.
- `GET /api/projects/` — public project list.
- `POST/PATCH/DELETE /api/projects/` — administrator-only project management (detail routes use `/api/projects/<id>/`).
- `POST /api/feedback/` — public enquiry submission.
- `GET /api/feedback/` — administrator-only inbox.
- `PATCH/DELETE /api/feedback/<id>/` — administrator-only message management.
- `GET /api/gallery/` — public gallery.
- `POST/DELETE /api/gallery/` — administrator-only gallery management.
- `POST /api/accounts/admins/` — create another administrator; administrator login required.

## Project photos and gallery

Images are uploaded to `backend/media/` during local development. Back up this folder. In production use durable object storage or an equivalent media service; local ephemeral hosting storage can lose uploaded images on redeploy.

## Notes

- Visitor enquiries are stored in the database and visible in the dashboard only. This starter does not send email notifications.
- The public site currently uses placeholder organisation text and generic visual styling. Add the official logo and approved photographs/content before going live.
- The contact page is an enquiry form, not a public discussion/comment wall. If ASSO wants comments visible to everyone, that should be added as a separately moderated feature.
