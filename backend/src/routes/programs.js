const express = require('express');
const router = express.Router();
const programController = require('../controllers/programController');
const { verifyToken } = require('../middlewares/authJwt');
const { requireRole } = require('../middlewares/role');

router.get('/', programController.listPrograms);
router.post('/', verifyToken, requireRole(['company','admin']), programController.createProgram);
router.post('/:id/report', verifyToken, programController.submitReport);

module.exports = router;
