import React, { useState, useRef } from 'react';
import { IoIosArrowBack, IoIosCamera, IoIosCheckmark } from "react-icons/io";
import { BsPersonCheck } from "react-icons/bs";
import { MdSettings, MdLockOutline, MdStarBorder, MdExitToApp, MdQrCode2 } from "react-icons/md";
import { TbPhoto } from "react-icons/tb";

interface Props {
    onBack: () => void;
    navigate: (path: string) => void;
    profileImg: string;
    setGlobalProfileImg: (img: string) => void;
}

export default function ProfileSettingsView({ onBack, navigate, profileImg, setGlobalProfileImg }: Props) {
    // State ສຳລັບສະຫຼັບລະຫວ່າງໜ້າຫຼັກ ແລະ ໜ້າແກ້ໄຂ
    const [view, setView] = useState<'main' | 'edit'>('main');

    // State ສຳລັບເກັບຂໍ້ມູນ 
    const [displayName, setDisplayName] = useState("Kalindi Rainbows");
    const [about, setAbout] = useState("Hey there! I am using this app.");

    // State ແລະ Ref ສຳລັບຈັດການຮູບພາບ
    const [localProfilePic, setLocalProfilePic] = useState<string>(profileImg);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // ຟັງຊັນສຳລັບອ່ານໄຟລ໌ຮູບທີ່ຖືກເລືອກມາສະແດງຜົນ
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setLocalProfilePic(URL.createObjectURL(e.target.files[0]));
        }
    };

    // ຟັງຊັນບັນທຶກຂໍ້ມູນ
    const handleSave = () => {
        // ສົ່ງຮູບພາບທີ່ອັບເດດໃໝ່ກັບຄືນໄປຫາ WebAppDesktop 
        setGlobalProfileImg(localProfilePic);
        console.log("Saved Data:", { displayName, about, localProfilePic });
        setView('main'); // ກັບໄປໜ້າຫຼັກຫຼັງຈາກບັນທຶກ
    };

    // ================= 1. ໜ້າແກ້ໄຂໂປຣຟາຍ (Edit View) =================
    if (view === 'edit') {
        return (
            <div className="h-full flex flex-col bg-white">
                {/* Header */}
                <div className="p-5 flex items-center gap-4 border-b border-slate-50">
                    <button onClick={() => setView('main')} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                        <IoIosArrowBack size={22} className="text-slate-800" />
                    </button>
                    <h2 className="font-bold text-lg text-slate-800">Edit Profile</h2>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-8">
                    {/* Profile Avatar */}
                    <div className="flex justify-center pt-4">
                        <div
                            className="relative group cursor-pointer"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg ring-4 ring-slate-50">
                                <img src={localProfilePic} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            {/* Camera Button */}
                            <div className="absolute bottom-2 right-2 bg-violet-600 p-3 rounded-full text-white shadow-lg shadow-violet-200">
                                <IoIosCamera size={20} />
                            </div>

                            {/* Input File ທີ່ຖືກເຊື່ອງໄວ້ */}
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </div>
                    </div>

                    {/* Inputs Container */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">Display Name</label>
                            <input
                                type="text"
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-violet-300 focus:bg-white outline-none transition-all duration-300 text-slate-800 font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest pl-1">About</label>
                            <textarea
                                value={about}
                                onChange={(e) => setAbout(e.target.value)}
                                className="w-full p-4 bg-slate-50 rounded-2xl border border-transparent focus:border-violet-300 focus:bg-white outline-none transition-all duration-300 text-slate-800 font-medium h-32 resize-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Floating Save Button */}
                <div className="p-6 border-t border-slate-50">
                    <button
                        onClick={handleSave}
                        className="w-full py-4 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-bold shadow-lg shadow-violet-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <IoIosCheckmark size={24} /> Save Changes
                    </button>
                </div>
            </div>
        );
    }

    // ================= 2. ໜ້າ Settings ຫຼັກ (Main View) =================
    return (
        <div className="h-full flex flex-col bg-white overflow-hidden">
            {/* Header */}
            <div className="p-5 flex items-center gap-4 border-b border-slate-50 bg-white">
                <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                    <IoIosArrowBack size={22} className="text-slate-800" />
                </button>
                <h2 className="font-bold text-lg text-slate-800">Settings</h2>
            </div>

            <div className="flex-1 overflow-y-auto">
                {/* Profile Section */}
                <div className="py-8 px-6 flex flex-col items-center bg-white">
                    <div className="relative group cursor-pointer" onClick={() => setView('edit')}>
                        <div className="w-28 h-28 rounded-full overflow-hidden shadow-sm ring-1 ring-slate-100 transition-transform group-hover:scale-105">
                            <img src={localProfilePic} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <h2 className="font-bold text-xl text-slate-900 mt-4">{displayName}</h2>
                    <p className="text-slate-400 font-medium text-sm">@kalindi_ranbows</p>

                    <button
                        onClick={() => setView('edit')}
                        className="mt-4 px-6 py-2 bg-slate-100 text-violet-600 font-bold text-sm rounded-full hover:bg-slate-200 transition-all active:scale-95"
                    >
                        Edit Profile
                    </button>
                </div>

                {/* Menu Settings */}
                <div className="px-4 py-2 space-y-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">Account</div>
                    <MenuItem 
                        icon={<BsPersonCheck size={20} />} 
                        label="Edit Profile" 
                        color="bg-violet-50 text-violet-500" 
                        onClick={() => setView('edit')} 
                    />
                    <MenuItem 
                        icon={<MdSettings size={20} />} 
                        label="Settings" 
                        color="bg-slate-100 text-slate-500" 
                    />
                    <MenuItem
                        icon={<MdQrCode2 size={20} />}
                        label="My QR Code"
                        color="bg-indigo-50 text-indigo-500"
                        onClick={() => alert("Show QR Code Logic Here!")}
                    />

                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mt-6 mb-2">Content</div>
                    <MenuItem 
                        icon={<TbPhoto size={20} />} 
                        label="Your Notes" 
                        color="bg-blue-50 text-blue-500" 
                    />
                    <MenuItem 
                        icon={<MdStarBorder size={20} />} 
                        label="Starred Messages" 
                        color="bg-amber-50 text-amber-500" 
                    />
                    <MenuItem 
                        icon={<MdLockOutline size={20} />} 
                        label="App Lock" 
                        color="bg-rose-50 text-rose-500" 
                    />
                </div>
            </div>

            {/* Sign Out Button */}
            <div className="p-6 border-t border-slate-50 bg-white">
                <button 
                    onClick={() => navigate('/login')} 
                    className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-red-500 font-semibold p-3 hover:bg-red-50 rounded-2xl transition-all active:scale-[0.98]"
                >
                    <MdExitToApp size={20} /> Sign Out
                </button>
            </div>
        </div>
    );
}

// Sub-component (MenuItem)
function MenuItem({ icon, label, color, onClick }: { icon: React.ReactNode, label: string, color: string, onClick?: () => void }) {
    return (
        <div 
            onClick={onClick} 
            className="flex items-center gap-4 p-3.5 hover:bg-slate-50 rounded-2xl cursor-pointer transition-all active:scale-[0.99] group"
        >
            <div className={`p-2.5 rounded-xl transition-colors ${color}`}>
                {icon}
            </div>
            <span className="font-semibold flex-1 text-slate-700 group-hover:text-slate-900">{label}</span>
            <IoIosArrowBack className="rotate-180 text-slate-300" size={16} />
        </div>
    );
}