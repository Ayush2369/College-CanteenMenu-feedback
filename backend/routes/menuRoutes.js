const express = require('express');
const router = express.Router();
const multer = require('multer');
const MenuItem = require('../models/MenuItem');
// comment out temporarily for testing
// const { protect, admin } = require('../middleware/auth');

// ✅ Multer setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // ensure uploads folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// ✅ Create menu item (with image upload)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, category, price, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const newItem = await MenuItem.create({ name, category, price, description, image });
    res.status(201).json(newItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Get all menu items
router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch menu items' });
  }
});

module.exports = router;
