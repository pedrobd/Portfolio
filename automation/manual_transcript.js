import axios from 'axios';

async function getManualTranscript(videoId) {
    try {
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const html = response.data;
        const match = html.match(/ytInitialPlayerResponse\s*=\s*({.+?});\s*(?:var|<\/script)/);
        if (!match) return null;

        const json = JSON.parse(match[1]);
        const captionTracks = json.captions?.playerCaptionsTracklistRenderer?.captionTracks;
        if (!captionTracks || captionTracks.length === 0) return null;

        const track = captionTracks.find(t => t.languageCode === 'en') || captionTracks[0];
        console.log(`Baixando de: ${track.baseUrl}`);

        const transcriptResponse = await axios.get(track.baseUrl);
        console.log("Status da resposta:", transcriptResponse.status);
        console.log("Início da resposta:", transcriptResponse.data.substring(0, 100));

        return transcriptResponse.data;
    } catch (err) {
        console.error("Erro manual detalhado:", err.message);
        if (err.response) console.error("Dados do erro:", err.response.data);
        return null;
    }
}

getManualTranscript('M4_gMR57-kw');
