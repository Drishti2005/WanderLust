require('dotenv').config();
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

async function run() {
  await mongoose.connect("mongodb://localhost:27017/wanderlust");

  const listings = await Listing.find({ "geometry.type": { $exists: false } });
  for (let listing of listings) {
    const geoData = await geocodingClient.forwardGeocode({
      query: listing.location,
      limit: 1
    }).send();

    if (geoData.body.features.length) {
      listing.geometry = geoData.body.features[0].geometry;
      await listing.save();
      console.log(`Updated ${listing.title}`);
    }
  }

  await mongoose.disconnect();
}

run();
