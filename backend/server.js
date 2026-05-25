import exp from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { UserApp } from "./APIs/UserAPI.js";

// Load local .env values in development and testing,
// but do not override production environment variables.
dotenv.config({ override: process.env.NODE_ENV !== "production" });

const app = exp();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://user-app-management-dun.vercel.app",
    "https://user-app-management-r0ccr5eci-usermanagement.vercel.app",
    "https://user-app-management.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.options("*", cors());

app.use(exp.json());



// Routes
app.get("/", (req, res) => {
  res.send("Backend is running properly!");
});
app.use("/user-api", UserApp);

//  Connect to DB and start server
async function connectDB() {
  const { MONGO_URI, NODE_ENV } = process.env;
  const localMongoUri = "mongodb://127.0.0.1:27017/user-app-management";
  const candidates = [];

  if (MONGO_URI) {
    candidates.push({ uri: MONGO_URI, label: "preferred" });
  } else {
    console.warn("MONGO_URI is not set. Will attempt local MongoDB fallback.");
  }

  candidates.push({ uri: localMongoUri, label: "local fallback" });

  let lastError = null;

  for (const { uri, label } of candidates) {
    try {
      console.log(`Connecting to MongoDB (${label})... uriSet=${Boolean(uri)} bytes=${String(uri).length}`);
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
      });

      console.log(`Connected to MongoDB (${label})`);
      const PORT = process.env.PORT || 5000;
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
      return;
    } catch (err) {
      lastError = err;
      console.warn(`MongoDB connection failed for ${label}: ${err?.message || err}`);
      if (label === "preferred") {
        console.warn("Attempting local MongoDB fallback...");
      }
    }
  }

  console.error("DB connection error: All MongoDB connection attempts failed.");
  if (lastError) {
    console.error(lastError);
  }
  console.error(
    "Hint: If you want to use MongoDB Atlas, verify the correct SRV URI and ensure network/DNS access is allowed."
  );
  console.error("Hint: For local development, install and run MongoDB locally, or remove MONGO_URI to use the fallback URI.");
  process.exit(1);
}

connectDB();

// Error handling
app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: "Validation failed", errors: err.errors });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "Duplicate field value" });
  }
  res.status(500).json({ message: "Internal Server Error" });
});
