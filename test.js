function getStreams(tmdbId, mediaType, season, episode) {
  return Promise.resolve([{name:'DozaRO Test',title:'Big Buck Bunny - clip de test (nu episodul selectat)',url:'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'}]);
}
module.exports = {getStreams};
