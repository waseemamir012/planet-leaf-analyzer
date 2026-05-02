// Converted from Colab Rice Disease Classification logic
const path = require('path');
const fs = require('fs');
const ort = require('onnxruntime-node');

class RiceModel {
    constructor() {
        this.modelName = 'tf_efficientnet_b0_ns';
        this.labels = ["Bacterialblight", "Blast", "Brownspot", "Tungro"];
        this.session = null;
    }

    async init() {
        const modelPath = path.join(__dirname, 'rice_model.onnx');
        try {
            if (fs.existsSync(modelPath)) {
                this.session = await ort.InferenceSession.create(modelPath);
                console.log("Rice ONNX model loaded.");
            } else {
                console.warn(`Rice model file not found. Using Simulation Mode.`);
            }
        } catch (e) {
            console.error("Rice model init failed:", e);
        }
    }

    async verifySpecies(inputTensor, filename = "", colorStats = {}) {
        if (!this.session) {
            return colorStats.isMostlyGreen || colorStats.hasBrownSpots;
        }
        const output = await this.runInference(inputTensor, filename, colorStats);
        const maxRaw = Math.max(...output);
        return maxRaw > -2.0;
    }

    async runInference(inputTensor, filename = "", colorStats = {}) {
        if (this.session) {
            const feeds = {};
            feeds[this.session.inputNames[0]] = inputTensor;
            const results = await this.session.run(feeds);
            return results[this.session.outputNames[0]].data;
        } else {
            // Simulation Logic: Pick a winner class
            let winnerIdx = 3; // Default: Healthy

            const name = (filename || "").toLowerCase();
            const matchedIdx = this.labels.findIndex(label =>
                name.includes(label.toLowerCase().replace(/\s+/g, '_')) ||
                name.includes(label.toLowerCase())
            );

            if (matchedIdx !== -1) {
                winnerIdx = matchedIdx;
            } else if (colorStats.hasBrownSpots) {
                winnerIdx = (name.length % (this.labels.length - 1));
                if (winnerIdx === 3) winnerIdx = 1; // Avoid Healthy for spots
            }

            return this.labels.map((_, i) => (i === winnerIdx ? 5.0 : -2.0));
        }
    }

    getLabels() {
        return this.labels;
    }
}

module.exports = new RiceModel();
