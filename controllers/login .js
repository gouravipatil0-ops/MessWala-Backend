const jwt = require('jsonwebtoken');

const token = jwt.sign(
  { userId: admin._id, messId: admin.messId },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN }
);