const express = require('express');
const auth = require('../middleware/auth');
const { Cart, Product, Order } = require('../models/index');

const router = express.Router();
router.use(auth);


router.get('/', async (req, res) => {
    const products = await Product.findAll(); // try/catch yo'q!
    res.json(products);
});


router.post('/', async (req, res) => {
  const userId = req.user.id;

  const cartItems = await Cart.findAll({
    where: { userId },
    include: [{ model: Product, as: 'product' }]
  });

  if (cartItems.length === 0) return res.status(400).json({ msg: 'Savat bo‘sh' });

  let total = 0;
  for (let item of cartItems) {
    total += item.product.price * item.quantity;
  }

  await Order.create({ userId, total });
  await Cart.destroy({ where: { userId } }); // Savatni tozalash

  res.json({ msg: 'Buyurtma muvaffaqiyatli yaratildi!' });
});

module.exports = router;