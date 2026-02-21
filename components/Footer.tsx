
import React from 'react';
import { COLLEGE_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <span className="font-serif text-2xl font-bold text-pink-600">EmpowHER 2026</span>
          <p className="text-slate-500 text-sm mt-2">{COLLEGE_INFO.name}</p>
        </div>
        
        <div className="flex gap-6 text-slate-400 text-sm">
          <a href="#" className="hover:text-pink-600">Privacy Policy</a>
          <a href="#" className="hover:text-pink-600">Event Guidelines</a>
          <a href="#" className="hover:text-pink-600">Grievance Redressal</a>
        </div>
        
        <p className="text-slate-400 text-xs">
          Developed By : Safvan, Razi, Pranav, Lahan
        </p>
        <p className="text-slate-400 text-xs">
          © 2026 {COLLEGE_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
