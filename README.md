# PawPrint :3

A full-stack web app for pet owners to track their pets' daily health, upcoming vaccines/checkups, and important dates — all in one place.

## Features

- **Pets** — add and manage profiles for each of your pets
- **Daily Log** — record daily weight, diet, restroom breaks, mood, and notes for each pet
- **Health Records** — track vaccines, tests, and checkups, including when they're next due
- **Calendar** — schedule and view upcoming events and tasks (vet visits, medication reminders, etc.)

## Tech Stack

**Frontend**
- React (Vite)
- React Router
- react-big-calendar

**Backend**
- Node.js
- Express
- MySQL (mysql2)

**Other**
- dotenv for environment variables
- CORS for frontend/backend communication

## Project Structure

```
pawprint/
├── backend/
│   ├── app.js                   # Express app entry point
│   ├── database.js              # DB connection & config
│   ├── routes/
│   │   ├── pets.js              # Pet profile CRUD routes
│   │   ├── daily.js             # Daily log routes
│   │   ├── health.js            # Health records routes
│   │   └── calendar.js          # Reminders & scheduled events routes
│   └── .env                     # Backend environment variables 
└── frontend/
    ├── src/
        ├── assets/              # icons, backgrounds, buttons, etc.
        ├── components/
        ├── pages/
        │   ├── Pets.tsx          # Pet profile pages
        │   ├── Daily.tsx         # Daily log page
        │   ├── Health.tsx        # Health records page
        │   └── Calendar.tsx      # Calendar/reminders page
        ├── config/
        │   └── api.ts            # Backend API base URL & endpoints
        └── App.tsx                # Routes & layout
```

## Running Locally

### Prerequisites
- Node.js installed
- MySQL installed and running

### Backend setup
```bash
cd backend
npm install
```
Create a `.env` file in `backend/` with:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=pawprint
```
Run the schema SQL (see `backend/schema.sql` if included) to create the tables, then start the server:
```bash
node app.js
```
Backend runs at `http://localhost:3000`.

### Frontend setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Future Improvements
- User accounts/authentication (currently single-user)
- Linking calendar events to health records
- Email/push reminders for upcoming due dates
- Photo uploads for pet profiles

## Live Demo
https://pawprint-ecru.vercel.app/

Please note that the backend is hosted on a free tier and may take 30-60 seconds to
respond on the first request after a period of inactivity :3
