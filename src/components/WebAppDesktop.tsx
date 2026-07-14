import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoCall, IoClose, IoNotificationsOutline, IoShieldOutline, IoCamera } from "react-icons/io5";
import { BsCameraVideoFill, BsSearch, BsImage, BsPeople, BsThreeDotsVertical, BsPersonCheck, BsShare } from "react-icons/bs";
import { IoIosSend, IoIosArrowForward, IoIosArrowBack, IoIosCamera, IoIosCheckmark } from "react-icons/io";
import { TbPhoto } from "react-icons/tb";
import { MdGroupAdd, MdStarBorder, MdChecklist, MdDoneAll, MdLockOutline, MdExitToApp, MdPersonAdd, MdSettings, MdQrCode2 } from "react-icons/md";
import HiddenChatsView from './HiddenChatsView.tsx';

// Import Components ຍ່ອຍຂອງທ່ານ
import Sidebar from "./Sidebar";
import ChatWindow from "./Chatwindow";
import AddContactModal from "./AddContactModal";
import CreateGroupModal from "./CreateModalGroup";
import ContactInfoModal from "./ContactInfoModal";

// --- Interfaces ---
interface Note {
  id: number;
  name: string;
  note: string;
  isUser: boolean;
  avatar: string;
}

type Member = string | { name: string };

interface Chat {
  id: string | number;
  name: string;
  avatar: string;
  message?: string;
  time?: string;
  unread?: boolean;
  isGroup?: boolean;
  members?: Member[];
}

interface Message {
  sender: string;
  text: string;
  time?: string;
  image?: string;
}

interface ChatMessages {
  [chatId: string]: Message[];
}

// 🌟 ປິດ Error ຂອງທຸກ Component ຍ່ອຍດ້ວຍການ Cast type flex
const SidebarComponent = Sidebar as React.ComponentType<any>;
const AddContactModalComponent = AddContactModal as React.ComponentType<any>;
const CreateGroupModalComponent = CreateGroupModal as React.ComponentType<any>;
const ContactInfoModalComponent = ContactInfoModal as React.ComponentType<any>;

// --- Mock Data ---
const mockNotes: Note[] = [
  { id: 1, name: 'Your note', note: 'Share a thought...', isUser: true, avatar: 'https://i.pravatar.cc/150?img=32' },
  { id: 2, name: 'Jihoon Song', note: '🌊Sea ranch this weekend?', isUser: false, avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 3, name: 'Ricky Padilla', note: '👻', isUser: false, avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 4, name: 'Alex Walker', note: 'Boo!', isUser: false, avatar: 'https://i.pravatar.cc/150?img=5' },
];

