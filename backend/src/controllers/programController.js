const db = require('../db');
const aiService = require('../services/aiService');

module.exports = {
  createProgram: async (req, res) => {
    try {
      const { name, description, isPrivate, rewardCurrency, scope } = req.body;
      const program = await db.Program.create({
        companyId: req.user.id,
        name, description, isPrivate, rewardCurrency, scope
      });
      return res.json({ program });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Server error' });
    }
  },

  listPrograms: async (req, res) => {
    const programs = await db.Program.findAll();
    return res.json({ programs });
  },

  submitReport: async (req, res) => {
    try {
      const { programId, title, description, steps } = req.body;
      const existing = await db.Report.findAll({ where: { programId }});
      const dup = await aiService.duplicateCheck(description, existing);
      const ai = await aiService.estimateSeverity(`${title}\n${description}\n${steps}`);
      const report = await db.Report.create({
        programId, reporterId: req.user.id, title, description, steps,
        isDuplicate: dup.isDuplicate, aiScore: ai.score, severity: (ai.score > 0.8 ? 'critical' : ai.score > 0.6 ? 'high' : ai.score > 0.3 ? 'medium' : 'low')
      });
      return res.json({ report, duplicate: dup });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ message: 'Server error' });
    }
  }
};
