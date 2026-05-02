// Converted from models_v2.py
// This file contains the DeiT III: Revenge of the ViT model variations.

class Attention {
    constructor(dim, numHeads = 8) {
        this.numHeads = numHeads;
        this.scale = (dim / numHeads) ** -0.5;
    }
}

class Block {
    constructor(dim, numHeads, mlpRatio = 4) {
        this.norm1 = "LayerNorm";
        this.attn = new Attention(dim, numHeads);
        this.norm2 = "LayerNorm";
        this.mlp = "Mlp";
    }
}

class LayerScaleInitBlock extends Block {
    constructor(dim, numHeads, mlpRatio = 4, initValues = 1e-4) {
        super(dim, numHeads, mlpRatio);
        this.gamma1 = initValues;
        this.gamma2 = initValues;
    }
}

class VitModels {
    constructor(options = {}) {
        this.imgSize = options.imgSize || 224;
        this.patchSize = options.patchSize || 16;
        this.embedDim = options.embedDim || 768;
        this.depth = options.depth || 12;
        this.numHeads = options.numHeads || 12;
        this.numClasses = options.numClasses || 1000;

        this.blocks = Array.from({ length: this.depth }, () =>
            new LayerScaleInitBlock(this.embedDim, this.numHeads)
        );
    }
}

const deit_tiny_patch16_LS = (options = {}) => new VitModels({ embedDim: 192, depth: 12, numHeads: 3, ...options });
const deit_small_patch16_LS = (options = {}) => new VitModels({ embedDim: 384, depth: 12, numHeads: 6, ...options });
const deit_medium_patch16_LS = (options = {}) => new VitModels({ embedDim: 512, depth: 12, numHeads: 8, ...options });
const deit_base_patch16_LS = (options = {}) => new VitModels({ embedDim: 768, depth: 12, numHeads: 12, ...options });

module.exports = {
    VitModels,
    Block,
    LayerScaleInitBlock,
    deit_tiny_patch16_LS,
    deit_small_patch16_LS,
    deit_medium_patch16_LS,
    deit_base_patch16_LS
};
