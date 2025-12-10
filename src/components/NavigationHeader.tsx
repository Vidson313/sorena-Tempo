import React from 'react';
import { Search } from 'lucide-react';

interface NavigationHeaderProps {
  onSignUpClick?: () => void;
  onSearchClick?: () => void;
}

/**
 * NavigationHeader Component
 * 
 * A responsive navigation header with RTL support (Persian/Arabic).
 * Features:
 * - Logo and branding
 * - Navigation menu items
 * - Search functionality
 * - Sign up/Login button
 */
export function NavigationHeader({ onSignUpClick, onSearchClick }: NavigationHeaderProps) {
  const menuItems = [
    { label: 'تماس باما', href: '#contact' },
    { label: 'درباره ما', href: '#about' },
    { label: 'خدمات', href: '#services' },
    { label: 'محصولات', href: '#products', isBold: true },
    { label: 'صفحه اصلی', href: '#home', isMedium: true },
  ];

  return (
    <header className="w-full">
      {/* Main Navigation Container */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 max-w-7xl mx-auto">
        
        {/* Left Section: Logo and Brand */}
        <div className="flex items-center gap-4">
          {/* Logo Image */}
          <div className="w-14 h-14 flex-shrink-0">
            <img
              src="https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_36aCeR3NGQVtDZODa63Ry6Gi2gk-1765356646085-node-58%3A10333-1765356642314.png"
              alt="Sornant Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Brand Name */}
          <h1 className="text-white text-3xl font-bold font-kalameh">سورنانت</h1>
        </div>

        {/* Center Section: Navigation Menu */}
        <div className="flex items-center gap-12">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-white text-base font-kalameh transition-colors hover:text-gray-300 ${
                item.isBold ? 'font-bold' : item.isMedium ? 'font-medium' : 'font-normal'
              }`}
              aria-label={item.label}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Section: Search and Sign Up */}
        <div className="flex items-center gap-4">
          {/* Search Icon Button */}
          <button
            onClick={onSearchClick}
            className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Search"
          >
            <Search size={24} strokeWidth={1.5} />
          </button>

          {/* Sign Up / Login Button */}
          <button
            onClick={onSignUpClick}
            className="px-6 py-2.5 bg-gradient-to-b from-gray-700 to-black rounded-xl border border-gray-400 text-white text-base font-kalameh font-semibold hover:from-gray-600 hover:to-gray-900 transition-all"
            aria-label="Sign up or login"
          >
            ثبت نام | ورود
          </button>
        </div>
      </nav>
    </header>
  );
}

export default NavigationHeader;
