const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    passwordHash: { type: DataTypes.STRING },
    role: { type: DataTypes.ENUM('researcher','company','provider','admin'), defaultValue: 'researcher' },
    name: { type: DataTypes.STRING },
    kycStatus: { type: DataTypes.ENUM('pending','approved','rejected'), defaultValue: 'pending' },
    totpSecret: { type: DataTypes.STRING, allowNull: true },
    is2faEnabled: { type: DataTypes.BOOLEAN, defaultValue: false },
    verified: { type: DataTypes.BOOLEAN, defaultValue: false },
    points: { type: DataTypes.INTEGER, defaultValue: 0 },
    badges: { type: DataTypes.JSONB, defaultValue: [] },
    lang: { type: DataTypes.STRING, defaultValue: 'en' }
  }, {
    tableName: 'users',
    timestamps: true
  });

  return User;
};
