const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  companyLogo: String,
  companyName: String,
  jobType: String,
  jobTitle: String,
  experience: String,
  jobCategory: String,
  jobLocation: String,
  disability: String,
  companySize: String,
  jobSalary: String,
  application_url: String,
  bio: String,
  responsibilities: String,
  skill: String,
  jobRole: String,
  ideal: String,
  perks: String,
  hiring: String,
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', jobSchema);