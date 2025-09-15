require('dotenv').config();
module.exports = {
  app: {
    port: process.env.APP_PORT || 4000,
    jwtSecret: process.env.JWT_SECRET || "change_this_jwt_secret",
    frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000"
  },
  db: {
    username: process.env.DB_USER || "bbuser",
    password: process.env.DB_PASS || "bbpass",
    database: process.env.DB_NAME || "bugbounty",
    host: process.env.DB_HOST || "localhost",
    dialect: "postgres",
    port: process.env.DB_PORT || 5432
  },
  redis: {
    host: process.env.REDIS_HOST || "localhost",
    port: process.env.REDIS_PORT || 6379
  },
  openai: {
    apiKey: process.env.OPENAI_API_KEY || ""
  }
};
