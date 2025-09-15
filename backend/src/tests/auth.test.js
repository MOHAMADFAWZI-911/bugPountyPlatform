const request = require('supertest');
const app = require('../app');
const db = require('../db');

describe('Auth', () => {
  beforeAll(async () => {
    await db.sequelize.sync({ force: true });
  });

  test('Register and login', async () => {
    const email = 'test@example.com';
    await request(app).post('/api/auth/register').send({ email, password: 'Pass123!', name: 'Tester' }).expect(200);
    const res = await request(app).post('/api/auth/login').send({ email, password: 'Pass123!' }).expect(200);
    expect(res.body.token).toBeDefined();
  }, 10000);
});
