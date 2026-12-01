# College Admission Form

A responsive, multi-step student admission form with document uploads. The frontend is built with React and Vite; the API uses Express, MongoDB, and Mongoose.

## Features

- Multi-step application form with field validation and a review screen
- Responsive layouts for phones, tablets, and desktop screens
- Uploads for photos, marksheets, resumes, and supporting certificates
- Application records saved to MongoDB

## Requirements

- Node.js and npm
- MongoDB running locally, or a MongoDB connection URI

## Run locally

Start the backend in one terminal:

```powershell
cd Backend
npm install
npm run dev
```

By default, the backend connects to `mongodb://localhost:27017/beu-admissions` and listens on port `5000`. Make sure MongoDB is running first. To use another database, set `MONGODB_URI` before starting the backend.

Start the frontend in a second terminal:

```powershell
cd Frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The frontend sends submissions to `http://127.0.0.1:5000` by default. To use a different API URL, set `VITE_API_URL` in a local frontend environment file.

## API routes

- `GET /api/health` — checks that the API is running
- `POST /api/applications` — validates and saves an application

## Build the frontend

```powershell
cd Frontend
npm run build
npm run preview
```

## Project structure

```text
Backend/    Express API, MongoDB models, and upload handling
Frontend/   React application and Vite configuration
```

Uploaded files are stored in `Backend/uploads/`; application records are stored in MongoDB. This project does not currently include authentication.
