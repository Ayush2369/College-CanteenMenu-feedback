const Order = require('../models/Order');
exports.createOrder = async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
};
exports.getOrders = async (req, res) => {
  const orders = await Order.find().populate('items.item').sort({ createdAt: -1 });
  res.json(orders);
};
exports.updateOrderStatus = async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json(order);
};