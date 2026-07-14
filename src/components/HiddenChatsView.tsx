import React from 'react';
import { IoIosArrowBack } from "react-icons/io";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

interface Props {
  onBack: () => void;
  hiddenChats?: any[]; // 🌟 ຮັບຂໍ້ມູນຄົນທີ່ຖືກເຊື່ອງ
  onUnhideChat?: (id: string) => void; // 🌟 ຟັງຊັນສຳລັບຍົກເລີກການເຊື່ອງ
}

export default function HiddenChatsView({ onBack, hiddenChats = [], onUnhideChat }: Props) {
  return (
    <div className="w-[380px] border-r border-slate-100 h-full flex flex-col bg-slate-50/30 shrink-0 select-none">
      
      {/* Header */}
      <div className="px-5 py-4 bg-white/80 backdrop-blur-md z-20 sticky top-0 border-b border-slate-100/80 flex items-center gap-3">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-all active:scale-90 text-slate-500">
          <IoIosArrowBack size={22} />
        </button>
        <h2 className="font-bold text-[16px] text-slate-800">Hidden Chats</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden py-2">
        {hiddenChats.length === 0 ? (
          // Empty State
          <div className="h-full flex flex-col items-center justify-center p-8 text-center opacity-70">
            <div className="w-20 h-20 bg-slate-200/50 rounded-full flex items-center justify-center mb-5">
              <IoEyeOffOutline size={40} className="text-slate-400" />
            </div>
            <h3 className="text-[15px] font-bold text-slate-700">No hidden chats</h3>
            <p className="text-slate-400 mt-2 text-[13px] max-w-[200px] leading-relaxed">
              Conversations you hide will appear here.
            </p>
          </div>
        ) : (
          // List of Hidden Chats
          <div className="space-y-1">
            {hiddenChats.map((chat) => (
              <div key={chat.id} className="flex items-center justify-between mx-3 px-3.5 py-3 rounded-2xl bg-white border border-slate-100 shadow-sm group">
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <img src={chat.avatar} alt={chat.name} className="w-11 h-11 rounded-full object-cover border border-slate-100" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-bold text-slate-800 truncate">{chat.name}</p>
                    <p className="text-[12px] text-slate-400 truncate">{chat.message}</p>
                  </div>
                </div>
                
                {/* 🌟 ປຸ່ມ Unhide ເພື່ອເອົາກັບໄປໄວ້ໜ້າຫຼັກ */}
                <button 
                  onClick={() => onUnhideChat && onUnhideChat(chat.id)}
                  className="p-2 bg-indigo-50 text-indigo-500 rounded-full hover:bg-indigo-500 hover:text-white transition-colors active:scale-90"
                  title="Unhide chat"
                >
                  <IoEyeOutline size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}