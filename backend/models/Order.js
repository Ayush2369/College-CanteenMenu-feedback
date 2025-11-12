const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  items: [{
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
    quantity: Number
  }],
  totalAmount: Number,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  status: { type: String, enum: ['Pending','Preparing','Delivered'], default: 'Pending' },
  contact: String
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);