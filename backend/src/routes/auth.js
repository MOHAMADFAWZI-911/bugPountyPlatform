const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middlewares/authJwt');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/2fa/setup', verifyToken, authController.enable2fa);
router.post('/2fa/verify', verifyToken, authController.verify2faSetup);

module.exports = router;
