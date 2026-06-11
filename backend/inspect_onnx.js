const ort = require('onnxruntime-node');
const path = require('path');

async function checkClasses() {
    const models = [
        { name: 'rice_model.onnx', shape: [1, 3, 224, 224] },

        { name: 'guava_model.onnx', shape: [1, 3, 224, 224] },
        { name: 'mango_model.onnx', shape: [1, 3, 224, 224] },
        { name: 'tomato_model.onnx', shape: [1, 3, 224, 224] }
    ];

    for (const m of models) {
        try {
            const session = await ort.InferenceSession.create(path.join(__dirname, m.name));
            const inputName = session.inputNames[0];
            const dummyData = new Float32Array(m.shape.reduce((a, b) => a * b));
            const inputTensor = new ort.Tensor('float32', dummyData, m.shape);
            const feeds = {};
            feeds[inputName] = inputTensor;
            const results = await session.run(feeds);
            const output = results[session.outputNames[0]].data;
            console.log(`${m.name}: Output classes count = ${output.length}`);
        } catch (e) {
            console.log(`Error with ${m.name}: ${e.message}`);
        }
    }
}

checkClasses();
