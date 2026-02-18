const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  disability: { type: String },
  contactNumber: { type: String },
  dateOfBirth: { type: Date },
  gender: { type: String },
  avatar: { type: String },
  // Add more fields as needed (bio, avatar, etc.)
});

module.exports = mongoose.model('User', userSchema);