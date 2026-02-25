const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Lost', 'Found'], required: true },
  location: { type: String, required: true },
  date: { type: Date, required: true },
  contact: { type: String, required: true },
  status: { type: String, default: 'Active' }, // 初始状态为 Active [cite: 63]
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);