
import React from 'react';
import { AppTab } from '../types';

interface AboutProps {
  onNavigate: (tab: AppTab) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-pink-100 rounded-full blur-3xl opacity-30 -z-10"></div>
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-500">
          Celebrate Her. <br />
          <span className="italic text-pink-600">EmpowHER 2026</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
          Join us at Central University of Tamil Nadu as we honor the spirit, resilience, 
          and creativity of women on this International Women's Day.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => onNavigate(AppTab.REGISTRATION)}
            className="px-8 py-3 bg-pink-600 text-white rounded-full font-semibold shadow-lg shadow-pink-200 hover:bg-pink-700 transition-all transform hover:-translate-y-1"
          >
            Register Now
          </button>
          <button 
            onClick={() => onNavigate(AppTab.EVENTS)}
            className="px-8 py-3 bg-white text-pink-600 border border-pink-200 rounded-full font-semibold shadow-sm hover:bg-pink-50 transition-all"
          >
            Explore Events
          </button>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "9 Competitions",
            desc: "Wherever your passion lies — culinary or intellectual — this is your stage.",
            icon: "🏆"
          },
          {
            title: "March 10, 2026",
            desc: "A full day of celebration, skills and recognition.",
            icon: "📅"
          },
          {
            title: "Campus Venue",
            desc: "The entire institute transforms into a hub of inspiration.",
            icon: "🏛️"
          }
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold mb-2 text-slate-800">{item.title}</h3>
            <p className="text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Philosophy Section */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img 
            src="https://img.freepik.com/free-vector/womens-day-background-creative-style_1017-23892.jpg" 
            alt="Women Empowerment" 
            className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <div className="md:w-1/2 space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
            Nurturing Leadership & <br />
            Unleashing Potential
          </h2>
          <p className="text-slate-300 text-lg">
            Women's Day 2026 at our university is not just an event; it's a movement to recognize 
            the untapped potential within our student community. Through these 9 diverse 
            competitions, we aim to provide a platform for expression, innovation, and unity.
          </p>
          <ul className="space-y-4">
            {["Inclusive participation", "Skill development focus", "Expert jury panel"].map((li, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center text-xs">✓</div>
                <span>{li}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
