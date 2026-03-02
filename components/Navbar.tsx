
import React, { useState } from 'react';
import { AppTab } from '../types';
import logo from "../logo.png";
import logo2 from "../logo2.png";

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabs = [
    { id: AppTab.ABOUT, label: 'About' },
    { id: AppTab.EVENTS, label: 'Events' },
    { id: AppTab.GENERAL_GUIDELINES, label: 'General Guidelines' }, // ✅ ADD HERE
    { id: AppTab.REGISTRATION, label: 'Registration' },
    { id: AppTab.FACULTY, label: 'Faculty' },
    { id: AppTab.DATES, label: 'Dates' },
    { id: AppTab.CONTACT, label: 'Contact Us' },
  ];

  return (
  <nav className="sticky top-0 z-50 glass shadow-sm border-b border-pink-100">
    
    {/* 🔥 TOP: BIG UNIVERSITY LOGO */}
    <div className="w-full flex justify-center py-3 bg-white border-b border-pink-100">
      <img
        src={logo}
        alt="University Logo"
        className="h-16 md:h-20 w-auto object-contain"
      />
    </div>

    {/* 🔽 SECOND ROW: EmpowHER + Menu */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">

        {/* Left: W + EmpowHER */}
        <button 
          onClick={() => onTabChange(AppTab.ABOUT)}
          className="flex items-center gap-2 focus:outline-none"
        >
        <img
        src={logo2}
        alt="University Logo"
        className="h-8 md:h-8 w-auto object-contain"
      />
          <span className="font-serif text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-700">
            EmpowHER 2026
          </span>
        </button>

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

    {/* 📱 Mobile Menu */}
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
