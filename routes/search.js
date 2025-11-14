const express = require("express");
const router = express.Router();
const searchController = require("../controllers/search.js");
const wrapAsync = require("../UTILS/wrapAsync.js");

// search //
router.get("/search", wrapAsync(searchController.searchResults));

module.exports = router;
