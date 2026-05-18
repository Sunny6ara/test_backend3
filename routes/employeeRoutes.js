const express = require('express');
const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes for employees can be placed outside protect, but usually they are protected in HR systems.
// Searching and listing are part of getEmployees, we will protect all.
router.route('/').post(protect, createEmployee).get(protect, getEmployees);
router.route('/:id').get(protect, getEmployeeById).put(protect, updateEmployee).delete(protect, deleteEmployee);

module.exports = router;
