export interface Doctor {
  _id: string;
  id?: string; // For backward compatibility
  name: string;
  specialization: string;
  imageUrl: string;
  experience: number;
  education: string;
  availability: AvailabilityStatus;
  rating: number;
  description: string;
  location: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Appointment {
  _id: string;
  id?: string; // For backward compatibility
  doctorId: string;
  patientName: string;
  patientEmail: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt?: string;
  doctor?: Doctor; // Populated doctor data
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

export interface BookingFormData {
  patientName: string;
  patientEmail: string;
  date: string;
  time: string;
} 