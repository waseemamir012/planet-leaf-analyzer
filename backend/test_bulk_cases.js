const ort = require('onnxruntime-node');
const guavaModel = require('./guava_model');
const mangoModel = require('./mango_model');
const riceModel = require('./rice_model');
const tomatoModel = require('./tomato_model');
const citrusModel = require('./citrus_model'); // assuming exists

// Helper to create a dummy tensor
function createDummyTensor() {
  const dummyFloatArray = new Float32Array(1 * 3 * 224 * 224);
  dummyFloatArray.fill(0.0);
  return new ort.Tensor('float32', dummyFloatArray, [1, 3, 224, 224]);
}

const models = [
  { name: 'Guava', model: guavaModel },
  { name: 'Mango', model: mangoModel },
  { name: 'Rice', model: riceModel },
  { name: 'Tomato', model: tomatoModel },
  { name: 'Citrus', model: citrusModel },
];

// Generate 40 dummy test cases per model (200 total)
const casesPerModel = 40;

describe('Bulk inference sanity tests (200 cases)', () => {
  const tensor = createDummyTensor();
  models.forEach(({ name, model }) => {
    test(`${name} model should return correct output length for ${casesPerModel} dummy inputs`, async () => {
      const labels = model.getLabels();
      for (let i = 0; i < casesPerModel; i++) {
        const output = await model.runInference(tensor, `dummy_${i}.jpg`);
        expect(Array.from(output).length).toBe(labels.length);
      }
    }, 20000); // increase timeout for bulk runs
  });
});
