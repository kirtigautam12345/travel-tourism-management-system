const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tourPackage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      required: true,
    },
    bookingDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
    totalAmount: { type: Number, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Booking", bookingSchema);
