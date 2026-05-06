import { api } from './api';

export interface DoctorDTO {
  id?: string;
  userId?: string;
  specialization: string;
  experience_years: number;
  consultation_price: number;
  user?: any;
}

export const DoctorsService = {
  getAll: async (): Promise<DoctorDTO[]> => {
    const response = await api.get<DoctorDTO[]>('/doctors');
    return response.data;
  },

  getById: async (id: string): Promise<DoctorDTO> => {
    const response = await api.get<DoctorDTO>(`/doctors/${id}`);
    return response.data;
  },

  create: async (data: DoctorDTO): Promise<DoctorDTO> => {
    const response = await api.post<DoctorDTO>('/doctors', data);
    return response.data;
  },

  update: async (id: string, data: Partial<DoctorDTO>): Promise<DoctorDTO> => {
    const response = await api.put<DoctorDTO>(`/doctors/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/doctors/${id}`);
  }
};
