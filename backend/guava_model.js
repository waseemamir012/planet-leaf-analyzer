const path = require('path');
const fs = require('fs');
const ort = require('onnxruntime-node');

class GuavaModel {
    constructor() {
        this.modelName = 'tf_efficientnet_b3_ns';
        // 5 Model Classes (alphabetical order)
        this.labels = [
            "Disease Free", "Phytopthora", "Red rust", "Scab", "Styler and Root"
        ];
        this.session = null;
    }

    async init() {
        const modelPath = path.join(__dirname, 'guava_model.onnx');
        try {
            if (fs.existsSync(modelPath)) {
                this.session = await ort.InferenceSession.create(modelPath);
                console.log("Guava ONNX model loaded.");
            } else {
                console.warn(`Guava model file not found. Using Simulation Mode.`);
            }
        } catch (e) {
            console.error("Guava model init failed:", e);
        }
    }

    async verifySpecies(inputTensor, filename = "", colorStats = {}) {
        if (!this.session) {
            return colorStats.isMostlyGreen || colorStats.hasBrownSpots || colorStats.hasOrangeRust;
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
            // Simulation Logic
            let winnerIdx = 0; // Default: Disease Free
            const name = (filename || "").toLowerCase();
            
            if (name.includes("red_rust") || name.includes("red rust")) {
                winnerIdx = 2; // Red rust
            } else if (name.includes("scab")) {
                winnerIdx = 3; // Scab
            } else if (name.includes("stylar") || name.includes("styler") || name.includes("root")) {
                winnerIdx = 4; // Styler and Root
            } else if (name.includes("phytopthora")) {
                winnerIdx = 1; // Phytopthora
            } else if (colorStats.hasOrangeRust) {
                winnerIdx = 2; // Red rust fallback
            }
            
            return this.labels.map((_, i) => (i === winnerIdx ? 5.0 : -2.0));
        }
    }

    getLabels() {
        return this.labels;
    }
}

module.exports = new GuavaModel();
