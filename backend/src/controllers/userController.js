const db = require('../db');
const ocrService = require('../services/ocrService_stub');

module.exports = {
  uploadKYC: async (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
      const extract = await ocrService.ocrExtract(req.file.path);
      await db.User.update({ kycStatus: 'pending' }, { where: { id: req.user.id }});
      return res.json({ message: 'KYC uploaded', extract });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Server error' });
    }
  },

  me: async (req, res) => {
    const user = await db.User.findByPk(req.user.id, { attributes: { exclude: ['passwordHash','totpSecret'] }});
    return res.json({ user });
  },

  adminListPendingKYC: async (req, res) => {
    const pending = await db.User.findAll({ where: { kycStatus: 'pending' }});
    return res.json({ pending });
  },

  adminApproveKYC: async (req, res) => {
    const { userId, approve } = req.body;
    await db.User.update({ kycStatus: approve ? 'approved' : 'rejected', verified: approve }, { where: { id: userId }});
    return res.json({ message: 'done' });
  }
};
