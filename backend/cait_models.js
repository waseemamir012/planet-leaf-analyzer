// Converted from cait_models.py
// This file contains the Class-Attention in Image Transformers (CaiT) model variations.

class ClassAttention {
    constructor(dim, numHeads = 8) {
        this.numHeads = numHeads;
        this.scale = (dim / numHeads) ** -0.5;
    }
}

class TalkingHeadAttention {
    constructor(dim, numHeads = 8) {
        this.numHeads = numHeads;
    }
}

class LayerScaleBlock {
    constructor(dim, numHeads, mlpRatio = 4, initValues = 1e-4) {
        this.gamma1 = initValues;
        this.gamma2 = initValues;
    }
}

class CaitModels {
    constructor(options = {}) {
        this.imgSize = options.imgSize || 224;
        this.patchSize = options.patchSize || 16;
        this.embedDim = options.embedDim || 768;
        this.depth = options.depth || 12;
        this.numHeads = options.numHeads || 12;
        this.depthTokenOnly = options.depthTokenOnly || 2;

        this.blocks = Array.from({ length: this.depth }, () =>
            new LayerScaleBlock(this.embedDim, this.numHeads)
        );

        this.blocksTokenOnly = Array.from({ length: this.depthTokenOnly }, () =>
            new LayerScaleBlock(this.embedDim, this.numHeads)
        );
    }
}

const cait_XXS24_224 = (options = {}) => new CaitModels({ embedDim: 192, depth: 24, numHeads: 4, ...options });
const cait_S24_224 = (options = {}) => new CaitModels({ embedDim: 384, depth: 24, numHeads: 8, ...options });
const cait_M36 = (options = {}) => new CaitModels({ embedDim: 768, depth: 36, numHeads: 16, ...options });

module.exports = {
    CaitModels,
    cait_XXS24_224,
    cait_S24_224,
    cait_M36
};
