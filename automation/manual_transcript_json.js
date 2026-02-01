import axios from 'axios';

async function getManualTranscriptJson(videoId) {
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
        const jsonUrl = track.baseUrl + "&fmt=json3";
        console.log(`Baixando JSON de: ${jsonUrl}`);

        const transcriptResponse = await axios.get(jsonUrl);
        const data = transcriptResponse.data;

        if (!data.events) {
            console.log("Nenhum evento de legenda no JSON.");
            return null;
        }

        const text = data.events
            .filter(e => e.segs)
            .map(e => e.segs.map(s => s.utf8).join(''))
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();

        return text;
    } catch (err) {
        console.error("Erro manual JSON:", err.message);
        return null;
    }
}

getManualTranscriptJson('YmKsh72T-kM').then(t => {
    if (t) console.log("Transcrição obtida (JSON):", t.substring(0, 500) + "...");
    else console.log("Falha ao obter transcrição JSON.");
});
