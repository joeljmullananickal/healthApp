import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import Appointment from '../models/Appointment';
import Doctor from '../models/Doctor';
import { ApiResponse } from '../types';

const router = Router();

// GET /api/appointments - Get all appointments
router.get('/', async (req: Request, res: Response) => {
  try {
    const appointments = await Appointment.find()
      .populate('doctor', 'name specialization location')
      .sort({ createdAt: -1 });
    
    const response: ApiResponse<any[]> = {
      success: true,
      data: appointments
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch appointments'
    };
    res.status(500).json(response);
  }
});

// GET /api/appointments/doctor/:doctorId - Get appointments by doctor
router.get('/doctor/:doctorId', async (req: Request, res: Response) => {
  try {
    const { doctorId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid doctor ID'
      };
      return res.status(400).json(response);
    }

    const appointments = await Appointment.find({ doctorId })
      .populate('doctor', 'name specialization location')
      .sort({ createdAt: -1 });
    
    const response: ApiResponse<any[]> = {
      success: true,
      data: appointments
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching doctor appointments:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch doctor appointments'
    };
    res.status(500).json(response);
  }
});

// POST /api/appointments - Create new appointment
router.post('/', async (req: Request, res: Response) => {
  try {
    const { doctorId, patientName, patientEmail, date, time } = req.body;
    
    // Basic validation
    if (!doctorId || !patientName || !patientEmail || !date || !time) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Missing required fields'
      };
      return res.status(400).json(response);
    }

    // Validate doctor ID
    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid doctor ID'
      };
      return res.status(400).json(response);
    }

    // Check if doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Doctor not found'
      };
      return res.status(404).json(response);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(patientEmail)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid email format'
      };
      return res.status(400).json(response);
    }

    // Date validation
    const appointmentDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (appointmentDate < today) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Appointment date cannot be in the past'
      };
      return res.status(400).json(response);
    }

    // Check for duplicate appointments
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date,
      time,
      status: { $ne: 'cancelled' }
    });

    if (existingAppointment) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'This time slot is already booked'
      };
      return res.status(409).json(response);
    }

    const newAppointment = new Appointment({
      doctorId,
      patientName,
      patientEmail,
      date,
      time
    });

    await newAppointment.save();
    
    // Populate doctor details for response
    await newAppointment.populate('doctor', 'name specialization location');
    
    const response: ApiResponse<any> = {
      success: true,
      data: newAppointment,
      message: 'Appointment booked successfully'
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error creating appointment:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to create appointment'
    };
    res.status(500).json(response);
  }
});

// PUT /api/appointments/:id/status - Update appointment status
router.put('/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid appointment ID'
      };
      return res.status(400).json(response);
    }

    if (!status || !['confirmed', 'cancelled'].includes(status)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid status. Must be "confirmed" or "cancelled"'
      };
      return res.status(400).json(response);
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).populate('doctor', 'name specialization location');
    
    if (!updatedAppointment) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Appointment not found'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<any> = {
      success: true,
      data: updatedAppointment,
      message: 'Appointment status updated successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error updating appointment status:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to update appointment status'
    };
    res.status(500).json(response);
  }
});

// DELETE /api/appointments/:id - Delete appointment
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid appointment ID'
      };
      return res.status(400).json(response);
    }

    const deletedAppointment = await Appointment.findByIdAndDelete(id);
    
    if (!deletedAppointment) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Appointment not found'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<null> = {
      success: true,
      message: 'Appointment deleted successfully'
    };

    res.json(response);
  } catch (error) {
    console.error('Error deleting appointment:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to delete appointment'
    };
    res.status(500).json(response);
  }
});

export default router; 