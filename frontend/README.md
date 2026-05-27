# HireHub Platform

HireHub is a full-stack workforce hiring and job request management platform. It connects owners who need skilled workers with verified workers who can accept matching job requests, update job progress, and track earnings.

The application includes role-based modules for Admin, Owner, and Worker, with separate dashboards and workflows for each role.

## Project Overview

HireHub helps manage the full hiring flow:

1. Owners and workers register on the platform.
2. Admin verifies or rejects new registrations.
3. Owners raise work requests with skill, location, budget, and job details.
4. Verified workers receive matching job notifications based on their skills.
5. Workers can accept or reject job requests.
6. Accepted jobs move into an active work flow.
7. Workers update job progress from accepted to arrived, in progress, and completed.
8. Owners track worker details and pay workers after completion.
9. Workers can view paid job history and earnings.

## Main Features

- Role-based authentication for Admin, Owner, and Worker.
- Admin dashboard for verifying or rejecting owners and workers.
- Owner dashboard for raising work requests and tracking posted jobs.
- Worker dashboard for viewing matched requests, active work, and earnings history.
- Skill-based worker matching.
- Owner and worker notification flows.
- Job lifecycle tracking: open, assigned, in progress, completed, and paid.
- Form validation using Formik and Yup.
- MUI dialog-based registration forms.
- Redux Toolkit-based API state management.
- Modular Express backend with routes, controllers, services, and utilities.
- SQLite database with relational tables for users, jobs, assignments, and notifications.

## Technologies Used

### Frontend

- React.js
- Vite
- React Router
- Redux Toolkit
- React Redux
- Axios
- MUI
- Formik
- Yup
- Lucide React
- CSS3
- Outfit font

### Backend

- Node.js
- Express.js
- CORS
- SQLite3
- Nodemon
- REST APIs

### Database

- SQLite
- Tables:
  - users
  - jobs
  - job_assignments
  - notifications

## Project Structure

```txt
Hirehub dummy/
├── backend/
│   ├── database.js
│   ├── hirehub.db
│   ├── package.json
│   ├── server.js
│   └── src/
│       ├── app.js
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       └── utils/
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── components/
        ├── redux/
        │   ├── commonAxios.js
        │   ├── services/
        │   └── slices/
        └── views/
            ├── admin/
            ├── owner/
            ├── public/
            └── worker/
```

## Backend Setup

Open a terminal and go to the backend folder:

```sh
cd backend
```

Install backend dependencies:

```sh
npm install
```

Start the backend server:

```sh
npm start
```

For development with auto-restart:

```sh
npm run dev
```

By default, the backend runs on:

```txt
http://localhost:5002
```

Health check endpoint:

```txt
http://localhost:5002/api/health
```

## Frontend Setup

Open another terminal and go to the frontend folder:

```sh
cd frontend
```

Install frontend dependencies:

```sh
npm install
```

Create or verify the frontend environment file:

```txt
frontend/.env
```

Required variable:

```env
VITE_API_BASE_URL=http://localhost:5002/api
```

Start the frontend development server:

```sh
npm run dev
```

The frontend usually runs on:

```txt
http://127.0.0.1:5173
```

If that port is busy, Vite will automatically use another port such as `5174`, `5175`, or higher.

## Demo Credentials

Use the following demo accounts to explore the application locally.

### Admin Login

```txt
Username: admin
Password: admin123
```

Admin can verify or reject newly registered owners and workers.

### Owner Login

```txt
Username: 9966689473
Password: Sree123@
```

Owner can raise job requests, view requests raised, track worker updates, and process payments.

### Worker Login

```txt
Username: 88888888888
Password: Mukky123@
```

Worker can view matching job requests, accept or reject work, update active job progress, and view earnings history.

New accounts can also be created from the login page using the registration dialogs. Newly registered accounts require admin verification before login.

## Important API Modules

### Auth APIs

- `POST /api/auth/register`
- `POST /api/auth/login`

### Admin APIs

- `GET /api/admin/unverified`
- `POST /api/admin/verify`
- `POST /api/admin/reject`
- `GET /api/admin/assigned-workers`

### Owner APIs

- `GET /api/owner/jobs/:ownerId`
- `GET /api/owner/notifications/:ownerId`
- `POST /api/owner/notifications/read`

### Worker APIs

- `GET /api/worker/notifications/:workerId`
- `POST /api/worker/notifications/read`
- `POST /api/worker/notifications/reject`
- `GET /api/worker/active-job/:workerId`
- `GET /api/worker/history/:workerId`

### Job APIs

- `POST /api/jobs/create`
- `POST /api/jobs/accept`
- `POST /api/jobs/update-status`
- `POST /api/jobs/pay`

## Frontend Routes

Public:

- `/login`

Admin:

- `/admin`

Owner:

- `/raise-request`
- `/requests-raised`
- `/worker-updates`
- `/summary`

Worker:

- `/requests-came`
- `/active-work`
- `/earnings`

## Build and Validation

Frontend lint:

```sh
cd frontend
npm run lint
```

Frontend production build:

```sh
cd frontend
npm run build
```

Backend syntax check:

```sh
cd backend
find src -name "*.js" -exec node --check {} \;
node --check server.js
```

## Database Notes

The project uses SQLite. The database file is:

```txt
backend/hirehub.db
```

When the backend starts, `database.js` connects to SQLite, creates required tables if they do not exist, and seeds initial mock data if the database is empty.

## Project Architecture Summary

The frontend follows a modular screen-based structure with Redux Toolkit for API state. API calls are kept inside `redux/services`, while slices maintain the state for auth, admin, owner, and worker modules.

The backend follows a cleaner Express structure:

- `server.js` starts the server.
- `src/app.js` configures Express middleware and mounts API routes.
- `src/routes` defines endpoint groups.
- `src/controllers` contains request handling logic.
- `src/services` contains reusable business logic such as notification creation and worker matching.
- `src/utils` contains shared helper functions.

This structure keeps the project easier to maintain, test, and explain in interviews.
