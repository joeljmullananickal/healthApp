export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  imageUrl: string;
  experience: number;
  education: string;
  availability: AvailabilityStatus;
  rating: number;
  description: string;
  location: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  patientEmail: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  createdAt: string;
}

export type AvailabilityStatus = 'available' | 'fully_booked' | 'on_leave';
export type AppointmentStatus = 'confirmed' | 'pending' | 'cancelled';

export interface AppointmentRequest {
  doctorId: string;
  patientName: string;
  patientEmail: string;
  date: string;
  time: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
} 