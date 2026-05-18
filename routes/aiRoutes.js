const express = require('express');
const { getEmployeeRecommendation } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/recommend', protect, getEmployeeRecommendation);

module.exports = router;
