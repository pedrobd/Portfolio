import axios from 'axios';

async function findChannelId(handle) {
    const url = `https://www.youtube.com/${handle}`;
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const html = response.data;
        const match = html.match(/channelId":"(UC[^"]+)"/);
        if (match) {
            console.log(`ID encontrado: ${match[1]}`);
        } else {
            console.log("ID não encontrado no HTML.");
            // Tenta outro padrão
            const match2 = html.match(/itemprop="channelId" content="(UC[^"]+)"/);
            if (match2) {
                console.log(`ID encontrado (itemprop): ${match2[1]}`);
            }
        }
    } catch (err) {
        console.error("Erro ao buscar página:", err.message);
    }
}

findChannelId('@JulianGoldieSEO');
