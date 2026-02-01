import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

async function testGeminiYoutube(url) {
    const prompt = `Por favor, analise este vídeo do YouTube e resuma o seu conteúdo técnico principal. Não invente nada. Se não conseguir aceder ao conteúdo, diga apenas "ERRO: ACESSO NEGADO".\nURL: ${url}`;

    try {
        const result = await model.generateContent(prompt);
        console.log("Resposta do Gemini:");
        console.log(result.response.text());
    } catch (error) {
        console.error("Erro no Gemini:", error.message);
    }
}

testGeminiYoutube('https://www.youtube.com/watch?v=qoAvhLuq6t4');
