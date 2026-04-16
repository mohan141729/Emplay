# AI Prompt Library Application

A full-stack application for storing, managing, and tracking AI Image Generation Prompts.

## Architectural Decisions
- **Frontend**: Used Vite and React.js. Employs `axios` to dispatch calls to the Backend API. Design is highly customized using bespoke Modern Vanilla Dark Theme CSS (glassmorphism overlays, animated gradients).
- **Backend**: Built with pure Django (Not Django Rest Framework). Implemented function-based views using standard `JsonResponse`, capturing request payloads explicitly for decoupled service integration.
- **Database**: SQLite handles persistence easily out-of-the-box natively.
- **Cache / Live View Counter**: Redis acts as an atomic, transient source-of-truth. Specifically implemented in `GET /api/prompts/:id/`, dynamically fetching the counter using `INCR` to prevent stale reads simultaneously.
- **Containerization**: Composed natively with `docker-compose` combining an Alpine Node image, slim Python environment, and Redis.

## Features
- Save AI prompts defining a complexity (1-10 level).
- View Prompts List with dynamically styled badge categories.
- Real-time Redis-backed viewing analytics for individual prompt clicks.
- Reactive frontend validations enforcing data schema integrity globally (e.g., title > 3 chars).

## How to Run Locally

### Setup Steps
To run this application locally from scratch without Docker, open two separate terminal windows.

**Terminal 1 (Backend):**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations 
python manage.py makemigrations prompts
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Cloud Deployment Guide

### Deploying the Backend to Render
1. Push this repository to GitHub.
2. Go to [Render](https://render.com) and create a new **Web Service**.
3. Connect your GitHub repository and select the `backend` folder as your Root Directory.
4. Set the Build Command to: `./render-build.sh`
5. Set the Start Command to: `gunicorn config.wsgi:application`
6. (Optional) Add an Environment Variable for `REDIS_HOST` if you manage to configure a free external Redis cluster, otherwise, local views counter gracefully falls back.
7. Once deployed, copy the Render URL (e.g., `https://your-backend.onrender.com`).

### Deploying the Frontend to Vercel
1. Go to [Vercel](https://vercel.com) and click **Add New Project**.
2. Connect your GitHub repository.
3. Set the Root Directory to: `frontend`
4. Expand the **Environment Variables** section. Add a new variable:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend.onrender.com/api/prompts/` *(Make sure this matches the Render URL from above!)*
5. Click **Deploy**. Vercel will automatically run standard `vite build`.

### Example Verification
- Navigate to `http://localhost:5173/add-prompt` and complete a form.
- Hit Submit and navigate back. Click the created Prompt to check its Detail Page.
- Refresh the detail page rapidly, observing the eye icon view-incrementer scaling cleanly.
