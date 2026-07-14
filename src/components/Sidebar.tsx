import React, { useState, useRef, useEffect } from 'react';
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineAccountCircle } from "react-icons/md";
import { MdGroupAdd, MdPersonAdd, MdLogout, MdVisibilityOff } from "react-icons/md";
import AddContactModal from './AddContactModal';
import CreateGroupModal from './CreateModalGroup';

interface SidebarProps {
  menuRef: React.RefObject<HTMLDivElement | null> | any;
  isMenuOpen: boolean;
  setIsMenuOpen: (val: boolean) => void;
  setIsAddingContact: (val: boolean) => void;
  onOpenProfile: () => void;
  onOpenHidden?: () => void;
  mockNotes: any[];
  activeTab: string;
  handleTabClick: (tab: string) => void;
  chats: any[];
  selectedChat: any;
  setSelectedChat: (chat: any) => void;
  hiddenChatIds?: string[]; // 🌟 ເພີ່ມອັນນີ້
}

const Sidebar: React.FC<SidebarProps> = ({
  menuRef,
  isMenuOpen,
  setIsMenuOpen,
  setIsAddingContact,
  onOpenProfile,
  onOpenHidden,
  mockNotes,
  activeTab,
  handleTabClick,
  chats,
  selectedChat,
  setSelectedChat,
  hiddenChatIds = [] // 🌟 ກຳນົດຄ່າເລີ່ມຕົ້ນເປັນ Array ຫວ່າງ
}) => {

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [newContactName, setNewContactName] = useState<string>('');
  const addContactRef = useRef<HTMLDivElement | null>(null);

  const [isCreatingGroup, setIsCreatingGroup] = useState<boolean>(false);

  const createGroupRef = useRef<HTMLDivElement | null>(null);
  const [createGroupStep, setCreateGroupStep] = useState<number>(1);
  const [selectedFriends, setSelectedFriends] = useState<any[]>([]);
  const [groupName, setGroupName] = useState<string>('');

  const [localChats, setLocalChats] = useState<any[]>(chats || []);

  useEffect(() => {
    if (chats) setLocalChats(chats);
  }, [chats]);

  // 🌟 ເພີ່ມ: ກອງແຊັດທີ່ຖືກເຊື່ອງອອກ
  const visibleChats = localChats.filter(chat => !hiddenChatIds.includes(chat.id));

  const handleAddNewContact = (name: string) => {
    const randomImgId = Math.floor(Math.random() * 70);
    const newChat = {
      id: `chat_${Date.now()}`,
      name: name,
      message: "Say hi to your new friend! 👋",
      avatar: `https://i.pravatar.cc/150?img=${randomImgId}`,
      time: "Just now",
      unread: 1 
    };
    setLocalChats([newChat, ...localChats]);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef && menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, menuRef, setIsMenuOpen]);

  return (
    <div className="w-[380px] border-r border-slate-100 flex flex-col h-full bg-slate-50/30 shrink-0 select-none relative">

      {/* HEADER: Profile & Menu */}
      <div className="px-5 py-4 bg-white/80 backdrop-blur-md z-20 sticky top-0 border-b border-slate-100/80">
        <div className="flex items-center justify-between w-full relative" ref={menuRef}>

          {/* Profile User */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={onOpenProfile}>
            <div className="relative w-11 h-11 rounded-full overflow-hidden p-[2px] bg-gradient-to-tr from-violet-500 to-fuchsia-500 shadow-md shadow-violet-500/10 active:scale-95 transition-transform">
              <img
                src="https://i.pravatar.cc/150?img=32"
                alt="Profile"
                className="w-full h-full object-cover rounded-full border-2 border-white"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <h1 className="text-[14px] font-bold text-slate-800 group-hover:text-violet-600 transition-colors truncate">
                Kalindi Rainbows
              </h1>
              <span className="text-[11px] text-slate-400 font-medium truncate">@kalindi_ranbows</span>
            </div>
          </div>

          {/* Menu Trigger Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`text-slate-500 hover:bg-slate-100 p-2 rounded-xl transition-all active:scale-90 ${isMenuOpen ? 'bg-slate-100 text-slate-800' : ''}`}
          >
            <BsThreeDotsVertical size={18} />
          </button>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute right-0 top-13 w-[260px] z-50 animate-in fade-in zoom-in-95 duration-150 origin-top-right">
              <div className="bg-white/95 backdrop-blur-2xl rounded-[22px] p-2 border border-slate-200/60 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.16)] ring-1 ring-black/5">
                <div className="space-y-1">
                  <button onClick={() => { setIsCreatingGroup(true); setIsMenuOpen(false); }} className="flex items-center gap-3.5 px-3 py-2.5 w-full rounded-[14px] text-slate-600 hover:text-violet-600 hover:bg-violet-50/70 active:scale-[0.97] transition-all hover:translate-x-1 text-left group duration-200">
                    <MdGroupAdd size={19} className="text-slate-400 group-hover:text-violet-500 transition-colors" />
                    <div><p className="text-[12.5px] font-bold tracking-wide">Create group</p></div>
                  </button>
                  <button onClick={() => { setIsModalOpen(true); setIsMenuOpen(false); }} className="flex items-center gap-3.5 px-3 py-2.5 w-full rounded-[14px] text-slate-600 hover:text-emerald-600 hover:bg-emerald-50/70 active:scale-[0.97] transition-all hover:translate-x-1 text-left group duration-200">
                    <MdPersonAdd size={19} className="text-slate-400 group-hover:text-emerald-500 transition-colors" />
                    <div><p className="text-[12.5px] font-bold tracking-wide">Add new friend</p></div>
                  </button>
                  <button
                    onClick={() => {
                      onOpenHidden?.();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-3.5 px-3 py-2.5 w-full rounded-[14px] text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/70 active:scale-[0.97] transition-all hover:translate-x-1 text-left group duration-200"
                  >
                    <MdVisibilityOff size={19} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    <div><p className="text-[12.5px] font-bold tracking-wide">Hidden chats</p></div>
                  </button>
                </div>
                <div className="h-[1px] bg-slate-100/80 mx-2 my-1.5" />
                <button className="flex items-center gap-3.5 px-3 py-2.5 w-full rounded-[14px] text-rose-500 hover:bg-rose-50 active:scale-[0.97] transition-all hover:translate-x-1 text-left group duration-200">
                  <MdLogout size={19} className="text-rose-400 group-hover:text-rose-500 transition-colors" />
                  <div><p className="text-[12.5px] font-bold tracking-wide">Log out</p></div>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CONTENT: Notes & Chats */}
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden">

        {/* NOTES SECTION */}
        <div className="relative px-4 py-2">
          <div className="flex gap-4 overflow-x-auto py-2 [&::-webkit-scrollbar]:hidden">
            {mockNotes?.map((note: any) => (
              <div key={note.id} className="flex flex-col items-center min-w-[68px] cursor-pointer group">
                <div className={`w-[60px] h-[60px] rounded-full p-[2px] transition-transform duration-300 group-hover:scale-105 active:scale-95 shadow-sm ${!note.isUser ? 'bg-gradient-to-tr from-amber-400 via-pink-500 to-violet-600' : 'bg-slate-200'}`}>
                  <img src={note.avatar} alt={note.name} className="w-full h-full rounded-full border-2 border-white object-cover" />
                </div>
                <span className="text-[11px] mt-1.5 text-slate-500 group-hover:text-slate-800 font-medium transition-colors max-w-[64px] truncate text-center">
                  {note.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* TABS MENU */}
        <div className="px-4 my-2">
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200/30">
            {['Messages', 'Unread', 'Group'].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`flex-1 py-2 text-[12.5px] font-bold rounded-xl transition-all duration-200 active:scale-95 ${activeTab === tab ? 'bg-white text-violet-600 shadow-sm shadow-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* CHAT LIST */}
        <div className="space-y-1 py-2">
          {/* 🌟 ປ່ຽນມາໃຊ້ visibleChats ແທນ localChats */}
          {visibleChats.map((chat: any) => {
            const isSelected = selectedChat?.id === chat.id;
            return (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`flex items-center justify-between mx-3 px-3.5 py-3 rounded-2xl cursor-pointer transition-all duration-200 active:scale-[0.99] group ${isSelected ? 'bg-slate-200 shadow-sm' : 'hover:bg-slate-100/70'}`}
              >
                <div className="flex items-center gap-3.5 flex-1 min-w-0">
                  <div className="relative shrink-0">
                    <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover border border-slate-100 shadow-sm" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-center mb-0.5">
                      <p className={`text-[13.5px] font-bold truncate ${isSelected ? 'text-white' : 'text-slate-800 group-hover:text-violet-600'}`}>
                        {chat.name}
                      </p>
                      <span className={`text-[11px] font-medium shrink-0 ml-2 ${isSelected ? 'text-violet-200' : 'text-slate-400'}`}>
                        {chat.time || "10:42 AM"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className={`text-[12px] truncate ${isSelected ? 'text-violet-100/90' : 'text-slate-500 font-medium'}`}>
                        {chat.message}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AddContactModal
        isAddingContact={isModalOpen}
        setIsAddingContact={setIsModalOpen}
        addContactRef={addContactRef}
        newContactName={newContactName}
        setNewContactName={setNewContactName}
        addNewContact={handleAddNewContact}
      />

      <CreateGroupModal
        isCreatingGroup={isCreatingGroup}
        setIsCreatingGroup={setIsCreatingGroup}
        createGroupRef={createGroupRef}
        step={createGroupStep}
        setStep={setCreateGroupStep}
        selectedFriends={selectedFriends}
        setSelectedFriends={setSelectedFriends}
        chats={localChats}
        setChats={setLocalChats}
        groupName={groupName}
        setGroupName={setGroupName}
      />

    </div>
  );
};

export default Sidebar;