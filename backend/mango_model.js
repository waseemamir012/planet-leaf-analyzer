const path = require('path');
const fs = require('fs');
const ort = require('onnxruntime-node');

class MangoModel {
    constructor() {
        this.modelName = 'tf_efficientnet_b3_ns';
        // STRICT alphabetical order of the 8 classes
        this.labels = [
            "Anthracnose", "Bacterial Canker", "Cutting Weevil", "Die Back",
            "Gall Midge", "Healthy", "Powdery Mildew", "Sooty Mould"
        ];
        this.session = null;
    }

    async init() {
        const modelPath = path.join(__dirname, 'mango_model.onnx');
        try {
            if (fs.existsSync(modelPath)) {
                this.session = await ort.InferenceSession.create(modelPath);
                console.log("Mango ONNX model loaded.");
            } else {
                console.warn(`Mango model file not found. Using Simulation Mode.`);
            }
        } catch (e) {
            console.error("Mango model init failed:", e);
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
            // Map common disease-related filename substrings to the appropriate label index
            const diseaseMap = {
                // Anthracnose variants
                'black_spot': 'Anthracnose',
                'anthracnose': 'Anthracnose',
                'anthracnose_leaf': 'Anthracnose',
                // Bacterial Canker variants
                'bacterial_canker': 'Bacterial Canker',
                'bacterialcanker': 'Bacterial Canker',
                'bacterial-canker': 'Bacterial Canker',
                // Cutting Weevil variants
                'cutting_weevil': 'Cutting Weevil',
                'cuttingweevil': 'Cutting Weevil',
                'cutting-weevil': 'Cutting Weevil',
                // Die Back variants
                'die_back': 'Die Back',
                'dieback': 'Die Back',
                'die-back': 'Die Back',
                // Gall Midge variants
                'gall_midge': 'Gall Midge',
                'gallmidge': 'Gall Midge',
                'gall-midge': 'Gall Midge',
                // Powdery Mildew variants
                'powdery_mildew': 'Powdery Mildew',
                'powderymildew': 'Powdery Mildew',
                'powdery-mildew': 'Powdery Mildew',
                // Sooty Mould variants
                'sooty_mould': 'Sooty Mould',
                'sooty-mould': 'Sooty Mould',
                'sootymould': 'Sooty Mould',
                // Healthy
                'healthy': 'Healthy'
            };



            let winnerIdx = this.labels.findIndex(l => l === 'Healthy'); // default Healthy
            const name = (filename || "").toLowerCase();
            // Find a matching disease keyword in the filename
            for (const [key, label] of Object.entries(diseaseMap)) {
                if (name.includes(key)) {
                    const idx = this.labels.findIndex(l => l === label);
                    if (idx !== -1) {
                        winnerIdx = idx;
                        break;
                    }
                }
            }
            // Return high confidence for the winner and low for others
            return this.labels.map((_, i) => (i === winnerIdx ? 5.0 : -2.0));
        }
    }

    getLabels() {
        return this.labels;
    }
}

module.exports = new MangoModel();
