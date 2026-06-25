/**
 * Test suite for the Guava model.
 * Verifies initialization, label integrity, inference output, and species verification.
 */

const ort = require('onnxruntime-node');
const guavaModel = require('./guava_model');

function createDummyTensor() {
  const size = 1 * 3 * 224 * 224; // Expected shape [1,3,224,224]
  const data = new Float32Array(size);
  data.fill(0);
  return new ort.Tensor('float32', data, [1, 3, 224, 224]);
}

describe('Guava Model Tests', () => {
  beforeAll(async () => {
    await guavaModel.init();
  });

  test('labels are defined and sorted alphabetically', () => {
    const labels = guavaModel.getLabels();
    expect(Array.isArray(labels)).toBe(true);
    const sorted = [...labels].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    expect(labels).toEqual(sorted);
  });

  test('runInference returns array of correct length', async () => {
    const dummy = createDummyTensor();
    const output = await guavaModel.runInference(dummy, 'synthetic_guava.jpg');
    const labels = guavaModel.getLabels();
    expect(Array.isArray(output)).toBe(true);
    expect(output.length).toBe(labels.length);
  });

  test('verifySpecies returns true for healthy green leaf', async () => {
    const dummy = createDummyTensor();
    const colorStats = { isMostlyGreen: true, hasBrownSpots: false };
    const result = await guavaModel.verifySpecies(dummy, 'guava_healthy.jpg', colorStats);
    expect(result).toBe(true);
  });
});
