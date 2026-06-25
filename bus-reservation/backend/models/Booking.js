const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  seatNumber: { type: Number, required: true }
});

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true },
  passengers: [passengerSchema],
  totalFare: { type: Number, required: true },
  bookingStatus: { type: String, enum: ['Confirmed', 'Cancelled', 'Pending'], default: 'Confirmed' },
  bookingDate: { type: Date, default: Date.now },
  paymentStatus: { type: String, enum: ['Paid', 'Pending', 'Refunded'], default: 'Paid' },
  pnr: { type: String, unique: true }
}, { timestamps: true });

bookingSchema.pre('save', function(next) {
  if (!this.pnr) {
    this.pnr = 'PNR' + Date.now() + Math.floor(Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
