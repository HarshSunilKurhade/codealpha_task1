const Feedback = require('../models/Feedback');

exports.createFeedback = async (req, res) => {
  try {
    const { message, rating, orderId } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';
    const feedback = new Feedback({
      user: req.user.id,
      order: orderId || null,
      message,
      rating,
      image
    });
    await feedback.save();
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find().populate('user', 'username').populate('order', 'orderDate').sort({ createdAt: -1 });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ user: req.user.id }).populate('order', 'orderDate').sort({ createdAt: -1 });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
