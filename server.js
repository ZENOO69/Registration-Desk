import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Allows your React frontend to communicate with this API

// 1. Connect to MongoDB (Database name: ecommerce)
const mongoURI = 'mongodb://127.0.0.1:27017/ecommerce';
mongoose.connect(mongoURI)
  .then(() => console.log('Connected to MongoDB (ecommerce)...'))
  .catch(err => console.error('Could not connect to MongoDB:', err));

// 2. Define the Student Schema matching your React form fields
const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  rollNo: { type: String, required: true },
  branch: { type: String, required: true },
  year: { type: String, required: true },
  section: String,
  email: { type: String, required: true },
  phone: { type: String, required: true },
  dob: { type: String, required: true },
  bloodGroup: String,
  address: String,
  guardianName: { type: String, required: true },
  guardianPhone: { type: String, required: true },
  submissionDate: { type: Date, default: Date.now }
});

// Create the Model (This automatically creates a 'students' collection in MongoDB)
const Student = mongoose.model('Student', studentSchema);

// 3. API Route to handle form submissions
app.post('/api/enrollment', async (req, res) => {
  try {
    const studentData = new Student(req.body);
    const savedStudent = await studentData.save();
    res.status(201).json({ success: true, data: savedStudent });
  } catch (error) {
    console.error("Error saving student record:", error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Start the Backend Server on Port 5000
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));