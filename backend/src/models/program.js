const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Program = sequelize.define('Program', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    companyId: { type: DataTypes.INTEGER },
    name: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    isPrivate: { type: DataTypes.BOOLEAN, defaultValue: false },
    rewardCurrency: { type: DataTypes.ENUM('USD','EGP','CRYPTO'), defaultValue: 'USD' },
    scope: { type: DataTypes.JSONB, defaultValue: { inScope: [], outScope: [] } }
  }, { tableName: 'programs' });
  return Program;
};
