const connectDB = require('./db');
const { getDatasetFromDB } = require('./datasets');
const mongoose = require('mongoose');

async function testDatasetFetch() {
    console.log("Starting Dataset Fetch Verification...");
    await connectDB();

    try {
        const dataset = await getDatasetFromDB('guava');
        console.log(`PASS: Successfully fetched dataset for guava`);
        console.log(`Number of samples: ${dataset.samples.length}`);
        console.log(`Classes identified: ${dataset.classes.join(', ')}`);

        if (dataset.samples.length > 0 && dataset.classes.length === 5) {
            console.log("VERIFICATION: SUCCESS");
        } else {
            console.log("VERIFICATION: FAILED (Check counts/classes)");
        }
    } catch (error) {
        console.error("FAIL: Error fetching dataset:", error.message);
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
}

testDatasetFetch();
