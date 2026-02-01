import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

async function debugRaw() {
    const key = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;

    console.log("Testando URL:", url.replace(key, "HIDDEN_KEY"));

    try {
        const response = await axios.post(url, {
            contents: [{ parts: [{ text: "Diz olá" }] }]
        });
        console.log("Sucesso!", response.data.candidates[0].content.parts[0].text);
    } catch (err) {
        if (err.response) {
            console.error("Status:", err.response.status);
            console.error("Data:", JSON.stringify(err.response.data, null, 2));
        } else {
            console.error("Erro:", err.message);
        }
    }
}

debugRaw();
