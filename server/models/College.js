const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema({
  short: String,
  name: String,
  location: String,
  state: String,
  type: String,
  avg: String,
  placement: String,
  rating: String,
  courses: [String],
});

module.exports = mongoose.model("College", collegeSchema);