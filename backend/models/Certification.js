const mongoose = require("mongoose");

const CertificationSchema = new mongoose.Schema({
  title: String,
  issuer: String,
  date: String,
  file: String,
  userId: { type: String, required: true }
});

module.exports = mongoose.model("Certification", CertificationSchema);
