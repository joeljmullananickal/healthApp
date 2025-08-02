import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Doctor, BookingFormData } from '../types';
import { doctorsApi, appointmentsApi } from '../services/api';
import BookingForm from '../components/appointments/BookingForm';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Notification from '../components/common/Notification';
import { 
  Star, 
  MapPin, 
  Clock, 
  GraduationCap, 
  Calendar,
  ArrowLeft,
  XCircle
} from 'lucide-react';

const DoctorProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const doctorData = await doctorsApi.getById(id);
        setDoctor(doctorData);
      } catch (err) {
        setError('Failed to load doctor information. Please try again later.');
        console.error('Error fetching doctor:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  const handleBookingSubmit = async (formData: BookingFormData) => {
    if (!doctor || !doctor._id) return;

    try {
      setBookingLoading(true);
      await appointmentsApi.create({
        doctorId: doctor._id,
        ...formData
      });
      setNotification({
        type: 'success',
        message: 'Appointment booked successfully! Redirecting to appointments...'
      });
      setShowBookingForm(false);
      
      // Redirect to appointments page after 2 seconds
      setTimeout(() => {
        navigate('/appointments');
      }, 2000);
    } catch (err) {
      console.error('Error booking appointment:', err);
      setNotification({
        type: 'error',
        message: 'Failed to book appointment. Please try again.'
      });
    } finally {
      setBookingLoading(false);
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'text-green-600 bg-green-100';
      case 'fully_booked':
        return 'text-orange-600 bg-orange-100';
      case 'on_leave':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'Available Today';
      case 'fully_booked':
        return 'Fully Booked';
      case 'on_leave':
        return 'On Leave';
      default:
        return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading doctor information...</p>
        </div>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error || 'Doctor not found'}</p>
          <Button onClick={() => navigate('/')} variant="primary">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Doctors</span>
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Information */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <img
                  src={doctor.imageUrl}
                  alt={doctor.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
                />
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {doctor.name}
                  </h1>
                  <p className="text-xl text-gray-600 mb-4">{doctor.specialization}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      <span className="font-medium text-gray-900">{doctor.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{doctor.location}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{doctor.experience} years experience</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAvailabilityColor(doctor.availability)}`}>
                      {getAvailabilityText(doctor.availability)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Doctor Details */}
            <Card className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About Dr. {doctor.name.split(' ')[1]}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{doctor.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <GraduationCap className="w-5 h-5 text-primary-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900">Education</h3>
                    <p className="text-gray-600">{doctor.education}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-primary-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-gray-900">Experience</h3>
                    <p className="text-gray-600">{doctor.experience} years</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Section */}
          <div className="lg:col-span-1">
            {showBookingForm ? (
              <BookingForm
                doctorId={doctor._id}
                doctorName={doctor.name}
                onSubmit={handleBookingSubmit}
                loading={bookingLoading}
              />
            ) : (
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Book Appointment</h3>
                <p className="text-gray-600 mb-4">
                  Schedule your appointment with {doctor.name}
                </p>
                <Button
                  onClick={() => setShowBookingForm(true)}
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={doctor.availability === 'on_leave' || doctor.availability === 'fully_booked'}
                >
                  {doctor.availability === 'on_leave' 
                    ? 'Not Available' 
                    : doctor.availability === 'fully_booked'
                    ? 'Fully Booked'
                    : 'Book Appointment'
                  }
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfilePage; 