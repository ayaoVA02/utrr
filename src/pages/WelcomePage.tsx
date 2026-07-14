import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomePage(): React.JSX.Element {
  const navigate = useNavigate();

  const handleLogin = (): void => { navigate("/login"); };
  const handleRegister = (): void => { navigate("/register"); };

  const handleGoogleSignIn = (): void => {
    navigate("/profile-edit");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 p-4">
      {/* 💎 Clean White Card (ສອດຄ່ອງກັບ {F69B47AC-690E-4674-BEB1-9D28D7429D3B}.jpg) */}
      <div className="w-full max-w-[400px] bg-white rounded-[40px] p-10 text-center shadow-2xl">
        
        {/* 🎨 Icon with Gradient */}
        <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-[28px] mx-auto mb-8 flex items-center justify-center shadow-lg shadow-purple-200">
          <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <path d="M4 12h16" strokeDasharray="4 4" />
          </svg>
        </div>

        <h1 className="text-3xl font-black text-slate-800 mb-3 tracking-tight">
          Hello.
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed mb-10 px-2">
          Experience seamless chats and translations in one elegant place.
        </p>

        {/* 🔘 Primary Button (Dark) */}
        <button
          onClick={handleLogin}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-full transition-all duration-300 active:scale-[0.98] shadow-lg mb-4"
        >
          Log in to your account
        </button>

        {/* 🔘 Secondary Button (Light) */}
        <button
          onClick={handleRegister}
          className="w-full bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold py-4 rounded-full transition-all duration-300 active:scale-[0.98] border border-slate-200 mb-8"
        >
          Create new account
        </button>

        {/* 🌐 Minimal Social Login */}
        <div className="pt-2 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-6 mb-4">
            Or continue with
          </p>
          <button
            onClick={handleGoogleSignIn}
            className="w-12 h-12 mx-auto rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center transition-all duration-300 active:scale-95 border border-slate-200"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}