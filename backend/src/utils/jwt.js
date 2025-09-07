const jwt = require('jsonwebtoken');
const { JWT_SECRET } = process.env;

function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' }); // 7 jours de validité
}

module.exports = { generateToken };