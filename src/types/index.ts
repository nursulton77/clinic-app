export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'doctor' | 'cashier';
}

export interface Doctor {
  id: string;
  full_name: string;
  specialization: string;
  experience: number;
  phone: string;
  imageUrl?: string;
}

export interface Patient {
  id: string;
  full_name: string;
  date_of_birth: string;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  address: string;
}

export interface Appointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
}

export interface Prescription {
  id: string;
  appointment_id: string;
  patient_id: string;
  doctor_id: string;
  diagnosis: string;
  medicines: { name: string; dosage: string; duration: string }[];
  date: string;
}

export interface Payment {
  id: string;
  patient_id: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending';
  method: 'cash' | 'card' | 'transfer';
}
