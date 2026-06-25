const express = require('express');
const router = express.Router();
const { searchBuses, getBusById, createBus, getAllBuses, seedBuses } = require('../controllers/busController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/search', searchBuses);
router.get('/', getAllBuses);
router.get('/seed', seedBuses); // for demo/dev purposes
router.get('/:id', getBusById);
router.post('/', protect, adminOnly, createBus);

module.exports = router;
