const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middlewares/authJwt');
const reportController = require('../controllers/reportController');

router.get('/me', verifyToken, reportController.listMyReports);
router.get('/:id', verifyToken, reportController.getReport);

module.exports = router;
