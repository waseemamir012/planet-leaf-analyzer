// Test suite for the Rice model.
// Verifies initialization, inference, and basic species validation.

const ort = require('onnxruntime-node');
const riceModel = require('./rice_model');

// Helper to create a dummy tensor matching the model's expected shape.
function createDummyTensor() {
  const size = 1 * 3 * 224 * 224; // [1,3,224,224]
  const data = new Float32Array(size);
  data.fill(0);
  return new ort.Tensor('float32', data, [1, 3, 224, 224]);
}

describe('Rice Model Tests', () => {
  beforeAll(async () => {
    // Initialise the model (loads ONNX if present, otherwise enters simulation mode)
    await riceModel.init();
  });

  test('labels are defined and sorted alphabetically', () => {
    const labels = riceModel.getLabels();
    expect(Array.isArray(labels)).toBe(true);
    // Ensure alphabetical order (case‑insensitive)
    const sorted = [...labels].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    expect(labels).toEqual(sorted);
  });

  test('runInference returns array of correct length', async () => {
    const dummy = createDummyTensor();
    const output = await riceModel.runInference(dummy, 'synthetic_rice.jpg');
    const labels = riceModel.getLabels();
    expect(Array.isArray(output)).toBe(true);
    expect(output.length).toBe(labels.length);
  });

  test('verifySpecies returns true for simulated green leaf', async () => {
    const dummy = createDummyTensor();
    const colorStats = { isMostlyGreen: true, hasBrownSpots: false };
    const result = await riceModel.verifySpecies(dummy, 'rice_healthy.jpg', colorStats);
    expect(result).toBe(true);
  });
});
