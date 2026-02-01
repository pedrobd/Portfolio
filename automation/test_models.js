import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
    try {
        // Note: The SDK might not have a direct listModels top-level, let's try via the API or another way
        // Actually, usually you just need to know the string.
        // Common ones: 'gemini-1.5-flash', 'gemini-1.5-pro'
        console.log("Tentando inicializar com gemini-2.0-flash-exp...");
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Oi");
        console.log(result.response.text());
    } catch (err) {
        console.error(err.message);
    }
}

listModels();
