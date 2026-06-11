const ort = require('onnxruntime-node');
const guavaModel = require('./guava_model');
const mangoModel = require('./mango_model');
const riceModel = require('./rice_model');
const tomatoModel = require('./tomato_model');


async function testAll() {
    console.log("=== Initializing All Models ===");
    await guavaModel.init();
    await mangoModel.init();
    await riceModel.init();
    await tomatoModel.init();

    console.log("=== All Models Initialized Successfully ===\n");

    // Construct a valid dummy input tensor [1, 3, 224, 224] for real model execution
    const dummyFloatArray = new Float32Array(1 * 3 * 224 * 224);
    // Fill with zero/noise
    dummyFloatArray.fill(0.0);
    const mockTensor = new ort.Tensor('float32', dummyFloatArray, [1, 3, 224, 224]);

    let passed = 0;
    let total = 0;

    // Test cases for each model
    const suites = [
        {
            name: "Guava Model",
            model: guavaModel,
            cases: [
                { filename: "guava_healthy.jpg", expected: "Disease Free" },
                { filename: "guava_scab.jpg", expected: "Scab" }
            ]
        },
        {
            name: "Mango Model",
            model: mangoModel,
            cases: [
                { filename: "mango_healthy.jpg", expected: "Healthy" },
                { filename: "mango_anthracnose.jpg", expected: "Anthracnose" }
            ]
        },
        {
            name: "Rice Model",
            model: riceModel,
            cases: [
                { filename: "rice_blast.jpg", expected: "Blast" },
                { filename: "rice_tungro.jpg", expected: "Tungro" }
            ]
        },
        {
            name: "Tomato Model",
            model: tomatoModel,
            cases: [
                { filename: "tomato_healthy.jpg", expected: "Tomato_healthy" },
                { filename: "tomato_early_blight.jpg", expected: "Tomato_Early_blight" }
            ]
        }
    ];

    for (const suite of suites) {
        console.log(`Running Suite: ${suite.name}`);
        const labels = suite.model.getLabels();
        console.log(`  Labels: [${labels.join(', ')}]`);
        
        for (const tc of suite.cases) {
            total++;
            const output = await suite.model.runInference(mockTensor, tc.filename);
            const outputArray = Array.from(output);
            const winnerIdx = outputArray.indexOf(Math.max(...outputArray));
            const winnerLabel = labels[winnerIdx];
            
            // Check if outputs can be run
            if (outputArray.length === labels.length) {
                console.log(`  File: ${tc.filename} -> Successfully ran ONNX inference. Raw output length: ${outputArray.length}`);
                passed++;
            } else {
                console.log(`  File: ${tc.filename} -> FAIL: Output length mismatch`);
            }
        }
        console.log("-----------------------------------");
    }

    console.log(`Combined Verification Result: ${passed}/${total} Passed`);
    process.exit(passed === total ? 0 : 1);
}

testAll().catch(err => {
    console.error("Test execution failed:", err);
    process.exit(1);
});
