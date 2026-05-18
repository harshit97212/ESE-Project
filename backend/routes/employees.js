const express = require('express');
const router = express.Router();
const {
  addEmployee,
  getAllEmployees,
  searchEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employeeController');
const { protect, authorize } = require('../middleware/auth');

// All routes are protected
router.use(protect);

// Public to authenticated users
router.get('/', getAllEmployees);
router.get('/search', searchEmployees);
router.get('/:id', getEmployee);

// Admin/HR only routes
router.post('/', authorize('admin', 'hr'), addEmployee);
router.put('/:id', authorize('admin', 'hr'), updateEmployee);
router.delete('/:id', authorize('admin', 'hr'), deleteEmployee);

module.exports = router;
