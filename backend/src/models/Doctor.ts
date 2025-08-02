import mongoose, { Document, Schema } from 'mongoose';

export interface IDoctor extends Document {
  name: string;
  specialization: string;
  location: string;
  experience: number;
  rating: number;
  imageUrl: string;
  availability: 'available' | 'fully_booked' | 'on_leave';
  education: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const DoctorSchema = new Schema<IDoctor>({
  name: {
    type: String,
    required: [true, 'Doctor name is required'],
    trim: true
  },
  specialization: {
    type: String,
    required: [true, 'Specialization is required'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  experience: {
    type: Number,
    required: [true, 'Experience is required'],
    min: [0, 'Experience cannot be negative']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [0, 'Rating cannot be negative'],
    max: [5, 'Rating cannot exceed 5']
  },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required'],
    trim: true
  },
  availability: {
    type: String,
    enum: ['available', 'fully_booked', 'on_leave'],
    default: 'available'
  },
  education: {
    type: String,
    required: [true, 'Education is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  }
}, {
  timestamps: true
});

// Create indexes for better query performance
DoctorSchema.index({ name: 'text', specialization: 'text' });
DoctorSchema.index({ specialization: 1 });
DoctorSchema.index({ availability: 1 });

export default mongoose.model<IDoctor>('Doctor', DoctorSchema); 