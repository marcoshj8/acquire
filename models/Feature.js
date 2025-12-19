"use strict"

// models/Feature.js
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const FeatureSchema = new mongoose.Schema({
  features: Array,
  featureCount: Number,
  scalerVersion: String,
  createdAt: Date,
  targetDate: Date,
  dailyValues: Array,
  kunnaMeta: {
    alias: String,
    name: String,
    daysUsed: Array
  },
  fetchMeta: {
    timeStart: Date,
    timeEnd: Date
  },
  source: String
});

module.exports = mongoose.model("Feature", FeatureSchema);
