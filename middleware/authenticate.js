const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const authenticate = async (req, res, next) => {
  try {
    // 1) Header madhun token kadhne
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token is missing',
      });
    }

    const token = authHeader.split(' ')[1];

    // 2) Token verify karne
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      const message =
        err.name === 'TokenExpiredError'
          ? 'Token has expired, please login again'
          : 'Invalid token';
      return res.status(401).json({ success: false, message });
    }

    // 3) Database madhe admin active aahe ka check karne
    const admin = await Admin.findById(decoded.userId).select('_id isActive');

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Admin not found or deactivated',
      });
    }

    // 4) req.user set karne (messId token madhun, body madhun nahi)
    req.user = {
      userId: decoded.userId,
      messId: decoded.messId,
    };

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticate;