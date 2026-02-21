
import React, { useState } from 'react';
import { EVENTS_DATA } from '../constants';
import { CompetitionEvent, AppTab } from '../types';

interface EventsListProps {
  onNavigate: (tab: AppTab) => void;
}

const EventsList: React.FC<EventsListProps> = ({ onNavigate }) => {
  const [selectedEvent, setSelectedEvent] = useState<CompetitionEvent | null>(null);

  return (
    <div className="space-y-12">
      <div>
        <button
          onClick={() => onNavigate(AppTab.ABOUT)}
          className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-medium"
        >
          ← Home
        </button>
      </div>
      <div className="text-center">
        <h2 className="font-serif text-4xl font-bold mb-4">Competitions</h2>
        <p className="text-slate-600">Choose your arena and shine.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {EVENTS_DATA.map((event) => (
          <div 
            key={event.id}
            className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
            onClick={() => setSelectedEvent(event)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-4xl group-hover:scale-110 transition-transform">{event.icon}</div>
              <span className="text-xs font-bold uppercase tracking-widest text-pink-500 bg-pink-50 px-3 py-1 rounded-full">
                Open
              </span>
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-pink-600 transition-colors">{event.title}</h3>
            <p className="text-slate-500 text-sm line-clamp-2 mb-4">{event.description}</p>
            <div className="flex items-center text-slate-400 text-xs gap-4">
              <span className="flex items-center gap-1">📍 {event.venue}</span>
              <span className="flex items-center gap-1">🕒 {event.time.split('-')[0]}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          ></div>
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl">{selectedEvent.icon}</div>
                <div>
                  <h3 className="text-3xl font-serif font-bold">{selectedEvent.title}</h3>
                  <p className="text-pink-600 font-medium">Competition Details</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="bg-pink-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-pink-700 uppercase mb-1">Venue</p>
                    <p className="text-slate-800">{selectedEvent.venue}</p>
                  </div>
                  <div className="bg-pink-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-pink-700 uppercase mb-1">Time Slot</p>
                    <p className="text-slate-800">{selectedEvent.time}</p>
                  </div>
                  <div className="bg-pink-50 p-4 rounded-xl">
                    <p className="text-xs font-bold text-pink-700 uppercase mb-1">Coordinator</p>
                    <p className="text-slate-800">{selectedEvent.coordinator}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-sm">!</span>
                    Rules & Regulations
                  </h4>
                  <ul className="space-y-3">
                    {selectedEvent.rules.map((rule, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex gap-2">
                        <span className="text-pink-500">•</span>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button 
                onClick={() => {
                  setSelectedEvent(null);
                  onNavigate(AppTab.REGISTRATION);
                }}
                className="w-full py-4 bg-pink-600 text-white rounded-xl font-bold hover:bg-pink-700 transition-colors"
              >
                Register for this Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventsList;
