
import React, { useState } from 'react';
import { AppTab } from '../types';
import logo from "../logo.png";

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabs = [
    { id: AppTab.ABOUT, label: 'About' },
    { id: AppTab.EVENTS, label: 'Events' },
    { id: AppTab.REGISTRATION, label: 'Registration' },
    { id: AppTab.FACULTY, label: 'Faculty' },
    { id: AppTab.DATES, label: 'Dates' },
    { id: AppTab.CONTACT, label: 'Contact Us' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-sm border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
        {/* 📱 Mobile: College Logo on Top */}
  <div className="flex justify-center md:hidden mb-2">
    <img
      src={logo}
      alt="College Logo"
      className="h-14 w-auto object-contain"
    />
  </div>
    {/* Left: W + EmpowHER */}
    <button 
      onClick={() => onTabChange(AppTab.ABOUT)}
      className="flex items-center gap-2 focus:outline-none"
    >
      <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
        W
      </div>
      <span className="font-serif text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-700">
        EmpowHER 2026
      </span>
    </button>

        {/* Center Logo (Desktop) / Right Logo (Mobile) */}
        <div className="flex-1 flex justify-end md:justify-center">
          <img
            src={logo}
            alt="College Logo"
            className="h-12 md:h-14 w-auto object-contain"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`text-sm font-medium transition-colors duration-200 px-3 py-2 rounded-md ${
                activeTab === tab.id
                  ? 'text-pink-600 bg-pink-50'
                  : 'text-slate-600 hover:text-pink-500 hover:bg-pink-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 📱 Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-slate-600 hover:text-pink-600 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass border-t border-pink-100 py-2 animate-in slide-in-from-top-4 duration-300">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                onTabChange(tab.id);
                setIsMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 text-base font-medium ${
                activeTab === tab.id
                  ? 'text-pink-600 bg-pink-50'
                  : 'text-slate-600 hover:text-pink-600 hover:bg-pink-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
