import { Router, Request, Response } from 'express';
import Doctor from '../models/Doctor';
import { ApiResponse } from '../types';

const router = Router();

// GET /api/doctors - Get all doctors with optional search
router.get('/', async (req: Request, res: Response) => {
  try {
    const { search, specialization } = req.query;
    let query: any = {};

    // Build search query
    if (search && typeof search === 'string') {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by specialization
    if (specialization && typeof specialization === 'string') {
      query.specialization = { $regex: specialization, $options: 'i' };
    }

    const doctors = await Doctor.find(query).sort({ name: 1 });

    const response: ApiResponse<any[]> = {
      success: true,
      data: doctors
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching doctors:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch doctors'
    };
    res.status(500).json(response);
  }
});

// GET /api/doctors/:id - Get doctor by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Check if it's the specializations endpoint
    if (id === 'specializations') {
      const specializations = await Doctor.distinct('specialization');
      
      const response: ApiResponse<string[]> = {
        success: true,
        data: specializations.sort()
      };

      return res.json(response);
    }

    const doctor = await Doctor.findById(id);

    if (!doctor) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Doctor not found'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<any> = {
      success: true,
      data: doctor
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching doctor:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch doctor'
    };
    res.status(500).json(response);
  }
});

// GET /api/doctors/specializations/list - Get all specializations
router.get('/specializations/list', async (req: Request, res: Response) => {
  try {
    const specializations = await Doctor.distinct('specialization');
    
    const response: ApiResponse<string[]> = {
      success: true,
      data: specializations.sort()
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching specializations:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch specializations'
    };
    res.status(500).json(response);
  }
});

export default router; 