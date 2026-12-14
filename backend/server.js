// Must be the first import so every module below can read process.env
import "dotenv/config";

const missing = ["MONGO_URI", "JWT_SECRET"].filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`❌ Missing required setting(s) in backend/.env: ${missing.join(", ")}`);
  console.error("   Copy backend/.env.example to backend/.env and fill it in.");
  process.exit(1);
}

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";

const app = express();

/* =======================
   🔐 Security Middleware
======================= */

app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: false,
  crossOriginOpenerPolicy: false
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later."
});
app.use(limiter);

app.use(express.json({ limit: "10kb" }));

/* =======================
   🌐 CORS
======================= */

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://citizen-grievance-redressal-system.vercel.app"
  ],
  credentials: true
}));

/* =======================
   📂 Static uploads
   (images from before the move to Cloudinary)
======================= */

app.use("/uploads", cors(), express.static("uploads"));

/* =======================
   ❤️ Health Route
======================= */

app.get("/", (req, res) => {
  res.send("CGRS Backend API running 🚀");
});

/* =======================
   🗄 Database Connection
======================= */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ Mongo error:", err));

/* =======================
   📦 Routes
======================= */

app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

/* =======================
   ❌ Global Error Handler
======================= */

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

/* =======================
   🚀 Server
======================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
