import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, Search, Menu, X, PhoneCall, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenAdvisor: () => void;
}

export default function Header({ onOpenCart, onOpenAdvisor }: HeaderProps) {
  const { cartCount, wishlist } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Banner announcing Premium Delivery across Nigeria */}
      <div className="bg-brand-dark text-white text-[11px] font-mono py-2 text-center border-b border-zinc-800 tracking-wider">
        🚀 NATIONWIDE DELIVERY IN NIGERIA • PREMIUM GUANRANTEED WARRANTY • NEED HELP? CALL <a href="tel:+2348162956215" className="hover:text-brand-red underline font-bold">+234 816 295 6215</a>
      </div>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 text-gray-900 shadow-md backdrop-blur-md py-3.5 border-b border-gray-100'
            : 'bg-white text-gray-900 py-5 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Logo & Gym Icon */}
          <Link to="/" className="flex items-center gap-2.5 group">
            {/* Red & Black stylized customized SVG representation of Bavidex Fitness Store logo */}
            <div className="w-10 h-10 bg-brand-dark group-hover:bg-brand-red rounded-lg flex items-center justify-center p-1.5 transition-colors duration-300 shadow-md">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-white" xmlns="http://www.w3.org/2000/svg">
                {/* Barbell barbell middle shaft */}
                <rect x="15" y="46" width="70" height="8" rx="2" fill="#D90429" />
                {/* Dumbbell left plates */}
                <rect x="25" y="30" width="8" height="40" rx="3" />
                <rect x="15" y="20" width="8" height="60" rx="3" />
                {/* Dumbbell right plates */}
                <rect x="67" y="30" width="8" height="40" rx="3" />
                <rect x="77" y="20" width="8" height="60" rx="3" />
                {/* Gym body silhouette accent */}
                <path d="M 50,22 C 55,22 58,26 58,30 C 58,34 55,38 50,38 C 45,38 42,34 42,30 C 42,26 45,22 50,22 Z" />
                <path d="M 33,52 C 33,48 42,43 50,43 C 58,43 67,48 67,52 L 67,70 C 67,70 33,70 33,70 Z" fill="#D90429" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg sm:text-xl md:text-2xl leading-none uppercase tracking-tight text-brand-dark group-hover:text-brand-red transition-colors">
                Bavidex
              </span>
              <span className="text-[9px] font-mono tracking-[4px] uppercase text-brand-red font-bold">
                Fitness Store
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-heading font-semibold text-sm">
            <Link
              to="/"
              className={`transition-colors py-2 relative ${
                isActive('/') ? 'text-brand-red' : 'text-gray-700 hover:text-brand-red'
              }`}
            >
              Home
              {isActive('/') && (
                <motion.div layoutId="header-active-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-red rounded-full" />
              )}
            </Link>
            <Link
              to="/shop"
              className={`transition-colors py-2 relative ${
                isActive('/shop') ? 'text-brand-red' : 'text-gray-700 hover:text-brand-red'
              }`}
            >
              Shop Catalog
              {isActive('/shop') && (
                <motion.div layoutId="header-active-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-red rounded-full" />
              )}
            </Link>
            <Link
              to="/about"
              className={`transition-colors py-2 relative ${
                isActive('/about') ? 'text-brand-red' : 'text-gray-700 hover:text-brand-red'
              }`}
            >
              About Us
              {isActive('/about') && (
                <motion.div layoutId="header-active-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-red rounded-full" />
              )}
            </Link>
            <Link
              to="/contact"
              className={`transition-colors py-2 relative ${
                isActive('/contact') ? 'text-brand-red' : 'text-gray-700 hover:text-brand-red'
              }`}
            >
              Contact Us
              {isActive('/contact') && (
                <motion.div layoutId="header-active-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-red rounded-full" />
              )}
            </Link>
          </nav>

          {/* Search Box & Controls */}
          <div className="flex items-center gap-2 sm:gap-4 flex-1 lg:flex-initial justify-end">
            
            {/* Desktop Search Bar */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative w-48 lg:w-60">
              <input
                type="text"
                placeholder="Search premium gear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white text-xs pl-8 pr-3 py-2 rounded-lg outline-none text-gray-800 transition-all placeholder:text-gray-400 font-mono"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3" />
            </form>

            {/* Wishlist Link button with active counter */}
            <Link
              to="/shop?filter=wishlist"
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-700 hover:text-brand-red transition-all relative hidden sm:block"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-dark text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full font-mono scale-90">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Trigger button with badge */}
            <button
              id="open-cart-btn"
              onClick={onOpenCart}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-900 hover:text-brand-red transition-all relative flex items-center justify-center cursor-pointer"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-brand-dark group-hover:text-brand-red" />
              {cartCount > 0 ? (
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full font-mono">
                  {cartCount}
                </span>
              ) : null}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 lg:hidden hover:bg-gray-100 rounded-lg text-gray-700 hover:text-brand-dark transition-all cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-brand-red" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu Container */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col font-heading font-bold text-base">
                
                {/* Search Bar for Mobile */}
                <form onSubmit={handleSearchSubmit} className="flex items-center relative w-full mb-2">
                  <input
                    type="text"
                    placeholder="Search gym gear..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 pl-9 pr-3 py-2.5 rounded-xl outline-none text-sm placeholder:text-gray-400"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5" />
                </form>

                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-1.5 transition-colors ${
                    isActive('/') ? 'text-brand-red' : 'text-gray-800'
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-1.5 transition-colors ${
                    isActive('/shop') ? 'text-brand-red' : 'text-gray-800'
                  }`}
                >
                  Shop Catalog
                </Link>
                <Link
                  to="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-1.5 transition-colors ${
                    isActive('/about') ? 'text-brand-red' : 'text-gray-800'
                  }`}
                >
                  About Us
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-1.5 transition-colors ${
                    isActive('/contact') ? 'text-brand-red' : 'text-gray-800'
                  }`}
                >
                  Contact Us
                </Link>

                <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
                  <a
                    href="tel:+2348162956215"
                    className="w-full border border-gray-200 text-gray-700 font-heading font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-all text-sm"
                  >
                    <PhoneCall className="w-4 h-4 text-gray-400" /> Call Sales +234 816 295 6215
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
