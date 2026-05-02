const mongoose = require('mongoose');

const ScanSchema = new mongoose.Schema({
    timestamp: {
        type: Date,
        default: Date.now
    },
    plantType: {
        type: String,
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    isCorrectSpecies: {
        type: Boolean,
        required: true
    },
    results: [{
        label: String,
        confidence: Number,
        treatment: {
            description: String,
            actions: [String]
        }
    }],

    topConfidence: {
        type: Number
    }
});

module.exports = mongoose.model('Scan', ScanSchema);
