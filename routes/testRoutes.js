const express = require('express');
const authenticate = require('../middleware/authenticate');

const router = express.Router();

router.get('/protected', authenticate, (req, res) => {
  res.json({
    success: true,
    message: 'You are authenticated',
    user: req.user,
  });
});

module.exports = router;