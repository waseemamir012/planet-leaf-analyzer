const connectDB = require('./db');
const Scan = require('./models/Scan');
const mongoose = require('mongoose');

async function testSave() {
    console.log("Starting MongoDB Save Verification Test...");

    // 1. Connect
    await connectDB();

    try {
        // 2. Create mock scan
        const mockScan = new Scan({
            plantType: 'test-guava',
            fileName: 'test_leaf_123.jpg',
            isCorrectSpecies: true,
            results: [
                { label: 'Healthy', confidence: 0.95, treatment: 'None' },
                { label: 'Red Rust', confidence: 0.05, treatment: 'Copper Spray' }
            ],
            topConfidence: 0.95
        });

        // 3. Save
        const savedScan = await mockScan.save();
        console.log("PASS: Scan saved successfully with ID:", savedScan._id);

        // 4. Verify retrieval
        const foundScan = await Scan.findById(savedScan._id);
        if (foundScan && foundScan.plantType === 'test-guava') {
            console.log("PASS: Scan retrieved correctly from database");
        } else {
            console.log("FAIL: Could not retrieve scan or data mismatch");
        }

        // 5. Cleanup
        await Scan.deleteOne({ _id: savedScan._id });
        console.log("Cleanup: Test scan deleted");

    } catch (error) {
        console.error("FAIL: Error during verification:", error.message);
    } finally {
        await mongoose.connection.close();
        console.log("Database connection closed.");
        process.exit(0);
    }
}

testSave();
