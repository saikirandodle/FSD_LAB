const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/leaveManagement', {
  // Removed deprecated options
}).then(() => console.log('MongoDB connected')).catch(err => console.log(err));

// Models
const LeaveSchema = new mongoose.Schema({
  employeeId: String,
  leaveType: String,
  startDate: Date,
  endDate: Date,
  reason: String,
  status: { type: String, default: 'Pending' },
});
const Leave = mongoose.model('Leave', LeaveSchema);

// Routes
app.post('/api/leave', async (req, res) => {
  try {
    const leave = new Leave(req.body);
    await leave.save();
    res.status(201).json(leave);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/leave/:employeeId', async (req, res) => {
  try {
    const leaves = await Leave.find({ employeeId: req.params.employeeId });
    res.status(200).json(leaves);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/leave/:id', async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(leave);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));