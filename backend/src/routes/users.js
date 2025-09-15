const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken } = require('../middlewares/authJwt');
const { requireRole } = require('../middlewares/role');
const multer = require('multer');
const upload = multer({ dest: '/tmp/uploads' });

router.get('/me', verifyToken, userController.me);
router.post('/me/kyc', verifyToken, upload.single('document'), userController.uploadKYC);

router.get('/admin/kyc/pending', verifyToken, requireRole(['admin']), userController.adminListPendingKYC);
router.post('/admin/kyc/review', verifyToken, requireRole(['admin']), userController.adminApproveKYC);

module.exports = router;
