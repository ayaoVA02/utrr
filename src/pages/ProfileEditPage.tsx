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
        className={`w-full px-5 py-4 bg-slate-50 border ${
          isOpen ? "border-indigo-400 ring-4 ring-indigo-500/10 focus:bg-white" : "border-slate-100"
        } rounded-2xl flex justify-between items-center cursor-pointer transition-all duration-300`}
      >
        <span className={value ? "text-slate-700" : "text-slate-300"}>
          {value || placeholder}
        </span>
        <svg
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-indigo-500" : ""}`}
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
                    ? "bg-indigo-50 text-indigo-700 font-bold" 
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
export default function ProfileEditPage(): React.JSX.Element {
  const navigate = useNavigate();
  
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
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

  const handleSave = () => {
    if (!firstName || !lastName || !email || !country || !language) {
      alert("ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບຖ້ວນທຸກຊ່ອງ!");
      return;
    }

    const updatedProfile = {
      firstName, lastName, email, country, language,
      updatedAt: new Date().toISOString()
    };

    console.log("Profile Saved Successfully:", updatedProfile);
    alert("ບັນທຶກຂໍ້ມູນສຳເລັດແລ້ວ!");
    navigate("/chat");
  };

  const handleCancel = () => {
    const confirmCancel = window.confirm("ທ່ານຕ້ອງການຍົກເລີກການແກ້ໄຂແທ້ບໍ່?");
    if (confirmCancel) {
      navigate("/");
    }
  };

  // 🌟 Hover Events
  const handleMouseEnter = (buttonName: string) => {
    console.log(`[Event]: ເອົາເມົ້າຊີ້ເຂົ້າປຸ່ມ -> ${buttonName}`);
  };

  const handleMouseLeave = (buttonName: string) => {
    console.log(`[Event]: ເອົາເມົ້າອອກຈາກປຸ່ມ -> ${buttonName}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#6366f1] via-[#a855f7] to-[#ec4899] p-4 font-sans">
      
      <div className="w-full max-w-[500px] bg-white rounded-[40px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] p-8">
        
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-xl mx-auto cursor-pointer hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden border-4 border-white">
                <span className="text-6xl">👤</span>
              </div>
            </div>
          </div>
          <h2 className="text-2xl font-black text-slate-800 mt-6 tracking-tight">Edit Profile</h2>
          <p className="text-slate-400 text-sm mt-1">Manage your account information</p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input 
              placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 transition-all duration-300 placeholder:text-slate-300"
            />
            <input 
              placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 transition-all duration-300 placeholder:text-slate-300"
            />
          </div>

          <input 
            placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 transition-all duration-300 placeholder:text-slate-300"
          />

          <div className="grid grid-cols-2 gap-4 relative z-10">
            <CustomDropdown value={country} onChange={setCountry} options={countryList} placeholder="Select Country" />
            <CustomDropdown value={language} onChange={setLanguage} options={languageList} placeholder="Select Language" />
          </div>
        </div>

        <div className="mt-8 flex gap-3 relative z-0">
          <button 
            onClick={handleCancel}
            onMouseEnter={() => handleMouseEnter("Cancel")} // 🌟 ເພີ່ມ Event ຕອນເມົ້າເຂົ້າ
            onMouseLeave={() => handleMouseLeave("Cancel")} // 🌟 ເພີ່ມ Event ຕອນເມົ້າອອກ
            className="flex-1 py-4 rounded-2xl font-bold text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-all duration-300"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            onMouseEnter={() => handleMouseEnter("Save")} // 🌟 ເພີ່ມ Event ຕອນເມົ້າເຂົ້າ
            onMouseLeave={() => handleMouseLeave("Save")} // 🌟 ເພີ່ມ Event ຕອນເມົ້າອອກ
            className="flex-[2] bg-slate-900 hover:bg-black text-white py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 transition-all duration-300 active:scale-[0.97]"
          >
            Save 
          </button>
        </div>
      </div>
    </div>
  );
}