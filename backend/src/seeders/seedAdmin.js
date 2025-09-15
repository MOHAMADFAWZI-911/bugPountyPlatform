const db = require('../db');
const bcrypt = require('bcrypt');

const run = async () => {
  await db.sequelize.sync();
  const password = await bcrypt.hash('Admin123!', 10);
  const existing = await db.User.findOne({ where: { email: 'admin@bugbounty.local' }});
  if (!existing) {
    await db.User.create({ email: 'admin@bugbounty.local', passwordHash: password, name: 'Admin', role: 'admin', kycStatus: 'approved', verified: true });
    console.log('Admin user created: admin@bugbounty.local / Admin123!');
  } else {
    console.log('Admin exists');
  }
  process.exit(0);
};

run().catch(e => { console.error(e); process.exit(1); });
