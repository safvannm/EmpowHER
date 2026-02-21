
export enum AppTab {
  ABOUT = 'about',
  EVENTS = 'events',
  REGISTRATION = 'registration',
  FACULTY = 'faculty',
  DATES = 'dates',
  CONTACT = 'contact'
}

export interface CompetitionEvent {
  id: string;
  title: string;
  description: string;
  icon: string;
  rules: string[];
  venue: string;
  time: string;
  coordinator: string;
}

export interface RegistrationFormData {
  id: string;
  timestamp: string;
  fullName: string;
  rollNumber: string;
  email: string;
  department: string;
  year: string;
  selectedEvent: string;
  phoneNumber: string;
}

export interface FacultyNomination {
  id: string;
  timestamp: string;
  fullName: string;
  facultyId: string;
  department: string;
  mobile: string;
  email: string;
  achievements: string[];
}
