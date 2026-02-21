
import { RegistrationFormData, FacultyNomination } from '../types';

const STORAGE_KEYS = {
  STUDENTS: 'empowher_student_registrations',
  FACULTY: 'empowher_faculty_nominations'
};

export const storageService = {
  // Student Registrations
  saveRegistration: (data: Omit<RegistrationFormData, 'id' | 'timestamp'>) => {
    const registrations = storageService.getRegistrations();
    const newEntry: RegistrationFormData = {
      ...data,
      id: crypto.randomUUID(),
      timestamp: new Date().toLocaleString()
    };
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify([newEntry, ...registrations]));
    return newEntry;
  },

  getRegistrations: (): RegistrationFormData[] => {
    const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
    return data ? JSON.parse(data) : [];
  },

  deleteRegistration: (id: string) => {
    const registrations = storageService.getRegistrations();
    const filtered = registrations.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(filtered));
  },

  // Faculty Nominations
  saveNomination: (data: Omit<FacultyNomination, 'id' | 'timestamp'>) => {
    const nominations = storageService.getNominations();
    const newEntry: FacultyNomination = {
      ...data,
      id: crypto.randomUUID(),
      timestamp: new Date().toLocaleString()
    };
    localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify([newEntry, ...nominations]));
    return newEntry;
  },

  getNominations: (): FacultyNomination[] => {
    const data = localStorage.getItem(STORAGE_KEYS.FACULTY);
    return data ? JSON.parse(data) : [];
  },

  deleteNomination: (id: string) => {
    const nominations = storageService.getNominations();
    const filtered = nominations.filter(n => n.id !== id);
    localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify(filtered));
  }
};
