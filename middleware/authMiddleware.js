const jwt = require('jsonwebtoken');
const JWT_SECRET = 'ambatukkam';

module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  // ambil token setelah "Bearer"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access Denied' });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // simpan user info ke req
    next();
  } catch (error) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

