require("dotenv").config();
console.log("🔥 CORRECT BACKEND SERVER.JS FILE RUNNING");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const modules = require("./modules");
const buildRouterFor = require("./routes/genericRoutes");
const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes");
const { sendOtp, verifyOtp, register: registerCtrl } = require("./controllers/authController");

const app = express();

// Full CORS Enablement
app.use(cors());
app.use(express.json());

connectDB();

// Root Connectivity Check
app.get("/", (req, res) => res.send("Backend working ✅"));

// Explicit High-Priority Auth API Routes
console.log("🔒 Registering Auth API Endpoints...");
app.post("/api/v1/auth/send-otp", sendOtp);
app.post("/api/v1/auth/verify-otp", verifyOtp);
app.post("/api/v1/auth/register", registerCtrl);

app.use("/api/v1/auth", authRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);

// Auto-mount /api/transport, /api/events, /api/clubs, /api/complaints, etc.
modules.forEach((m) => {
  app.use(`/api/${m.key}`, buildRouterFor(m.key));
});

app.get("/api/modules", (req, res) => res.json(modules));

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 College ERP API running on http://localhost:${PORT}`));
