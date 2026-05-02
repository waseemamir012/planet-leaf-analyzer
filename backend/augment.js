const sharp = require('sharp');

const gaussianBlur = async (image, p = 0.1, radiusMin = 0.1, radiusMax = 2.0) => {
    if (Math.random() > p) return image;
    const radius = Math.random() * (radiusMax - radiusMin) + radiusMin;
    return image.blur(radius);
};

const solarize = async (image, p = 0.2) => {
    if (Math.random() > p) return image;
    return image.solarize();
};

const grayscale = async (image, p = 0.2) => {
    if (Math.random() > p) return image;
    return image.grayscale();
};

const horizontalFlip = async (image, p = 0.5) => {
    if (Math.random() > p) return image;
    return image.flip();
};

module.exports = {
    gaussianBlur,
    solarize,
    grayscale,
    horizontalFlip
};
