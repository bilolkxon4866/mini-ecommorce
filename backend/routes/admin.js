const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });


const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');
const { Product, Order, User, Cart } = require('../models/index');

// Barcha routelarda avval auth, keyin isAdmin tekshiriladi
router.use(auth, isAdmin);

// ========== MAHSULOTLAR ==========

// Mahsulot qo'shish
router.post('/products', upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;
    if (!name || !price) return res.status(400).json({ msg: 'Nom va narx majburiy' });
    const image = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : req.body.image;
    const product = await Product.create({ name, description, price, image, stock, category });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

// Mahsulot tahrirlash
router.put('/products/:id', upload.single('image'), async (req, res) => {
  if (req.file) {
  req.body.image = `http://localhost:5000/uploads/${req.file.filename}`;
}
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Mahsulot topilmadi' });
    await product.update(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

// Mahsulot o'chirish
router.delete('/products/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Mahsulot topilmadi' });
    await product.destroy();
    res.json({ msg: 'Mahsulot o\'chirildi' });
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

// ========== BUYURTMALAR ==========

// Barcha buyurtmalarni ko'rish
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

// Buyurtma statusini o'zgartirish
router.put('/orders/:id', async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ msg: 'Buyurtma topilmadi' });
    const { status } = req.body;
    const validStatuses = ['pending', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ msg: 'Noto\'g\'ri status' });
    }
    await order.update({ status });
    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

// ========== FOYDALANUVCHILAR ==========

// Barcha userlarni ko'rish
router.get('/users', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'isAdmin', 'createdAt']
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

// ========== STATISTIKA ==========

router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalProducts = await Product.count();
    const totalOrders = await Order.count();
    const orders = await Order.findAll({ attributes: ['total'] });
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

    res.json({ totalUsers, totalProducts, totalOrders, totalRevenue });
  } catch (err) {
    res.status(500).json({ msg: 'Server xatosi' });
  }
});

module.exports = router;