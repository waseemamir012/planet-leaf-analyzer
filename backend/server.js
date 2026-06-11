const express = require('express');
const cors = require('cors');
const multer = require('multer');
const sharp = require('sharp');
const ort = require('onnxruntime-node');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('./db');
const Scan = require('./models/Scan');
const Sample = require('./models/Sample');
const User = require('./models/User');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const bcrypt = require('bcryptjs');

const riceModel = require('./rice_model');
const guavaModel = require('./guava_model');
const mangoModel = require('./mango_model');

const tomatoModel = require('./tomato_model');
const treatments = require('./treatments');

const app = express();
const port = process.env.PORT || 5000;

// Connect to Database
connectDB();

app.use(cors());
app.use(express.json());
// Serve static files from the frontend directory
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Set up multer for file uploads
const upload = multer({ storage: multer.memoryStorage() });

let currentModel = mangoModel; // Default to mango

// Initialize all models
async function initModels() {
    await riceModel.init();
    await guavaModel.init();
    await mangoModel.init();

    await tomatoModel.init();
    console.log("Models initialized.");
}

initModels();

// Health check endpoint
app.get('/health', async (req, res) => {
    const dbStatus = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
    res.json({
        status: "ok",
        database: dbStatus,
        mango_loaded: mangoModel.session !== null,
        rice_loaded: riceModel.session !== null,
        guava_loaded: guavaModel.session !== null,

        tomato_loaded: tomatoModel.session !== null
    });
});

// --- AUTHENTICATION ROUTES ---

// POST Register
app.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ error: "User already exists" });

        user = new User({ username, email, password });
        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.status(201).json({ token, user: { id: user._id, username: user.username, email: user.email } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST Login
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(`[AUTH] Login attempt for email: ${email}`);
        const user = await User.findOne({ email });
        
        if (!user) {
            console.log(`[AUTH] User not found: ${email}`);
            return res.status(400).json({ error: "Invalid credentials" });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            console.log(`[AUTH] Password mismatch for user: ${email}`);
            return res.status(400).json({ error: "Invalid credentials" });
        }

        console.log(`[AUTH] Login successful for: ${email}`);
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
    } catch (err) {
        console.error(`[AUTH] Login error: ${err.message}`);
        res.status(500).json({ error: err.message });
    }
});


