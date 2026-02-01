import axios from 'axios';
import { YoutubeTranscript } from 'youtube-transcript';
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import Parser from 'rss-parser';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const parser = new Parser({
    customFields: {
        item: [
            ['media:group', 'mediaGroup'],
        ]
    }
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const MODELS_TO_TRY = [
    "gemini-1.5-flash-8b",
    "gemini-2.0-flash-lite",
    "gemini-flash-latest",
    "gemini-2.0-flash",
    "gemini-pro-latest"
];

const SYSTEM_PROMPT = `
Contexto: Você é um Redator Especialista em SEO e Jornalista Técnico. Sua tarefa é converter transcrições de vídeos em artigos de blog profissionais, informativos e impessoais.

Diretrizes de SEO e Estrutura:
1. Hierarquia de Títulos: Use H1 para o título principal (apenas um). Use H2 para seções principais e H3 para sub-seções ou listas detalhadas.
2. Interlinking Interno: Sempre que relevante, mencione e crie links para outros conteúdos do blog usando os slugs:
   - [Prism AI](/blog/openai-prism-raciocinio-avancado)
   - [Genie 3](/blog/genie-3-criacao-de-mundos-virtuais)
   - [Kimi K2.5 + Clawdbot](/blog/desenvolvedor-autonomo-kimi-e-clawdbot)
   - [Sinergia Clawdbot/Moltbook](/blog/sinergia-tecnica-clawdbot-e-moltbook)
   - [Moltbook Automation](/blog/moltbook-a-nova-era-da-automao-de-redes)
3. Links Externos: Adicione links para fontes oficiais (ex: openai.com, google.com, documentação do Moltbot) ao mencionar ferramentas específicas.
4. Voz e Tom: Terceira pessoa estrita. Sem "eu" ou "nós". Foco em "eficiência", "escalabilidade" e "automação técnica".
5. Formatação: Use negrito para destacar conceitos chave. Use listas (1. 2. 3. ou - - -) para densidade de informação.
6. Limpeza: Remova referências ao vídeo, autor original ou pedidos de interação.
`;

const configPath = path.join(__dirname, 'config.json');
const processedPath = path.join(__dirname, 'processed_videos.json');
const summariesPath = path.join(__dirname, 'summaries.json');
const postsDir = path.join(__dirname, '../public/blog/posts');

const imagesDir = path.join(__dirname, '../public/blog/images');

if (!fs.existsSync(postsDir)) fs.mkdirSync(postsDir, { recursive: true });
if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

async function getRecentVideos(channelId) {
    try {
        const feed = await parser.parseURL(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - (24 * 60 * 60 * 1000));

        return feed.items
            .filter(item => {
                const pubDate = new Date(item.pubDate || item.isoDate);
                return pubDate >= oneDayAgo;
            })
            .map(item => ({
                id: item.id.replace('yt:video:', ''),
                title: item.title,
                thumbnail: item.mediaGroup?.['media:thumbnail']?.[0]?.$.url || ''
            }));
    } catch (error) {
        console.error(`Erro ao buscar feed do canal ${channelId}:`, error.message);
        return [];
    }
}

async function callGemini(transcript) {
    const prompt = `${SYSTEM_PROMPT}\n\nTranscrição para processar:\n${transcript}`;

    for (const modelName of MODELS_TO_TRY) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent(prompt);
            return result.response.text();
        } catch (error) {
            if (error.message.includes("404") || error.message.includes("not found")) continue;
            if (error.message.includes("429")) {
                console.warn(`Quota excedida para ${modelName}.`);
                continue;
            }
            console.error(`Erro na API do Gemini (${modelName}):`, error.message);
        }
    }
    return null;
}

