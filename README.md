# UGAC Course Registration Portal

A full-stack web application for managing course registrations at an institute. Students can browse courses and register, while admins can manage courses and approve or reject registrations.

---

## Tech Stack

**Backend** — Django, Django REST Framework, SimpleJWT  
**Frontend** — React, Vite, Axios  
**Database** — SQLite  

---

## Features

**Students**
- Login with institute credentials
- Browse all courses with search and branch filter
- Register for courses
- Track registration status (pending / accepted / rejected)

**Admin**
- View dashboard stats (total courses, registrations, pending count)
- Add, edit, and delete courses
- View registrations per course and approve or reject them

---

## Project Structure

```
ugac/
├── backend/        # Django project
│   ├── api/        # Models, views, serializers, URLs
│   ├── config/     # Settings, root URLs
│   └── seed.py     # Script to populate demo data
└── frontend/       # React app
    └── src/
        ├── api/        # Axios instance
        ├── components/ # Navbar, Footer, Modals
        ├── context/    # Auth context (JWT)
        └── pages/      # Login, Home, Courses, Admin
```

---

## Getting Started

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers
python manage.py migrate
python manage.py shell < seed.py
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`  
Backend runs at `http://localhost:8000`

---

## Demo Credentials

| Role    | Username              | Password  |
|---------|-----------------------|-----------|
| Admin   | admin@iitb.ac.in      | admin     |
| Student | 25b0325@iitb.ac.in    | 25b0325   |
