// Converted from samplers.py

class RASampler {
    constructor(dataset, options = {}) {
        this.dataset = dataset;
        this.numReplicas = options.numReplicas || 1;
        this.rank = options.rank || 0;
        this.numRepeats = options.numRepeats || 3;
        this.shuffle = options.shuffle !== undefined ? options.shuffle : true;
        this.epoch = 0;

        this.numSamples = Math.ceil(dataset.length * this.numRepeats / this.numReplicas);
        this.numSelectedSamples = Math.floor(dataset.length / 256) * 256 / this.numReplicas;
    }

    setEpoch(epoch) {
        this.epoch = epoch;
    }

    *[Symbol.iterator]() {
        let indices = Array.from({ length: this.dataset.length }, (_, i) => i);

        if (this.shuffle) {
            // Simple shuffle (in practice, use a seeded shuffle for consistency)
            indices.sort(() => Math.random() - 0.5);
        }

        // Repeat indices
        let repeatedIndices = [];
        for (let i = 0; i < this.numRepeats; i++) {
            repeatedIndices.push(...indices);
        }

        // Subsample
        for (let i = this.rank; i < this.numSelectedSamples * this.numReplicas; i += this.numReplicas) {
            if (repeatedIndices[i] !== undefined) {
                yield repeatedIndices[i];
            }
        }
    }
}

module.exports = { RASampler };
