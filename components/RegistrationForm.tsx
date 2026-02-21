
import React, { useState } from 'react';
import { EVENTS_DATA } from '../constants';
import { getCreativeIdea } from '../services/geminiService';
import { supabase } from "../services/supabase";

interface GroupMember {
  name: string;
  department: string;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    rollNumber: '',
    email: '',
    department: '',
    year: '1st Year',
    selectedEvents: [] as string[],
    phoneNumber: '',
    aiPrompt: ''
  });

  const [groupMembers, setGroupMembers] = useState<GroupMember[]>([]);
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggleEvent = (eventId: string) => {
    setFormData(prev => {
      const isSelected = prev.selectedEvents.includes(eventId);
      let newSelectedEvents: string[];
      if (isSelected) {
        newSelectedEvents = prev.selectedEvents.filter(id => id !== eventId);
      } else {
        newSelectedEvents = [...prev.selectedEvents, eventId];
      }
      return { ...prev, selectedEvents: newSelectedEvents };
    });
  };

  const addMember = () => {
    if (groupMembers.length < 5) {
      setGroupMembers([...groupMembers, { name: '', department: '' }]);
    }
  };

  const removeMember = (index: number) => {
    setGroupMembers(groupMembers.filter((_, i) => i !== index));
  };

  const handleMemberChange = (index: number, field: keyof GroupMember, value: string) => {
    const updated = [...groupMembers];
    updated[index][field] = value;
    setGroupMembers(updated);
  };

  const handleGetAIIdea = async () => {
    if (formData.selectedEvents.length === 0) {
      alert("Please select at least one event first!");
      return;
    }

    setIsGenerating(true);

    const ideas = await getCreativeIdea(
      formData.selectedEvents.join(", "),
      formData.aiPrompt || "empowerment and innovation"
    );

    setAiResponse(ideas);
    setIsGenerating(false);
  };


  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (formData.selectedEvents.length === 0) {
    alert("Please select at least one event.");
    return;
  }

  setIsSubmitting(true);

  try {
    const { error } = await supabase
      .from("registrations")
      .insert([
        {
          full_name: formData.fullName,
          roll_number: formData.rollNumber,
          email: formData.email,
          phone: formData.phoneNumber,
          department: formData.department,
          year: formData.year,

          // ✅ refined table fields
          selected_events: formData.selectedEvents,
          group_members: groupMembers,
        }
      ]);

    if (error) throw error;

    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

  } catch (err) {
    console.error("Submission error:", err);
    alert("Error saving registration.");
  } finally {
    setIsSubmitting(false);
  }
};

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-6 bg-white p-12 rounded-3xl shadow-xl animate-in zoom-in-95 duration-300">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mx-auto">
          ✨
        </div>
        <h2 className="text-3xl font-serif font-bold text-slate-900">Registration Confirmed!</h2>
        <p className="text-slate-600 leading-relaxed">
          Thank you, <span className="font-bold text-pink-600">{formData.fullName}</span>. 
          Your entry has been secured. We can't wait to see you at EmpowHER 2026!
        </p>
        <div className="pt-4">
          <button 
            onClick={() => {
              setFormData({
                fullName: '',
                rollNumber: '',
                email: '',
                department: '',
                year: '1st Year',
                selectedEvents: [],
                phoneNumber: '',
                aiPrompt: ''
              });
              setGroupMembers([]);
              setAiResponse('');
              setIsSubmitted(false);
            }}
            className="px-10 py-4 bg-pink-600 text-white rounded-full font-bold hover:bg-pink-700 transition-all shadow-lg shadow-pink-100"
          >
            Register for More Events
          </button>
        </div>
      </div>
    );
  }

  const isGroupDanceSelected = formData.selectedEvents.includes('group-dance');

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8">
      <div className="md:col-span-2 space-y-6">
        <div className="space-y-4">
          <h2 className="font-serif text-4xl font-bold leading-tight">Join the <br/><span className="text-pink-600">Celebration</span></h2>
          <p className="text-slate-500">
            Select your events and fill in your details. Your registration is instantly saved to your device.
          </p>
        </div>
        
        <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4 sticky top-24 border border-white/10">
          <h3 className="font-bold flex items-center gap-2">
            <span className="text-xl">✨</span> AI Theme Assistant
          </h3>
          <p className="text-xs text-slate-400">
            Tell us your vibe (e.g. "Space", "Classic") and we'll suggest themes for your performance!
          </p>
          <div className="space-y-3">
            <input 
              type="text" 
              name="aiPrompt"
              placeholder="Vibe or focus area..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm focus:ring-2 ring-pink-500 placeholder-slate-500 outline-none"
              value={formData.aiPrompt}
              onChange={handleInputChange}
            />
            <button 
              type="button"
              disabled={isGenerating}
              onClick={handleGetAIIdea}
              className="w-full py-3 bg-pink-600 hover:bg-pink-700 rounded-xl text-sm font-bold transition-all disabled:opacity-50"
            >
              {isGenerating ? 'Generating...' : 'Get Inspiration'}
            </button>
            {aiResponse && (
              <div className="p-4 bg-white/5 rounded-xl text-xs leading-relaxed animate-in fade-in italic text-pink-200">
                {aiResponse}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="md:col-span-3 bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center font-bold text-sm">1</div>
              <h3 className="text-lg font-bold text-slate-800">Your Information</h3>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Full Name</label>
                <input required type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Roll Number</label>
                <input required type="text" name="rollNumber" value={formData.rollNumber} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none" placeholder="22-CUTN-01" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none" placeholder="jane@cutn.ac.in" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Phone</label>
                <input required type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none" placeholder="+91 00000 00000" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Department</label>
                <select required name="department" value={formData.department} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none">
                  <option value="">Select Dept</option>
                  <option value="CSE">Computer Science</option>
                  <option value="ECE">Electronics</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                  <option value="Social Work">Social Work</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Year</label>
                <select required name="year" value={formData.year} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none">
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>PG</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center font-bold text-sm">2</div>
                <h3 className="text-lg font-bold text-slate-800">Select Events</h3>
              </div>
              <span className="text-[10px] font-bold text-pink-600 bg-pink-50 px-2 py-1 rounded-full">
                {formData.selectedEvents.length} Selected
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {EVENTS_DATA.map(event => {
                const isSelected = formData.selectedEvents.includes(event.id);
                return (
                  <label 
                    key={event.id}
                    className={`
                      relative flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200
                      ${isSelected 
                        ? 'border-pink-500 bg-pink-50 shadow-sm' 
                        : 'border-slate-100 bg-slate-50 hover:border-pink-200 hover:bg-white'}
                    `}
                  >
                    <input 
                      type="checkbox"
                      className="sr-only"
                      checked={isSelected}
                      onChange={() => handleToggleEvent(event.id)}
                    />
                    <div className="flex items-center gap-3 w-full">
                      <div className="text-2xl">{event.icon}</div>
                      <div className="flex-grow">
                        <p className={`font-bold text-xs ${isSelected ? 'text-pink-700' : 'text-slate-700'}`}>
                          {event.title}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 bg-pink-600 rounded-full flex items-center justify-center text-white text-[10px]">
                          ✓
                        </div>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {isGroupDanceSelected && (
            <div className="space-y-4 animate-in slide-in-from-top-4 duration-300 bg-pink-50/50 p-6 rounded-3xl border border-pink-100">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-pink-700 flex items-center gap-2 uppercase tracking-wider">
                  👯‍♀️ Group Members
                </h3>
                <span className="text-[10px] font-bold text-pink-400">
                  Max 5 Additional
                </span>
              </div>
              
              <div className="space-y-3">
                {groupMembers.map((member, index) => (
                  <div key={index} className="grid grid-cols-2 gap-2 relative bg-white p-3 rounded-xl border border-pink-100 shadow-sm">
                    <button 
                      type="button" 
                      onClick={() => removeMember(index)}
                      className="absolute -top-2 -right-2 bg-white text-slate-400 hover:text-red-500 w-6 h-6 rounded-full border border-slate-100 flex items-center justify-center shadow-sm"
                    >
                      ×
                    </button>
                    <input required type="text" value={member.name} onChange={(e) => handleMemberChange(index, 'name', e.target.value)} className="p-2 bg-slate-50 rounded-lg text-xs outline-none border border-transparent focus:border-pink-200" placeholder="Name" />
                    <input required type="text" value={member.department} onChange={(e) => handleMemberChange(index, 'department', e.target.value)} className="p-2 bg-slate-50 rounded-lg text-xs outline-none border border-transparent focus:border-pink-200" placeholder="Dept" />
                  </div>
                ))}

                {groupMembers.length < 5 && (
                  <button type="button" onClick={addMember} className="w-full py-2 border-2 border-dashed border-pink-200 text-pink-600 rounded-xl font-bold text-xs hover:bg-white transition-colors">
                    + Add Team Member
                  </button>
                )}
              </div>
            </div>
          )}

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-pink-600 text-white rounded-2xl font-bold shadow-xl shadow-pink-100 hover:bg-pink-700 transition-all transform hover:scale-[1.01] disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Saving Details...
              </>
            ) : 'Complete My Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
