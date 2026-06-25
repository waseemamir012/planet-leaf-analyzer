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
const nodemailer = require('nodemailer');

// --- Email Transporter (Gmail) ---
const emailTransporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const riceModel = require('./rice_model');
const guavaModel = require('./guava_model');
const mangoModel = require('./mango_model');

const tomatoModel = require('./tomato_model');
const treatments = require('./treatments');

// Gemini AI (Reloaded)
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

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

// POST Forgot Password
app.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: "Email is required" });

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ error: "User not found" });

        // Generate a 6-digit verification code
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetPasswordCode = code;
        user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
        await user.save();

        console.log(`\n==================================================`);
        console.log(`[AUTH] RESET CODE FOR ${email}: ${code}`);
        console.log(`==================================================\n`);

        // Send real email if credentials are configured
        const emailConfigured = process.env.EMAIL_USER &&
            process.env.EMAIL_USER !== 'your_gmail@gmail.com' &&
            process.env.EMAIL_PASS &&
            process.env.EMAIL_PASS !== 'your_16_char_app_password';

        if (emailConfigured) {
            const mailOptions = {
                from: `"🌿 LeafAI" <${process.env.EMAIL_USER}>`,
                to: email,
                subject: 'Planet Leaf Analyzer – Password Reset Code',
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; background: #0f1117; color: #e2e8f0; border-radius: 16px; overflow: hidden;">
                        <div style="background: linear-gradient(135deg, #22c55e, #16a34a); padding: 2rem; text-align: center;">
                            <h1 style="margin: 0; font-size: 2rem;">🌿 LeafAI</h1>
                            <p style="margin: 0.5rem 0 0; opacity: 0.9;">Password Reset</p>
                        </div>
                        <div style="padding: 2rem;">
                            <p style="margin-top: 0;">Hello <strong>${user.username}</strong>,</p>
                            <p>We received a request to reset your password. Use the verification code below:</p>
                            <div style="background: #1e2530; border: 2px solid #22c55e; border-radius: 12px; padding: 1.5rem; text-align: center; margin: 1.5rem 0;">
                                <p style="font-size: 0.85rem; color: #94a3b8; margin: 0 0 0.5rem;">Your Verification Code</p>
                                <h2 style="font-size: 3rem; letter-spacing: 0.5rem; color: #22c55e; margin: 0; font-family: monospace;">${code}</h2>
                                <p style="font-size: 0.8rem; color: #94a3b8; margin: 0.5rem 0 0;">⏱ Valid for 10 minutes</p>
                            </div>
                            <p style="font-size: 0.85rem; color: #94a3b8;">If you did not request a password reset, you can safely ignore this email.</p>
                        </div>
                        <div style="background: #1a2030; padding: 1rem; text-align: center; font-size: 0.8rem; color: #64748b;">
                            © 2025 Planet Leaf Analyzer – AI-powered Plant Health
                        </div>
                    </div>
                `
            };

            await emailTransporter.sendMail(mailOptions);
            console.log(`[AUTH] Reset email sent to ${email}`);

            // Don't expose the code in the response when email is working
            res.json({ message: "Verification code sent to your email" });
        } else {
            // Dev mode: return the code in response for easy testing
            console.log(`[AUTH] Email not configured – returning code in response (dev mode)`);
            res.json({ message: "Verification code sent", code });
        }
    } catch (err) {
        console.error(`[AUTH] Forgot password error: ${err.message}`);
        res.status(500).json({ error: err.message });
    }
});

// POST Reset Password
app.post('/reset-password', async (req, res) => {
    try {
        const { email, code, newPassword } = req.body;
        if (!email || !code || !newPassword) {
            return res.status(400).json({ error: "Email, code, and new password are required" });
        }

        const user = await User.findOne({
            email,
            resetPasswordCode: code,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ error: "Invalid or expired verification code" });
        }

        // Update password (pre-save hook will hash it)
        user.password = newPassword;
        user.resetPasswordCode = undefined;
        user.resetPasswordExpires = undefined;
        await user.save();

        res.json({ message: "Password updated successfully" });
    } catch (err) {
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

// ── POST /chat — Plant Doctor Chatbot ─────────────────────────────────────
app.post('/chat', async (req, res) => {
    const { message, history } = req.body;
    if (!message) return res.status(400).json({ error: 'No message provided' });

    // Build plant knowledge context from treatments database
    const plantKnowledge = Object.entries(treatments).map(([name, data]) =>
        `- ${name}: ${data.description} Actions: ${data.actions.join(', ')}`
    ).join('\n');

    const systemPrompt = `You are "Plant Doctor", a friendly and expert AI assistant specialized in plant health, agriculture, and botany. You are embedded in the "Planet Leaf Analyzer" app which detects diseases in Rice, Guava, Mango, Tomato, and Citrus leaves.

Your plant disease knowledge base:
${plantKnowledge}

Guidelines:
- Answer ONLY questions related to plants, agriculture, gardening, diseases, treatments, nutrition, or botany.
- If asked something unrelated to plants or agriculture, politely redirect the conversation back to plant topics.
- Be friendly, concise, and actionable. Use emojis sparingly for a friendly touch.
- If a user describes symptoms, suggest possible diseases and recommend they use the app to scan the leaf.
- Respond in the same language the user writes in (Arabic or English).
- Keep answers under 200 words unless the topic requires more detail.`;

    const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
    let replyText = null;
    let lastError = null;

    for (const modelName of modelsToTry) {
        try {
            console.log(`[CHAT] Attempting chat generation with model: ${modelName}`);
            const model = genAI.getGenerativeModel({
                model: modelName,
                systemInstruction: systemPrompt,
            });

            // Build chat history for context
            let chatHistory = (history || []).map(msg => ({
                role: msg.role === 'bot' ? 'model' : 'user',
                parts: [{ text: msg.text }]
            }));

            // 1. Remove the user's current message from the end of history if it was included
            if (chatHistory.length > 0 && 
                chatHistory[chatHistory.length - 1].role === 'user' && 
                chatHistory[chatHistory.length - 1].parts[0].text === message) {
                chatHistory.pop();
            }

            // 2. Gemini API requires history to start with a 'user' message.
            // Remove any leading 'model' messages (e.g. welcome message or sliced-off message).
            const firstUserIdx = chatHistory.findIndex(msg => msg.role === 'user');
            if (firstUserIdx !== -1) {
                chatHistory = chatHistory.slice(firstUserIdx);
            } else {
                chatHistory = [];
            }

            const chat = model.startChat({ history: chatHistory });
            const result = await chat.sendMessage(message);
            replyText = result.response.text();

            if (replyText) {
                console.log(`[CHAT] Success with model: ${modelName}`);
                break;
            }
        } catch (err) {
            console.error(`[CHAT ERROR] Model ${modelName} failed:`, err.message);
            lastError = err;
        }
    }

    if (replyText) {
        res.json({ reply: replyText });
    } else {
        console.error('[CHAT ERROR] All models failed. Last error:', lastError ? lastError.message : 'Unknown');
        res.status(500).json({ error: 'Chat service unavailable. Please try again later.' });
    }
});

app.listen(port, () => {
    console.log(`Node.js server starting on http://localhost:${port}`);
});
