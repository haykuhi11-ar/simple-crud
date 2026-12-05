# Simple CRUD — Alumni Tracker

A full-stack CRUD application for managing a list of graduates (alumni).
You can view users in a paginated table, add new users, edit existing ones and delete them.

- **Database:** PostgreSQL running in Docker
- **Backend:** REST API built with Node.js, Express 5 and Prisma ORM
- **Frontend:** React + TypeScript app built with Vite and styled with Tailwind CSS

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
  - [1. Clone the repository](#1-clone-the-repository)
  - [2. Start the database](#2-start-the-database)
  - [3. Set up the backend](#3-set-up-the-backend)
  - [4. Set up the frontend](#4-set-up-the-frontend)
  - [5. Open the app](#5-open-the-app)
- [Environment variables](#environment-variables)
- [API reference](#api-reference)
- [Useful commands](#useful-commands)
- [Troubleshooting](#troubleshooting)

---

## Features

- List users with pagination
- Create a user in a modal form
- Edit a user in a modal form (optional fields can be cleared)
- Delete a user with a confirmation dialog
- Client-side and server-side validation with error messages under each form field
- Duplicate email detection (`409 Conflict`)
- Consistent JSON error format for every endpoint

## Tech stack

| Part | Technologies |
|---|---|
| Database | PostgreSQL 17, Docker Compose |
| Backend | Node.js, Express 5, Prisma 7, Zod, dotenv, cors, nodemon |
| Frontend | React, TypeScript, Vite, Tailwind CSS 4, axios, react-hook-form |

## Project structure

```text
Simple-CRUD/
├── docker-compose.yml           # PostgreSQL container
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma        # database models
│   │   └── migrations/          # migration history (committed to Git)
│   ├── prisma.config.ts         # Prisma CLI configuration
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.js           # reads and validates environment variables
│   │   │   └── prisma.js        # shared Prisma Client instance
│   │   ├── errors/              # error classes and error codes
│   │   ├── middlewares/         # validation, 404 and error handlers
│   │   ├── modules/
│   │   │   └── user/
│   │   │       ├── user.routes.js
│   │   │       ├── user.controller.js
│   │   │       ├── user.service.js
│   │   │       └── user.validator.js
│   │   ├── generated/prisma/    # generated Prisma Client (not committed)
│   │   ├── app.js               # Express app setup
│   │   └── server.js            # starts the HTTP server
│   ├── .env                     # local settings (not committed)
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/                 # axios client and users API functions
    │   ├── components/          # Button, Input, Table, Modal, UserForm
    │   ├── modals/              # AddUserModal, UpdateUserModal, DeleteUserModal
    │   ├── pages/
    │   │   └── UserList.tsx     # main page
    │   ├── types/               # TypeScript types
    │   ├── App.tsx
    │   └── main.tsx
    ├── .env                     # local settings (not committed)
    └── package.json
```

### How a request flows through the backend

```text
Route → Validation (Zod) → Controller → Service → Prisma → PostgreSQL
```

- **Routes** decide which controller handles a request.
- **Validation middleware** checks the body, URL params and query string before anything else runs.
- **Controllers** read the validated data and send the HTTP response.
- **Services** contain the database logic and know nothing about Express.
- **Error middleware** turns every error into a JSON response with the right status code.

### How the frontend is organized

- **`components/`** — reusable building blocks (`Button`, `Input`, `Table`, `Modal`) and the shared `UserForm` used for both creating and editing.
- **`modals/`** — dialogs built from those components: add, edit and delete confirmation.
- **`pages/UserList.tsx`** — loads users, renders the table and pagination, and opens the modals.
- **`api/`** — all HTTP requests to the backend live here, so components never call axios directly.

---

## Prerequisites

| Tool | Version | Check with |
|---|---|---|
| Node.js | 20.19 or newer (22 LTS recommended) | `node -v` |
| npm | comes with Node.js | `npm -v` |
| Docker with Docker Compose | any recent version | `docker --version` and `docker compose version` |
| Git | any recent version | `git --version` |

You do **not** need to install PostgreSQL: it runs inside Docker.

---

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/simple-crud.git
cd simple-crud
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Start the database

From the project root (the folder with `docker-compose.yml`):

```bash
docker compose up -d
```

On the first run Docker downloads the PostgreSQL image and creates:

| Setting | Value |
|---|---|
| User | `root` |
| Password | `root` |
| Database | `crud_app` |
| Port on your computer | `5433` |

Port `5433` is used instead of the standard `5432` so it does not conflict with a PostgreSQL server that may already be installed on your computer.

Check that the container is running:

```bash
docker compose ps
```

The `STATUS` column should say `Up`. Data is stored in a Docker volume, so it is kept when the container is stopped or restarted.

### 3. Set up the backend

Open a terminal in the project root.

**3.1. Install dependencies:**

```bash
cd backend
npm install
```

**3.2. Create the `.env` file** in the `backend` folder:

```env
PORT=3000
CLIENT_URL=http://localhost:5173
DATABASE_URL="postgresql://root:root@localhost:5433/crud_app?schema=public"
```

The connection string format is:

```text
postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
```

The user, password and database must match the values in `docker-compose.yml`.

**3.3. Create the database tables:**

```bash
npx prisma migrate dev
```

This applies all migrations from `prisma/migrations/` and creates the `users` table.

**3.4. Generate the Prisma Client:**

```bash
npx prisma generate
```

This creates the database client in `src/generated/prisma/`. Run it again every time you change `schema.prisma`.

**3.5. Start the backend:**

```bash
npm run dev
```

You should see:

```text
Server running on http://localhost:3000
```

Check it in the browser: [http://localhost:3000/health](http://localhost:3000/health) should return `{"status":"ok"}`.

Leave this terminal open.

### 4. Set up the frontend

Open a **new terminal** in the project root.

**4.1. Install dependencies:**

```bash
cd frontend
npm install
```

**4.2. Create the `.env` file** in the `frontend` folder:

```env
VITE_API_URL=http://localhost:3000
```

In Vite, variables available to the browser code must start with `VITE_`.

**4.3. Start the frontend:**

```bash
npm run dev
```

You should see:

```text
VITE ready
➜  Local:   http://localhost:5173/
```

### 5. Open the app

Go to [http://localhost:5173](http://localhost:5173).

Everything must be running at the same time:

| Part | Address | How to start |
|---|---|---|
| Database | localhost:5433 | project root → `docker compose up -d` |
| Backend | http://localhost:3000 | `backend` → `npm run dev` |
| Frontend | http://localhost:5173 | `frontend` → `npm run dev` |

To stop the backend or frontend, press `Ctrl + C` in its terminal. To stop the database, run `docker compose stop` in the project root.

**Next time** you only need three commands: `docker compose up -d`, then `npm run dev` in `backend` and in `frontend`.

---

## Environment variables

### Backend (`backend/.env`)

| Variable | Required | Example | Description |
|---|---|---|---|
| `PORT` | no (default `3000`) | `3000` | Port the API listens on |
| `CLIENT_URL` | no (default `http://localhost:5173`) | `http://localhost:5173` | Frontend address allowed by CORS. No trailing `/` |
| `DATABASE_URL` | yes | `postgresql://root:root@localhost:5433/crud_app?schema=public` | PostgreSQL connection string |

### Frontend (`frontend/.env`)

| Variable | Required | Example | Description |
|---|---|---|---|
| `VITE_API_URL` | yes | `http://localhost:3000` | Base URL of the backend API |

`.env` files are listed in `.gitignore` and must never be committed.

---

## API reference

Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| `GET` | `/health` | Health check | `200` |
| `GET` | `/users?page=1&limit=10` | List users (paginated, newest first) | `200` |
| `GET` | `/users/:id` | Get one user | `200` |
| `POST` | `/users` | Create a user | `201` |
| `PATCH` | `/users/:id` | Update one or more fields | `200` |
| `DELETE` | `/users/:id` | Delete a user | `204` |

### User fields

| Field | Type | Required on create | Rules |
|---|---|---|---|
| `firstName` | string | yes | 2–50 characters |
| `lastName` | string | yes | 2–100 characters |
| `email` | string | yes | valid email, unique, stored in lower case |
| `age` | number | no | integer, 1–120 |
| `graduationYear` | number | no | integer, 1950 – current year |
| `phone` | string | no | 7–20 characters: digits, spaces, `+`, `-`, `(`, `)` |

In `PATCH`, every field is optional, but at least one must be sent. Send `null` for `age`, `graduationYear` or `phone` to clear the value.

Query parameters for `GET /users`:

| Parameter | Default | Rules |
|---|---|---|
| `page` | `1` | positive integer |
| `limit` | `10` | positive integer, max `50` |

### Example: create a user

```bash
curl -i -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Anna","lastName":"Petrosyan","email":"anna@example.com","age":24,"graduationYear":2023,"phone":"+374 91 123456"}'
```

### Success response format

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "firstName": "Anna",
      "lastName": "Petrosyan",
      "email": "anna@example.com",
      "age": 24,
      "graduationYear": 2023,
      "phone": "+374 91 123456",
      "createdAt": "2026-12-05T10:00:00.000Z",
      "updatedAt": "2026-12-05T10:00:00.000Z"
    }
  ],
  "meta": { "page": 1, "limit": 10, "total": 1, "totalPages": 1 }
}
```

`meta` is returned only by the list endpoint. Single-user endpoints return the user object in `data`.

### Error response format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      { "field": "email", "message": "Invalid email address" }
    ]
  }
}
```

| Status | Code | When |
|---|---|---|
| `400` | `VALIDATION_ERROR` | Invalid body, URL parameter or query string |
| `400` | `INVALID_JSON` | Request body is not valid JSON |
| `404` | `USER_NOT_FOUND` | No user with this id |
| `404` | `ROUTE_NOT_FOUND` | Unknown endpoint |
| `409` | `EMAIL_ALREADY_EXISTS` | Another user already has this email |
| `500` | `INTERNAL_ERROR` | Unexpected server error |

---

## Useful commands

### Database (run in the project root)

| Command | What it does |
|---|---|
| `docker compose up -d` | Start the database in the background |
| `docker compose ps` | Check whether the database is running |
| `docker compose logs db` | Show database logs |
| `docker compose stop` | Stop the database (data is kept) |
| `docker compose down` | Stop and remove the container (data is kept in the volume) |
| `docker compose down -v` | **Remove the container and delete all data** |
| `docker exec -it simple-crud-db psql -U root -d crud_app` | Open a SQL console inside the container |

### Backend (run inside `backend/`)

| Command | What it does |
|---|---|
| `npm run dev` | Start the API with auto-restart on file changes |
| `npm start` | Start the API without auto-restart |
| `npx prisma migrate dev --name <name>` | Create and apply a new migration after changing `schema.prisma` |
| `npx prisma generate` | Regenerate the Prisma Client |
| `npx prisma studio` | Open a web UI to view and edit the database at http://localhost:5555 |
| `npx prisma migrate reset` | **Delete all data**, recreate the tables from migrations |

### Frontend (run inside `frontend/`)

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production version into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Troubleshooting

**`P1000: Authentication failed against database server`**
The user or password in `DATABASE_URL` does not match the database. Check that `backend/.env` uses `root:root` and port `5433`.
If it still fails, the Docker volume was probably created earlier with different settings: PostgreSQL applies `POSTGRES_USER` and `POSTGRES_PASSWORD` only on the very first start. Recreate the database (**this deletes its data**):

```bash
docker compose down -v
docker compose up -d
```

Then run `npx prisma migrate dev` again in `backend/`.

**`P1001: Can't reach database server`**
The database container is not running. Start it with `docker compose up -d` and check with `docker compose ps`.

**`Bind for 0.0.0.0:5433 failed: port is already allocated`**
Another program uses port 5433. Change the left number in `docker-compose.yml` (for example `"5434:5432"`) and use the same port in `DATABASE_URL`.

**`permission denied while trying to connect to the Docker daemon`**
Your user is not in the `docker` group. Run `sudo usermod -aG docker $USER`, then log out and log back in.

**`Cannot find module '.../generated/prisma/index.js'`**
The Prisma Client has not been generated. Run `npx prisma generate` in `backend/`.

**`Environment validation failed`**
A variable in `backend/.env` is missing or has a wrong format. The lines above this message say which one.

**The page shows "Failed to load users"**
The backend is not running, or `VITE_API_URL` points to the wrong address. Check that http://localhost:3000/health works, then restart the frontend: Vite reads `.env` only on start.

**CORS error in the browser console**
`CLIENT_URL` in `backend/.env` must exactly match the frontend address, `http://localhost:5173`, without a trailing `/`. Restart the backend after changing it.

**`EADDRINUSE: address already in use :::3000`**
Another process is using port 3000. Stop it, or change `PORT` in `backend/.env` and `VITE_API_URL` in `frontend/.env` to the same new port. To find the process: `sudo lsof -i :3000`.