const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const Sample = require('./models/Sample');

const buildDataset = async (dataDir) => {
    // Basic implementation to list images and labels from directory structure
    // similar to ImageFolder
    const classes = fs.readdirSync(dataDir).filter(f => fs.statSync(path.join(dataDir, f)).isDirectory());
    const samples = [];

    classes.forEach((className, index) => {
        const classDir = path.join(dataDir, className);
        const images = fs.readdirSync(classDir).filter(f => /\.(jpg|jpeg|png)$/i.test(f));
        images.forEach(imgName => {
            samples.push({
                path: path.join(classDir, imgName),
                label: index
            });
        });
    });

    return { samples, numClasses: classes.length, classes };
};

const getDatasetFromDB = async (plantType) => {
    const samples = await Sample.find({ plantType }).sort({ labelIdx: 1 });
    const classes = [...new Set(samples.map(s => s.label))];

    return {
        samples: samples.map(s => ({ path: s.path, label: s.labelIdx })),
        numClasses: classes.length,
        classes: classes
    };
};

const buildTransform = (isTrain, inputSize) => {
    return async (imageBuffer) => {
        let pipeline = sharp(imageBuffer)
            .resize(inputSize, inputSize)
            .removeAlpha();

        // Additional transforms could be added here for training
        return pipeline.toBuffer();
    };
};

module.exports = {
    buildDataset,
    getDatasetFromDB,
    buildTransform
};
