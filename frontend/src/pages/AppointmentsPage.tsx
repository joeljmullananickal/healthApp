import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, MapPin, Search, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { appointmentsApi, doctorsApi } from '../services/api';
import { Appointment, Doctor } from '../types';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';

const AppointmentsPage: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [doctorFilter, setDoctorFilter] = useState<string>('all');

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const appointmentsData = await appointmentsApi.getAll();
      setAppointments(appointmentsData);
    } catch (err) {
      setError('Failed to fetch appointments');
      console.error('Error fetching appointments:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      const doctorsData = await doctorsApi.getAll();
      setDoctors(doctorsData);
    } catch (err) {
      console.error('Error fetching doctors:', err);
    }
  };

  const handleDeleteAppointment = async (appointmentId: string) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentsApi.delete(appointmentId);
        setAppointments(appointments.filter(apt => apt.id !== appointmentId));
      } catch (err) {
        setError('Failed to cancel appointment');
        console.error('Error deleting appointment:', err);
      }
    }
  };

  const handleStatusUpdate = async (appointmentId: string, newStatus: string) => {
    try {
      await appointmentsApi.updateStatus(appointmentId, newStatus as 'confirmed' | 'cancelled');
      setAppointments(appointments.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus as any } : apt
      ));
    } catch (err) {
      setError('Failed to update appointment status');
      console.error('Error updating appointment:', err);
    }
  };

  const getDoctorById = (doctorId: string) => {
    return doctors.find(doctor => doctor._id === doctorId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const doctor = getDoctorById(appointment.doctorId);
    const matchesSearch = doctor?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    const matchesDoctor = doctorFilter === 'all' || appointment.doctorId === doctorFilter;

    return matchesSearch && matchesStatus && matchesDoctor;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading appointments...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={fetchAppointments}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Appointments</h1>
          <p className="text-gray-600">Manage and view all your healthcare appointments</p>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                 <Input
                   type="text"
                   placeholder="Search by doctor or patient name..."
                   value={searchTerm}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                   className="pl-10"
                 />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                             <select
                 value={statusFilter}
                 onChange={(e) => setStatusFilter(e.target.value)}
                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
               >
                 <option value="all">All Status</option>
                 <option value="pending">Pending</option>
                 <option value="confirmed">Confirmed</option>
                 <option value="cancelled">Cancelled</option>
               </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Doctor</label>
              <select
                value={doctorFilter}
                onChange={(e) => setDoctorFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Doctors</option>
                                 {doctors.map(doctor => (
                   <option key={doctor._id} value={doctor._id}>{doctor.name}</option>
                 ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setDoctorFilter('all');
                }}
                variant="outline"
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </Card>

        {/* Appointments List */}
        {filteredAppointments.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
              <p className="text-gray-600 mb-4">
                {appointments.length === 0 
                  ? "You haven't booked any appointments yet."
                  : "No appointments match your current filters."
                }
              </p>
              {appointments.length === 0 && (
                <Button onClick={() => window.location.href = '/'}>
                  Book Your First Appointment
                </Button>
              )}
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.map(appointment => {
              const doctor = getDoctorById(appointment.doctorId);
              return (
                <Card key={appointment._id} className="hover:shadow-lg transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {doctor?.name || 'Unknown Doctor'}
                          </h3>
                          <p className="text-gray-600">{doctor?.specialization}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center text-gray-600">
                          <User className="h-4 w-4 mr-2" />
                          <span>{appointment.patientName}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{format(new Date(appointment.date), 'PPP')}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{doctor?.location || 'Location not available'}</span>
                        </div>
                      </div>

                                             <div className="flex items-center text-gray-600 mb-4">
                         <MapPin className="h-4 w-4 mr-2" />
                         <span>{doctor?.location || 'Location not available'}</span>
                       </div>
                    </div>

                                         <div className="flex flex-col sm:flex-row gap-2 lg:ml-4">
                       {appointment.status === 'pending' && (
                         <>
                           <Button
                             onClick={() => handleStatusUpdate(appointment._id, 'confirmed')}
                             size="sm"
                             className="bg-green-600 hover:bg-green-700"
                           >
                             Confirm
                           </Button>
                           <Button
                             onClick={() => handleStatusUpdate(appointment._id, 'cancelled')}
                             variant="outline"
                             size="sm"
                             className="border-red-300 text-red-600 hover:bg-red-50"
                           >
                             Cancel
                           </Button>
                         </>
                       )}
                       {appointment.status === 'confirmed' && (
                         <Button
                           onClick={() => handleStatusUpdate(appointment._id, 'cancelled')}
                           variant="outline"
                           size="sm"
                           className="border-red-300 text-red-600 hover:bg-red-50"
                         >
                           Cancel
                         </Button>
                       )}
                       <Button
                         onClick={() => handleDeleteAppointment(appointment._id)}
                         variant="outline"
                         size="sm"
                         className="border-red-300 text-red-600 hover:bg-red-50"
                       >
                         <Trash2 className="h-4 w-4" />
                       </Button>
                     </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage; 