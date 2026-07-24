import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, User, Mail, Lock, Eye, EyeOff, Phone, RotateCcw, AlertCircle } from "lucide-react";
import Button from "../components/Button";

// Indian Phone Number Validation Regex
const INDIAN_PHONE_REGEX = /^(?:\+91|91)?[6-9]\d{9}$/;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [mobileVerified, setMobileVerified] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  // 6-digit OTP input boxes
  const [otpInput, setOtpInput] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Student",
    department: "Computer Science & Engineering",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Resend Countdown Timer Effect
  useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setInterval(() => setResendTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [resendTimer]);

  // Clean phone helper
  const cleanPhone = (val) => {
    let digits = val.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    }
    return digits;
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value;
    const digits = cleanPhone(val);
    setFormData({ ...formData, phone: digits });

    if (digits.length > 0 && digits.length !== 10) {
      setPhoneError("Enter a valid 10-digit Indian mobile number starting with 6-9.");
    } else if (digits.length === 10 && !INDIAN_PHONE_REGEX.test(digits)) {
      setPhoneError("Indian numbers must start with 6, 7, 8, or 9.");
    } else {
      setPhoneError("");
    }
  };

  // Password Strength Calculation
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, text: "Enter Password", color: "bg-slate-300 dark:bg-slate-700" };
    if (pass.length < 6) return { score: 1, text: "Weak", color: "bg-rose-500" };
    if (pass.length < 10) return { score: 2, text: "Moderate", color: "bg-amber-500" };
    return { score: 3, text: "Strong Password ✓", color: "bg-emerald-500" };
  };

  const strength = getPasswordStrength(formData.password);
  const passwordsMatch = formData.password && formData.password === formData.confirmPassword;
  const isFormValid =
    formData.name.trim() !== "" &&
    formData.email.includes("@") &&
    INDIAN_PHONE_REGEX.test(formData.phone) &&
    formData.password.length >= 6 &&
    passwordsMatch &&
    mobileVerified;

  // Send OTP Handler
  const handleSendOtp = async () => {
    if (!INDIAN_PHONE_REGEX.test(formData.phone)) {
      setPhoneError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setIsSendingOtp(true);
    setPhoneError("");
    setOtpError("");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/v1/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formData.phone }),
      });
      console.log("STATUS:", res.status);
      const text = await res.text();
      console.log("RAW RESPONSE:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (parseErr) {
        throw new Error("Invalid JSON response received from server");
      }

      if (data.success) {
        setOtpSent(true);
        setResendTimer(60);
        setTimeout(() => inputRefs.current[0]?.focus(), 100);
      } else {
        setPhoneError(data.message || "Failed to send OTP.");
      }
    } catch (err) {
      console.error("❌ FRONTEND SEND OTP ERROR:", err);
      setPhoneError("Cannot connect to server. Make sure backend is running on http://127.0.0.1:5000.");
    } finally {
      setIsSendingOtp(false);
    }
  };

  // OTP Input Box Change Handler
  const handleOtpBoxChange = (idx, value) => {
    const val = value.replace(/\D/g, "");
    const newOtp = [...otpInput];

    if (val.length > 1) {
      // Handle Full OTP Paste (e.g. 6 digits paste)
      const pastedDigits = val.slice(0, 6).split("");
      for (let i = 0; i < 6; i++) {
        newOtp[i] = pastedDigits[i] || "";
      }
      setOtpInput(newOtp);
      inputRefs.current[Math.min(pastedDigits.length, 5)]?.focus();
    } else {
      newOtp[idx] = val;
      setOtpInput(newOtp);
      if (val && idx < 5) {
        inputRefs.current[idx + 1]?.focus();
      }
    }

    // Auto verify when 6 digits are complete
    if (newOtp.join("").length === 6) {
      verifyOtpCode(newOtp.join(""));
    }
  };

  // OTP Backspace Handler
  const handleOtpKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !otpInput[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  // Verify OTP Handler
  const verifyOtpCode = async (codeToVerify) => {
    const code = codeToVerify || otpInput.join("");
    if (code.length !== 6) {
      setOtpError("Enter the complete 6-digit OTP code.");
      return;
    }

    setIsVerifyingOtp(true);
    setOtpError("");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/v1/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: formData.phone, otp: code }),
      });
      console.log("VERIFY STATUS:", res.status);
      const text = await res.text();
      console.log("RAW VERIFY RESPONSE:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (parseErr) {
        throw new Error("Invalid JSON response received from server");
      }

      if (data.success) {
        setMobileVerified(true);
        setOtpError("");
      } else {
        setOtpError(data.message || "Incorrect OTP code.");
      }
    } catch (err) {
      console.error("❌ FRONTEND VERIFY ERROR:", err);
      setOtpError("Cannot connect to server. Verification request failed.");
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  // Final Register Form Submission
  const handleCompleteRegistration = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    try {
      const res = await fetch("http://127.0.0.1:5000/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        alert(`Account created successfully for ${formData.name}!`);
        navigate("/login");
      } else {
        alert(data.message || "Registration failed.");
      }
    } catch (err) {
      alert("Server/Network error. Account registration failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans selection:bg-blue-500 selection:text-white">
      {/* Radial Background Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/25 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="w-full max-w-lg glass-card p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl relative z-10 space-y-6">
        {/* Branding Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/30">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
            Join Smart Campus Hub
          </h1>
          <p className="text-xs text-slate-400">Enterprise Student & Faculty Access Portal</p>
        </div>

        <form onSubmit={handleCompleteRegistration} className="space-y-4 text-xs">
          {/* Full Name */}
          <div>
            <label className="font-bold text-slate-300 block mb-1">Full Legal Name</label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Alexandra Rivera"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/95 text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="font-bold text-slate-300 block mb-1">University Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="student@university.edu"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/95 text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
            </div>
          </div>

          {/* Indian Mobile Number (+91) with Verification */}
          <div>
            <label className="font-bold text-slate-300 flex items-center justify-between mb-1">
              <span>Indian Mobile Number (+91)</span>
              {mobileVerified && (
                <span className="flex items-center gap-1 text-emerald-400 font-extrabold text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mobile Verified ✅
                </span>
              )}
            </label>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <div className="absolute left-3 top-2.5 flex items-center gap-1 text-slate-700 font-bold">
                  <span>🇮🇳</span>
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  maxLength={10}
                  disabled={mobileVerified}
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  placeholder="9876543210"
                  className={`w-full pl-16 pr-3 py-2.5 rounded-xl font-semibold shadow-sm focus:outline-none focus:ring-2 ${
                    mobileVerified
                      ? "bg-slate-800 text-slate-400 border border-emerald-500/50 cursor-not-allowed"
                      : "bg-white/95 text-slate-900 focus:ring-blue-500"
                  }`}
                />
              </div>

              {!mobileVerified && (
                <Button
                  type="button"
                  size="sm"
                  variant={otpSent ? "outline" : "primary"}
                  disabled={isSendingOtp || !INDIAN_PHONE_REGEX.test(formData.phone) || resendTimer > 0}
                  onClick={handleSendOtp}
                  className="flex-shrink-0"
                >
                  {isSendingOtp
                    ? "Sending..."
                    : resendTimer > 0
                    ? `Resend (${resendTimer}s)`
                    : otpSent
                    ? "Resend OTP"
                    : "Send OTP"}
                </Button>
              )}
            </div>

            {phoneError && (
              <p className="text-[11px] text-rose-400 font-semibold mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {phoneError}
              </p>
            )}
          </div>

          {/* 6-Digit OTP Verification Section */}
          {otpSent && !mobileVerified && (
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-blue-500/40 space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-400" /> Enter 6-Digit OTP Code
                </span>
                <span className="text-[10px] text-slate-400">Sent to +91 {formData.phone}</span>
              </div>

              {/* 6-Box Auto-Advancing Inputs */}
              <div className="flex justify-center gap-2 font-mono">
                {otpInput.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (inputRefs.current[idx] = el)}
                    type="text"
                    maxLength={6}
                    inputMode="numeric"
                    value={digit}
                    onChange={(e) => handleOtpBoxChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="w-10 h-11 sm:w-11 sm:h-12 text-center text-lg font-black rounded-xl bg-white/95 text-slate-900 border-2 border-blue-500/40 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md"
                  />
                ))}
              </div>

              {otpError && (
                <p className="text-[11px] text-rose-400 font-semibold text-center flex items-center justify-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {otpError}
                </p>
              )}

              <Button
                type="button"
                variant="gradient"
                size="sm"
                fullWidth
                disabled={isVerifyingOtp || otpInput.join("").length !== 6}
                onClick={() => verifyOtpCode()}
              >
                {isVerifyingOtp ? "Verifying OTP..." : "Verify Mobile OTP"}
              </Button>
            </div>
          )}

          {/* Role & Department */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1">Role Persona</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-white/95 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              >
                <option value="Student">Student</option>
                <option value="Faculty">Faculty Member</option>
                <option value="Admin">Administrator</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl bg-white/95 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              >
                <option value="Computer Science & Engineering">Computer Science</option>
                <option value="Electronics & Communication">Electronics</option>
                <option value="Mechanical Engineering">Mechanical</option>
                <option value="Civil Engineering">Civil</option>
              </select>
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="font-bold text-slate-300 block mb-1">Set Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="At least 6 characters..."
                className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-white/95 text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-700"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Strength Meter */}
            <div className="mt-1.5 space-y-1">
              <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400">
                <span>Strength</span>
                <span className="font-bold">{strength.text}</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${strength.color}`}
                  style={{ width: `${(strength.score / 3) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="font-bold text-slate-300 block mb-1">Confirm Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Re-enter password..."
                className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-white/95 text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-700"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {formData.confirmPassword && !passwordsMatch && (
              <p className="text-[11px] text-rose-400 font-semibold mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Passwords do not match.
              </p>
            )}
          </div>

          {/* Complete Register Button */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="gradient"
              size="md"
              fullWidth
              disabled={!isFormValid}
              icon={ArrowRight}
              iconPosition="right"
            >
              {!mobileVerified
                ? "Verify Mobile Number First"
                : !passwordsMatch
                ? "Passwords Must Match"
                : "Create Campus Account"}
            </Button>
          </div>
        </form>

        <div className="text-center pt-2 border-t border-slate-800 text-xs text-slate-400">
          Already have a campus account?{" "}
          <Link to="/login" className="font-bold text-blue-400 hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
}

