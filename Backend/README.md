# BEU Admissions Backend

Backend stack: Node.js, Express.js, Mongoose, MongoDB, and Multer for multipart
file uploads.
There is no authentication or authorization in this version.

The Mongoose schema and `Application` model are in
`src/models/applicationModel.js`. Request validation and document shaping are
in `src/models/applicationHelpers.js`.

## Configure MongoDB

The server defaults to `mongodb://localhost:27017/beu-admissions`. Make sure your
local MongoDB server is running before starting the API. To use another MongoDB
deployment, set `MONGODB_URI` to its connection string. The database name comes
from the path in the URI.

PowerShell example:

```powershell
$env:MONGODB_URI = 'mongodb://localhost:27017/beu-admissions'
npm run dev
```

## Run

```powershell
npm install
npm run dev
```

The API listens on port `5000` by default. Set `PORT` to use a different port.
`FRONTEND_ORIGIN` can add the frontend's origin to the allowed local origins.

## Endpoints

- `GET /api/health` — reports whether the API process is responding.
- `POST /api/applications` — validates and stores an application in MongoDB.

Successful submissions return an application number and MongoDB record id.

## File uploads

Multer saves the photo, resume, and supported certificates in `uploads/`.
MongoDB stores each saved file's generated filename, original filename, MIME
type, size, and relative storage path in the application document. The photo is
limited to 2 MB; other documents are limited to 10 MB each. The upload folder is
not exposed as a public static route.

The frontend sends multipart form data to `POST /api/applications`. The form
JSON is sent in a `form` field alongside the selected files.
