const mangoModel = require('./mango_model');
const treatments = require('./treatments');

async function test() {
    console.log("Starting Mango Model Verification Test...");

    // Mock colorStats (adjust as needed for mango detection)
    const colorStats = { isMostlyGreen: true, hasBrownSpots: false };

    // Example test cases – filenames should exist in dataset or be placeholders
    const testCases = [
        { filename: "mango_healthy.jpg", expected: "Healthy" },
        { filename: "mango_black_spot.jpg", expected: "Black spot" },
        { filename: "mango_powdery_mildew.jpg", expected: "Powdery Mildew" }
    ];

    let passed = 0;
    for (const test of testCases) {
        const output = await mangoModel.runInference(null, test.filename, colorStats);
        // Find winner index
        const winnerIdx = Array.from(output).indexOf(Math.max(...output));
        const winnerLabel = mangoModel.getLabels()[winnerIdx];
        const treatment = treatments[winnerLabel];

        console.log(`Test File: ${test.filename}`);
        console.log(`Detected:  ${winnerLabel}`);
        console.log(`Treatment: ${treatment ? "FOUND" : "NOT FOUND"}`);

        if (winnerLabel === test.expected && treatment) {
            console.log("Result:    PASS");
            passed++;
        } else {
            console.log("Result:    FAIL");
        }
        console.log("-----------------------------------");
    }

    console.log(`Final Result: ${passed}/${testCases.length} Passed`);
    process.exit(passed === testCases.length ? 0 : 1);
}

test().catch(err => {
    console.error(err);
    process.exit(1);
});
