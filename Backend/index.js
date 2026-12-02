import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path, { resolve } from "path";
import mongoose from "mongoose";
import connectDB from "./utils/db.js";
import userRoutes from "./routes/user.routes.js";
import companyRoutes from "./routes/company.route.js";
import jobRoutes from "./routes/job.route.js";
import applicationRoutes from "./routes/application.route.js";
import authRoutes from "./routes/auth.route.js";

dotenv.config({});
const app = express();

app.set("trust proxy", 1);

const allowedOrigins = [
  "https://hire-nest-kappa.vercel.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  process.env.CLIENT_URL?.trim().replace(/\/$/, ""),
].filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (!origin) {
      return callback(null, true);
    }
    const normalizedOrigin = origin.replace(/\/$/, "");
    if (
      allowedOrigins.includes(normalizedOrigin) ||
      /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(normalizedOrigin)
    ) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Content-Length",
    "X-Requested-With",
  ],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

const PORT = process.env.PORT || 5001;

app.get("/api/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(200).json({
    status: dbConnected ? "ok" : "degraded",
    db: dbConnected ? "connected" : "disconnected",
    success: true,
  });
});

// Return a clear 503 for DB-backed routes while MongoDB is disconnected
app.use("/api", (req, res, next) => {
  if (req.path === "/health") return next();
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message:
        "Database is currently unavailable. Check MONGO_URI and MongoDB Atlas IP whitelist.",
      success: false,
    });
  }
  next();
});

app.use("/api/users", userRoutes);
app.use("/api/company", companyRoutes);
app.use("/api/job", jobRoutes);
app.use("/api/application", applicationRoutes);
app.use("/api/auth", authRoutes);

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  if (res.headersSent) {
    return next(err);
  }
  return res.status(err?.status || 500).json({
    message: err?.message || "Internal server error",
    success: false,
  });
});

const distDir = path.resolve(resolve(), "../Frontend/dist");
const distIndex = path.join(distDir, "index.html");

if (process.env.NODE_ENV === "production" && fs.existsSync(distIndex)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.path.startsWith("/api")) {
      next();
    } else {
      res.sendFile(distIndex);
    }
  });
} else {
  app.get("/", (req, res) => {
    res.status(200).json({
      message: "HireNest API is running",
      success: true,
    });
  });
}

// Bind port immediately so cloud platforms (e.g., Render) detect the open port
app.listen(PORT, "0.0.0.0", () => {
  console.log(`server is running on port ${PORT}`);
  connectDB();
});
