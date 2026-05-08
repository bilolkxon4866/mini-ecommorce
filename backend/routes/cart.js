const express = require('express');
const auth = require('../middleware/auth');
const { Cart, Product } = require('../models/index');

const router = express.Router();

router.use(auth);

router.post('/add', async (req, res) => {
  const { productId } = req.body;
  const userId = req.user.id;

  try {
    let cartItem = await Cart.findOne({ where: { userId, productId } });
    if (cartItem) {
      cartItem.quantity += 1;
      await cartItem.save();
    } else {
      await Cart.create({ userId, productId, quantity: 1 });
    }
    res.json({ msg: "Savatga qo'shildi" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

router.get('/', async (req, res) => {
  const userId = req.user.id;
  try {
    const cart = await Cart.findAll({
      where: { userId },
      include: [{ model: Product, as: 'product' }]
    });
    res.json({ items: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

module.exports = router;
