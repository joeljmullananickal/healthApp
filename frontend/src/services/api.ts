import axios from 'axios';
import { Doctor, Appointment, AppointmentRequest, ApiResponse } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Doctors API
export const doctorsApi = {
  getAll: async (search?: string, specialization?: string): Promise<Doctor[]> => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (specialization) params.append('specialization', specialization);
    
    const response = await api.get<ApiResponse<Doctor[]>>(`/doctors?${params.toString()}`);
    return response.data.data || [];
  },

  getById: async (id: string): Promise<Doctor> => {
    const response = await api.get<ApiResponse<Doctor>>(`/doctors/${id}`);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch doctor');
    }
    return response.data.data;
  },

  getSpecializations: async (): Promise<string[]> => {
    const response = await api.get<ApiResponse<string[]>>('/doctors/specializations/list');
    return response.data.data || [];
  },
};

// Appointments API
export const appointmentsApi = {
  getAll: async (): Promise<Appointment[]> => {
    const response = await api.get<ApiResponse<Appointment[]>>('/appointments');
    return response.data.data || [];
  },

  getByDoctor: async (doctorId: string): Promise<Appointment[]> => {
    const response = await api.get<ApiResponse<Appointment[]>>(`/appointments/doctor/${doctorId}`);
    return response.data.data || [];
  },

  create: async (appointmentData: AppointmentRequest): Promise<Appointment> => {
    const response = await api.post<ApiResponse<Appointment>>('/appointments', appointmentData);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to create appointment');
    }
    return response.data.data;
  },

  updateStatus: async (id: string, status: 'confirmed' | 'cancelled'): Promise<Appointment> => {
    const response = await api.put<ApiResponse<Appointment>>(`/appointments/${id}/status`, { status });
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to update appointment status');
    }
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    const response = await api.delete<ApiResponse<null>>(`/appointments/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete appointment');
    }
  },
};

export default api; 