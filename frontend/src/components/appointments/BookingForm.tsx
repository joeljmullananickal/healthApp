import React, { useState } from 'react';
import { Calendar, Clock, User, Mail } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { BookingFormData } from '../../types';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';

interface BookingFormProps {
  doctorId: string;
  doctorName: string;
  onSubmit: (data: BookingFormData) => void;
  loading?: boolean;
}

const BookingForm: React.FC<BookingFormProps> = ({
  doctorId,
  doctorName,
  onSubmit,
  loading = false
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    patientName: '',
    patientEmail: '',
    date: '',
    time: ''
  });

  const [errors, setErrors] = useState<Partial<BookingFormData>>({});

  // Generate available time slots
  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  // Get minimum date (tomorrow)
  const minDate = format(addDays(new Date(), 1), 'yyyy-MM-dd');

  const validateForm = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Patient name is required';
    }

    if (!formData.patientEmail.trim()) {
      newErrors.patientEmail = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.patientEmail)) {
      newErrors.patientEmail = 'Please enter a valid email address';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }

    if (!formData.time) {
      newErrors.time = 'Please select a time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Book Appointment</h2>
        <p className="text-gray-600">with {doctorName}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Patient Name */}
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform text-gray-400 w-4 h-4" />
          <Input
            type="text"
            label="Patient Name"
            placeholder="Enter patient name"
            value={formData.patientName}
            onChange={(e) => handleInputChange('patientName', e.target.value)}
            error={errors.patientName}
            className="pl-10"
          />
        </div>

        {/* Patient Email */}
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform  text-gray-400 w-4 h-4" />
          <Input
            type="email"
            label="Email Address"
            placeholder="Enter email address"
            value={formData.patientEmail}
            onChange={(e) => handleInputChange('patientEmail', e.target.value)}
            error={errors.patientEmail}
            className="pl-10"
          />
        </div>

        {/* Date Selection */}
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 transform  text-gray-400 w-4 h-4" />
          <Input
            type="date"
            label="Appointment Date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            error={errors.date}
            min={minDate}
            className="pl-10"
          />
        </div>

        {/* Time Selection */}
        <div className="relative">
          <Clock className="absolute left-3 top-1/2 transform  text-gray-400 w-4 h-4" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Appointment Time
            </label>
            <select
              value={formData.time}
              onChange={(e) => handleInputChange('time', e.target.value)}
              className={`block w-full pl-10 pr-8 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors duration-200 ${
                errors.time 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-primary-500 focus:border-primary-500'
              }`}
            >
              <option value="">Select a time</option>
              {timeSlots.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            {errors.time && (
              <p className="text-sm text-red-600 mt-1">{errors.time}</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          className="w-full"
        >
          Book Appointment
        </Button>
      </form>
    </Card>
  );
};

export default BookingForm; 