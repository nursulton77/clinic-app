import { api } from './api';

export interface PatientDTO {
  id?: string;
  userId?: string;
  birth_date: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  address: string;
  user?: any;
}

export const PatientsService = {
  getAll: async (): Promise<PatientDTO[]> => {
    const response = await api.get<PatientDTO[]>('/patients');
    return response.data;
  },

  getById: async (id: string): Promise<PatientDTO> => {
    const response = await api.get<PatientDTO>(`/patients/${id}`);
    return response.data;
  },

  create: async (data: PatientDTO): Promise<PatientDTO> => {
    const response = await api.post<PatientDTO>('/patients', data);
    return response.data;
  },

  update: async (id: string, data: Partial<PatientDTO>): Promise<PatientDTO> => {
    const response = await api.put<PatientDTO>(`/patients/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/patients/${id}`);
  }
};
