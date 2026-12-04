import fs from 'node:fs';import {spawnSync} from 'node:child_process';
if(process.env.CF_PAGES==='1')spawnSync(process.execPath,['download-artwork.js'],{stdio:'inherit'});
const parts=['minor-history.js','minor-additions.js','minor-essays.js','major-history.js','major-essays.js','major-notes.js','minor-notes.js','profiles.js','cards.js','artwork.js','alternate-artwork.js','artwork-denied.js','marseille.js','wirth.js','sola-busca.js','thoth.js','decks.js','spreads.js','engine.js','reading-synthesis.js','oracle-research-data.js','oracle-interpretations-a.js','oracle-interpretations-b.js','oracle-interpretations-c.js','oracle-expansions-c1.js','oracle-expansions-c2.js','oracle-iconography-corrections.js','oracle-content.js','oracle-synthesis.js','oracle-engine.js','oracle-gallery.js','oracle-ui.js','app.v1.js'];
// Scope modules independently: different deck files may use the same private names.
const code=parts.map(f=>{
  const exports=[];
  const body=fs.readFileSync(f,'utf8').replace(/import\s*\{([^}]+)\}\s*from\s*['"]\.\/([^'"]+)['"];?/g,(_,bindings,name)=>'const {'+bindings.replace(/\s+as\s+/g,':')+'}=__modules['+JSON.stringify(name)+'];').replace(/\bexport\s+(const|let|var|function|class)\s+(\w+)/g,(_,kind,name)=>{exports.push(name);return kind+' '+name;});
  return '__modules['+JSON.stringify(f)+']=(()=>{\n'+body+'\nreturn {'+exports.join(',')+'};\n})();';
}).join('\n');
const wrapped="(()=>{try{\nconst __modules={};\n"+code+"\n}catch(error){console.error(error);document.getElementById('app').textContent='Reading table could not start: '+error.message}})();";
fs.writeFileSync('app.bundle.v2.js',wrapped);
const shell=fs.readFileSync('shell.html','utf8');
const html=shell.replace('<!-- APP_SCRIPT -->',()=>'<script>'+wrapped.replace(/<\/script/gi,'<\\/script')+'</script>');
fs.writeFileSync('index.html',html);
fs.mkdirSync('dist',{recursive:true});
for(const f of ['index.html','style.v1.css','logo.svg','_headers'])fs.copyFileSync(f,'dist/'+f);
if(fs.existsSync('assets'))fs.cpSync('assets','dist/assets',{recursive:true});
console.log('Built dist/');
