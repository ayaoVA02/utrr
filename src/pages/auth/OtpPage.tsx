import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function OtpPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Function ຈັດການການປ້ອນຂໍ້ມູນ OTP
  const handleInputChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // ຮັບສະເພາະຕົວເລກ
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // ຍ້າຍ Focus ໄປຫາ Input ຖັດໄປອັດຕະໂນມັດ
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Function ຈັດການການກົດ Backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 font-sans">
      
      {/* Card Container (ຮັກສາ Style ໃຫ້ຄືກັບໜ້າ Register) */}
      <div className="w-full max-w-[450px] bg-white/90 backdrop-blur-2xl rounded-[40px] p-10 shadow-2xl border border-white/20 text-center">
        
        {/* Header Icon */}
        <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner">
          <span className="text-4xl">✨</span>
        </div>

        <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">Verify Email</h2>
        <p className="text-slate-500 mb-8">Please enter the 6-digit code sent to your email.</p>

        {/* OTP Inputs */}
        <div className="flex gap-3 justify-center mb-10">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el: HTMLInputElement | null) => { inputRefs.current[i] = el; }}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-12 h-16 text-center text-2xl font-bold text-slate-700 bg-white/50 border border-indigo-100 rounded-2xl focus:ring-2 focus:ring-violet-500 outline-none transition-all shadow-sm"
            />
          ))}
        </div>

        {/* Action Button (Style ດຽວກັບ Register) */}
        <button
          onClick={() => navigate("/chat")}
          className="w-full bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-700 hover:to-pink-700 text-white rounded-2xl py-4 font-bold shadow-lg shadow-pink-500/30 transition-all duration-300 active:scale-[0.98] transform"
        >
          Confirm Code
        </button>

        <p className="text-center text-slate-400 text-sm mt-6">
            Didn't receive code? <span className="text-violet-600 font-bold cursor-pointer hover:underline">Resend</span>
        </p>
      </div>
    </div>
  );
}