import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Doctor } from '../../types';
import { Star, MapPin, Clock } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const navigate = useNavigate();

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

  return (
    <Card className="hover:shadow-md transition-shadow duration-200 cursor-pointer">
      <div className="flex flex-col h-full">
        {/* Doctor Image and Basic Info */}
        <div className="flex items-start space-x-4 mb-4">
          <img
            src={doctor.imageUrl}
            alt={doctor.name}
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {doctor.name}
            </h3>
            <p className="text-sm text-gray-600 mb-1">{doctor.specialization}</p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{doctor.location}</span>
            </div>
          </div>
        </div>

        {/* Rating and Experience */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-900">{doctor.rating}</span>
          </div>
          <span className="text-sm text-gray-600">{doctor.experience} years exp.</span>
        </div>

        {/* Availability Status */}
        <div className="flex items-center space-x-2 mb-4">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(doctor.availability)}`}>
            {getAvailabilityText(doctor.availability)}
          </span>
        </div>

        {/* Action Button */}
        <div className="mt-auto">
          <Button
            onClick={() => navigate(`/doctor/${doctor._id}`)}
            variant="primary"
            size="sm"
            className="w-full"
            disabled={doctor.availability === 'on_leave'}
          >
            {doctor.availability === 'on_leave' ? 'Not Available' : 'View Profile'}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default DoctorCard; 