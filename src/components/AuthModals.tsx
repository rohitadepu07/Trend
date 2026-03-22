import React, { useState } from "react";
import { X } from "lucide-react";
import { motion } from "motion/react";

interface AuthModalsProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin?: (user: any) => void;
}

export const AuthModals = ({ isOpen, onClose, onLogin }: AuthModalsProps) => {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoLogin = (demoRole: 'admin' | 'customer') => {
    setError("");
    setIsLoading(true);
    
    setTimeout(() => {
      const demoEmail = demoRole === 'admin' ? 'admin@demo.com' : 'customer@demo.com';
      const user = {
         uid: demoRole === 'admin' ? 'demo-admin-123' : 'demo-customer-123',
         name: demoRole === 'admin' ? 'Demo Admin' : 'Demo Customer',
         email: demoEmail,
         role: demoRole,
         photoURL: ''
      };
      
      localStorage.setItem("demo_user", JSON.stringify(user));
      onLogin?.(user);
      onClose();
      setIsLoading(false);
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-md bg-bg p-8 rounded-[2.5rem] tactile-raised space-y-8"
      >
        <button onClick={onClose} className="absolute right-6 top-6 text-ink/40 hover:text-primary">
          <X size={20} />
        </button>

        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black uppercase tracking-tight italic">
            Welcome
          </h2>
          <p className="text-xs text-ink/40 font-bold uppercase tracking-widest">
            Select a demo account to continue
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex gap-4">
            <button 
              type="button"
              onClick={() => handleDemoLogin('customer')}
              disabled={isLoading}
              className="flex-1 bg-ink text-bg py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] tactile-raised active:tactile-pressed transition-all disabled:opacity-50"
            >
              Demo Customer
            </button>
            <button 
              type="button"
              onClick={() => handleDemoLogin('admin')}
              disabled={isLoading}
              className="flex-1 bg-secondary text-white py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] tactile-raised active:tactile-pressed transition-all disabled:opacity-50"
            >
              Demo Admin
            </button>
          </div>
          
          {error && <p className="text-red-500 text-[10px] font-bold text-center uppercase tracking-widest">{error}</p>}
        </div>
      </motion.div>
    </div>
  );
};
