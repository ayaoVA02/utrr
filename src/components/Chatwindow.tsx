import React, { useRef, useState } from 'react';
import { IoCall } from "react-icons/io5";
import { BsCameraVideoFill } from "react-icons/bs";
import { TbPhoto } from "react-icons/tb";
import { IoIosSend } from "react-icons/io";
// 🌟 ເພີ່ມ IoLanguage ເຂົ້າມາສຳລັບໄອຄອນປ່ຽນພາສາ
import { IoClose, IoNotificationsOutline, IoShieldOutline, IoMic, IoLanguage } from "react-icons/io5";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2"; // ເພີ່ມໄອຄອນສຳລັບໜ້າຫວ່າງ

const ChatWindow = ({
  selectedChat, setIsContactInfoOpen, chatMessages,
  messageInput, setMessageInput, sendMessage, activeTab
}: any) => {

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [speechLang, setSpeechLang] = useState<'lo-LA' | 'en-US'>('lo-LA');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPreviewUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  const clearPreview = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendAction = (text?: string | any) => {
    const finalMessage = typeof text === 'string' ? text : messageInput;

    if (!finalMessage.trim() && !previewUrl) return;

    const newMessage: any = {
      text: finalMessage,
      sender: 'me',
    };

    if (previewUrl) {
      newMessage.image = previewUrl;
    }

    sendMessage(newMessage);
    setMessageInput("");
    clearPreview();
  };

  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  const toggleRecording = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Browser ຂອງເຈົ້າບໍ່ຮອງຮັບລະບົບຈັບສຽງເວົ້າ (ແນະນຳໃຫ້ໃຊ້ Google Chrome)");
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;      
      recognition.interimResults = true;
      recognition.lang = speechLang;

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          }
        }

        if (currentTranscript.trim() !== '') {
          setMessageInput((prevMessage: string) => {
            return prevMessage ? `${prevMessage} ${currentTranscript}` : currentTranscript;
          });
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        alert(`ບໍ່ສາມາດຈັບສຽງໄດ້ (ສາເຫດ: ${event.error}). ກະລຸນາກວດເບິ່ງໄມໂຄຣໂຟນ ຫຼື ລອງເວົ້າໃໝ່.`);
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsRecording(true);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      {selectedChat ? (
        <div className="flex flex-col h-full animate-in fade-in duration-300">
          {/* Header */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between backdrop-blur-sm bg-white/80 sticky top-0 z-10">
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setIsContactInfoOpen(true)}>
              <img src={selectedChat.avatar} alt={selectedChat.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-violet-100 shadow-sm" />
              <div>
                <h2 className="font-bold text-lg text-gray-950">{selectedChat.name}</h2>
                <p className="text-[11px] text-green-500 font-medium">Online</p>
              </div>
            </div>
            <div className="flex items-center gap-6 pr-4 text-violet-600">
              <button className="hover:text-violet-700 hover:scale-110 transition-transform"><IoCall size={20} /></button>
              <button className="hover:text-violet-700 hover:scale-110 transition-transform"><BsCameraVideoFill size={20} /></button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-6 bg-gray-50/30 flex flex-col gap-4 overflow-y-auto">
            
            {/* 🌟 ກວດສອບວ່າມີຂໍ້ຄວາມຫຼືບໍ່ (Empty Chat State) */}
            {chatMessages && chatMessages.length > 0 ? (
              <>
                {/* 🌟 ເສັ້ນແບ່ງເວລາ (Date Divider) */}
                <div className="flex items-center justify-center my-3">
                  <span className="bg-gray-200/50 text-gray-500 text-[11px] font-bold px-3 py-1 rounded-full">
                    Today
                  </span>
                </div>

                {chatMessages.map((msg: any, index: number) => (
                  <div key={index} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`px-5 py-3 rounded-[24px] max-w-[75%] text-[14.5px] font-medium shadow-sm animate-in zoom-in-95 duration-200 
                      ${msg.sender === 'me' ? 'bg-violet-600 text-white rounded-br-none' : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none shadow-sm'}`}>
                      {msg.text && <p>{msg.text}</p>}
                      {msg.image && (
                        <img
                          src={msg.image}
                          className="max-w-[200px] rounded-lg mt-2 mb-1 shadow-sm"
                          alt="sent-image"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </>
            ) : (
              /* 🌟 ຖ້າຫາກຍັງບໍ່ມີແຊັດ ໃຫ້ສະແດງໜ້າທັກທາຍ */
              <div className="flex-1 flex flex-col items-center justify-center opacity-80 animate-in fade-in zoom-in">
                <div className="w-24 h-24 bg-violet-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
                  <img src={selectedChat.avatar} alt="Avatar" className="w-20 h-20 rounded-full object-cover shadow-sm" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Say hi to {selectedChat.name}! 👋</h3>
                <p className="text-sm text-gray-500 mt-1">Start a conversation right now.</p>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            {previewUrl && (
              <div className="mb-3 relative w-fit group">
                <img src={previewUrl} className="w-20 h-20 object-cover rounded-xl border-2 border-violet-100 shadow-sm" />
                <button onClick={clearPreview} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-md hover:bg-red-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            )}

            <div className="flex items-center gap-3 bg-gray-50 rounded-[24px] px-5 py-3.5 border border-gray-200 shadow-inner focus-within:ring-2 focus-within:ring-violet-200 transition-all">
              {/* ປຸ່ມເລືອກຮູບ */}
              <button onClick={() => fileInputRef.current?.click()} className="text-violet-500 hover:text-violet-700 transition-colors">
                <TbPhoto size={24} />
              </button>

              {/* 🌟 ປຸ່ມສະລັບພາສາ (ປ່ຽນມາໃຊ້ໄອຄອນ IoLanguage) */}
              <button
                onClick={() => setSpeechLang(prev => prev === 'lo-LA' ? 'en-US' : 'lo-LA')}
                className="flex items-center justify-center gap-1 text-[12px] font-bold text-gray-500 hover:text-violet-600 transition-colors bg-gray-200 hover:bg-violet-100 px-2.5 py-1 rounded-lg"
                title="ປ່ຽນພາສາເວົ້າ"
              >
                <IoLanguage size={14} />
                <span>{speechLang === 'lo-LA' ? 'LA' : 'EN'}</span>
              </button>

              {/* ປຸ່ມໄມໂຄຣໂຟນ */}
              <button
                onClick={toggleRecording}
                className={`transition-colors ${isRecording ? 'text-red-500 animate-pulse' : 'text-gray-500 hover:text-violet-600'}`}
              >
                <IoMic size={24} />
              </button>

              {/* Input ສຳລັບ File */}
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />

              {/* Input ຂໍ້ຄວາມ */}
              <input
                type="text"
                placeholder="Write a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendAction()}
                className="flex-1 bg-transparent border-none outline-none text-[15px] placeholder-gray-400 font-medium text-gray-900"
              />

              {/* ປຸ່ມສົ່ງ */}
              <button
                onClick={() => handleSendAction()}
                className="bg-violet-600 text-white p-2.5 rounded-full hover:bg-violet-700 hover:scale-105 transition-all shadow-md"
              >
                <IoIosSend size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* 🌟 ປັບປຸງ: ໜ້າຈໍຫວ່າງເປົ່າເມື່ອຍັງບໍ່ໄດ້ເລືອກແຊັດ (No Chat Selected State) */
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-gray-50/50">
          <div className="w-32 h-32 mb-6 rounded-full bg-violet-50 flex items-center justify-center shadow-inner">
            <HiOutlineChatBubbleLeftRight size={64} className="text-violet-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Welcome to {activeTab}</h2>
          <p className="text-gray-500 font-medium max-w-sm">
            Select a chat from the sidebar to start messaging, or create a new group to talk with your friends.
          </p>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;