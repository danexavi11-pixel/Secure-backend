import express from 'express';
import User from '../models/User.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  const users = await User.find({}, 'name email');
  res.json(users);
});

export default router;
