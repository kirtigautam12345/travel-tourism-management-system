const express = require("express");
const router = express.Router();
const Package = require("../models/Package");

// Get all packages with advanced search/filtering
router.get("/", async (req, res) => {
  try {
    const { keyword, maxPrice } = req.query;

    let query = {};
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { destination: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }
    if (maxPrice) {
      query.price = { $lte: Number(maxPrice) };
    }

    const packages = await Package.find(query);
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const tourPackage = await Package.findById(req.params.id);
    if (!tourPackage)
      return res.status(404).json({ message: "Package not found" });
    res.json(tourPackage);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

router.post("/", async (req, res) => {
  try {
    const newPackage = new Package(req.body);
    const savedPackage = await newPackage.save();
    res.status(201).json(savedPackage);
  } catch (error) {
    res.status(400).json({ message: "Bad Request", error });
  }
});

module.exports = router;
