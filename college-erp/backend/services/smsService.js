/**
 * SMS Provider Abstraction Service (Twilio Verify, MSG91, Fast2SMS, Dev Terminal)
 */

async function sendSMS({ phone, otp, templateId }) {
  const provider = (process.env.OTP_PROVIDER || "DEV_LOGGER").toUpperCase();
  const formattedPhone = phone.startsWith("+91") ? phone : `+91${phone}`;

  // Always log prominently to backend terminal for easy development & debugging
  console.log(`\n==============================================`);
  console.log(`📱 SMS OTP DISPATCH REQUEST`);
  console.log(`📞 TARGET MOBILE : ${formattedPhone}`);
  console.log(`🔑 VERIFICATION OTP CODE : [ ${otp} ]`);
  console.log(`==============================================\n`);

  // Twilio Verify v2 API Gateway Integration (Instant SMS Delivery)
  if (provider === "TWILIO" && process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    try {
      const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString("base64");
      const serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

      const bodyData = new URLSearchParams();
      bodyData.append("To", formattedPhone);
      bodyData.append("Channel", "sms");

      const response = await fetch(`https://verify.twilio.com/v2/Services/${serviceSid}/Verifications`, {
        method: "POST",
        headers: {
          "Authorization": `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: bodyData,
      });

      const data = await response.json();
      console.log(`[Twilio Verify Gateway Response]`, data.sid || data.message);
      return { success: true, provider: "TWILIO", data };
    } catch (err) {
      console.error(`[Twilio Gateway Error]`, err.message);
      return { success: false, provider: "TWILIO", error: err.message };
    }
  }

  // MSG91 Production API Gateway Call (India DLT Compliant)
  if (provider === "MSG91" && process.env.MSG91_API_KEY) {
    try {
      const msg91Template = templateId || process.env.MSG91_TEMPLATE_ID;
      const cleanPhoneDigits = phone.replace(/\D/g, "");
      const response = await fetch(`https://control.msg91.com/api/v5/otp?template_id=${msg91Template}&mobile=91${cleanPhoneDigits}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "authkey": process.env.MSG91_API_KEY,
        },
        body: JSON.stringify({ otp }),
      });
      const data = await response.json();
      console.log(`[MSG91 Gateway Response]`, data);
      return { success: true, provider: "MSG91", data };
    } catch (err) {
      console.error(`[MSG91 Gateway Error]`, err.message);
      return { success: false, provider: "MSG91", error: err.message };
    }
  }

  // Fast2SMS Production API Call
  if (provider === "FAST2SMS" && process.env.FAST2SMS_API_KEY) {
    try {
      const cleanPhoneDigits = phone.replace(/\D/g, "");
      const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
        method: "POST",
        headers: {
          "authorization": process.env.FAST2SMS_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          variables_values: otp,
          route: "otp",
          numbers: cleanPhoneDigits,
        }),
      });
      const data = await response.json();
      console.log(`[Fast2SMS Response]`, data);
      return { success: true, provider: "FAST2SMS", data };
    } catch (err) {
      console.error(`[Fast2SMS Error]`, err.message);
      return { success: false, provider: "FAST2SMS", error: err.message };
    }
  }

  // Development Console Fallback
  return { success: true, provider: "DEV_LOGGER", otp };
}

module.exports = {
  sendSMS,
};


