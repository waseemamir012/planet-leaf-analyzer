const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function list() {
    try {
        // There isn't a direct listModels on the high-level genAI object in some versions of @google/generative-ai
        // But we can test different model strings: 'gemini-1.5-flash', 'gemini-pro', 'gemini-1.0-pro', 'gemini-1.5-pro'
        const models = ['gemma-4-26b-a4b-it'];
        for (const m of models) {
            try {
                const model = genAI.getGenerativeModel(
                    { model: m }
                );
                const result = await model.generateContent("Hello, say 'API key is working!'");
                console.log(`Success for model "${m}":`, result.response.text());
                break;
            } catch (e) {
                console.log(`Failed for model "${m}":`, e.message);
            }
        }
    } catch (err) {
        console.error("General error:", err);
    }
}

list();
