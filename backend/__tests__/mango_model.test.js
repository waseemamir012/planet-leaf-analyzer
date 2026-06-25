const mangoModel = require('../mango_model');

describe('MangoModel Simulation Tests', () => {
  test('should identify Healthy label for healthy image', async () => {
    const output = await mangoModel.runInference(null, 'healthy.jpg');
    const maxIdx = output.indexOf(Math.max(...output));
    const winnerLabel = mangoModel.getLabels()[maxIdx];
    expect(winnerLabel).toBe('Healthy');
  });

  test('should identify Anthracnose label for black spot image', async () => {
    const output = await mangoModel.runInference(null, 'black_spot.jpg');
    const maxIdx = output.indexOf(Math.max(...output));
    const winnerLabel = mangoModel.getLabels()[maxIdx];
    expect(winnerLabel).toBe('Anthracnose');
  });
});
