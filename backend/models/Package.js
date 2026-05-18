const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    destination: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: String, required: true },
    imageUrl: {
      type: String,
      default: "https://via.placeholder.com/400x300?text=Tour+Package",
    },
    itinerary: [{ day: Number, activity: String }],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Package", packageSchema);
