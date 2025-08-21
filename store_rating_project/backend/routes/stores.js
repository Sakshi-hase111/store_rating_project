const express = require('express');
const router = express.Router();
const { createStore, listStores, submitRating } = require('../controllers/storeController');
const { requireAuth } = require('../middlewares/auth');

router.post('/', createStore); // ideally admin-only; keep simple
router.get('/', listStores);
router.post('/:id/rate', requireAuth, submitRating);

module.exports = router;
