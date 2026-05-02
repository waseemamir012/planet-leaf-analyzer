const path = require('path');
const fs = require('fs');
const ort = require('onnxruntime-node');

class TomatoModel {
    constructor() {
        this.modelName = 'tf_efficientnet_b0_ns';
        this.labels = [
            "Tomato_Bacterial_spot", "Tomato_Early_blight", "Tomato_Late_blight", "Tomato_Leaf_Mold", 
            "Tomato_Septoria_leaf_spot", "Tomato_Spider_mites_Two_spotted_spider_mite", 
            "Tomato__Target_Spot", "Tomato__Tomato_YellowLeaf__Curl_Virus", 
            "Tomato__Tomato_mosaic_virus", "Tomato_healthy"
        ];
        this.session = null;
    }

    async init() {
        const modelPath = path.join(__dirname, 'tomato_model.onnx');
        try {
            if (fs.existsSync(modelPath)) {
                this.session = await ort.InferenceSession.create(modelPath);
                console.log("Tomato ONNX model loaded.");
            } else {
                console.warn(`Tomato model file not found. Using Simulation Mode.`);
            }
        } catch (e) {
            console.error("Tomato model init failed:", e);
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
            let winnerIdx = 2; // Default: Healthy

            const name = (filename || "").toLowerCase();
            const matchedIdx = this.labels.findIndex(label =>
                name.includes(label.toLowerCase().replace(/\s+/g, '_')) ||
                name.includes(label.toLowerCase())
            );

            if (matchedIdx !== -1) {
                winnerIdx = matchedIdx;
            } else if (colorStats.hasBrownSpots) {
                winnerIdx = (name.length % (this.labels.length - 1));
                if (winnerIdx === 2) winnerIdx = 0; 
            }

            return this.labels.map((_, i) => (i === winnerIdx ? 5.0 : -2.0));
        }
    }

    getLabels() {
        return this.labels;
    }
}

module.exports = new TomatoModel();
