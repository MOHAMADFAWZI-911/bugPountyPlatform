const speakeasy = require('speakeasy');
module.exports = {
  generateSecret: (email) => {
    return speakeasy.generateSecret({ length: 20, name: `BugBounty(${email})` });
  },
  verifyToken: (secret, token) => {
    return speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 1
    });
  }
};
