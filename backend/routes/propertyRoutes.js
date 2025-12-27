const express = require("express");
const Property = require("../models/Property");

const router = express.Router();

/**
 * POST: Analyze property in real time and save to MongoDB
 */
router.post("/analyze", async (req, res) => {
  try {
    const { location, size, price } = req.body;

    // ---- Real-time analysis logic ----
    const pricePerSqft = price / size;
    let aiSuggestion = "";

    if (pricePerSqft > 12000) {
      aiSuggestion =
        "The property is priced above the average market value. A price reduction could improve buyer interest.";
    } else if (pricePerSqft > 8000) {
      aiSuggestion =
        "The property is priced close to the market value. Minor pricing adjustments may improve competitiveness.";
    } else {
      aiSuggestion =
        "The property is priced below the market value. A moderate price increase is recommended.";
    }

    // Location-based demand enhancement
    const highDemandCities = ["mumbai", "delhi", "bangalore", "hyderabad"];
    if (highDemandCities.includes(location.toLowerCase())) {
      aiSuggestion +=
        " This location generally experiences higher demand, which positively influences property value.";
    }

    // ---- Save to MongoDB ----
    const savedProperty = await Property.create({
      location,
      size,
      price,
      recommendedPrice: Math.round(price * 1.08),
      aiSuggestion
    });

    // ---- Send response to frontend ----
    res.json(savedProperty);
  } catch (error) {
    console.error("Property analysis error:", error);
    res.status(500).json({ error: "Property analysis failed" });
  }
});

/**
 * GET: Fetch all stored properties from MongoDB
 */
router.get("/", async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch properties" });
  }
});

module.exports = router;
