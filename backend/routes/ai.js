const express = require('express');
const router = express.Router();
const { getRecommendation, getEmployeeRanking } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// AI recommendation routes
router.post('/recommend', getRecommendation);
router.post('/ranking', getEmployeeRanking);

module.exports = router;
