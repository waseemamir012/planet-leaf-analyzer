const ort = require('onnxruntime-node');
const path = require('path');

async function inspectModels() {
    const models = [
        'rice_model.onnx',

        'guava_model.onnx',
        'mango_model.onnx',
        'tomato_model.onnx'
    ];

    for (const modelName of models) {
        const modelPath = path.join(__dirname, 'backend', modelName);
        try {
            const session = await ort.InferenceSession.create(modelPath);
            const outputName = session.outputNames[0];
            const outputShape = session.outputs[0].dims;
            console.log(`Model: ${modelName}`);
            console.log(` - Output Name: ${outputName}`);
            console.log(` - Output Shape: ${outputShape}`);
            console.log('-------------------------');
        } catch (e) {
            console.log(`Failed to load ${modelName}: ${e.message}`);
        }
    }
}

inspectModels();
