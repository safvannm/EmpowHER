
import React from 'react';
import { COLLEGE_INFO } from '../constants';

const DatesSchedule: React.FC = () => {
  const timeline = [
    { date: "Feb 22, 2026", label: "Registration Opens", status: "Active" },
    { date: "Feb 26, 2026", label: "Registration Closes", status: "Upcoming" },
    { date: "Feb 27, 2026", label: "Orientation & Briefing", status: "Upcoming" },
    { date: "Mar 08, 2026", label: "Main Event Day", status: "D-Day" },
    { date: "Mar 09, 2026", label: "Awards Ceremony", status: "Upcoming" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-16">
      <div className="text-center">
        <h2 className="font-serif text-4xl font-bold mb-4">Event Timeline</h2>
        <p className="text-slate-600">Mark your calendars for the celebration of the year.</p>
      </div>

      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-pink-100 -translate-x-1/2 hidden md:block"></div>
        
        <div className="space-y-12">
          {timeline.map((item, i) => (
            <div key={i} className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2 flex justify-center md:justify-end px-4">
                <div className={`p-6 bg-white rounded-3xl shadow-sm border border-slate-100 w-full max-w-sm hover:border-pink-300 transition-all ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 inline-block ${
                    item.status === 'D-Day' ? 'bg-pink-600 text-white' : 
                    item.status === 'Active' ? 'bg-green-100 text-green-700' : 
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {item.status}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{item.label}</h3>
                  <p className="text-pink-600 font-medium">{item.date}</p>
                </div>
              </div>
              
              <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-white border-4 border-pink-500 rounded-full -translate-x-1/2 z-10 hidden md:block"></div>
              
              <div className="md:w-1/2"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-pink-50 p-8 rounded-3xl text-center space-y-4">
        <h4 className="font-bold text-pink-900 text-xl">Quick Info</h4>
        <div className="flex flex-wrap justify-center gap-8">
          <div>
            <p className="text-xs text-pink-600 uppercase font-bold mb-1">Date</p>
            <p className="text-slate-800">{COLLEGE_INFO.eventDate}</p>
          </div>
          <div>
            <p className="text-xs text-pink-600 uppercase font-bold mb-1">Time</p>
            <p className="text-slate-800">08:00 AM - 09:00 PM</p>
          </div>
          <div>
            <p className="text-xs text-pink-600 uppercase font-bold mb-1">Venue</p>
            <p className="text-slate-800">{COLLEGE_INFO.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatesSchedule;
