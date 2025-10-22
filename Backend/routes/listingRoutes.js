const express = require("express");
const { getAllListings, getListingById, createListing } = require("../controllers/listingController");

const router = express.Router();

router.get("/", getAllListings);
router.get("/:id", getListingById); 
router.post("/", createListing);

module.exports = router;
