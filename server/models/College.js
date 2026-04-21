const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema({
  // BASIC
  short: String,
  name: String,
  logo: String, // image URL
  location: String,
  state: String,
  type: String,
  images: [String],
  // OVERVIEW
  overview: String,

  // RANKING
  ranking: {
    nirf: String,
    indiaToday: String,
    outlook: String,
  },

  // COURSES
  courses: [
    {
      name: String,
      duration: String,
      fees: String,
    }
  ],

  // ADMISSIONS
  admissions: {
    exams: [String], // ["JEE", "CAT"]
    process: String,
    eligibility: String,
  },

  // FEES (overall summary)
  fees: {
    avg: String,
    range: String,
  },

  // PLACEMENTS
  placements: {
    average: String,
    highest: String,
    percentage: String,
  },
  campusSize: Number,
 

  // EXTRA
  rating: String, // overall rating
}, { timestamps: true });

module.exports = mongoose.model("College", collegeSchema);