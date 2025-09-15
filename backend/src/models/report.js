const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Report = sequelize.define('Report', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    programId: { type: DataTypes.INTEGER },
    reporterId: { type: DataTypes.INTEGER },
    title: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    steps: { type: DataTypes.TEXT },
    severity: { type: DataTypes.ENUM('low','medium','high','critical'), defaultValue: 'low' },
    status: { type: DataTypes.ENUM('new','triaged','accepted','rejected','fixed'), defaultValue: 'new' },
    isDuplicate: { type: DataTypes.BOOLEAN, defaultValue: false },
    aiScore: { type: DataTypes.FLOAT, defaultValue: 0.0 }
  }, { tableName: 'reports' });
  return Report;
};
