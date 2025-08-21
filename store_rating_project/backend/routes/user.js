const router = require('express').Router();
const { requireAuth } = require('../middlewares/auth');
const bcrypt = require('bcrypt');
const db = require('../db');

router.put('/password', requireAuth, async (req,res,next)=>{
  try{
    const { oldPassword, newPassword } = req.body;
    if(!oldPassword || !newPassword) return res.status(400).json({message:'Missing fields'});

    const [user] = await db.query(`SELECT id,password FROM users WHERE id=$1`, [req.user.id]);
    const ok = await bcrypt.compare(oldPassword, user.password);
    if(!ok) return res.status(400).json({message:'Old password incorrect'});


    const hashed = await bcrypt.hash(newPassword,10);
    await db.query('UPDATE users SET password=$1 WHERE id=$2', [hashed, req.user.id]);
    res.json({message:'Password updated'});
  }catch(e){ next(e); }
});

module.exports = router;