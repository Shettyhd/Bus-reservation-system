const Booking = require('../models/Booking');
const Bus = require('../models/Bus');

// @desc Create booking
const createBooking = async (req, res) => {
  try {
    const { busId, passengers } = req.body;
    const bus = await Bus.findById(busId);
    if (!bus) return res.status(404).json({ message: 'Bus not found' });

    const seatNumbers = passengers.map(p => p.seatNumber);
    const conflict = seatNumbers.some(seat => bus.bookedSeats.includes(seat));
    if (conflict) return res.status(400).json({ message: 'One or more seats already booked' });

    if (bus.availableSeats < passengers.length)
      return res.status(400).json({ message: 'Not enough available seats' });

    const totalFare = bus.fare * passengers.length;

    const booking = await Booking.create({
      user: req.user._id,
      bus: busId,
      passengers,
      totalFare
    });

    // Update bus seats
    bus.bookedSeats.push(...seatNumbers);
    bus.availableSeats -= passengers.length;
    await bus.save();

    const populated = await Booking.findById(booking._id).populate('bus', 'busName from to departureTime arrivalTime date busNumber');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get user bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('bus', 'busName from to departureTime arrivalTime date busNumber fare busType')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Cancel booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    booking.bookingStatus = 'Cancelled';
    booking.paymentStatus = 'Refunded';
    await booking.save();

    // Free up seats
    const bus = await Bus.findById(booking.bus);
    if (bus) {
      const cancelledSeats = booking.passengers.map(p => p.seatNumber);
      bus.bookedSeats = bus.bookedSeats.filter(s => !cancelledSeats.includes(s));
      bus.availableSeats += booking.passengers.length;
      await bus.save();
    }

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all bookings (admin)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('bus', 'busName from to date')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, cancelBooking, getAllBookings };
