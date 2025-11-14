const Listing = require("../models/listing.js");

module.exports.searchResults = async (req, res) => {
  const { q } = req.query;

  const allListings = await Listing.find({
    $or: [
      { location: { $regex: `^${q}`, $options: "i" } },
      { country: { $regex: `^${q}`, $options: "i" } },
      { title: { $regex: `^${q}`, $options: "i" } },
      { category: { $regex: `^${q}`, $options: "i" } },
    ],
  }).limit(5);

  if (allListings.length == 0) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }
  res.render("./listings/index.ejs", { allListings });
};