const initialChats: Chat[] = [
  { id: 1, name: 'Ana Thomas 📌', message: 'Hey! how are you?', time: '3h', unread: true, avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Bay Area Hikers', message: 'Linlin: I’m here!', time: 'now', unread: true, avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'Book Club', message: 'Sarina: Has anyone read...', time: 'now', unread: true, avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'Jihoon Song', message: 'thank you!!!', time: '5h', unread: false, avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 5, name: 'Jacqueline Farley', message: 'Wanna meet on fri?', time: '6h', unread: false, avatar: 'https://i.pravatar.cc/150?img=8' },
];

// =========================================================================
// 1. MAIN COMPONENT: WebAppDesktop
// =========================================================================
const WebAppDesktop: React.FC = () => {
  const navigate = useNavigate();
  const [profileImg, setProfileImg] = useState("https://i.pravatar.cc/150?img=32");
  const [sidebarView, setSidebarView] = useState<'chats' | 'profile' | 'hidden'>('chats');

  // --- States ---
  const [activeTab, setActiveTab] = useState<string>('Messages');
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [messageInput, setMessageInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<ChatMessages>({});
  const [chats, setChats] = useState<Chat[]>(initialChats);

  // Modals States
  const [isCreatingGroup, setIsCreatingGroup] = useState<boolean>(false);
  const [groupName, setGroupName] = useState<string>('');
  const [isAddingContact, setIsAddingContact] = useState<boolean>(false);
  const [newContactName, setNewContactName] = useState<string>('');
const [isContactInfoOpen, setIsContactInfoOpen] = useState<boolean>(false);
const [hiddenChatIds, setHiddenChatIds] = useState<string[]>([]); // ເພີ່ມບ່ອນນີ້

  const profileBoxRef = useRef<HTMLDivElement>(null);

  const sendMessage = (newMessage: any) => {
    if (!selectedChat) return;
    setChatMessages((prevMessages: any) => {
      const currentChatMessages = prevMessages[selectedChat.id] || [];
      return {
        ...prevMessages,
        [selectedChat.id]: [...currentChatMessages, newMessage]
      };
    });
  };

  const handleFinalCreateGroup = (): void => {
    if (!groupName.trim()) return;
    const newGroup: Chat = {
      id: Date.now(),
      name: groupName,
      message: 'Group created',
      time: 'now',
      unread: false,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}&background=8b5cf6&color=fff`,
      isGroup: true,
    };
    setChats([newGroup, ...chats]);
    setIsCreatingGroup(false);
    setGroupName('');
  };

  const addNewContact = (): void => {
    if (newContactName.trim() === '') return;
    const newContact: Chat = {
      id: Date.now(),
      name: newContactName,
      message: 'Say hi!',
      time: 'now',
      unread: false,
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 50) + 1}`
    };
    setChats([newContact, ...chats]);
    setIsAddingContact(false);
    setNewContactName('');
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden relative">

      {/* ================= ສ່ວນຊ້າຍ: ສະຫຼັບລະຫວ່າງ Sidebar, Profile ແລະ Hidden Chats ================= */}
      <div className="w-[400px] h-full border-r border-gray-100 bg-white shrink-0">

        {/* ສະແດງ Sidebar ປົກກະຕิ */}
        {sidebarView === 'chats' && (
          <SidebarComponent
            menuRef={profileBoxRef}
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
            setIsCreatingGroup={setIsCreatingGroup}
            setIsAddingContact={setIsAddingContact}
            onOpenProfile={() => setSidebarView('profile')}
            onOpenHidden={() => setSidebarView('hidden')}
            activeTab={activeTab}
            handleTabClick={(tab: string) => setActiveTab(tab)}
            chats={chats.filter(c => !hiddenChatIds.includes(String(c.id)))}
            selectedChat={selectedChat}
            setSelectedChat={setSelectedChat}
            mockNotes={mockNotes}
          />
        )}

        {/* ສະແດງ ໜ້າ Profile Settings (ແກ້ໄຂ Error ຕອນນີ້ແລ້ວ) */}
        {sidebarView === 'profile' && (
          <ProfileSettingsView
            onBack={() => setSidebarView('chats')}
            navigate={navigate}
            profileImg={profileImg}
            setGlobalProfileImg={setProfileImg}
          />
        )}

        {/* ສະແດງ ໜ້າ Hidden Chats */}
        {sidebarView === 'hidden' && (
          <HiddenChatsView onBack={() => setSidebarView('chats')} />
        )}

      </div>

      {/* ================= ສ່ວນຂວາ: CHAT WINDOW PANEL ================= */}
      <ChatWindow
        selectedChat={selectedChat}
        chatMessages={chatMessages[selectedChat?.id || ''] || []}
        messageInput={messageInput}
        setMessageInput={setMessageInput}
        sendMessage={sendMessage}
        setIsContactInfoOpen={setIsContactInfoOpen}
      />

      {/* ================= MODALS ================= */}
      {isAddingContact && (
        <AddContactModalComponent
          isOpen={isAddingContact}
          onClose={() => setIsAddingContact(false)}
          newContactName={newContactName}
          setNewContactName={setNewContactName}
          onAdd={addNewContact}
        />
      )}

      {isCreatingGroup && (
        <CreateGroupModalComponent
          isOpen={isCreatingGroup}
          onClose={() => setIsCreatingGroup(false)}
          groupName={groupName}
          setGroupName={setGroupName}
          onCreate={handleFinalCreateGroup}
        />
      )}

      {isContactInfoOpen && selectedChat && (
        <ContactInfoModalComponent
          isOpen={isContactInfoOpen}
          onClose={() => setIsContactInfoOpen(false)}
          chat={selectedChat}
          isContactInfoOpen={isContactInfoOpen}
          setIsContactInfoOpen={setIsContactInfoOpen}
          selectedChat={selectedChat}
        />
      )}

    </div>
  );
};

// =========================================================================
// 2. SUB COMPONENT: ProfileSettingsView (Premium UI ທີ່ສົມບູນ)
// =========================================================================
interface ProfileSettingsProps {
  onBack: () => void;
  navigate: (path: string) => void;
  profileImg: string;
  setGlobalProfileImg: (img: string) => void;
}

function ProfileSettingsView({ onBack, navigate, profileImg, setGlobalProfileImg }: ProfileSettingsProps) {
  const [view, setView] = useState<'main' | 'edit'>('main');
  const [displayName, setDisplayName] = useState("Kalindi Rainbows");
  const [about, setAbout] = useState("Hey there! I am using this app.");

  const [localProfilePic, setLocalProfilePic] = useState<string>(profileImg);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLocalProfilePic(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSave = () => {
    setGlobalProfileImg(localProfilePic); 
    console.log("Saved Data:", { displayName, about, localProfilePic });
    setView('main'); 
  };

  // ================= 2.1 ໜ້າແກ້ໄຂໂປຣຟາຍ (Edit View) =================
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

  // ================= 2.2 ໜ້າ Settings ຫຼັກ (Main View) =================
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

export default WebAppDesktop;