
import React, { useState } from 'react';
import { EVENTS_DATA, EVENTS_DATA_LIVE } from '../constants';
import { getCreativeIdea } from '../services/geminiService';
import { supabase } from "../services/supabase";

interface GroupMember {
  name: string;
  department: string;
}

const departments = [
  "Biotechnology",
  "Chemistry",
  "Commerce",
  "CSE",
  "Economics",
  "Education",
  "English",
  "Epidemiology",
  "Geography",
  "Geology",
  "Hindi",
  "History",
  "Horticulture",
  "Law",
  "Library science",
  "Mass media",
  "Material science",
  "Mathematics",
  "MBA",
  "MBA(THM)",
  "Microbiology",
  "Physics",
  "Psychology",
  "Social work",
  "Statistics"
];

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

  const [danceMembers, setDanceMembers] = useState<GroupMember[]>([]);
  const [singingMembers, setSingingMembers] = useState<GroupMember[]>([]);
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

  const [otherDepartment, setOtherDepartment] = useState('');

  const addDanceMember = () => {
    if (danceMembers.length < 5) {
      setDanceMembers([...danceMembers, { name: '', department: '' }]);
    }
  };

  const addSingingMember = () => {
    if (singingMembers.length < 3) {
      setSingingMembers([...singingMembers, { name: '', department: '' }]);
    }
  };

  const removeDanceMember = (index: number) => {
    setDanceMembers(danceMembers.filter((_, i) => i !== index));
  };

  const removeSingingMember = (index: number) => {
    setSingingMembers(singingMembers.filter((_, i) => i !== index));
  };

  const handleDanceMemberChange = (index: number, field: keyof GroupMember, value: string) => {
    const updated = [...danceMembers];
    updated[index][field] = value;
    setDanceMembers(updated);
  };

  const handleSingingMemberChange = (index: number, field: keyof GroupMember, value: string) => {
    const updated = [...singingMembers];
    updated[index][field] = value;
    setSingingMembers(updated);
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
        department:
          formData.department === "Other"
            ? otherDepartment
            : formData.department,
        year: formData.year,

        selected_events: formData.selectedEvents,

        group_members: danceMembers,
        singing_members: singingMembers, // ✅ NEW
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
  const isGroupSingingSelected = formData.selectedEvents.includes('group-singing');

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8">
      <div className="md:col-span-2 space-y-6">
        <div className="space-y-4">
          <h2 className="font-serif text-4xl font-bold leading-tight">Join the <br/><span className="text-pink-600">Celebration</span></h2>
          <p className="text-slate-500">
            Select the events you love and fill in your information.<br></br>
            Secure your spot at EmpowHER 2026 in just a few clicks.
          </p>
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
                <input required type="text" name="rollNumber" value={formData.rollNumber} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none" placeholder="P201234" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none" placeholder="jane@cutn.ac.in" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Phone</label>
                <input required pattern="\d{10}" type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none" placeholder="90000 00000" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2"> 
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                  Department
                </label>
                <select
                  required
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none"
                >
                  <option value="">Select Dept</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept === "CSE"
                        ? "Computer Science"
                        
                        : dept
                      }
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
                {formData.department === "Other" && (
                <input
                  type="text"
                  required
                  value={otherDepartment}
                  onChange={(e) => setOtherDepartment(e.target.value)}
                  placeholder="Enter your department"
                  className="w-full mt-2 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none"
                />
              )}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Year</label>
                <select required name="year" value={formData.year} onChange={handleInputChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none">
                  <option>UG 1st Year</option>
                  <option>UG 2nd Year</option>
                  <option>UG 3rd Year</option>
                  <option>UG 4th Year</option>
                  <option>PG 1st Year</option>
                  <option>PG 2nd Year</option>
                  <option>PHD</option>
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
              {EVENTS_DATA_LIVE.map(event => {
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
            <div className="space-y-4 bg-pink-50 p-6 rounded-3xl border border-pink-100">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-pink-700 uppercase">
                  💃 Dance Group Members
                </h3>
                <span className="text-[10px] font-bold text-pink-400">
                  Max 5 Additional
                </span>
              </div>

              {danceMembers.map((member, index) => (
                <div key={index} className="grid grid-cols-2 gap-2 relative bg-white p-3 rounded-xl">
                  <button
                    type="button"
                    onClick={() => removeDanceMember(index)}
                    className="absolute -top-2 -right-2 bg-white text-red-500 w-6 h-6 rounded-full"
                  >
                    ×
                  </button>

                  <input
                    type="text"
                    value={member.name}
                    onChange={(e) =>
                      handleDanceMemberChange(index, 'name', e.target.value)
                    }
                    className="p-2 bg-slate-50 rounded-lg text-xs"
                    placeholder="Name"
                  />

                  <input
                    
                    type="text"
                    value={member.department}
                    onChange={(e) =>
                      handleDanceMemberChange(index, 'department', e.target.value)
                    }
                    className="p-2 bg-slate-50 rounded-lg text-xs"
                    placeholder="Dept"
                  />
                </div>
              ))}

              {danceMembers.length < 5 && (
                <button
                  type="button"
                  onClick={addDanceMember}
                  className="w-full py-2 border-2 border-dashed border-pink-200 text-pink-600 rounded-xl text-xs"
                >
                  + Add Dance Member
                </button>
              )}
            </div>
          )}

          {isGroupSingingSelected && (
            <div className="space-y-4 bg-purple-50 p-6 rounded-3xl border border-purple-100">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-purple-700 uppercase">
                  🎵 Singing Group Members
                </h3>
                <span className="text-[10px] font-bold text-purple-400">
                  Max 3 Additional
                </span>
              </div>

              {singingMembers.map((member, index) => (
                <div key={index} className="grid grid-cols-2 gap-2 relative bg-white p-3 rounded-xl">
                  <button
                    type="button"
                    onClick={() => removeSingingMember(index)}
                    className="absolute -top-2 -right-2 bg-white text-red-500 w-6 h-6 rounded-full"
                  >
                    ×
                  </button>

                  <input
                    
                    type="text"
                    value={member.name}
                    onChange={(e) =>
                      handleSingingMemberChange(index, 'name', e.target.value)
                    }
                    className="p-2 bg-slate-50 rounded-lg text-xs"
                    placeholder="Name"
                  />

                  <input
                    
                    type="text"
                    value={member.department}
                    onChange={(e) =>
                      handleSingingMemberChange(index, 'department', e.target.value)
                    }
                    className="p-2 bg-slate-50 rounded-lg text-xs"
                    placeholder="Dept"
                  />
                </div>
              ))}

              {singingMembers.length < 3 && (
                <button
                  type="button"
                  onClick={addSingingMember}
                  className="w-full py-2 border-2 border-dashed border-purple-200 text-purple-600 rounded-xl text-xs"
                >
                  + Add Singing Member
                </button>
              )}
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
