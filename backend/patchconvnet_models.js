// Converted from patchconvnet_models.py
// This file contains the PatchConvNet model variations.

class PatchConvNetBlock {
    constructor(dim) {
        this.dim = dim;
    }
}

class PatchConvNet {
    constructor(options = {}) {
        this.depth = options.depth || 12;
        this.embedDim = options.embedDim || 384;
        this.blocks = Array.from({ length: this.depth }, () => new PatchConvNetBlock(this.embedDim));
    }
}

const patchconvnet_s60 = (options = {}) => new PatchConvNet({ depth: 60, embedDim: 384, ...options });

module.exports = { PatchConvNet, patchconvnet_s60 };
