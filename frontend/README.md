# Frontend README

React frontend for the User App Management project. It provides screens to add users, list active users, open user details, and delete users.

## Tech Stack

- React 19
- Vite
- React Router
- React Hook Form
- Tailwind CSS

## Main Files

```text
src/App.jsx                  App routing
src/lib/api.js               API base URL helper
src/components/AddUser.jsx   Create user form
src/components/UserList.jsx  Fetch, show, and delete users
src/components/User.jsx      User details page
src/components/Header.jsx    Navigation links
```

## Setup

```bash
npm install
```

Create `.env` in the `frontend` folder:

```env
VITE_API_BASE_URL=http://localhost:5000
```

For deployed frontend, set `VITE_API_BASE_URL` to the deployed backend URL.

## Run

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Frontend Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `Home` | Default home page |
| `/home` | `Home` | Home page |
| `/add-user` | `AddUser` | Form to create a user |
| `/users-list` | `UserList` | Shows all active users |
| `/users/:id` | `User` | Shows details for one user |

## API Helper

`src/lib/api.js` reads `VITE_API_BASE_URL` and builds clean API URLs.

```js
const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL ?? ""}`.trim().replace(/\/$/, "");

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}
```

Example usage:

```js
const res = await fetch(apiUrl("/user-api/users"), { method: "GET" });
```

## Create User Flow

`AddUser.jsx` submits form data to the backend and navigates to the user list after a successful `201` response.

```js
let res = await fetch(apiUrl("/user-api/users"), {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(newUser)
});

if (res.status === 201) {
  navigate("/users-list");
}
```

## User List Flow

`UserList.jsx` fetches active users and stores them in component state.

```js
let res = await fetch(apiUrl("/user-api/users"), { method: "GET" });
const data = await res.json();
setUsers(data.payload || []);
```

Clicking a user card opens the details page:

```js
navigate(`/users/${userObj._id}`, { state: userObj });
```

## Delete User Flow

The delete button calls the backend soft-delete route and removes the user from the local list.

```js
const res = await fetch(apiUrl(`/user-api/users/${userObj._id}`), {
  method: "DELETE",
});

setUsers((currentUsers) => currentUsers.filter((user) => user._id !== userObj._id));
```

