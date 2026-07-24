const express = require("express");
console.log("🔥 AUTH ROUTES FILE LOADED");
const router = express.Router();
const { register, login, me, sendOtp, verifyOtp, resendOtp } = require("../controllers/authController");

const { protect } = require("../middleware/auth");

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, me);

module.exports = router;

