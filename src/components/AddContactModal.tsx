import React, { useState } from 'react';
import { 
  IoClose, 
  IoPersonAddOutline, 
  IoCheckmarkCircle, 
  IoSearch,
  IoScanOutline 
} from "react-icons/io5";

interface AddContactModalProps {
  isAddingContact: boolean;
  setIsAddingContact: (isOpen: boolean) => void;
  addContactRef: React.RefObject<HTMLDivElement | null> | any;
  newContactName: string;
  setNewContactName: (name: string) => void;
  addNewContact: (name: string) => void; // 1. ປ່ຽນໃຫ້ຮັບ Parameter 'name'
  onOpenScanner?: () => void;
}

const AddContactModal: React.FC<AddContactModalProps> = ({ 
  isAddingContact, 
  setIsAddingContact, 
  addContactRef, 
  newContactName, 
  setNewContactName, 
  addNewContact,
  onOpenScanner
}) => {
  const [status, setStatus] = useState<'idle' | 'searching' | 'success'>('idle');

  const handleAdd = async () => {
    if (!newContactName.trim()) return;
    setStatus('searching');
    await new Promise(resolve => setTimeout(resolve, 1800));
    setStatus('success');
    setTimeout(() => {
        // 2. ສົ່ງຊື່ທີ່ພິມອອກໄປຫາ Sidebar
        addNewContact(newContactName.trim()); 
        setStatus('idle');
        setNewContactName('');
        setIsAddingContact(false);
    }, 1000);
  };

  if (!isAddingContact) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-[420px]">
        <div className="absolute -inset-3 bg-gradient-to-r from-[#631cb0] to-[#b01e77] rounded-[40px] blur-xl opacity-60 -z-10 animate-pulse duration-[4s]" />

        <div 
          ref={addContactRef} 
          className="bg-white w-full min-h-[480px] shadow-[0_32px_64px_-16px_rgba(60,10,100,0.3)] rounded-[32px] overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col justify-between relative p-8"
        >
          <button 
            onClick={() => setIsAddingContact(false)}
            className="absolute right-6 top-6 z-10 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full active:scale-90 transition-all duration-200"
          >
            <IoClose size={20} />
          </button>
          
          <div className="pt-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-[#a234eb] mb-5 border border-purple-100/60 shadow-sm">
              <IoPersonAddOutline size={22} />
            </div>
            <h3 className="text-[24px] font-bold text-slate-800 tracking-tight">Add New Contact</h3>
            <p className="text-[13px] text-slate-400 font-medium mt-1.5">Connect with your friends instantly</p>
          </div>

          <div className="py-6 flex-1 flex flex-col justify-center">
            <div className="space-y-2 w-full">
              <div className="relative group transition-all duration-300">
                <IoSearch className={`absolute left-4 top-[17px] transition-colors duration-300 ${newContactName ? 'text-[#a234eb]' : 'text-slate-400 group-focus-within:text-[#a234eb]'}`} size={18} />
                <input
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  placeholder="Enter name, email, or @username"
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-11 pr-12 py-3.5 text-[14px] outline-none transition-all duration-300 font-medium text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#a234eb] focus:ring-4 focus:ring-[#a234eb]/10"
                />
                <button type="button" onClick={() => onOpenScanner?.()} title="Scan ID / QR" className="absolute right-3 top-[9px] p-2 text-slate-400 hover:text-[#d6339a] hover:bg-pink-50 rounded-lg transition-all duration-200 active:scale-95">
                  <IoScanOutline size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4">
             <button
                onClick={handleAdd}
                disabled={status !== 'idle' || !newContactName.trim()}
                className={`w-full py-3.5 rounded-xl font-bold text-[14.5px] transition-all duration-300 flex items-center justify-center gap-2 active:scale-[0.99] ${
                  status === 'success' 
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/20' 
                    : status === 'searching' 
                    ? 'bg-slate-900 text-white cursor-not-allowed' 
                    : !newContactName.trim() 
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none border border-slate-200/60' 
                    : 'bg-gradient-to-r from-[#a234eb] via-[#d6339a] to-[#f4357a] text-white shadow-[0_8px_24px_rgba(214,51,154,0.35)] hover:opacity-95'
                }`}
             >
                {status === 'searching' ? (
                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : status === 'success' ? (
                   <> <IoCheckmarkCircle size={19} /> Added Successfully! </>
                ) : (
                   <> Add Contact </>
                )}
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AddContactModal;