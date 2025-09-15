const db = require('../db');
const aiService = require('../services/aiService');

module.exports = {
  listMyReports: async (req, res) => {
    try {
      const reports = await db.Report.findAll({ where: { reporterId: req.user.id }, order: [['createdAt','DESC']]});
      return res.json({ reports });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Server error' });
    }
  },

  getReport: async (req, res) => {
    try {
      const id = req.params.id;
      const report = await db.Report.findByPk(id);
      if (!report) return res.status(404).json({ message: 'Not found' });
      const program = await db.Program.findByPk(report.programId);
      if (req.user.role !== 'admin' && req.user.id !== report.reporterId && req.user.id !== program.companyId) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      return res.json({ report });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Server error' });
    }
  }
};
