const router = require('express').Router();
const { requireAuth, requireRole } = require('../middlewares/auth');
const db = require('../db'); // <-- आपके प्रोजेक्ट के अनुसार

router.use(requireAuth, requireRole('ADMIN'));

router.get('/stats', async (req, res, next) => {
  try {
    const [{ count: users }]   = await db.query('SELECT COUNT(*)::int AS count FROM users');
    const [{ count: stores }]  = await db.query('SELECT COUNT(*)::int AS count FROM stores');
    const [{ count: ratings }] = await db.query('SELECT COUNT(*)::int AS count FROM ratings');
    res.json({ users, stores, ratings });
  } catch (e) { next(e); }
});

router.get('/users', async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const rows = q
      ? await db.query(
          `SELECT id,name,email,address,role FROM users 
           WHERE name ILIKE $1 OR email ILIKE $1 ORDER BY id DESC`,
          [`%${q}%`]
        )
      : await db.query(`SELECT id,name,email,address,role FROM users ORDER BY id DESC`);
    res.json(rows);
  } catch (e) { next(e); }
});

router.get('/stores', async (req,res,next)=>{
  try{
    const q = (req.query.q||'').trim();
    const rows = q
      ? await db.query(
          `SELECT id,name,email,address,overallRating FROM stores
           WHERE name ILIKE $1 OR address ILIKE $1 ORDER BY id DESC`,
          [`%${q}%`]
        )
      : await db.query(`SELECT id,name,email,address,overallRating FROM stores ORDER BY id DESC`);
    res.json(rows);
  }catch(e){ next(e); }
});

module.exports = router;