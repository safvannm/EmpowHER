
export enum AppTab {
  ABOUT = 'about',
  EVENTS = 'events',
  REGISTRATION = 'registration',
  FACULTY = 'faculty',
  DATES = 'dates',
  CONTACT = 'contact',
  GENERAL_GUIDELINES = 'general-guidelines'
}

export interface CompetitionEvent {
  id: string;
  title: string;
  description: string;
  icon: string;
  rules: string[];
  venue: string;
  time: string;
  date: string;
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