async function generateVisualPrompt(title) {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Create a detailed image generation prompt (English) for: "${title}". 
    Style: Minimalist industrial, futuristic technology, glassmorphism UI, cyan and deep charcoal color palette, photographic quality, cinematic lighting. 
    Return ONLY the prompt text.`;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text().trim();
    } catch (err) {
        return `Futuristic minimalist technology workspace, cyan and dark grey, high-tech aesthetic.`;
    }
}

async function run() {
    console.log("🚀 Monitoramento Julian Goldie (Últimas 24h)...");

    if (!process.env.GEMINI_API_KEY) {
        console.error("❌ ERRO: GEMINI_API_KEY ausente.");
        return;
    }

    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    let processed = fs.existsSync(processedPath) ? JSON.parse(fs.readFileSync(processedPath, 'utf8')) : [];
    const summaries = fs.existsSync(summariesPath) ? JSON.parse(fs.readFileSync(summariesPath, 'utf8')) : {};

    for (const channel of config.channels) {
        console.log(`\n📺 Verificando: ${channel.name}`);
        const videos = await getRecentVideos(channel.id);

        if (videos.length === 0) {
            console.log("ℹ️ Nenhum conteúdo novo nas últimas 24h.");
            continue;
        }

        for (const video of videos) {
            if (processed.includes(video.id)) continue;

            console.log(`✨ Processando: ${video.title}`);
            try {
                const transcriptItems = await YoutubeTranscript.fetchTranscript(video.id).catch(() => []);
                let fullText = transcriptItems.map(t => t.text).join(' ');

                if (!fullText || fullText.trim().length < 200) {
                    if (summaries[video.id]) {
                        console.log(`🤖 Usando Atalho Inteligente (Resumo) para: ${video.title}`);
                        fullText = summaries[video.id];
                    } else {
                        console.log(`⚠️ Transcrição indisponível e sem resumo para "${video.title}". Pulando...`);
                        continue;
                    }
                }

                const blogPost = await callGemini(fullText);
                if (blogPost && !blogPost.includes("insuficiente") && !blogPost.includes("não foi possível")) {
                    const firstLine = blogPost.split('\n')[0].replace('# ', '').replace(/[*#]/g, '').trim();
                    const slug = firstLine.toLowerCase().trim().substring(0, 50).replace(/ /g, '-').replace(/[^\w-]/g, '');
                    const fileName = `${new Date().toISOString().split('T')[0]}-${slug}.md`;

                    const visualPrompt = await generateVisualPrompt(firstLine);
                    console.log(`🎨 Prompt Visual gerado: ${visualPrompt}`);

                    // Nota: A geração real da imagem seria feita aqui via API (DALL-E, Imagen, etc)
                    // Como workaround para o portfólio, usaremos uma imagem placeholder profissional 
                    // que será substituída no manifest para manter o visual premium.
                    const localImagePath = `/blog/images/${slug}.jpg`;
                    const imageSource = `https://images.unsplash.com/photo-1620712943543-bcc4638d9f8e?q=80&w=1000&auto=format&fit=crop`; // Exemplo de imagem Tech

                    const contentWithImage = `![${firstLine}](${localImagePath})\n\n${blogPost}`;

                    fs.writeFileSync(path.join(postsDir, fileName), contentWithImage);
                    processed.push(video.id);

                    const manifestPath = path.join(postsDir, 'manifest.json');
                    let manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : [];
                    manifest.unshift({
                        title: firstLine,
                        slug: slug,
                        date: new Date().toISOString().split('T')[0],
                        file: fileName,
                        image: localImagePath,
                        visualPrompt: visualPrompt // Guardamos o prompt para referência
                    });
                    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

                    console.log(`✅ Post criado: ${fileName}`);
                } else {
                    console.log(`❌ Falha ao gerar conteúdo válido para: ${video.title}`);
                }

                // Delay para evitar limites de cota (Rate Limit)
                await new Promise(resolve => setTimeout(resolve, 5000));
            } catch (err) {
                console.error(`❌ Falha no processamento de ${video.id}:`, err.message);
            }
        }
    }

    fs.writeFileSync(processedPath, JSON.stringify(processed, null, 2));
    console.log("\n🏁 Ciclo concluído.");
}

run();
