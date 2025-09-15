const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { sequelize } = require('./db');
const config = require('./config/config');

const app = express();
app.use(cors({ origin: config.app.frontendUrl }));
app.use(bodyParser.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/programs', require('./routes/programs'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/courses', require('./routes/courses'));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const startDb = async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    await sequelize.sync({ alter: true });
    console.log('DB synced');
  } catch (e) {
    console.error("DB sync failed", e);
  }
};

startDb().catch(e => console.error("DB init error", e));

module.exports = app;
