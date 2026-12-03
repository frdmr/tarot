import fs from 'node:fs';
const manifest=JSON.parse(fs.readFileSync('image-manifest.json','utf8'));fs.mkdirSync('assets',{recursive:true});
if(process.argv.includes('--offline'))process.exit(0);
let failures=0;const queue=manifest.slice();
async function worker(){while(queue.length){const x=queue.shift();if(fs.existsSync(x.path)&&fs.statSync(x.path).size>1000)continue;try{const r=await fetch(x.url,{headers:{'User-Agent':'PossumWorks Tarot Workbench/0.1 (public-domain artwork archival)'},signal:AbortSignal.timeout(18000)});if(!r.ok)throw Error('HTTP '+r.status);const b=Buffer.from(await r.arrayBuffer());if(b.length<1000||b[0]!==255||b[1]!==216)throw Error('Not a JPEG');fs.writeFileSync(x.path,b);console.log('Saved '+x.path)}catch(e){failures++;console.warn(x.id+': '+e.message)}}}
await Promise.all(Array.from({length:4},worker));console.log('Artwork download: '+(manifest.length-failures)+' available; '+failures+' remote fallbacks.');
