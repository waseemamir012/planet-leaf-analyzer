const path = require('path');
const fs = require('fs');
const ort = require('onnxruntime-node');

class RiceModel {
    constructor() {
        this.modelName = 'tf_efficientnet_b0_ns';
        // EXACT alphabetical order match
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
            // Simulation Logic
            const diseaseMap = {
                'bacterialblight': 'Bacterialblight',
                'bacterial_blight': 'Bacterialblight',
                'blast': 'Blast',
                'brownspot': 'Brownspot',
                'brown_spot': 'Brownspot',
                'tungro': 'Tungro'
            };
            let winnerIdx = 0; // default
            const name = (filename || "").toLowerCase();
            for (const [key, label] of Object.entries(diseaseMap)) {
                if (name.includes(key)) {
                    const idx = this.labels.findIndex(l => l === label);
                    if (idx !== -1) {
                        winnerIdx = idx;
                        break;
                    }
                }
            }
            return this.labels.map((_, i) => (i === winnerIdx ? 5.0 : -2.0));
        }
    }

    getLabels() {
        return this.labels;
    }
}

module.exports = new RiceModel();
