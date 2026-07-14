import React, { useState, useRef } from 'react';

const CreateGroupModal = ({
  isCreatingGroup, setIsCreatingGroup,
  createGroupRef, step, setStep,
  selectedFriends, setSelectedFriends,
  chats, setChats,
  groupName, setGroupName
}: any) => {

  // 1. ສ້າງ State ເພື່ອເກັບຮູບພາບທີ່ເລືອກ ແລະ Ref ສຳລັບ input ໄຟລ໌
  const [groupAvatar, setGroupAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 2. ຟັງຊັນຈັດການເມື່ອມີການເລືອກຮູບ
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGroupAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // ຟັງຊັນສຳລັບຄລິກແລ້ວໄປເປີດ input file
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  if (!isCreatingGroup) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-300">
      <div ref={createGroupRef} className="bg-white w-full max-w-[400px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] rounded-[32px] overflow-hidden flex flex-col h-[75vh] max-h-[650px] animate-in zoom-in-95 duration-400 relative">
        
        {/* Step 1: Select Friends */}
        {step === 1 && (
          <>
            <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100 shadow-sm relative z-10 bg-white">
              <div className="flex flex-col">
                <h2 className="text-[22px] font-bold text-gray-900 tracking-tight">Add friends</h2>
                <p className="text-[12px] text-gray-500 font-medium">{selectedFriends.length} selected</p>
              </div>
              <button
                onClick={() => selectedFriends.length > 0 && setStep(2)}
                disabled={selectedFriends.length === 0}
                className={`px-6 py-2.5 text-white text-[15px] font-bold rounded-full transition-all duration-300 ${selectedFriends.length > 0
                  ? 'bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-400 shadow-md shadow-fuchsia-200 hover:scale-105 active:scale-95 cursor-pointer'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
              >
                Next
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
              {chats.map((chat: any) => {
                const isSelected = selectedFriends.includes(chat.id);
                return (
                  <div
                    key={chat.id}
                    onClick={() => setSelectedFriends((prev: any[]) =>
                      prev.includes(chat.id) ? prev.filter((id: any) => id !== chat.id) : [...prev, chat.id]
                    )}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl cursor-pointer transition-all duration-200 group ${isSelected ? 'bg-violet-50/80' : 'hover:bg-gray-50'}`}
                  >
                    <div className="relative flex items-center justify-center w-6 h-6 shrink-0">
                      <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${isSelected
                        ? 'border-transparent bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-sm shadow-fuchsia-200 scale-110'
                        : 'border-gray-300 group-hover:border-violet-400'
                        }`}>
                        <svg className={`w-3.5 h-3.5 text-white transition-transform duration-300 ${isSelected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <img src={chat.avatar} alt={chat.name} className="w-[46px] h-[46px] rounded-full object-cover shadow-sm ring-2 ring-transparent group-hover:ring-violet-100 transition-all shrink-0" />
                    <p className={`text-[15px] font-semibold transition-colors ${isSelected ? 'text-violet-900' : 'text-gray-800'}`}>
                      {chat.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Step 2: Group Settings */}
        {step === 2 && (
          <>
            <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100 shadow-sm relative z-10 bg-white">
              <button onClick={() => setStep(1)} className="p-2 text-gray-500 hover:text-violet-600 hover:bg-violet-50 rounded-full transition-all">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-[20px] font-bold text-gray-900 tracking-tight">New Group</h2>
              <button
                onClick={() => {
                  const newGroup = {
                    id: Date.now(),
                    name: groupName,
                    // 3. ຖ້າມີການເລືອກຮູບໃຫ້ໃຊ້ຮູບນັ້ນ, ຖ້າບໍ່ມີໃຫ້ໃຊ້ຮູບ Default ຈາກຊື່
                    avatar: groupAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}`,
                    message: 'Group created',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    unread: false,
                    isGroup: true
                  };
                  setChats((prevChats: any[]) => [newGroup, ...prevChats]);
                  setIsCreatingGroup(false);
                  setStep(1);
                  setSelectedFriends([]);
                  setGroupName('');
                  setGroupAvatar(null); // Reset ຮູບພາບຫຼັງຈາກສ້າງສຳເລັດ
                }}
                disabled={groupName.trim() === ''}
                className={`px-5 py-2 text-white text-[14px] font-bold rounded-full transition-all duration-300 ${groupName.trim() !== ''
                  ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500 shadow-md shadow-fuchsia-200 hover:scale-105 active:scale-95 cursor-pointer'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
              >
                Create
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center px-6 pt-10 pb-6 bg-gray-50/30">
              
              {/* 4. ສ່ວນຂອງການສະແດງກ້ອງ ແລະ ຮູບພາບ */}
              <div 
                onClick={handleAvatarClick}
                className="relative w-24 h-24 rounded-full bg-violet-100 border-2 border-dashed border-violet-300 flex items-center justify-center mb-6 cursor-pointer hover:bg-violet-200 transition-colors overflow-hidden group"
              >
                {groupAvatar ? (
                  <>
                    <img src={groupAvatar} alt="Selected Avatar" className="w-full h-full object-cover" />
                    {/* Hover effect ເພື່ອບອກວ່າປ່ຽນຮູບໄດ້ */}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </div>
                  </>
                ) : (
                  <svg className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
                
                {/* Input ທີ່ຖືກເຊື່ອງໄວ້ສຳລັບເລືອກໄຟລ໌ */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>

              <div className="w-full">
                <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2 block">Group Name</label>
                <input
                  type="text"
                  placeholder="Enter group name..."
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all text-[15px] font-medium text-gray-800 placeholder-gray-400"
                />
              </div>
              <p className="mt-6 text-sm text-gray-500 font-medium self-start ml-1">
                {selectedFriends.length} members will be added.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CreateGroupModal;