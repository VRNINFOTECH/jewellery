import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

/* -----------------------------------------------------
   Utils (replace API calls later with real endpoints)
------------------------------------------------------*/

// MOCK: Send OTP
function sendOtp(phone) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!/^[0-9]{10}$/.test(phone)) return reject({ message: "Invalid phone number" });
      resolve({ sessionId: "mock-session-id" });
    }, 900);
  });
}

// MOCK: Verify OTP
function verifyOtp({ phone, otp }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (otp === "123456") resolve({ token: "mock-jwt", user: { phone } });
      else reject({ message: "Invalid OTP" });
    }, 900);
  });
}

/* -----------------------------------------------------
   Login Component
------------------------------------------------------*/

export default function Login() {
  const [step, setStep] = useState("phone"); // phone | otp
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpRef = useRef([]);

  const resendCooldown = 40;
  const [timer, setTimer] = useState(0);

  // Count down resend
  useEffect(() => {
    if (timer === 0) return;
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  // Autofocus first OTP input
  useEffect(() => {
    if (step === "otp") otpRef.current[0]?.focus();
  }, [step]);

  /* ---------------- Send OTP ---------------- */
  const handleSendOtp = async () => {
    const cleaned = phone.replace(/\D/g, "");
    if (!/^[0-9]{10}$/.test(cleaned)) {
      toast.error("Enter valid 10-digit phone number");
      return;
    }

    setLoading(true);
    toast.loading("Sending OTP...");

    try {
      await sendOtp(cleaned);
      toast.dismiss();
      toast.success("OTP sent — use 123456 for demo");
      setStep("otp");
      setTimer(resendCooldown);
    } catch (err) {
      toast.dismiss();
      toast.error(err?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Verify OTP ---------------- */
  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      toast.error("Enter the full 6-digit OTP");
      return;
    }

    setLoading(true);
    toast.loading("Verifying OTP...");

    try {
      const res = await verifyOtp({ phone, otp: code });
      toast.dismiss();
      toast.success("Login successful!");

      console.log("USER LOGGED IN:", res);

      // redirect / set auth here
    } catch (err) {
      toast.dismiss();
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- OTP Input Handler ---------------- */
  const handleOtpInput = (value, i) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[i] = value;
    setOtp(newOtp);

    if (value && i < 5) otpRef.current[i + 1]?.focus();
    if (!value && i > 0) otpRef.current[i - 1]?.focus();
  };

  /* -----------------------------------------------------
     UI
  ------------------------------------------------------*/

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg text-center">

        <h2 className="text-2xl font-bold mb-1">Welcome back</h2>
        <p className="text-sm text-gray-500 mb-6">Login with your phone number</p>

        {/* ---------------- Phone Input ---------------- */}
        {step === "phone" && (
          <div>
            <label className="block text-left text-sm mb-1 font-medium">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              maxLength={10}
              className="border w-full px-4 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
            />

            <button
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </div>
        )}

        {/* ---------------- OTP Input ---------------- */}
        {step === "otp" && (
          <div>
            <p className="mb-2 text-gray-700">Enter the OTP sent to <b>{phone}</b></p>

            <div className="flex justify-center gap-2 mt-4">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  value={digit}
                  onChange={(e) => handleOtpInput(e.target.value, i)}
                  ref={(el) => (otpRef.current[i] = el)}
                  className="w-12 h-12 text-center border rounded-lg text-lg focus:ring-2 focus:ring-indigo-500"
                  maxLength={1}
                />
              ))}
            </div>

            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="w-full mt-5 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            {/* Resend OTP */}
            <div className="mt-4">
              {timer > 0 ? (
                <p className="text-sm text-gray-500">Resend OTP in {timer}s</p>
              ) : (
                <button className="text-indigo-600 text-sm" onClick={handleSendOtp}>
                  Resend OTP
                </button>
              )}
            </div>

            <button
              className="text-xs text-gray-500 underline mt-3"
              onClick={() => setStep("phone")}
            >
              Change number
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
