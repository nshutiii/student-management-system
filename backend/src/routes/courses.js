const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();
router.use(authenticateToken);
router.get('/', (req, res) => {
  res.status(200).json({ status: 'success', message: 'Courses endpoint - implementation pending' });
});
module.exports = router;