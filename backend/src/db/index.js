const { Sequelize } = require('sequelize');
const config = require('../config/config');

const sequelize = new Sequelize(
  config.db.database,
  config.db.username,
  config.db.password,
  {
    host: config.db.host,
    port: config.db.port,
    dialect: config.db.dialect,
    logging: false
  }
);

const db = { Sequelize, sequelize };

// Models
db.User = require('../models/user')(sequelize);
db.Program = require('../models/program')(sequelize);
db.Report = require('../models/report')(sequelize);
db.Wallet = require('../models/wallet')(sequelize);
db.Course = require('../models/course')(sequelize);

// Associations
db.User.hasOne(db.Wallet, { foreignKey: 'userId' });
db.Wallet.belongsTo(db.User, { foreignKey: 'userId' });

db.User.hasMany(db.Report, { foreignKey: 'reporterId' });
db.Report.belongsTo(db.User, { foreignKey: 'reporterId' });

db.Program.hasMany(db.Report, { foreignKey: 'programId' });
db.Report.belongsTo(db.Program, { foreignKey: 'programId' });

module.exports = db;