// GET History of scans
app.get('/history', async (req, res) => {
    try {
        const scans = await Scan.find().sort({ timestamp: -1 }).limit(50);
        res.json(scans);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET Dataset Stats
app.get('/stats', async (req, res) => {
    try {
        const totalSamples = await Sample.countDocuments();
        const breakdown = await Sample.aggregate([
            { $group: { _id: { plantType: "$plantType", label: "$label" }, count: { $sum: 1 } } },
            { $sort: { "_id.plantType": 1, "_id.label": 1 } }
        ]);
        res.json({
            totalSamples,
            breakdown: breakdown.map(b => ({
                plantType: b._id.plantType,
                label: b._id.label,
                count: b.count
            }))
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET Image by Sample ID (Linking to pictures)
app.get('/image/:id', async (req, res) => {
    try {
        const sample = await Sample.findById(req.params.id);
        if (!sample) return res.status(404).send('Sample not found');

        if (fs.existsSync(sample.path)) {
            res.sendFile(sample.path);
        } else {
            res.status(404).send('Image file not found on disk');
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Analyze image endpoint
app.post('/analyze', upload.single('image'), async (req, res) => {
    // Determine model from query param or default
    const type = req.query.type || 'mango';
    if (type === 'rice') currentModel = riceModel;
    else if (type === 'guava') currentModel = guavaModel;

    else if (type === 'tomato') currentModel = tomatoModel;
    else currentModel = mangoModel;

    if (!req.file) {
        return res.status(400).json({ error: "No image provided" });
    }

    try {
        const { buffer } = req.file;

        // Preprocess image using sharp
        const resizedImage = await sharp(buffer)
            .resize(224, 224, { 
                fit: 'fill',
                kernel: 'lanczos3' 
            })
            .removeAlpha()
            .raw()
            .toBuffer();

        // Convert to float32 and normalize (RGB)
        const float32Array = new Float32Array(3 * 224 * 224);
        let greenPixels = 0;
        let brownPixels = 0;
        let orangeRustPixels = 0;

        for (let i = 0; i < 224 * 224; i++) {
            const r = resizedImage[i * 3];
            const g = resizedImage[i * 3 + 1];
            const b = resizedImage[i * 3 + 2];

            // Basic color heuristic
            if (g > r && g > b) greenPixels++;
            if (r > g && r > b && g < 150) brownPixels++;
            
            // Orange/Rust detection (Specific rusty orange: High R, Medium G, Low B)
            if (r > 160 && g > 80 && g < 150 && b < 100 && r > (g + 30)) orangeRustPixels++;

            // ImageNet Normalization
            float32Array[i] = (r / 255 - 0.485) / 0.229;
            float32Array[i + 224 * 224] = (g / 255 - 0.456) / 0.224;
            float32Array[i + 2 * 224 * 224] = (b / 255 - 0.406) / 0.225;
        }

        const colorStats = {
            isMostlyGreen: greenPixels > (224 * 224 * 0.3),
            hasBrownSpots: brownPixels > (224 * 224 * 0.03),
            hasOrangeRust: orangeRustPixels > (224 * 224 * 0.04) // Increased from 1.5% to 4% for better accuracy
        };

        const inputTensor = new ort.Tensor('float32', float32Array, [1, 3, 224, 224]);

        // 1. Verify Species Content Integrity
        const isCorrectSpecies = await currentModel.verifySpecies(inputTensor, req.file.originalname, colorStats);
        if (!isCorrectSpecies) {
            return res.status(422).json({
                error: "CONTENT_MISMATCH",
                message: `This is not ${type.charAt(0).toUpperCase() + type.slice(1)}`,
                plantType: type
            });
        }

        // 2. Perform Full Disease Analysis
        const outputRaw = await currentModel.runInference(inputTensor, req.file.originalname, colorStats);
        const output = Array.from(outputRaw);

        // Apply Softmax with Temperature (T=1.0 for pure model output)
        const T = 1.0;
        const expValues = output.map(v => Math.exp(v / T));
        const sumExp = expValues.reduce((a, b) => a + b, 0);
        const probabilities = expValues.map(v => v / sumExp);

        console.log(`[DEBUG] Raw Output: ${output}`);
        console.log(`[DEBUG] Probabilities: ${probabilities.map(p => p.toFixed(4))}`);

        // Map results to labels and include treatment info
        const currentLabels = currentModel.getLabels();
        const analysisResults = currentLabels.map((label, i) => ({
            label: label,
            confidence: probabilities[i] || 0,
            treatment: treatments[label] || treatments["Healthy"]
        })).sort((a, b) => b.confidence - a.confidence);

        console.log(`Analysis result (${type}): ${analysisResults[0].label} (${(analysisResults[0].confidence * 100).toFixed(2)}%)`);

        // Save to MongoDB
        try {
            const scan = new Scan({
                plantType: type,
                fileName: req.file.originalname,
                isCorrectSpecies: true,
                results: analysisResults.map(r => ({
                    label: r.label,
                    confidence: r.confidence,
                    treatment: r.treatment
                })),
                topConfidence: analysisResults[0].confidence
            });
            await scan.save();
            console.log(`Scan saved to MongoDB: ${scan._id}`);
        } catch (dbError) {
            console.error(`MongoDB Save Error: ${dbError.message}`);
            // We don't want to fail the response if DB save fails
        }

        res.json({
            results: analysisResults,
            isSimulation: !currentModel.session
        });

    } catch (error) {
        console.error(`Error during analysis: ${error.message}`);
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Node.js server starting on http://localhost:${port}`);
});
