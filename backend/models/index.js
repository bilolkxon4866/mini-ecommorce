const sequelize = require('../config/database');

const User = require('./user');
const Product = require('./product');
const Cart = require('./cart');
const Order = require('./order');

const models = { User, Product, Cart, Order };

Object.keys(models).forEach(modelName => {
  if (typeof models[modelName].associate === 'function') {
    models[modelName].associate(models);
  }
});

module.exports = { ...models, sequelize };