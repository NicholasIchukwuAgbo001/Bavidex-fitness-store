import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Send, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to Bavidex Club! Watch your inbox for specialized training guides & premium arrival alerts.');
  };

  return (
    <footer className="bg-brand-dark text-gray-400 border-t border-zinc-800">
      
      {/* Newsletter Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <h3 className="font-heading font-extrabold text-xl text-white tracking-tight uppercase">
              Join the Bavidex Elite Club 🇳🇬
            </h3>
            <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
              Subscribe to trigger instant alerts on premium machine restocks, nationwide discounts, and custom gym construction tutorials.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="lg:col-span-5 flex gap-2 w-full max-w-md">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-brand-red text-xs px-4 py-3.5 rounded-xl text-gray-200 outline-none placeholder:text-zinc-600 transition-colors font-mono"
            />
            <button
              id="newsletter-sub-btn"
              type="submit"
              className="bg-brand-red text-white hover:bg-brand-crimson font-heading font-extrabold px-6 py-3.5 rounded-xl transition-all hover:scale-103 text-xs tracking-wider uppercase cursor-pointer"
            >
              Join Us
            </button>
          </form>
        </div>
      </div>

      {/* Main Grid links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Company Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center p-1 font-extrabold text-white text-md">
              B
            </div>
            <span className="font-heading font-extrabold text-lg text-white tracking-widest uppercase">
              Bavidex Fitness
            </span>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Nigeria's foremost luxury retailer of high-performance treadmills, stationary exercise bikes, robust power cage towers, adjustable dumbbells, and strength-conditioning systems. Engineered for durability.
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-zinc-900 hover:bg-brand-red text-zinc-400 hover:text-white rounded-xl transition-all cursor-pointer"
              title="Follow us on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-zinc-900 hover:bg-brand-red text-zinc-400 hover:text-white rounded-xl transition-all cursor-pointer"
              title="Like our page on Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            {/* Custom stylized TikTok icon representing the user's TikTok handle */}
            <a
              href="https://tiktok.com/@bavidex.fitness.store"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-zinc-900 hover:bg-brand-red text-zinc-400 hover:text-white rounded-xl transition-all cursor-pointer flex items-center justify-center font-mono font-bold text-xs"
              title="Observe Bavidex TikTok Reels"
            >
              🎵
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="font-heading font-extrabold text-white text-sm tracking-wider uppercase">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link to="/" className="hover:text-brand-red transition-colors block">Home Dashboard</Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-brand-red transition-colors block">Shop Catalog</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-brand-red transition-colors block">About Us</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-red transition-colors block">Contact Locations</Link>
            </li>
          </ul>
        </div>

        {/* Product categories */}
        <div className="space-y-4">
          <h4 className="font-heading font-extrabold text-white text-sm tracking-wider uppercase">
            Product lines
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link to="/shop?category=treadmills" className="hover:text-brand-red transition-colors block">Foldable Treadmills & Pads</Link>
            </li>
            <li>
              <Link to="/shop?category=bikes" className="hover:text-brand-red transition-colors block">Pro Spin & Exercise Bikes</Link>
            </li>
            <li>
              <Link to="/shop?category=dumbbells" className="hover:text-brand-red transition-colors block">Adjustable Dial Dumbbells</Link>
            </li>
            <li>
              <Link to="/shop?category=stations" className="hover:text-brand-red transition-colors block">Multi-Gym Power Cages</Link>
            </li>
            <li>
              <Link to="/shop?category=benches" className="hover:text-brand-red transition-colors block">Comfort Lifting Gym Benches</Link>
            </li>
          </ul>
        </div>

        {/* Support & Locations */}
        <div className="space-y-4">
          <h4 className="font-heading font-extrabold text-white text-sm tracking-wider uppercase">
            Contact Support
          </h4>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li className="flex gap-2.5 items-start">
              <MapPin className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
              <span>Lekki Peninsula, Lagos State, Nigeria</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-brand-red flex-shrink-0" />
              <a href="tel:+2348162956215" className="hover:text-white transition-colors">
                +234 816 295 6215
              </a>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-brand-red flex-shrink-0" />
              <a href="mailto:info@bavidexfitness.com" className="hover:text-white transition-colors">
                info@bavidexfitness.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Deep Copyright details */}
      <div className="bg-zinc-950 py-6 text-center text-xs text-zinc-600 border-t border-zinc-900 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>
            © {currentYear} Bavidex Fitness Store. All Rights Reserved. Abuja & Lagos, Nigeria.
          </span>
          <span className="text-[10px]">
            Designed to elite specifications • 2026 E-Commerce Edition
          </span>
        </div>
      </div>

    </footer>
  );
}
