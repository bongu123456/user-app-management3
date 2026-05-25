# User App Management

A full-stack user management app built with an Express/MongoDB backend and a React/Vite frontend. The app lets users create, view, list, soft-delete, reactivate, and update user records.

## Project Structure

```text
UserAppMangement/
  backend/
    APIs/UserAPI.js
    models/UserModel.js
    server.js
  frontend/
    src/components/
    src/lib/api.js
    src/App.jsx
```

## Features

- Create a new user with name, email, date of birth, and mobile number.
- Read all active users.
- Read one user by ID.
- Soft-delete a user by setting `status` to `false`.
- Reactivate a deleted user.
- Update user details with partial updates.
- React frontend with routes for Home, Add User, Users List, and User Details.

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, CORS, dotenv
- Frontend: React, Vite, React Router, React Hook Form, Tailwind CSS
- Deployment: Vercel frontend and Render backend

## Prerequisites

- Node.js
- npm
- MongoDB Atlas connection string or local MongoDB running on `mongodb://127.0.0.1:27017/user-app-management`

## Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env` when using MongoDB Atlas:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
PORT=5000
```

Run backend:

```bash
npm run dev
```

Production start:

```bash
npm start
```

The backend runs on `http://localhost:5000` by default unless `PORT` is set.

## Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env` for local frontend-to-backend connection:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Run frontend:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173`.

## API Routes

Base path:

```text
/user-api
```

| Method | Route | Description |
| --- | --- | --- |
| GET | `/` | Backend health check |
| POST | `/user-api/users` | Create user |
| GET | `/user-api/users` | Get all active users |
| GET | `/user-api/users/:id` | Get user by ID |
| DELETE | `/user-api/users/:id` | Soft-delete user |
| PATCH | `/user-api/users/:id/activate` | Reactivate user |
| PATCH | `/user-api/users/:id` | Update user fields |

## User Schema

```js
{
  name: String,
  email: String,
  dateOfBirth: Date,
  mobileNumber: Number,
  status: Boolean
}
```

## Example API Request

```http
POST http://localhost:5000/user-api/users
Content-Type: application/json

{
  "name": "Ravi",
  "email": "ravi@mail.com",
  "dateOfBirth": "2000-09-08",
  "mobileNumber": 9999999999
}
```

## Frontend Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `Home` | Landing/home screen |
| `/home` | `Home` | Home screen |
| `/add-user` | `AddUser` | Create a user |
| `/users-list` | `UserList` | Display all users |
| `/users/:id` | `User` | Display selected user details |

## Useful Commands

Backend:

```bash
cd backend
npm run dev
npm start
```

Frontend:

```bash
cd frontend
npm run dev
npm run build
npm run lint
npm run preview
```

## Deployment Links

- Frontend app: https://user-app-management-r0ccr5eci-usermanagement.vercel.app/
- Backend API: https://user-app-management-1ll3.onrender.com

