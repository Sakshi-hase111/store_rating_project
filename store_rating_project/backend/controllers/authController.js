const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const pwdRegex = /^(?=.{8,16}$)(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]).*$/;

async function register(req, res) {
  const { name, email, password, address } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  if (!pwdRegex.test(password)) return res.status(400).json({ message: 'Password must be 8-16 with at least 1 uppercase and 1 special char' });
  try {
    const exists = await User.findOne({ where: { email }});
    if (exists) return res.status(400).json({ message: 'Email already used' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, address, role: 'USER' });
    return res.status(201).json({ id: user.id, email: user.email, role: user.role });
  } catch (err) { console.error(err); return res.status(500).json({ message: 'Server error' }); }
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email }});
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role }});
}

module.exports = { register, login };
