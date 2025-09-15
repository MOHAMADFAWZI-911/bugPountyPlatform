const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const config = require('../config/config');
const totpService = require('../services/totpService');

module.exports = {
  register: async (req, res) => {
    try {
      const { email, password, name, role } = req.body;
      const existing = await db.User.findOne({ where: { email }});
      if (existing) return res.status(400).json({ message: 'Email already in use' });
      const hash = await bcrypt.hash(password, 10);
      const user = await db.User.create({ email, passwordHash: hash, name, role: role || 'researcher' });
      await db.Wallet.create({ userId: user.id });
      return res.json({ message: 'Registered', user: { id: user.id, email: user.email, role: user.role } });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Server error' });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password, totp } = req.body;
      const user = await db.User.findOne({ where: { email }});
      if (!user) return res.status(400).json({ message: 'Invalid credentials' });
      const ok = await bcrypt.compare(password, user.passwordHash);
      if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

      if (user.is2faEnabled) {
        if (!totp) return res.status(400).json({ message: '2FA token required' });
        const ok2 = totpService.verifyToken(user.totpSecret, totp);
        if (!ok2) return res.status(400).json({ message: 'Invalid 2FA token' });
      }
      const token = jwt.sign({ id: user.id, role: user.role }, config.app.jwtSecret, { expiresIn: '7d' });
      return res.json({ token, user: { id: user.id, email: user.email, role: user.role }});
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Server error' });
    }
  },

  enable2fa: async (req, res) => {
    const secret = totpService.generateSecret(req.user.email);
    await db.User.update({ totpSecret: secret.base32 }, { where: { id: req.user.id } });
    return res.json({ secret: secret.base32, otpauth_url: secret.otpauth_url });
  },

  verify2faSetup: async (req, res) => {
    const { token } = req.body;
    const user = req.user;
    const ok = totpService.verifyToken(user.totpSecret, token);
    if (!ok) return res.status(400).json({ message: 'Invalid token' });
    await db.User.update({ is2faEnabled: true }, { where: { id: user.id }});
    return res.json({ message: '2FA enabled' });
  }
};
