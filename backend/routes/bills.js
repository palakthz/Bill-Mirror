import express from 'express';
import Bill from '../models/Bill.js'; // Import the Bill model

const router = express.Router();

// ROUTE 1: Get all bills
// Method: GET, Endpoint: /api/bills/
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find(); // Find all bills in the database
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ROUTE 2: Create a new bill
// Method: POST, Endpoint: /api/bills/
router.post('/', async (req, res) => {
  // Create a new bill object from the request body
  const bill = new Bill({
    description: req.body.description,
    amount: req.body.amount,
    paidBy: req.body.paidBy,
  });

  try {
    const newBill = await bill.save(); // Save the new bill to the database
    res.status(201).json(newBill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;