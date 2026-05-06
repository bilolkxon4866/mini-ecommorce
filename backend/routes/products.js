const { Product, sequelize } = require('../models/index');
const express = require('express');
const router = express.Router();

// Barcha mahsulotlar yoki kategoriya bo'yicha filter
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const where = category ? { category } : {};
    const products = await Product.findAll({ where });
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

// Barcha kategoriyalar ro'yxati
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.findAll({
    attributes: [[sequelize.fn('DISTINCT', sequelize.col('category')), 'category']],  
    raw: true
    });
    res.json(categories.map(c => c.category));
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

module.exports = router;