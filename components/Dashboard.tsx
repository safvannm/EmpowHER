
import React, { useState, useEffect } from 'react';
import { RegistrationFormData, FacultyNomination } from '../types';
import { EVENTS_DATA } from '../constants';
import { db } from '../services/firebase';
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';

const Dashboard: React.FC = () => {
  const [students, setStudents] = useState<RegistrationFormData[]>([]);
  const [faculties, setFaculties] = useState<FacultyNomination[]>([]);
  const [view, setView] = useState<'students' | 'faculty'>('students');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Real-time listener for Student Registrations
    const studentsQuery = query(collection(db, 'registrations'), orderBy('timestamp', 'desc'));
    const unsubscribeStudents = onSnapshot(studentsQuery, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RegistrationFormData));
      setStudents(data);
      if (view === 'students') setIsLoading(false);
    });

    // Real-time listener for Faculty Nominations
    const facultiesQuery = query(collection(db, 'nominations'), orderBy('timestamp', 'desc'));
    const unsubscribeFaculties = onSnapshot(facultiesQuery, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FacultyNomination));
      setFaculties(data);
      if (view === 'faculty') setIsLoading(false);
    });

    return () => {
      unsubscribeStudents();
      unsubscribeFaculties();
    };
  }, []);

  // Update loading state when switching views if data isn't there yet
  useEffect(() => {
    setIsLoading(false);
  }, [view]);

  const handleDelete = async (type: 'students' | 'faculty', id: string) => {
    if (confirm(`Are you sure you want to delete this ${type === 'students' ? 'registration' : 'nomination'}?`)) {
      try {
        const collectionName = type === 'students' ? 'registrations' : 'nominations';
        await deleteDoc(doc(db, collectionName, id));
      } catch (error) {
        console.error("Delete Error:", error);
        alert("Failed to delete entry.");
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-4xl font-bold text-slate-900">Live Admin Dashboard</h2>
          <p className="text-slate-500">Real-time management of EmpowHER 2026 data.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setView('students')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${view === 'students' ? 'bg-pink-600 text-white shadow-lg shadow-pink-100' : 'bg-white text-slate-600 border border-slate-200'}`}
          >
            Students ({students.length})
          </button>
          <button 
            onClick={() => setView('faculty')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${view === 'faculty' ? 'bg-pink-600 text-white shadow-lg shadow-pink-100' : 'bg-white text-slate-600 border border-slate-200'}`}
          >
            Faculty ({faculties.length})
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex items-center justify-center h-[400px]">
            <div className="w-10 h-10 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin"></div>
          </div>
        ) : view === 'students' ? (
          <div className="overflow-x-auto">
            {students.length === 0 ? (
              <div className="p-20 text-center space-y-4">
                <div className="text-6xl grayscale opacity-30">☁️</div>
                <p className="text-slate-400 font-medium">No registrations found in the cloud.</p>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Participant</th>
                    <th className="px-6 py-4">Details</th>
                    <th className="px-6 py-4">Event</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map(s => (
                    <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{s.fullName}</div>
                        <div className="text-xs text-slate-400">{s.rollNumber}</div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="text-slate-600">{s.department} • {s.year}</div>
                        <div className="text-xs text-slate-400">{s.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 bg-pink-50 text-pink-700 px-3 py-1 rounded-full text-xs font-bold">
                          {EVENTS_DATA.find(e => e.id === s.selectedEvent)?.icon} {EVENTS_DATA.find(e => e.id === s.selectedEvent)?.title}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-400">
                        {s.timestamp ? "Synced" : "Local-only"}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleDelete('students', s.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            {faculties.length === 0 ? (
              <div className="p-20 text-center space-y-4">
                <div className="text-6xl grayscale opacity-30">📚</div>
                <p className="text-slate-400 font-medium">No faculty nominations found.</p>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Faculty</th>
                    <th className="px-6 py-4">Achievements</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {faculties.map(f => (
                    <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 align-top">
                        <div className="font-bold text-slate-900">{f.fullName}</div>
                        <div className="text-xs text-slate-400">ID: {f.facultyId}</div>
                        <div className="text-xs font-bold text-pink-600 mt-1">{f.department}</div>
                      </td>
                      <td className="px-6 py-4 align-top">
                        <ul className="space-y-1">
                          {f.achievements?.map((ach, i) => (
                            <li key={i} className="text-xs text-slate-600 flex gap-2">
                              <span className="text-pink-400">•</span> {ach}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="px-6 py-4 align-top text-xs text-slate-500">
                        <div>{f.email}</div>
                        <div>{f.mobile}</div>
                      </td>
                      <td className="px-6 py-4 text-right align-top">
                        <button onClick={() => handleDelete('faculty', f.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
