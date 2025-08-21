const { Store, Rating, sequelize } = require('../models');

async function createStore(req, res) {
  const { name, email, address, ownerId } = req.body;
  try {
    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json(store);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
}

async function listStores(req, res) {
  const { search, sort = 'name', order = 'ASC', page = 1, pageSize = 20 } = req.query;
  const offset = (page - 1) * pageSize;
  const where = {};
  if (search) {
    where.name = { [require('sequelize').Op.iLike]: `%${search}%` };
  }
  try {
    const stores = await Store.findAll({
      where,
      order: [[sort, order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC']],
      offset: parseInt(offset),
      limit: parseInt(pageSize),
      attributes: {
        include: [
          [sequelize.literal(`(
            SELECT COALESCE(ROUND(AVG("rating")::numeric,2),0)
            FROM "Ratings" AS r
            WHERE r."storeId" = "Store"."id"
          )`), 'overallRating']
        ]
      }
    });
    res.json(stores);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
}

async function submitRating(req, res) {
  const userId = req.user.id;
  const storeId = parseInt(req.params.id);
  const { rating } = req.body;
  if (![1,2,3,4,5].includes(rating)) return res.status(400).json({ message: 'Rating must be 1-5' });
  try {
    // upsert
    const existing = await Rating.findOne({ where: { userId, storeId }});
    if (existing) {
      existing.rating = rating;
      await existing.save();
    } else {
      await Rating.create({ userId, storeId, rating });
    }
    const avg = await Rating.findAll({
      where: { storeId },
      attributes: [[sequelize.fn('AVG', sequelize.col('rating')), 'avgRating']]
    });
    const val = parseFloat(avg[0].get('avgRating') || 0).toFixed(2);
    res.json({ success: true, avgRating: val });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
}

module.exports = { createStore, listStores, submitRating };
