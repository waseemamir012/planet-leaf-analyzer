const guavaModel = require('./guava_model');
const treatments = require('./treatments');

async function test() {
    console.log("Starting Guava Label Verification Test...");

    // Mock colorStats
    const colorStats = { isMostlyGreen: true, hasBrownSpots: false };

    // Test filenames
    const testCases = [
        { filename: "red_rust_leaf.jpg", expected: "Red rust" },
        { filename: "RED RUST.PNG", expected: "Red rust" },
        { filename: "guava_scab_01.jpg", expected: "Scab" },
        { filename: "stylar_and_root_rot.jpg", expected: "Styler and Root" },
        { filename: "styler and root.jpg", expected: "Styler and Root" }, // Old spelling check
        { filename: "healthy_leaf.jpg", expected: "Disease Free" }
    ];

    let passed = 0;
    for (const test of testCases) {
        const output = await guavaModel.runInference(null, test.filename, colorStats);

        // Find winner index
        const winnerIdx = Array.from(output).indexOf(Math.max(...output));
        const winnerLabel = guavaModel.getLabels()[winnerIdx];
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
