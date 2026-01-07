const mongoose = require('mongoose');

const nailSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    imageUrl: { type: String },
    category: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Nail', nailSchema);
