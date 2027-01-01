// the list of fighting stages that have a picture: node tools/stagesheet.js [ids to hold back] > /tmp/stagepics/list.json
const fs = require('fs'); global.window = { GDS3: { rng: () => Math.random, BIOMES: {}, ASSETS: {}, Maker: class {} } }; new Function(fs.readFileSync(__dirname + '/stages.js', 'utf8'))(); const hold = (process.argv[2] || '').split(',');
console.log(JSON.stringify(window.GDS3.STAGES.filter(s => !hold.includes(s.id) && fs.existsSync('/tmp/stagepics/' + s.id + '.png')).map(s => [s.id, s.name, s.kind, s.text])));
