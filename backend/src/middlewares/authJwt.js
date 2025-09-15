const jwt = require('jsonwebtoken');
const config = require('../config/config');
const db = require('../db');

module.exports = {
  verifyToken: async (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token provided' });
    try {
      const decoded = jwt.verify(token, config.app.jwtSecret);
      const user = await db.User.findByPk(decoded.id);
      if (!user) return res.status(401).json({ message: 'User not found' });
      req.user = user;
      next();
    } catch (e) {
      return res.status(401).json({ message: 'Unauthorized', error: e.message });
    }
  }
};
