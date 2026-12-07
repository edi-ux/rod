async function getStreams(tmdbId, mediaType, season, episode) {
    return [
        {
            name: "DozaRO Test",
            title: "Big Buck Bunny - Test",
            quality: "720p",
            url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        }
    ];
}

module.exports = { getStreams };
