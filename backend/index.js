import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import billRoutes from './routes/bills.js'; // Make sure you import this

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- MongoDB Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB!'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- API Routes ---
app.use('/api/bills', billRoutes); // Use the routes from your bills.js file

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Backend server is running on port: ${PORT}`);
});