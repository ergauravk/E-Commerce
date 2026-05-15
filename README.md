# ECom

Full-stack e-commerce app with a React + Vite frontend and a Django + DRF backend.

## Features
- Product listing, detail view, and image support
- Cart management and checkout
- JWT authentication (login/register)
- Staff-only admin product management in the frontend

## Tech stack
- Frontend: React, Vite, Tailwind CSS, Framer Motion
- Backend: Django, Django REST Framework, SimpleJWT
- Database: MySQL

## Project structure
- backend/ - Django project and API
- frontend/ - React app (Vite)

## Requirements
- Python 3.13+ with a virtual environment
- Node.js 18+
- MySQL database

## Backend setup
1. Create and activate a virtual environment.
2. Configure database settings in backend/.env:
   - DB_NAME
   - DB_USER
   - DB_PASSWORD
   - DB_HOST
   - DB_PORT
3. Run migrations:
   - d:/NEW/ECom/.venv/Scripts/python.exe backend/manage.py migrate
4. Start the server:
   - d:/NEW/ECom/.venv/Scripts/python.exe backend/manage.py runserver

## Frontend setup
1. Install dependencies:
   - cd frontend
   - npm install
2. Optional: set API base URL in frontend/.env:
   - VITE_DJANGO_BASE_URL=http://127.0.0.1:8000
3. Start the dev server:
   - npm run dev

## Authentication
- Login route: /login
- Register route: /register
- JWT access/refresh tokens are stored in localStorage.

## Frontend admin
- Route: /admin (React app)
- Access: staff-only (is_staff or is_superuser in Django)
- Features: create, edit, delete products

## Backend API (key endpoints)
- Public:
  - GET /api/products/
  - GET /api/products/:id/
  - GET /api/categories/
  - POST /api/register/
  - POST /api/token/
  - POST /api/token/refresh/
- Authenticated:
  - GET /api/cart/
  - POST /api/cart/add/
  - POST /api/cart/remove/
  - POST /api/cart/update/
  - POST /api/orders/create
- Admin (staff only):
  - GET/POST /api/admin/products/
  - PATCH/DELETE /api/admin/products/:id/

## Media and uploads
- Product images use multipart/form-data.
- Media served by Django at /media/ in debug.

## Common issues
- 401 on cart endpoints: login is required.
- 403 on admin endpoints: user must be staff.
- CORS errors: ensure frontend origin is in CORS_ALLOWED_ORIGINS.

## Scripts
- Frontend:
  - npm run dev
  - npm run build
  - npm run preview
- Backend:
  - python manage.py runserver
  - python manage.py migrate

## Notes
- Frontend admin is separate from Django admin.
- For production, serve media/static via a CDN or storage bucket.

## Deploy frontend to Vercel (via Git)
1. Initialize Git and push to GitHub (example):
   - git init
   - git add .
   - git commit -m "Initial commit"
   - git branch -M main
   - git remote add origin https://github.com/<your-user>/<your-repo>.git
   - git push -u origin main
2. Go to https://vercel.com and import the repo.
3. Set the project root to `frontend/`.
4. Build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
5. Environment variables (Vercel project settings):
   - `VITE_DJANGO_BASE_URL` = your backend URL (e.g., https://api.yourdomain.com)
6. Deploy.

## Execute deploy (quick checklist)
1. Confirm frontend builds locally:
   - cd frontend
   - npm install
   - npm run build
2. Push latest changes to GitHub.
3. Trigger a deploy in Vercel (auto on git push).

## Backend deployment notes
- Deploy Django separately (Render, Railway, Fly.io, VPS, etc.).
- Ensure CORS allows your Vercel domain.
- Configure media/static storage (S3, Cloudinary, etc.) for production.

## Deploy backend on Render
1. Push your repo to GitHub (Render deploys from Git).
2. Go to https://render.com and create a **Web Service**.
3. Connect your repo and set:
   - Root Directory: `backend/`
   - Build Command: `pip install -r requirements.txt` (create this if missing)
   - Start Command: `gunicorn backend.wsgi:application`
4. Add environment variables (Render dashboard):
   - DJANGO_SECRET_KEY
   - DEBUG=False
   - DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT
   - ALLOWED_HOSTS=your-render-url
   - CORS_ALLOWED_ORIGINS=https://your-vercel-domain
5. Create a managed PostgreSQL or use your MySQL provider and update DB vars.
6. Run migrations from Render shell:
   - python manage.py migrate
7. (Optional) Create a superuser:
   - python manage.py createsuperuser
