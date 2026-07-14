import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ================= Custom Dropdown Component =================
interface DropdownProps {
  value: string;
  options: string[];
  placeholder: string;
  onChange: (val: string) => void;
}

function CustomDropdown({ value, options, placeholder, onChange }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-slate-100/50 border ${
          isOpen ? "border-violet-400 ring-2 ring-violet-500/20" : "border-slate-200"
        } rounded-2xl px-5 py-3.5 flex justify-between items-center cursor-pointer transition-all`}
      >
        <span className={value ? "text-slate-800 font-medium" : "text-slate-400"}>
          {value || placeholder}
        </span>
        <svg
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-violet-500" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <ul className="max-h-52 overflow-y-auto py-1 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-slate-300">
            {options.map((option, index) => (
              <li
                key={index}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`px-5 py-3 cursor-pointer transition-colors flex items-center ${
                  value === option 
                    ? "bg-violet-50 text-violet-700 font-bold" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ================= MAIN COMPONENT =================
export default function RegisterPage(): React.JSX.Element {
  const navigate = useNavigate();
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("");
  const [language, setLanguage] = useState("");

  const countryList = [
    "Laos", "Thailand", "Vietnam", "Cambodia", 
    "China", "Japan", "South Korea", "United States", 
    "United Kingdom", "Australia", "Singapore", "France"
  ];
  
  const languageList = [
    "Lao", "English", "Thai", "Vietnamese", 
    "Chinese", "Japanese", "Korean", "French", "Spanish"
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePic(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleRegister = () => {
    if (!firstName || !email || !password || !country || !language) {
      alert("ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບຖ້ວນທຸກຊ່ອງ!");
      return;
    }

    const uniqueId = crypto.randomUUID();
    const newUser = {
      id: uniqueId,
      firstName, lastName, email, password, country, language, profilePic,
      createdAt: new Date().toISOString()
    };

    console.log("New User Account Created:", newUser);
    alert("ສ້າງບັນຊີສຳເລັດແລ້ວ! ກຳລັງພາໄປໜ້າຢືນຢັນ OTP...");
    navigate("/otp");
  };

  const handleLoginClick = () => {
    navigate("/login");
  };

  // 🌟 Hover Events ສຳລັບໜ້າສະໝັກ
  const handleMouseEnter = (elementName: string) => {
    console.log(`[Event]: ເອົາເມົ້າຊີ້ເຂົ້າ -> ${elementName}`);
  };

  const handleMouseLeave = (elementName: string) => {
    console.log(`[Event]: ເອົາເມົ້າອອກຈາກ -> ${elementName}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
      
      <div className="w-full max-w-[500px] bg-white/90 backdrop-blur-2xl rounded-[40px] p-8 shadow-2xl border border-white/20">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Create Account</h2>
          <p className="text-slate-500 mt-2">Join our premium event experience</p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="relative group">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-28 h-28 rounded-full bg-slate-100 border-4 border-white shadow-lg flex items-center justify-center cursor-pointer overflow-hidden transition-all group-hover:scale-105 group-hover:shadow-indigo-500/20"
            >
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Upload</div>
              )}
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input 
              value={firstName} onChange={(e) => setFirstName(e.target.value)}
              className="w-full bg-slate-100/50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-violet-500 outline-none transition-all" 
              placeholder="First Name" 
            />
            <input 
              value={lastName} onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-slate-100/50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-violet-500 outline-none transition-all" 
              placeholder="Last Name" 
            />
          </div>
          
          <input 
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-100/50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-violet-500 outline-none transition-all" 
            placeholder="Email Address" type="email" 
          />
          <input 
            value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-100/50 border border-slate-200 rounded-2xl px-5 py-3.5 focus:ring-2 focus:ring-violet-500 outline-none transition-all" 
            placeholder="Password" type="password" 
          />

          <div className="grid grid-cols-2 gap-4 relative z-10">
            <CustomDropdown value={country} onChange={setCountry} options={countryList} placeholder="Select Country" />
            <CustomDropdown value={language} onChange={setLanguage} options={languageList} placeholder="Select Language" />
          </div>
        </div>

        <button
          onClick={handleRegister}
          onMouseEnter={() => handleMouseEnter("Get Started Button")} // 🌟 Event ເມົ້າເຂົ້າ
          onMouseLeave={() => handleMouseLeave("Get Started Button")} // 🌟 Event ເມົ້າອອກ
          className="w-full mt-8 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-700 hover:to-pink-700 text-white rounded-2xl py-4 font-bold shadow-lg shadow-pink-500/30 transition-all duration-300 active:scale-[0.98] transform relative z-0"
        >
          Get Started
        </button>

        <p className="text-center text-slate-400 text-sm mt-6 relative z-0">
            Already have an account?{" "}
            <span 
              className="text-violet-600 font-bold cursor-pointer hover:underline" 
              onClick={handleLoginClick}
              onMouseEnter={() => handleMouseEnter("Log in Link")} // 🌟 Event ເມົ້າເຂົ້າ
              onMouseLeave={() => handleMouseLeave("Log in Link")} // 🌟 Event ເມົ້າອອກ
            >
              Log in
            </span>
        </p>
      </div>
    </div>
  );
}