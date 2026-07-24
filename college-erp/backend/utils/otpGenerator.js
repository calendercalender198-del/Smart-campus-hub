const crypto = require("crypto");
const bcrypt = require("bcryptjs");

/**
 * Generates a cryptographically secure 6-digit random OTP code.
 */
function generateOTP(length = 6) {
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  return crypto.randomInt(min, max + 1).toString();
}

/**
 * Hashes an OTP code using bcrypt with 12 salt rounds.
 */
async function hashOTP(otpString) {
  const salt = await bcrypt.genSalt(12);
  return await bcrypt.hash(otpString, salt);
}

/**
 * Compares plain OTP against a bcrypt hash.
 */
async function verifyOTP(plainOTP, hashedOTP) {
  return await bcrypt.compare(plainOTP, hashedOTP);
}

module.exports = {
  generateOTP,
  hashOTP,
  verifyOTP,
};
