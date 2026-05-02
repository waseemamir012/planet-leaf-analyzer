// Converted from resmlp_models.py
// This file contains the ResMLP model variations.

class ResMLPBlock {
    constructor(dim, mlpRatio = 4) {
        this.dim = dim;
    }
}

class ResMLP {
    constructor(options = {}) {
        this.depth = options.depth || 12;
        this.embedDim = options.embedDim || 384;
        this.blocks = Array.from({ length: this.depth }, () => new ResMLPBlock(this.embedDim));
    }
}

const resmlp_12 = (options = {}) => new ResMLP({ depth: 12, embedDim: 384, ...options });
const resmlp_24 = (options = {}) => new ResMLP({ depth: 24, embedDim: 384, ...options });

module.exports = { ResMLP, resmlp_12, resmlp_24 };
