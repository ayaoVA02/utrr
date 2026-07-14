import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage(): React.JSX.Element {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 p-4">
      <div className="w-full max-w-[400px] bg-white rounded-[40px] p-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        
        {/* Logo Icon - ສີອ່ອນລົງເລັກນ້ອຍເພື່ອໃຫ້ເບິ່ງສະບາຍຕາ */}
        <div className="w-16 h-16 bg-purple-50 rounded-2xl mx-auto mb-6 flex items-center justify-center text-purple-600">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
             <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Welcome Back</h1>
        <p className="text-sm text-slate-500 leading-relaxed mb-8 px-2 font-medium">
          Log in to continue to your chats.
        </p>

        <div className="space-y-4 mb-8">
           <input 
              className="w-full h-14 bg-white border border-slate-200 rounded-2xl px-5 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-slate-800 placeholder-slate-400" 
              placeholder="Email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
           />
           <input 
              className="w-full h-14 bg-white border border-slate-200 rounded-2xl px-5 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-slate-800 placeholder-slate-400" 
              placeholder="Password" 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
           />
        </div>

        {/* ປຸ່ມ Primary: ປ່ຽນເປັນສີ Indigo ເພື່ອໃຫ້ຕ່າງຈາກໜ້າ Welcome */}
        <button onClick={() => navigate("/chat")} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-full transition-all active:scale-[0.98] shadow-lg shadow-indigo-200 mb-4">
          Log in
        </button>

        {/* ປຸ່ມ Google: ປັບ Border ໃຫ້ອ່ອນລົງ */}
        <button onClick={() => navigate("/profile-edit")} className="w-full bg-white hover:bg-slate-50 text-slate-600 font-bold py-4 rounded-full transition-all active:scale-[0.98] border border-slate-200 flex items-center justify-center gap-2">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5" />
          Continue with Google
        </button>
      </div>
    </div>
  );
}