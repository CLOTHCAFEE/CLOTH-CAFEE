
import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, ShieldCheck, User, Home, Sparkles, Snowflake, Sun } from 'lucide-react';

interface NavbarProps {
  logoUrl?: string;
  onLogoClick: () => void;
  onAdminClick: () => void;
  onShopClick: () => void;
  onProfileClick: () => void;
  onCartClick: () => void;
  onEliteClick: () => void;
  onWinterClick: () => void;
  onSummerClick: () => void;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  logoUrl,
  onLogoClick, 
  onAdminClick, 
  onShopClick, 
  onProfileClick,
  onCartClick,
  onEliteClick,
  onWinterClick,
  onSummerClick,
  cartCount,
  searchQuery,
  onSearchChange
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-md py-3 border-b border-white/5' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 grid grid-cols-3 items-center relative">
        {/* Left Section: Menu Links */}
        <div className="flex gap-4 items-center">
          <button 
            className="md:hidden text-white hover:text-accent"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="hidden md:flex gap-4 text-[9px] font-bold uppercase tracking-[0.2em] items-center">
            <button 
              onClick={onLogoClick}
              className="hover:text-accent transition-colors"
            >
              Home
            </button>
            <button 
              onClick={onWinterClick}
              className="flex items-center gap-1 hover:text-blue-400 transition-colors bg-white/5 px-3 py-1.5 rounded-sm border border-white/5"
            >
              <Snowflake size={12} /> Winter
            </button>
            <button 
              onClick={onSummerClick}
              className="flex items-center gap-1 hover:text-orange-400 transition-colors bg-white/5 px-3 py-1.5 rounded-sm border border-white/5"
            >
              <Sun size={12} /> Summer
            </button>
            <button 
              onClick={onEliteClick}
              className="flex items-center gap-1.5 text-accent border border-accent/10 px-3 py-1.5 rounded-sm hover:bg-accent/20 transition-all font-black"
            >
              <Sparkles size={12} className="text-accent" /> Elite
            </button>
          </div>
        </div>

        {/* Center Section: Logo */}
        <div 
          className={`flex flex-col items-center cursor-pointer group justify-center transition-all duration-300 ${isSearchVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          onClick={onLogoClick}
        >
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className={`transition-all duration-300 ${isScrolled ? 'h-10' : 'h-16'} object-contain group-hover:scale-110`} />
          ) : (
            <>
              <span className="font-heading text-2xl md:text-3xl font-bold tracking-tighter leading-none group-hover:text-accent transition-colors text-white uppercase italic">CLOTH CAFE</span>
              <span className="text-[7px] tracking-[0.4em] font-light mt-1 uppercase text-accent/80">Premium Brewed Streetwear</span>
            </>
          )}
        </div>

        {/* Right Section: Icons & Search Overlay */}
        <div className="flex items-center justify-end gap-4 md:gap-6">
          <div className={`flex items-center gap-2 transition-all duration-300 ${isSearchVisible ? 'w-full max-w-md bg-zinc-900/50 border border-white/10 px-4 py-2 rounded-sm' : 'w-10'}`}>
            <button 
              onClick={() => setIsSearchVisible(!isSearchVisible)} 
              className={`hover:text-accent transition-all duration-200 ${isSearchVisible ? 'text-accent' : 'text-white'}`}
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            {isSearchVisible && (
              <input 
                autoFocus
                type="text"
                placeholder="SEARCH FOR DROPS..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-transparent border-none outline-none text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-white w-full placeholder:text-zinc-600"
              />
            )}
            {isSearchVisible && searchQuery && (
              <button onClick={() => onSearchChange('')} className="text-zinc-500 hover:text-white">
                <X size={14} />
              </button>
            )}
          </div>

          {!isSearchVisible && (
            <>
              <button 
                onClick={onProfileClick}
                className="hover:text-accent transition-all duration-200 hover:scale-110 text-white"
              >
                <User size={20} strokeWidth={1.5} />
              </button>
              <button onClick={onCartClick} className="relative group text-white">
                <ShoppingBag size={20} strokeWidth={1.5} className="group-hover:text-accent transition-all duration-200" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-black text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-fade-in">
                    {cartCount}
                  </span>
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8 text-3xl font-heading uppercase transition-transform duration-500 md:hidden ${
        isMenuOpen ? 'translate-y-0' : '-translate-y-full'
      }`}>
        {logoUrl && <img src={logoUrl} className="h-24 mb-6" alt="Logo" />}
        <button className="hover:text-accent text-white" onClick={() => { setIsMenuOpen(false); onLogoClick(); }}>Home</button>
        <button className="hover:text-blue-400 text-white" onClick={() => { setIsMenuOpen(false); onWinterClick(); }}>Winter Drops</button>
        <button className="hover:text-orange-400 text-white" onClick={() => { setIsMenuOpen(false); onSummerClick(); }}>Summer Drops</button>
        <button className="hover:text-accent text-accent" onClick={() => { setIsMenuOpen(false); onEliteClick(); }}>Elite Circle</button>
        <button className="hover:text-accent text-white" onClick={() => { setIsMenuOpen(false); onProfileClick(); }}>My Profile</button>
        <button 
          onClick={() => { setIsMenuOpen(false); onAdminClick(); }}
          className="text-white border-2 border-white/30 px-10 py-4 text-xl flex items-center gap-3 font-bold"
        >
          <ShieldCheck size={28} /> Admin
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
