const express = require('express');
const auth = require('../middleware/auth');
const { Cart, Product, Order } = require('../models/index');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  try {
    const orders = await Order.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

router.post('/', async (req, res) => {
  const userId = req.user.id;
  try {
    const cartItems = await Cart.findAll({
      where: { userId },
      include: [{ model: Product, as: 'product' }]
    });

    if (cartItems.length === 0) return res.status(400).json({ msg: "Savat bo'sh" });

    let total = 0;
    for (let item of cartItems) {
      total += item.product.price * item.quantity;
    }

    await Order.create({ userId, total });
    await Cart.destroy({ where: { userId } });

    res.json({ msg: 'Buyurtma muvaffaqiyatli yaratildi!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

module.exports = router;
