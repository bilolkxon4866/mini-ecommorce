const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize } = require('./models/index');

dotenv.config();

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
    await sequelize.sync({ alter: true });
    console.log('✅ PostgreSQL ulandi va jadvallar yaratildi');

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server http://localhost:${PORT} da ishlamoqda`);
    });
  } catch (err) {
    console.error('❌ Xatolik:', err);
  }
}

start();




// xolmamatovbilolxon2@gmail.com