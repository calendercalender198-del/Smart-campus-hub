const jwt = require("jsonwebtoken");
const User = require("../models/User");
const PhoneOTP = require("../models/PhoneOTP");
const { generateOTP, hashOTP, verifyOTP } = require("../utils/otpGenerator");
const { sendSMS } = require("../services/smsService");

const genToken = (user) =>
  jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET || "secret123", {
    expiresIn: "7d",
  });

// Indian Phone Regex Validation Helper
const INDIAN_PHONE_REGEX = /^(?:\+91|91)?[6-9]\d{9}$/;

function cleanIndianPhone(rawPhone) {
  if (!rawPhone) return "";
  let digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  }
  return digits;
}

/**
 * POST /api/v1/auth/send-otp
 */
exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    const cleaned = cleanIndianPhone(phone);
    console.log("🔥 SEND OTP API HIT | Mobile:", cleaned || phone);


    if (!cleaned || !INDIAN_PHONE_REGEX.test(cleaned)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Indian mobile number. Enter a valid 10-digit number starting with 6-9.",
        data: null,
        errors: ["Invalid phone format"],
      });
    }

    // Check if phone number is already registered to another user
    const existingUser = await User.findOne({ phone: cleaned });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Mobile number is already registered to a campus account.",
        data: null,
        errors: ["Duplicate mobile number"],
      });
    }

    // Check rate limit & lockout status
    const existingOTP = await PhoneOTP.findOne({ phone: cleaned });
    if (existingOTP && existingOTP.lockedUntil && existingOTP.lockedUntil > new Date()) {
      const remainingMins = Math.ceil((existingOTP.lockedUntil - new Date()) / (1000 * 60));
      return res.status(429).json({
        success: false,
        message: `Too many failed attempts. Account locked for ${remainingMins} minutes.`,
        data: null,
        errors: ["Account locked"],
      });
    }

    // Generate 6-digit cryptographically secure OTP
    const rawOTP = generateOTP(6);
    const hashed = await hashOTP(rawOTP);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes TTL

    await PhoneOTP.findOneAndUpdate(
      { phone: cleaned },
      {
        phone: cleaned,
        otpHash: hashed,
        purpose: "REGISTER",
        expiresAt,
        attempts: 0,
        resendCount: (existingOTP?.resendCount || 0) + 1,
        verified: false,
        lockedUntil: null,
        lastSentAt: new Date(),
      },
      { upsert: true, new: true }
    );

    // Send SMS via service abstraction
    await sendSMS({ phone: cleaned, otp: rawOTP });

    return res.json({
      success: true,
      message: `OTP sent successfully to +91 ${cleaned}`,
      data: { phone: cleaned, expiresMinutes: 5 },
      errors: null,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      data: null,
      errors: [err.message],
    });
  }
};

/**
 * POST /api/v1/auth/verify-otp
 */
exports.verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    const cleaned = cleanIndianPhone(phone);

    if (!cleaned || !otp || otp.length !== 6) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 6-digit OTP code.",
        data: null,
        errors: ["Invalid OTP format"],
      });
    }

    const record = await PhoneOTP.findOne({ phone: cleaned });
    if (!record) {
      return res.status(404).json({
        success: false,
        message: "OTP expired or not found. Please request a new OTP.",
        data: null,
        errors: ["OTP not found"],
      });
    }

    if (record.lockedUntil && record.lockedUntil > new Date()) {
      return res.status(429).json({
        success: false,
        message: "Account temporarily locked due to 5 failed verification attempts.",
        data: null,
        errors: ["Account locked"],
      });
    }

    // Verify bcrypt hash
    const isMatch = await verifyOTP(otp, record.otpHash);
    if (!isMatch) {
      record.attempts += 1;
      if (record.attempts >= 5) {
        record.lockedUntil = new Date(Date.now() + 15 * 60 * 1000); // 15 min lock
      }
      await record.save();

      return res.status(400).json({
        success: false,
        message: record.attempts >= 5 ? "5 failed attempts. Locked for 15 mins." : `Incorrect OTP code. ${5 - record.attempts} attempts remaining.`,
        data: null,
        errors: ["Incorrect OTP"],
      });
    }

    // Mark as verified
    record.verified = true;
    record.attempts = 0;
    await record.save();

    return res.json({
      success: true,
      message: "Mobile number verified successfully ✅",
      data: { phone: cleaned, verified: true },
      errors: null,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      data: null,
      errors: [err.message],
    });
  }
};

/**
 * POST /api/v1/auth/resend-otp
 */
exports.resendOtp = async (req, res) => {
  return exports.sendOtp(req, res);
};

/**
 * POST /api/v1/auth/register
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, phone, department } = req.body;
    const cleanedPhone = cleanIndianPhone(phone);

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Email address is already registered.",
        data: null,
        errors: ["Email registered"],
      });
    }

    // Verify mobile OTP status
    const otpRecord = await PhoneOTP.findOne({ phone: cleanedPhone });
    if (!otpRecord || !otpRecord.verified) {
      return res.status(400).json({
        success: false,
        message: "Mobile verification is mandatory before registration.",
        data: null,
        errors: ["Mobile unverified"],
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "Student",
      phone: cleanedPhone,
      department: department || "Computer Science",
    });

    // Delete OTP record after successful registration
    await PhoneOTP.deleteOne({ phone: cleanedPhone });

    return res.status(201).json({
      success: true,
      message: "Student account created successfully!",
      data: {
        token: genToken(user),
        user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone },
      },
      errors: null,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
      data: null,
      errors: [err.message],
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
        data: null,
        errors: ["Invalid credentials"],
      });
    }

    return res.json({
      success: true,
      message: "Login successful",
      data: {
        token: genToken(user),
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      },
      errors: null,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      data: null,
      errors: [err.message],
    });
  }
};

exports.me = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  return res.json({
    success: true,
    message: "User profile fetched",
    data: user,
    errors: null,
  });
};

