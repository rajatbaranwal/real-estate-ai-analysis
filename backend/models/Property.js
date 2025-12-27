const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({
  location: String,
  size: Number,
  price: Number,
  aiSuggestion: String,
  recommendedPrice: Number
});

module.exports = mongoose.model("Property", PropertySchema);
