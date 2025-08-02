import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Doctor from '../models/Doctor';
import { connectDB } from '../config/database';

dotenv.config();

const doctorsData = [
  {
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    location: 'New York, NY',
    experience: 15,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    availability: 'available',
    education: 'MD - Harvard Medical School',
    description: 'Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating cardiovascular diseases. She specializes in interventional cardiology and has performed thousands of successful procedures.'
  },
  {
    name: 'Dr. Michael Chen',
    specialization: 'Neurology',
    location: 'Los Angeles, CA',
    experience: 12,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    availability: 'available',
    education: 'MD - Stanford University',
    description: 'Dr. Michael Chen is a renowned neurologist specializing in stroke treatment and prevention. He has published numerous research papers and is known for his innovative treatment approaches.'
  },
  {
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrics',
    location: 'Chicago, IL',
    experience: 8,
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    availability: 'fully_booked',
    education: 'MD - Johns Hopkins University',
    description: 'Dr. Emily Rodriguez is a compassionate pediatrician with expertise in child development and preventive care. She is beloved by her young patients and their families.'
  },
  {
    name: 'Dr. David Thompson',
    specialization: 'Orthopedics',
    location: 'Houston, TX',
    experience: 20,
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    availability: 'available',
    education: 'MD - University of Texas',
    description: 'Dr. David Thompson is an orthopedic surgeon with extensive experience in joint replacement and sports medicine. He has treated professional athletes and is known for his surgical precision.'
  },
  {
    name: 'Dr. Lisa Wang',
    specialization: 'Dermatology',
    location: 'San Francisco, CA',
    experience: 10,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face',
    availability: 'on_leave',
    education: 'MD - University of California',
    description: 'Dr. Lisa Wang is a dermatologist specializing in cosmetic dermatology and skin cancer treatment. She is known for her gentle approach and excellent results.'
  },
  {
    name: 'Dr. James Wilson',
    specialization: 'Psychiatry',
    location: 'Boston, MA',
    experience: 18,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    availability: 'available',
    education: 'MD - Yale University',
    description: 'Dr. James Wilson is a psychiatrist with expertise in anxiety, depression, and addiction treatment. He uses evidence-based approaches and provides compassionate care.'
  },
  {
    name: 'Dr. Maria Garcia',
    specialization: 'Oncology',
    location: 'Miami, FL',
    experience: 14,
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    availability: 'available',
    education: 'MD - University of Miami',
    description: 'Dr. Maria Garcia is an oncologist specializing in breast cancer treatment. She is known for her comprehensive approach to cancer care and support for patients and families.'
  },
  {
    name: 'Dr. Robert Kim',
    specialization: 'Endocrinology',
    location: 'Seattle, WA',
    experience: 11,
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    availability: 'available',
    education: 'MD - University of Washington',
    description: 'Dr. Robert Kim is an endocrinologist specializing in diabetes management and thyroid disorders. He is known for his patient education and long-term care approach.'
  }
];

const seedDatabase = async (): Promise<void> => {
  try {
    await connectDB();
    
    // Clear existing data
    await Doctor.deleteMany({});
    console.log('🗑️  Cleared existing doctor data');
    
    // Insert new data
    const doctors = await Doctor.insertMany(doctorsData);
    console.log(`✅ Seeded ${doctors.length} doctors successfully`);
    
    // Display seeded doctors
    doctors.forEach(doctor => {
      console.log(`👨‍⚕️  ${doctor.name} - ${doctor.specialization}`);
    });
    
    console.log('🎉 Database seeding completed!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

export default seedDatabase; 