const Bus = require('../models/Bus');

// @desc Search buses
const searchBuses = async (req, res) => {
  try {
    const { from, to, date } = req.query;
    const query = {};
    if (from) query.from = { $regex: from, $options: 'i' };
    if (to) query.to = { $regex: to, $options: 'i' };
    if (date) query.date = date;

    const buses = await Bus.find(query);
    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get single bus
const getBusById = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) return res.status(404).json({ message: 'Bus not found' });
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create bus (admin)
const createBus = async (req, res) => {
  try {
    const bus = await Bus.create({ ...req.body, availableSeats: req.body.totalSeats || 40, bookedSeats: [] });
    res.status(201).json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all buses
const getAllBuses = async (req, res) => {
  try {
    const buses = await Bus.find();
    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Seed sample buses
const seedBuses = async (req, res) => {
  try {
    await Bus.deleteMany();
    const sampleBuses = [
      { busName: 'Karnataka Express', busNumber: 'KA01AB1234', from: 'Bangalore', to: 'Mysore', departureTime: '06:00 AM', arrivalTime: '09:00 AM', date: '2025-08-15', totalSeats: 40, availableSeats: 40, fare: 350, busType: 'AC', amenities: ['WiFi', 'Water Bottle', 'Charging Point'], bookedSeats: [] },
      { busName: 'Rajdhani Travels', busNumber: 'KA02CD5678', from: 'Bangalore', to: 'Mysore', departureTime: '09:30 AM', arrivalTime: '12:30 PM', date: '2025-08-15', totalSeats: 40, availableSeats: 40, fare: 250, busType: 'Non-AC', amenities: ['Water Bottle'], bookedSeats: [] },
      { busName: 'KPN Travels', busNumber: 'TN03EF9012', from: 'Chennai', to: 'Bangalore', departureTime: '10:00 PM', arrivalTime: '06:00 AM', date: '2025-08-15', totalSeats: 36, availableSeats: 36, fare: 700, busType: 'Sleeper', amenities: ['Blanket', 'Pillow', 'Charging Point', 'WiFi'], bookedSeats: [] },
      { busName: 'SRS Travels', busNumber: 'KA04GH3456', from: 'Bangalore', to: 'Hubli', departureTime: '07:00 AM', arrivalTime: '01:00 PM', date: '2025-08-15', totalSeats: 40, availableSeats: 40, fare: 550, busType: 'AC', amenities: ['WiFi', 'Snacks', 'Charging Point'], bookedSeats: [] },
      { busName: 'KSRTC Airavat', busNumber: 'KA05IJ7890', from: 'Mysore', to: 'Bangalore', departureTime: '08:00 AM', arrivalTime: '11:00 AM', date: '2025-08-15', totalSeats: 45, availableSeats: 45, fare: 400, busType: 'AC', amenities: ['Water Bottle', 'Charging Point'], bookedSeats: [] },
    ];
    const buses = await Bus.insertMany(sampleBuses);
    res.json({ message: 'Sample buses seeded', count: buses.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { searchBuses, getBusById, createBus, getAllBuses, seedBuses };
