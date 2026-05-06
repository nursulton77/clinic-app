import type { Appointment } from '../types';

export const mockAppointments: Appointment[] = [
  { id: 'a1', patient_id: 'p1', doctor_id: 'd1', date: new Date().toISOString().split('T')[0], time: '09:00', status: 'confirmed' },
  { id: 'a2', patient_id: 'p2', doctor_id: 'd2', date: new Date().toISOString().split('T')[0], time: '10:30', status: 'pending' },
  { id: 'a3', patient_id: 'p3', doctor_id: 'd3', date: new Date().toISOString().split('T')[0], time: '11:00', status: 'confirmed' },
  { id: 'a4', patient_id: 'p4', doctor_id: 'd1', date: new Date().toISOString().split('T')[0], time: '13:00', status: 'cancelled' },
  { id: 'a5', patient_id: 'p5', doctor_id: 'd4', date: new Date().toISOString().split('T')[0], time: '14:30', status: 'confirmed' },
  { id: 'a6', patient_id: 'p6', doctor_id: 'd5', date: new Date(Date.now() + 86400000).toISOString().split('T')[0], time: '09:00', status: 'confirmed' },
  { id: 'a7', patient_id: 'p7', doctor_id: 'd2', date: new Date(Date.now() + 86400000).toISOString().split('T')[0], time: '10:00', status: 'pending' },
  { id: 'a8', patient_id: 'p8', doctor_id: 'd3', date: new Date(Date.now() + 86400000).toISOString().split('T')[0], time: '11:30', status: 'confirmed' },
  { id: 'a9', patient_id: 'p9', doctor_id: 'd4', date: new Date(Date.now() + 172800000).toISOString().split('T')[0], time: '14:00', status: 'confirmed' },
  { id: 'a10', patient_id: 'p10', doctor_id: 'd5', date: new Date(Date.now() + 172800000).toISOString().split('T')[0], time: '15:30', status: 'pending' },
];
