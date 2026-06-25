const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  busName: { type: String, required: true },
  busNumber: { type: String, required: true, unique: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  departureTime: { type: String, required: true },
  arrivalTime: { type: String, required: true },
  date: { type: String, required: true },
  totalSeats: { type: Number, required: true, default: 40 },
  availableSeats: { type: Number, required: true },
  fare: { type: Number, required: true },
  busType: { type: String, enum: ['AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper'], default: 'AC' },
  amenities: [{ type: String }],
  bookedSeats: [{ type: Number }]
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);
