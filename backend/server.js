const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const { sequelize, Product } = require('./models/index');

dotenv.config();

// uploads papkasi bo'lmasa yaratib qo'yadi
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

const app = express();
app.use(cors({ origin: '*' }));
app.use('/uploads', express.static('uploads'));
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));

async function start() {
  try {
    await sequelize.sync({ force: false });
    console.log('✅ Baza ulandi!');

    const count = await Product.count();
    if (count === 0) {
      await Product.create({
        name: 'AirPods Max',
        description: 'Space Gray, Hi-Fi Sound',
        price: 550,
        stock: 10,
        category: 'elektronika',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
      });
      console.log("✅ Namuna mahsulot qo'shildi!");
    } else {
      // Uzum.uz URL ishlamaydi — mavjud mahsulotlarni yangilash
      await Product.update(
        { image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop' },
        { where: { image: 'https://images.uzum.uz/cl6v3sfn7rtg2qv05lrg/original.jpg' } }
      );
    }

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server http://localhost:${PORT} da ishlamoqda!`);
    });
  } catch (err) {
    console.error('❌ Server ishga tushmadi:', err.message);
    process.exit(1);
  }
}

start();
