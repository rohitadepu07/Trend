import React from "react";
import { ShoppingCart, Search, ChevronDown, Heart, Home } from "lucide-react";
import { motion } from "motion/react";

export const Navbar = ({
  onCartClick, cartCount, onWishlistClick, wishlistCount,
  user, onAuthClick, onAdminClick, onOrdersClick, onProfileClick, onLogout,
  onHomeClick, activeTab = 'home',
  searchQuery, onSearchChange, onSearchSubmit
}: {
  onCartClick: () => void,
  cartCount: number,
  onWishlistClick: () => void,
  wishlistCount: number,
  user: any,
  onAuthClick: () => void,
  onAdminClick: () => void,
  onOrdersClick: () => void,
  onProfileClick: () => void,
  onLogout: () => void,
  onHomeClick?: () => void,
  activeTab?: 'home' | 'dashboard' | 'orders' | 'settings' | null,
  searchQuery: string,
  onSearchChange: (query: string) => void,
  onSearchSubmit: () => void
}) => {

  const NavButton = ({ active, onClick, children }: { active: boolean, onClick: () => void, children: React.ReactNode }) => (
    <button
      onClick={onClick}
      className={`relative py-1 flex items-center justify-center transition-colors uppercase tracking-widest text-[10px] ${active ? 'text-yellow-400 font-bold' : 'hover:text-white text-white/50'}`}
    >
      {children}
      {active && (
        <motion.div
          layoutId="tubelight"
          className="absolute -top-[18px] left-1/2 -translate-x-1/2 w-10 h-[4px] bg-yellow-400 rounded-b-md shadow-[0_5px_20px_4px_rgba(250,204,21,0.9)]"
        />
      )}
    </button>
  );
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black text-white py-3 px-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 md:gap-8 w-full">
        {/* Logo */}
        <div className="flex flex-col items-center cursor-pointer relative" onClick={() => window.location.reload()}>
          <span className="font-bold italic text-xl leading-none tracking-tighter">Trend+</span>
          <div className="flex items-center gap-1">
            <span className="text-[11px] italic font-medium text-white/80">Explore</span>
            <span className="text-[11px] italic font-bold text-yellow-400">Plus</span>
          </div>
          {user && (user.email === 'admin@demo.com' || user.email === 'customer@demo.com') && (
            <span className="absolute -bottom-5 bg-secondary text-white px-2 py-0.5 rounded text-[8px] font-black tracking-widest uppercase whitespace-nowrap shadow-sm">
              Demo Mode
            </span>
          )}
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && searchQuery.trim()) onSearchSubmit(); }}
            placeholder="Search for products, brands and more"
            className="w-full bg-bg text-ink py-2.5 px-5 pr-10 rounded-xl tactile-pressed focus:outline-none text-sm placeholder:text-ink/40"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-8 font-bold text-sm">
          {/* Navigation Links */}
          {user && (
            <div className="hidden md:flex items-center gap-6">
              <NavButton active={activeTab === 'home'} onClick={onHomeClick || (() => { })}>
                <Home size={16} />
              </NavButton>

              {user.role === 'admin' && (
                <NavButton active={activeTab === 'dashboard'} onClick={onAdminClick}>
                  Dashboard
                </NavButton>
              )}

              {user.role !== 'admin' && (
                <NavButton active={activeTab === 'orders'} onClick={onOrdersClick}>
                  Orders
                </NavButton>
              )}
            </div>
          )}

          {/* Shopping Actions (Cart/Wishlist) */}
          {user?.role !== 'admin' && (
            <div className="flex items-center gap-4 md:gap-8">
              <div
                onClick={onWishlistClick}
                className="hidden sm:flex items-center gap-2 cursor-pointer relative mr-2"
              >
                <Heart size={20} />
                <span className="hidden lg:inline">Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
                    {wishlistCount}
                  </span>
                )}
              </div>

              <div
                onClick={onCartClick}
                className="flex items-center gap-2 cursor-pointer relative mr-2"
              >
                <ShoppingCart size={20} />
                <span className="hidden lg:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
                    {cartCount}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Corner Profile/Auth Link */}
          <div className="ml-auto">
            {user ? (
              <div className="relative">
                <div
                  onClick={onProfileClick}
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-sm cursor-pointer tactile-raised active:tactile-pressed overflow-hidden border-2 border-primary/20"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    user.name[0]
                  )}
                </div>
                {activeTab === 'settings' && (
                  <motion.div
                    layoutId="tubelight"
                    className="absolute -top-[14px] left-1/2 -translate-x-1/2 w-10 h-[4px] bg-yellow-400 rounded-b-md shadow-[0_5px_20px_4px_rgba(250,204,21,0.9)]"
                  />
                )}
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="bg-bg text-primary px-6 md:px-10 py-2.5 rounded-xl font-black uppercase tracking-widest text-xs tactile-raised active:tactile-pressed transition-all"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
