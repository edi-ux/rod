const assert = require('node:assert/strict');
const manifest = require('./manifest.json');
(async()=>{for(const type of ['movie','tv']) {const s=await require('./'+manifest.scrapers[0].filename).getStreams('1',type,1,1);assert.equal(s.length,1);assert.equal(new URL(s[0].url).protocol,'https:');console.log(type+': OK');}})().catch(e=>{console.error(e);process.exit(1)});
