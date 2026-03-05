const express = require('express');
const { approveUser, deactivateUser, changeRole } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

// All routes here require Super Admin access
router.use(protect);
router.use(authorize('SUPER_ADMIN'));

router.post('/approve-user', approveUser);
router.post('/deactivate-user', deactivateUser);
router.post('/change-role', changeRole);

module.exports = router;
