import React, { useState } from "react";
import { 
  X, User, Camera, Lock, MapPin, LogOut, CheckCircle, 
  Package, Heart, Gift, Headset, Wallet, Languages, Bell, ChevronRight, ArrowLeft 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { api } from "../services/api";

interface ProfileSettingsProps {
  user: any;
  onClose: () => void;
  onUpdate: (user: any) => void;
  onLogout: () => void;
}

export const ProfileSettings = ({ user, onClose, onUpdate, onLogout }: ProfileSettingsProps) => {
  const [view, setView] = useState<"hub" | "edit">("hub");
  const [name, setName] = useState(user.name || "");
  const [deliveryLocation, setDeliveryLocation] = useState(user.deliveryLocation || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(user.photoURL || null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      try {
        await api.updateUserProfile(user.uid, { photoURL: base64String });
        setPhotoPreview(base64String);
        onUpdate({ ...user, photoURL: base64String });
        setMessage({ type: 'success', text: "Photo updated successfully!" });
      } catch (err) {
        setMessage({ type: 'error', text: "Failed to upload photo." });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    setMessage(null);

    try {
      await api.updateUserProfile(user.uid, {
        name,
        deliveryLocation
      });
      
      onUpdate({ ...user, name, deliveryLocation });
      setMessage({ type: 'success', text: "Profile updated successfully!" });
      setTimeout(() => setView("hub"), 1500);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || "Update failed." });
    } finally {
      setIsUpdating(false);
    }
  };

  const hubOptions = [
    { icon: <Package size={24} className="text-primary" />, label: "Orders" },
    { icon: <Heart size={24} className="text-primary" />, label: "Wishlist" },
    { icon: <Gift size={24} className="text-primary" />, label: "Coupons" },
    { icon: <Headset size={24} className="text-primary" />, label: "Help Center" },
  ];

  const settingsOptions = [
    { icon: <User size={20} className="text-primary" />, label: "Edit Profile", action: () => setView("edit") },
    { icon: <Wallet size={20} className="text-primary" />, label: "Saved Credit / Debit & Gift Cards" },
    { icon: <MapPin size={20} className="text-primary" />, label: "Saved Addresses" },
    { icon: <Languages size={20} className="text-primary" />, label: "Select Language" },
    { icon: <Bell size={20} className="text-primary" />, label: "Notification Settings" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 pt-24 bg-bg overflow-y-auto pb-12"
    >
      <div className="max-w-3xl mx-auto p-6 md:p-8 space-y-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            {view === "edit" && (
              <button onClick={() => setView("hub")} className="w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink hover:text-primary transition-colors">
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 className="text-2xl font-black uppercase tracking-tight italic">
              {view === "hub" ? "Profile" : "Edit Profile"}
            </h2>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink hover:text-primary transition-colors">
            <X size={20} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {view === "hub" ? (
            <motion.div
              key="hub"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              {/* Profile Header */}
              <div className="flex items-center gap-6 p-4 rounded-3xl bg-bg tactile-pressed">
                <div className="w-20 h-20 bg-bg tactile-raised rounded-full overflow-hidden p-1">
                  {photoPreview ? (
                    <img src={photoPreview} className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-ink/20">
                      <User size={40} />
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-black text-ink">{user.name}</h3>
                  <p className="text-xs text-ink/40 font-bold uppercase tracking-widest">{user.email}</p>
                </div>
              </div>

              {/* Grid Options */}
              <div className="grid grid-cols-2 gap-4">
                {hubOptions.map((opt, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-bg tactile-raised hover:tactile-pressed cursor-pointer transition-all group">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-bg tactile-pressed group-hover:tactile-raised transition-all">
                      {opt.icon}
                    </div>
                    <span className="font-bold text-sm text-ink">{opt.label}</span>
                  </div>
                ))}
              </div>

              {/* Settings List */}
              <div className="space-y-2">
                {settingsOptions.map((opt, i) => (
                  <div 
                    key={i} 
                    onClick={opt.action}
                    className="flex items-center justify-between p-4 rounded-2xl bg-bg hover:tactile-pressed cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-bg tactile-pressed group-hover:tactile-raised transition-all">
                        {opt.icon}
                      </div>
                      <span className="font-bold text-sm text-ink">{opt.label}</span>
                    </div>
                    <ChevronRight size={18} className="text-ink/20 group-hover:text-primary transition-colors" />
                  </div>
                ))}
              </div>

              {/* Logout */}
              <button 
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full bg-bg text-red-500 py-4 rounded-2xl font-black uppercase tracking-widest text-sm tactile-raised active:tactile-pressed transition-all flex items-center justify-center gap-2 mt-4"
              >
                <LogOut size={18} /> Log Out
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="edit"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="flex flex-col items-center mb-8">
                <div className="relative group">
                  <div className="w-32 h-32 bg-bg tactile-pressed rounded-full overflow-hidden p-1">
                    {photoPreview ? (
                      <img src={photoPreview} className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-ink/20">
                        <User size={64} />
                      </div>
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center cursor-pointer tactile-raised active:tactile-pressed transition-all">
                    <Camera size={20} />
                    <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                  </label>
                </div>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4 flex items-center gap-2">
                      <User size={12} /> Full Name
                    </label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4 flex items-center gap-2">
                      <MapPin size={12} /> Delivery Location
                    </label>
                    <textarea 
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm h-24"
                      placeholder="e.g. 123 Street, City, State, ZIP"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4 flex items-center gap-2">
                        <Lock size={12} /> New Password
                      </label>
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                        placeholder="••••••••"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4 flex items-center gap-2">
                        <Lock size={12} /> Confirm Password
                      </label>
                      <input 
                        type="password" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {message && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-3 ${
                        message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {message.type === 'success' && <CheckCircle size={16} />}
                      {message.text}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit"
                  disabled={isUpdating}
                  className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm tactile-raised active:tactile-pressed transition-all disabled:opacity-50"
                >
                  {isUpdating ? "Updating..." : "Save Changes"}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
