# Backend README

Express and MongoDB backend for the User App Management project. It exposes REST API routes for creating, reading, updating, soft-deleting, and reactivating users.

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- CORS
- nodemon

## Main Files

```text
server.js              Express app, CORS, MongoDB connection, error handler
APIs/UserAPI.js        User REST API routes
models/UserModel.js    Mongoose user schema and model
```

## Setup

```bash
npm install
```

Create `.env` in the `backend` folder when using MongoDB Atlas:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
PORT=5000
```

If `MONGO_URI` is not provided, the server tries the local MongoDB fallback:

```text
mongodb://127.0.0.1:27017/user-app-management
```

## Run

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Default local URL:

```text
http://localhost:5000
```

## API Base Path

```text
/user-api
```

## API Routes

| Method | Route | Description |
| --- | --- | --- |
| GET | `/` | Health check |
| POST | `/user-api/users` | Create a user |
| GET | `/user-api/users` | Read all active users |
| GET | `/user-api/users/:id` | Read one active user by ID |
| DELETE | `/user-api/users/:id` | Soft-delete a user |
| PATCH | `/user-api/users/:id/activate` | Reactivate a user |
| PATCH | `/user-api/users/:id` | Update user details |

## User Model

`models/UserModel.js`

```js
const userSchema = new Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: [true, "Email already existed"]
  },
  dateOfBirth: {
    type: Date,
    required: [true, "Date of Birth required"]
  },
  mobileNumber: {
    type: Number
  },
  status: {
    type: Boolean,
    default: true
  }
});
```

## Create User

Request:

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

Route code:

```js
UserApp.post("/users", asyncHandler(async (req, res) => {
  const newUserDocument = new UserModel(req.body);
  let user = await newUserDocument.save();
  res.status(201).json({ message: "User Created", payload: user });
}));
```

## Read Users

```http
GET http://localhost:5000/user-api/users
```

Route code:

```js
UserApp.get("/users", asyncHandler(async (req, res) => {
  let usersList = await UserModel.find({ status: true });
  res.status(200).json({ message: "Users", payload: usersList });
}));
```

## Read User By ID

```http
GET http://localhost:5000/user-api/users/<user-id>
```

Route code:

```js
UserApp.get("/users/:id", asyncHandler(async (req, res) => {
  let user = await UserModel.findOne({ _id: req.params.id, status: true });

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  res.status(200).json({ message: "User found", payload: user });
}));
```

## Soft Delete User

```http
DELETE http://localhost:5000/user-api/users/<user-id>
```

Route code:

```js
UserApp.delete("/users/:id", asyncHandler(async (req, res) => {
  let user = await UserModel.findByIdAndUpdate(req.params.id, {
    $set: { status: false }
  });

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  res.status(200).json({ message: "User removed" });
}));
```

## Reactivate User

```http
PATCH http://localhost:5000/user-api/users/<user-id>/activate
```

Route code:

```js
UserApp.patch("/users/:id/activate", asyncHandler(async (req, res) => {
  let user = await UserModel.findByIdAndUpdate(
    req.params.id,
    { $set: { status: true } },
    { new: true }
  );

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  res.status(200).json({ message: "User activated", payload: user });
}));
```

## Update User

```http
PATCH http://localhost:5000/user-api/users/<user-id>
Content-Type: application/json

{
  "name": "Ravi Kumar",
  "mobileNumber": 8888888888
}
```

Allowed update fields:

```text
name, email, dateOfBirth, mobileNumber
```

## Error Handling

`server.js` returns clear responses for common errors:

- `400` for validation errors and invalid IDs
- `409` for duplicate values
- `500` for internal server errors

