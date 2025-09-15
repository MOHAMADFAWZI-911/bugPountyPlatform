const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Course = sequelize.define('Course', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    content: { type: DataTypes.JSONB, defaultValue: [] }
  }, { tableName: 'courses' });
  return Course;
};
