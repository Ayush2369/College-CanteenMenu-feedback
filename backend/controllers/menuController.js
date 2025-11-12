const MenuItem = require('../models/MenuItem');

exports.getMenu = async (req, res) => {
  const items = await MenuItem.find().sort({ createdAt: -1 });
  res.json(items);
};

exports.addMenuItem = async (req, res) => {
  const data = req.body;
  if (req.file) data.imageUrl = '/uploads/' + req.file.filename;
  const item = await MenuItem.create(data);
  res.status(201).json(item);
};

exports.updateMenuItem = async (req, res) => {
  const { id } = req.params;
  const item = await MenuItem.findByIdAndUpdate(id, req.body, { new: true });
  res.json(item);
};

exports.deleteMenuItem = async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};