const Feedback = require('../models/Feedback.js');
exports.addFeedback = async (req, res) => {
  const fb = await Feedback.create(req.body);
  res.status(201).json(fb);
};
exports.getFeedbacks = async (req, res) => {
  const f = await Feedback.find().sort({ createdAt: -1 });
  res.json(f);
};