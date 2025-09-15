const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const router = express.Router();
router.use(authenticateToken);
router.get('/', authorizeRoles('admin'), (req, res) => {
  res.status(200).json({ status: 'success', message: 'Teachers endpoint - implementation pending' });
});
module.exports = router;