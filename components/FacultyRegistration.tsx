
import React, { useState } from 'react';
import { supabase } from "../services/supabase";
import { storageService } from '../services/storageService';

const FacultyRegistration: React.FC = () => {
  const [personalDetails, setPersonalDetails] = useState({
    fullName: '',
    facultyId: '',
    department: '',
    mobile: '',
    email: ''
  });

  const departments = [
  "Biotechnology",
  "Chemistry",
  "Commerce",
  "Computer Science",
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
  "Library Science",
  "Mass Media",
  "Material Science",
  "Mathematics",
  "MBA",
  "MBA (THM)",
  "Microbiology",
  "Physics",
  "Psychology",
  "Social Work",
  "Statistics"
];

  const [otherDepartment, setOtherDepartment] = useState('');

  const [achievements, setAchievements] = useState(['', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPersonalDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleAchievementChange = (index: number, value: string) => {
    const newAchievements = [...achievements];
    newAchievements[index] = value;
    setAchievements(newAchievements);
  };

  const addAchievementField = () => setAchievements([...achievements, '']);

  const removeAchievementField = (index: number) => {
    if (achievements.length > 3) {
      setAchievements(achievements.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const filteredAchievements = achievements.filter(a => a.trim() !== '');

    try {
      // 1. Save to Local Storage first
      storageService.saveNomination({
        fullName: personalDetails.fullName,
        facultyId: personalDetails.facultyId,
        department: personalDetails.department,
        mobile: personalDetails.mobile,
        email: personalDetails.email,
        achievements: filteredAchievements
      });

      // 2. Attempt Supabase insertion
      const { error } = await supabase
        .from("faculty_nominations")
        .insert([
          {
            full_name: personalDetails.fullName,
            faculty_id: personalDetails.facultyId,
            department:
              personalDetails.department === "Other"
                ? otherDepartment
                : personalDetails.department,
            mobile: personalDetails.mobile,
            email: personalDetails.email,
            achievements: filteredAchievements
          }
        ]);

      if (error) {
        console.warn("Supabase Sync Failed (saved locally):", error.message);
      }

      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (err) {
      console.error("Nomination error:", err);
      setIsSubmitted(true); // Still show success since it's in localStorage
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-6 bg-white p-12 rounded-3xl shadow-xl border border-pink-50 animate-in zoom-in-95 duration-300">
        <div className="w-24 h-24 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-5xl mx-auto">🏆</div>
        <h2 className="text-3xl font-serif font-bold text-slate-900">Nomination Received!</h2>
        <p className="text-slate-600 leading-relaxed">
          Thank you, <span className="font-bold text-pink-600">Prof. {personalDetails.fullName}</span>. 
          Your "Achiever of the Year" nomination has been recorded successfully.
        </p>
        <div className="pt-4">
          <button onClick={() => setIsSubmitted(false)} className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all shadow-lg">
            Submit Another Nomination
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="font-serif text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-slate-900">
          Achiever of the Year
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto">Faculty Awards Program 2026 - Recognizing Excellence in the CUTN Community.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="bg-slate-900 px-8 py-6 text-white flex items-center justify-between">
          <h3 className="font-bold text-xl flex items-center gap-3">
            <span className="text-2xl">📝</span> Award Nomination Form
          </h3>
          <span className="text-[10px] bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest font-bold">2026 Awards</span>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-10">
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-pink-600 flex items-center gap-2">
              <span className="w-6 h-px bg-pink-200"></span>
              Identity Details
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500">Full Name</label>
                <input required type="text" name="fullName" value={personalDetails.fullName} onChange={handlePersonalChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-pink-500" placeholder="e.g. Dr. Sarah Jenkins" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500">Faculty ID</label>
                <input required type="text" name="facultyId" value={personalDetails.facultyId} onChange={handlePersonalChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-pink-500" placeholder="00000T" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500">Department</label>
                <select
                  required
                  name="department"
                  value={personalDetails.department}
                  onChange={handlePersonalChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-pink-500"
                >
                  <option value="">Select Department</option>

                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}

                  <option value="Other">Other</option>
                </select>
                {personalDetails.department === "Other" && (
                  <input
                    type="text"
                    required
                    value={otherDepartment}
                    onChange={(e) => setOtherDepartment(e.target.value)}
                    placeholder="Enter your department"
                    className="w-full mt-2 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-pink-500"
                  />
                )}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500">Mobile Number</label>
                <input required type="tel" name="mobile" value={personalDetails.mobile} onChange={handlePersonalChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-pink-500" placeholder="+91 00000 00000" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">Official Email</label>
              <input required type="email" name="email" value={personalDetails.email} onChange={handlePersonalChange} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 ring-pink-500" placeholder="sarah.j@cutn.ac.in" />
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-pink-600 flex items-center gap-2">
              <span className="w-6 h-px bg-pink-200"></span>
              Notable Achievements
            </h4>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex gap-2 group">
                  <div className="flex-grow">
                    <input 
                      type="text" 
                      placeholder={`Major Achievement #${index + 1}`} 
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-pink-500 outline-none transition-all" 
                      value={achievement} 
                      onChange={(e) => handleAchievementChange(index, e.target.value)} 
                    />
                  </div>
                  {achievements.length > 3 && (
                    <button 
                      type="button" 
                      onClick={() => removeAchievementField(index)} 
                      className="p-3 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button 
              type="button" 
              onClick={addAchievementField} 
              className="inline-flex items-center gap-2 text-pink-600 font-bold hover:text-pink-700 text-xs px-6 py-3 bg-pink-50 rounded-xl transition-all"
            >
              <span className="text-lg">+</span> Add Another Achievement
            </button>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full py-5 bg-pink-600 text-white rounded-2xl font-bold hover:bg-pink-700 transition-all transform hover:scale-[1.01] shadow-lg shadow-pink-100 disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Recording Nomination...
              </>
            ) : 'Submit Nomination for Review'}
          </button>
        </form>
      </div>
          <p className="text-slate-500 text-center">
            Proof of achievements to be sent to<br></br>
            <span className="text-pink-600 text-[20px] font-black">icc@cutn.ac.in</span>
        </p>
    </div>
  );
};

export default FacultyRegistration;
