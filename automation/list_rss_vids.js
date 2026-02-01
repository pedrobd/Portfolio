import Parser from 'rss-parser';

const parser = new Parser();

async function listRecentVideos(channelId) {
    const feed = await parser.parseURL(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - (24 * 60 * 60 * 1000));

    console.log(`--- Vídeos Recentes (24h) de ${feed.title} ---`);
    feed.items.forEach(item => {
        const pubDate = new Date(item.pubDate);
        if (pubDate >= oneDayAgo) {
            console.log(`ID: ${item.id.replace('yt:video:', '')} - Título: ${item.title}`);
        }
    });
}

listRecentVideos('UCGpsgNbzdF7BECCVbB1COHw');
