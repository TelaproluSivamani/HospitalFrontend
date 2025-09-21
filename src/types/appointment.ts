export interface Appointment {
  id: string;
  patientName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  date: string;
  time: string;
  symptoms: string;
  type: 'In-Person' | 'Virtual';
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  doctor?: string;
  notes?: string;
}

export interface PatientRecord {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  phone: string;
  address: string;
  emergencyContact: string;
  medicalHistory: string[];
  allergies: string[];
  lastVisit?: string;
}