import { api } from './api';
import type { User } from '../types';

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const AuthService = {
  login: async (phone: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', { phone, password });
    return response.data;
  },

  register: async (data: { full_name: string; phone: string; email: string; password: string }): Promise<AuthResponse> => {
    // Note: role is specifically omitted for public registration per business rules
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> => {
    const response = await api.post('/auth/refresh', { refreshToken });
    return response.data;
  }
};
