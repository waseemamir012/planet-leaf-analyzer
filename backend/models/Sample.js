const mongoose = require('mongoose');

const SampleSchema = new mongoose.Schema({
    plantType: {
        type: String,
        required: true,
        index: true
    },
    label: {
        type: String,
        required: true,
        index: true
    },
    labelIdx: {
        type: Number,
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    path: {
        type: String,
        required: true,
        unique: true
    },
    addedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Sample', SampleSchema);
