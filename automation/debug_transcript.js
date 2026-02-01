import { YoutubeTranscript } from 'youtube-transcript';

async function testTranscript(videoId) {
    try {
        const transcriptItems = await YoutubeTranscript.fetchTranscript(videoId);
        const fullText = transcriptItems.map(t => t.text).join(' ');
        console.log("--- TRANSCRIPT START ---");
        console.log(fullText.substring(0, 1000));
        console.log("--- TRANSCRIPT END ---");
    } catch (err) {
        console.error("Erro:", err.message);
    }
}

testTranscript('M4_gMR57-kw');
