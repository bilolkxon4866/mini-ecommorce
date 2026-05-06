const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cart = sequelize.define('Cart', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  productId: { type: DataTypes.INTEGER, allowNull: false },
  quantity: { type: DataTypes.INTEGER, defaultValue: 1 }
});

Cart.associate = (models) => {
  Cart.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  Cart.belongsTo(models.Product, { foreignKey: 'productId', as: 'product' });
};

module.exports = Cart;