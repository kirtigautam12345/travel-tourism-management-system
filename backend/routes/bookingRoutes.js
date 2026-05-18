const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const { protect } = require("../middleware/authMiddleware");

// Create a new booking (Protected)
router.post("/", protect, async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(400).json({ message: "Bad Request", error });
  }
});

// Get user's bookings (Protected)
router.get("/user/:userId", protect, async (req, res) => {
  try {
    // Ensure users can only fetch their own bookings unless admin
    if (req.user.userId !== req.params.userId) {
      return res.status(403).json({ message: "Forbidden access" });
    }
    const bookings = await Booking.find({ user: req.params.userId }).populate(
      "tourPackage",
    );
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

// Cancel a booking (Protected)
router.put("/:id/cancel", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Check ownership
    if (booking.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Forbidden access" });
    }

    booking.status = "Cancelled";
    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

module.exports = router;
