# IonIdea Dashboard

A modern, full-stack dashboard system featuring feature-based architecture and visually appealing widgets.

## 🚀 Technologies

**Frontend:**
- React
- Vite
- TypeScript
- Tailwind CSS
- React Router DOM
- Recharts
- Shadcn UI (Customized)

**Backend:**
- FastAPI
- Python
- Pydantic
- Uvicorn

## 📦 Features

The dashboard consists of three distinctly implemented modules:
1. **Exam Management**: Tracks Answer Books and Grade Cards stock using an intuitive gauge pie-chart indicator.
2. **DVS Center**: Displays course-wise evaluation progress over time using dynamic line charts.
3. **Fee Management**: Showcases time-based fee collection analytics via smooth gradient area charts.

Each module has its own dedicated page with seamless client-side routing.

## 🛠️ Setup & Installation

### Backend

Navigate to the `backend` directory and set up the environment:
```bash
cd backend

# Install dependencies
pip install fastapi uvicorn pydantic

# Run the server
python -m uvicorn app.main:app --reload
```
The FastAPI backend will start on `http://localhost:8000`. You can test APIs at `http://localhost:8000/docs`.

### Frontend

Navigate to the `frontend` directory and start the UI:
```bash
cd frontend

# Install Dependencies
npm install

# Start Local Dev Server
npm run dev
```
The frontend will open locally (usually on `http://localhost:5174/`).

## 📁 Architecture Overview

The backend is structured using a multi-domain modular design:
- `/app/domains/exam`
- `/app/domains/dvs`
- `/app/domains/fee`

Each domain encapsulates its own `router`, `schemas`, `service`, and `repository`.

The frontend utilizes feature-based structural design:
- `/src/features/exam`
- `/src/features/dvs`
- `/src/features/fee`

Every widget fetches real-time data dynamically via Axios and presents the information seamlessly to the user.
