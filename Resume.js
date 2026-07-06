const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  resume: String,

  summary: String,

  overall_score: Number,

  ats_score: Number,

  experience_level: String,

  technical_skills: [String],

  soft_skills: [String],

  missing_skills: [String],

  strengths: [String],

  improvements: [String],

  recommended_roles: [String],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Resume", ResumeSchema);