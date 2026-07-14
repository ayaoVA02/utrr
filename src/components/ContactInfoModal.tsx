import React, { useState, useEffect } from 'react';
import { IoClose, IoCall, IoNotificationsOutline, IoShieldOutline, IoPeopleOutline } from "react-icons/io5";
import { BsCameraVideoFill, BsSearch, BsImage } from "react-icons/bs";
import { IoEyeOffOutline } from "react-icons/io5"; // 🌟 ເພີ່ມ Icon ສຳລັບເຊື່ອງແຊັດ

const ContactInfoModal = ({
  isContactInfoOpen, 
  setIsContactInfoOpen, 
  selectedChat, 
  onUpdateChat,
  onHideChat // 🌟 ເພີ່ມ Props ນີ້ເພື່ອສົ່ງຄຳສັ່ງເຊື່ອງແຊັດກັບໄປໜ້າຫຼັກ
}: any) => {

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameText, setNameText] = useState("");
  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [aboutText, setAboutText] = useState("Busy at work 💼");

  useEffect(() => {
    if (selectedChat?.name) {
      setNameText(selectedChat.name);
    }
  }, [selectedChat]);

  if (!isContactInfoOpen || !selectedChat) return null;

  // 🌟 ຟັງຊັນເວລາກົດປຸ່ມ Hide
  const handleHideChat = () => {
    if (onHideChat) {
      onHideChat(selectedChat.id);
    }
    setIsContactInfoOpen(false); // ປິດໜ້າຕ່າງໂປຣໄຟລ໌
  };

  return (
    <div 
      onClick={() => setIsContactInfoOpen(false)}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-300"
    >
      <div 
        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
        className="relative w-full max-w-[380px] bg-white rounded-[32px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] overflow-hidden animate-in zoom-in-95 duration-500"
      >
        {/* Header */}
        <div className="h-40 bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 relative">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
          <button
            onClick={() => setIsContactInfoOpen(false)}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full transition-all text-white shadow-sm z-10"
          >
            <IoClose size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 -mt-16 flex flex-col items-center relative z-10">
          {/* Avatar */}
          <div className="relative p-1 bg-white rounded-full shadow-xl ring-4 ring-white/50">
            <img src={selectedChat.avatar} alt={selectedChat.name} className="w-28 h-28 rounded-full object-cover" />
            <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full shadow-sm"></div>
          </div>

          {/* User Details */}
          <div className="text-center mt-3 w-full px-4 flex flex-col items-center">
            {isEditingName ? (
              <input
                autoFocus
                type="text"
                value={nameText}
                onChange={(e) => setNameText(e.target.value)}
                onBlur={() => {
                  setIsEditingName(false);
                  if (onUpdateChat) onUpdateChat(selectedChat.id, nameText);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setIsEditingName(false);
                    if (onUpdateChat) onUpdateChat(selectedChat.id, nameText);
                  }
                }}
                className="text-[22px] font-bold text-gray-900 tracking-tight text-center bg-transparent border-b-2 border-violet-500 outline-none w-full max-w-[240px] pb-0.5"
              />
            ) : (
              <h2 
                onClick={() => setIsEditingName(true)}
                className="text-[22px] font-bold text-gray-900 tracking-tight flex items-center justify-center gap-1.5 cursor-pointer hover:text-violet-600 transition-all"
              >
                {nameText} 📌
              </h2>
            )}
            
            <p className="text-violet-600 font-semibold text-[13px] mt-1.5 bg-violet-50 px-4 py-1 rounded-full inline-block border border-violet-100 shadow-sm">
              +856 20 98 009 597
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6 w-full">
            {[
              { icon: <IoCall size={22} />, label: 'Call', style: 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-200 border border-violet-400/50' },
              { icon: <BsCameraVideoFill size={22} />, label: 'Video', style: 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100' },
              { icon: <BsSearch size={22} />, label: 'Search', style: 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100' }
            ].map((btn, i) => (
              <button key={i} className={`flex-1 flex flex-col items-center gap-2 py-3.5 rounded-2xl transition-all hover:-translate-y-1 active:scale-95 ${btn.style}`}>
                {btn.icon}
                <span className="text-[11px] font-bold uppercase tracking-wider">{btn.label}</span>
              </button>
            ))}
          </div>

          {/* About & List Menu */}
          <div className="w-full mt-6 space-y-1.5">
            <div 
              className="px-4 py-3.5 bg-gray-50/80 rounded-2xl border border-gray-100 mb-3 cursor-text hover:bg-gray-100/80 transition-colors"
              onClick={() => setIsEditingAbout(true)}
            >
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">About</p>
              {isEditingAbout ? (
                <input
                  autoFocus
                  type="text"
                  value={aboutText}
                  onChange={(e) => setAboutText(e.target.value)}
                  onBlur={() => setIsEditingAbout(false)}
                  onKeyDown={(e) => e.key === 'Enter' && setIsEditingAbout(false)}
                  className="w-full bg-transparent text-gray-800 font-medium text-[14.5px] outline-none border-b border-violet-400"
                />
              ) : (
                <p className="text-gray-800 font-medium text-[14.5px]">{aboutText}</p>
              )}
            </div>

            {/* List Menu */}
            <div className="space-y-1">
              {[
                { icon: <BsImage className="text-violet-500" size={20} />, text: 'Media, links, and docs', sub: '2 items' },
                { icon: <IoNotificationsOutline className="text-fuchsia-500" size={22} />, text: 'Notifications', sub: 'Default' },
                { icon: <IoShieldOutline className="text-orange-500" size={22} />, text: 'Advanced privacy', sub: 'Off' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 px-3 py-3 hover:bg-violet-50/50 rounded-2xl cursor-pointer transition-colors group">
                  <div className="bg-white p-2.5 rounded-xl shadow-sm border border-gray-100 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 font-semibold text-[14.5px] group-hover:text-violet-700 transition-colors">{item.text}</p>
                    <p className="text-[12px] text-gray-400">{item.sub}</p>
                  </div>
                </div>
              ))}
              
              {/* 🌟 ປຸ່ມ Hide Chat */}
              <div 
                onClick={handleHideChat}
                className="flex items-center gap-4 px-3 py-3 hover:bg-red-50/50 rounded-2xl cursor-pointer transition-colors group mt-2 border border-transparent hover:border-red-100"
              >
                <div className="bg-white p-2.5 rounded-xl shadow-sm border border-gray-100 group-hover:scale-110 transition-transform duration-300">
                  <IoEyeOffOutline className="text-red-500" size={22} />
                </div>
                <div className="flex-1">
                  <p className="text-red-600 font-bold text-[14.5px]">Hide this chat</p>
                  <p className="text-[12px] text-red-400/80">Move to hidden list</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoModal;