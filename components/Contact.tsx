
import React from 'react';
import { COLLEGE_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center">
        <h2 className="font-serif text-4xl font-bold mb-4">Get in Touch</h2>
        <p className="text-slate-600">Have questions about participation or sponsorship? We're here to help.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">Contact Details</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-100 rounded-xl text-pink-600">📍</div>
                <div>
                  <p className="font-bold text-slate-800">Address</p>
                  <p className="text-slate-500 text-sm">{COLLEGE_INFO.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-100 rounded-xl text-pink-600">✉️</div>
                <div>
                  <p className="font-bold text-slate-800">Email</p>
                  <p className="text-slate-500 text-sm">{COLLEGE_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-100 rounded-xl text-pink-600">📞</div>
                <div>
                  <p className="font-bold text-slate-800">Phone</p>
                  <p className="text-slate-500 text-sm">{COLLEGE_INFO.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl text-white">
            <h3 className="text-xl font-bold mb-4">Helpful Links</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="hover:text-pink-400 cursor-pointer transition-colors">Frequently Asked Questions</li>
              <li className="hover:text-pink-400 cursor-pointer transition-colors">Volunteering Opportunities</li>
              <li className="hover:text-pink-400 cursor-pointer transition-colors">Previous Year's Winners</li>
              <li className="hover:text-pink-400 cursor-pointer transition-colors">Code of Conduct</li>
            </ul>
          </div>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Subject</label>
              <input 
                type="text" 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none"
                placeholder="How can we help?"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Message</label>
              <textarea 
                rows={5}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none resize-none"
                placeholder="Your detailed inquiry..."
              ></textarea>
            </div>
            <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
