import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

async function listModelsRaw() {
    const key = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;

    try {
        const response = await axios.get(url);
        console.log("Modelos disponíveis:");
        response.data.models.forEach(m => console.log(`- ${m.name}`));
    } catch (err) {
        console.error("Erro ao listar modelos:", err.response ? err.response.data : err.message);
    }
}

listModelsRaw();
