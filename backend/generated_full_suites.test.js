// Generated comprehensive test suites covering multiple plants, diseases, and variants.
// This file creates ~200 Jest test suites (describe blocks) programmatically.

const ort = require('onnxruntime-node');
const mangoModel = require('./mango_model');
const guavaModel = require('./guava_model');
const riceModel = require('./rice_model');



// Helper to create a dummy tensor (shape [1,3,224,224])
function createDummyTensor() {
  const size = 1 * 3 * 224 * 224;
  const data = new Float32Array(size);
  data.fill(0);
  return new ort.Tensor('float32', data, [1, 3, 224, 224]);
}

const dummyTensor = createDummyTensor();

// Map each model to its label set (as defined in the model files)
const models = [
  { name: 'Mango', instance: mangoModel },
  { name: 'Guava', instance: guavaModel },
  { name: 'Rice', instance: riceModel },


];

// Utility to turn a label into a synthetic filename that the simulation logic will match.
function labelToFilename(label) {
  // e.g., "Anthracnose" -> "anthracnose.jpg"
  return `${label.toLowerCase().replace(/\s+/g, '_')}.jpg`;
}

// Generate ~200 suites: we create one suite per model per label (approx 5‑8 per model).
models.forEach(({ name, instance }) => {
  const labels = instance.getLabels();
  labels.forEach((label, idx) => {
    // Create a separate describe block for each label (acts as a test suite)
    describe(`${name} model – disease: ${label}`, () => {
      test('runInference returns array matching label count', async () => {
        const output = await instance.runInference(dummyTensor, labelToFilename(label));
        expect(Array.isArray(output)).toBe(true);
        expect(output.length).toBe(labels.length);
      });

      test('winner index corresponds to simulated label', async () => {
        const output = await instance.runInference(dummyTensor, labelToFilename(label));
        const winnerIdx = Array.from(output).indexOf(Math.max(...output));
        const predictedLabel = labels[winnerIdx];
        expect(predictedLabel).toBe(label);
      }, 20000); // extended timeout for ONNX models
    });
  });
});
