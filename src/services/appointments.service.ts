import { api } from './api';

export interface AppointmentDTO {
  id?: string;
  patientId: string;
  doctorId: string;
  appointment_date: string;
  appointment_time: string;
  reason: string;
  status?: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
}

export const AppointmentsService = {
  getAll: async (): Promise<AppointmentDTO[]> => {
    const response = await api.get<AppointmentDTO[]>('/appointments');
    return response.data;
  },

  getByDoctorId: async (doctorId: string): Promise<AppointmentDTO[]> => {
    const response = await api.get<AppointmentDTO[]>(`/appointments/doctor/${doctorId}`);
    return response.data;
  },

  getByPatientId: async (patientId: string): Promise<AppointmentDTO[]> => {
    const response = await api.get<AppointmentDTO[]>(`/appointments/patient/${patientId}`);
    return response.data;
  },

  create: async (data: AppointmentDTO): Promise<AppointmentDTO> => {
    const response = await api.post<AppointmentDTO>('/appointments', data);
    return response.data;
  },

  updateStatus: async (id: string, status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED'): Promise<AppointmentDTO> => {
    const response = await api.patch<AppointmentDTO>(`/appointments/${id}/status`, { status });
    return response.data;
  }
};
