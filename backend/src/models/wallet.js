const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Wallet = sequelize.define('Wallet', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER },
    balanceUSD: { type: DataTypes.FLOAT, defaultValue: 0 },
    balanceEGP: { type: DataTypes.FLOAT, defaultValue: 0 },
    balanceCrypto: { type: DataTypes.JSONB, defaultValue: {} }
  }, { tableName: 'wallets' });
  return Wallet;
};
