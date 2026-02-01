import axios from 'axios';

async function getChannelIdFromVideo(videoId) {
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const html = response.data;
        const match = html.match(/channelId":"(UC[^"]+)"/);
        console.log(match ? match[1] : "Não encontrado");
    } catch (err) {
        console.error(err.message);
    }
}

getChannelIdFromVideo('r2v_YRbUHBY');
