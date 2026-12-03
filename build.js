import fs from 'node:fs';
const parts=['cards.js','spreads.js','engine.js','app.v1.js'];
const code=parts.map(f=>fs.readFileSync(f,'utf8').replace(/import \{[^}]+\} from '[^']+';/gm,'').replace(/^export /gm,'')).join('\n');
const wrapped="(()=>{try{\n"+code+"\n}catch(error){console.error(error);document.getElementById('app').innerHTML='<section class=panel><h2>Reading table could not start</h2><p>Please reload. If the problem persists, open the browser console for diagnostic information.</p></section>'}})();";
fs.writeFileSync('app.bundle.v2.js',wrapped);
fs.mkdirSync('dist',{recursive:true});
for(const f of ['index.html','style.v1.css','app.bundle.v2.js','logo.svg','_headers'])fs.copyFileSync(f,'dist/'+f);
if(fs.existsSync('assets'))fs.cpSync('assets','dist/assets',{recursive:true});
console.log('Built dist/');
