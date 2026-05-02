const fs = require('fs');
const path = require('path');
const connectDB = require('./db');
const Sample = require('./models/Sample');
const mongoose = require('mongoose');

const importDataset = async (dataDir, plantType) => {
    console.log(`Starting import for ${plantType} from ${dataDir}...`);

    if (!fs.existsSync(dataDir)) {
        console.error(`Directory not found: ${dataDir}`);
        return;
    }

    const classes = fs.readdirSync(dataDir).filter(f => fs.statSync(path.join(dataDir, f)).isDirectory());
    let importedCount = 0;

    for (let i = 0; i < classes.length; i++) {
        const className = classes[i];
        const classDir = path.join(dataDir, className);
        const images = fs.readdirSync(classDir).filter(f => /\.(jpg|jpeg|png)$/i.test(f));

        console.log(`Processing class: ${className} (${images.length} images)`);
        let bulkOps = [];

        for (const imgName of images) {
            const fullPath = path.resolve(path.join(classDir, imgName));
            bulkOps.push({
                updateOne: {
                    filter: { path: fullPath },
                    update: {
                        $set: {
                            plantType: plantType,
                            label: className,
                            labelIdx: i,
                            fileName: imgName,
                            path: fullPath
                        }
                    },
                    upsert: true
                }
            });

            // Execute in batches of 1000
            if (bulkOps.length >= 1000) {
                try {
                    await Sample.bulkWrite(bulkOps);
                    importedCount += bulkOps.length;
                    bulkOps = [];
                } catch (err) {
                    console.error(`Bulk write error: ${err.message}`);
                }
            }
        }

        // Execute remaining ops
        if (bulkOps.length > 0) {
            try {
                await Sample.bulkWrite(bulkOps);
                importedCount += bulkOps.length;
            } catch (err) {
                console.error(`Bulk write error: ${err.message}`);
            }
        }
    }

    console.log(`Import complete for ${plantType}. Total samples imported/updated: ${importedCount}`);
};

const run = async () => {
    await connectDB();

    const datasetRoot = path.join(__dirname, '../Dataset');
    const guavaDir = path.join(datasetRoot, 'Guava');
    const mangoDir = path.join(datasetRoot, 'Mango', 'MangoLeafBD Dataset');
    const riceDir = path.join(datasetRoot, 'Rice');
    const tomatoDir = path.join(datasetRoot, 'Tomato');

    await importDataset(guavaDir, 'guava');
    await importDataset(mangoDir, 'mango');
    await importDataset(riceDir, 'rice');
    await importDataset(tomatoDir, 'tomato');

    await mongoose.connection.close();
    process.exit(0);
};

run().catch(err => {
    console.error(err);
    process.exit(1);
});
