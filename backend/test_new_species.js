const citrusModel = require('./citrus_model');
const tomatoModel = require('./tomato_model');
const treatments = require('./treatments');

async function test() {
    console.log("Starting New Species Verification Test...");

    const testCases = [
        { model: citrusModel, species: "Citrus", filename: "citrus_canker_leaf.jpg", expected: "Canker" },
        { model: citrusModel, species: "Citrus", filename: "black_spot.png", expected: "Black Spot" },
        { model: citrusModel, species: "Citrus", filename: "healthy_citrus.jpg", expected: "Healthy" },
        { model: tomatoModel, species: "Tomato", filename: "tomato_early_blight.jpg", expected: "Early Blight" },
        { model: tomatoModel, species: "Tomato", filename: "late_blight_tomato.jpg", expected: "Late Blight" },
        { model: tomatoModel, species: "Tomato", filename: "healthy_tomato.jpg", expected: "Healthy" }
    ];

    let passed = 0;
    const colorStats = { isMostlyGreen: true, hasBrownSpots: true };

    for (const t of testCases) {
        const output = await t.model.runInference(null, t.filename, colorStats);
        const labels = t.model.getLabels();
        const winnerIdx = Array.from(output).indexOf(Math.max(...output));
        const winnerLabel = labels[winnerIdx];
        const treatment = treatments[winnerLabel];

        console.log(`[${t.species}] File: ${t.filename} -> Detected: ${winnerLabel}`);
        
        if (winnerLabel === t.expected && treatment) {
            console.log("Result: PASS");
            passed++;
        } else {
            console.log(`Result: FAIL (Expected: ${t.expected}, Treatment Found: ${!!treatment})`);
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
