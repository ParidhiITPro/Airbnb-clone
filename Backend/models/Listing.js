const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
    title: String,
    location: String,
    category: String,
    price: Number,
    image: String,
    description: String,
    host: { type: mongoose.Schema.Types.ObjectId, ref: "User"},
})

module.exports = mongoose.model('Listing', listingSchema)