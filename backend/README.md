# Backend Setup with MongoDB Atlas

## MongoDB Atlas Configuration

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account or sign in
3. Create a new cluster (M0 Free tier is sufficient)

### 2. Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<username>`, `<password>`, and `<dbname>` with your values

### 3. Environment Setup
Create a `.env` file in the backend directory:

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/nirogyaan?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 4. Database Collections
The application will automatically create these collections:
- `doctors` - Doctor information
- `appointments` - Appointment bookings

### 5. Seed Database
Run the seeder to populate the database with sample doctors:

```bash
npm run seed
```

### 6. Start Development Server
```bash
npm run dev
```

## API Endpoints

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `GET /api/doctors/specializations/list` - Get all specializations

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/doctor/:doctorId` - Get appointments by doctor
- `POST /api/appointments` - Create new appointment
- `PUT /api/appointments/:id/status` - Update appointment status
- `DELETE /api/appointments/:id` - Delete appointment

## Database Schema

### Doctor Collection
```javascript
{
  name: String (required),
  specialization: String (required),
  location: String (required),
  experience: Number (required),
  rating: Number (required),
  imageUrl: String (required),
  availability: String (enum: 'available', 'fully_booked', 'on_leave'),
  education: String (required),
  description: String (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment Collection
```javascript
{
  doctorId: ObjectId (ref: 'Doctor', required),
  patientName: String (required),
  patientEmail: String (required),
  date: String (required),
  time: String (required),
  status: String (enum: 'pending', 'confirmed', 'cancelled'),
  createdAt: Date,
  updatedAt: Date
}
``` 