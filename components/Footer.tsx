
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
        
        <p className="text-slate-400 text-xs text-center">
          <span>Developed By :</span><br />

          <span className="font-semibold text-pink-600">
            Mohammed Safvan N M
          </span><br />

          <span className="font-semibold text-pink-600">
            Mohammed Razi K
          </span><br />

          <span className="font-semibold text-pink-600">
            P M Pranav
          </span><br />

          <span className="font-semibold text-pink-600">
            Mohammed Lahan
          </span><br />

          <span className="text-slate-500">
            (1st Year MSc Department of Computer Science, CUTN)
          </span>
        </p>
        <p className="text-slate-400 text-xs">
          © 2026 {COLLEGE_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
