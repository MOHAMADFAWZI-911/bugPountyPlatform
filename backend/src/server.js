const app = require('./app');
const config = require('./config/config');

const port = config.app.port || 4000;
app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
