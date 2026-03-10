const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  longDescription: { type: String },
  category: { type: String, enum: ['creative', 'technical', 'both'], default: 'technical' },
  tags: [{ type: String }],
  image: { type: String, default: '' },
  githubUrl: { type: String, default: '' },
  liveUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  year: { type: String, default: '2024' },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
