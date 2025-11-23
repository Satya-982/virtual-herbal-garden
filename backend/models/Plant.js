const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    scientificName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    medicinalUses: {
      type: [String], // array of uses
      default: [],
    },
    modelUrl: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      default: 'https://placehold.co/150',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Plant', plantSchema);
