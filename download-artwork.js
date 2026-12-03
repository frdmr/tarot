import fs from 'node:fs';
import path from 'node:path';
import {alternateArtwork} from './alternate-artwork.js';
const base=JSON.parse(fs.readFileSync('image-manifest.json','utf8'));
const historical=Object.entries(alternateArtwork).flatMap(([deck,items])=>Object.entries(items).map(([id,item])=>({...item,id,deck})));
const manifest=[...base,...historical];
if(process.argv.includes('--offline'))process.exit(0);
const queue=manifest.slice();
const userAgent='PossumWorks Tarot Workbench/0.4 (public-domain artwork archival)';
let failures=0,saved=0,existing=0,consecutiveFailures=0;
const validated=new Map();
// Verify individual source metadata at build time when Wikimedia's API is accessible.
// The browser's original-source fallback remains available if build networking is unavailable.
for(let start=0;start<historical.length;start+=40){
  const batch=historical.slice(start,start+40);
  try {
    const url=new URL('https://commons.wikimedia.org/w/api.php');
    url.search=new URLSearchParams({action:'query',format:'json',formatversion:'2',prop:'imageinfo',iiprop:'extmetadata',iiextmetadatafilter:'LicenseShortName|License|UsageTerms',titles:batch.map(x=>'File:'+x.file).join('|')});
    const response=await fetch(url,{headers:{'User-Agent':userAgent},signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error('HTTP '+response.status);
    const data=await response.json();
    for(const page of data.query?.pages||[]){
      const file=page.title?.replace(/^File:/,'').replaceAll('_',' ');
      const meta=page.imageinfo?.[0]?.extmetadata||{};
      const license=[meta.LicenseShortName?.value,meta.License?.value,meta.UsageTerms?.value].filter(Boolean).join(' ');
      if(file&&license)validated.set(file,/public domain|\bpd(?:[- ]\w+)?\b|\bcc0\b/i.test(license));
      if(page.missing&&file)validated.set(file,false);
    }
  } catch(e){console.warn('Wikimedia license metadata unavailable: '+e.message);break;}
}
const denied=historical.filter(x=>validated.get(x.file.replaceAll('_',' '))===false).map(x=>x.id);
fs.writeFileSync('artwork-denied.js','// Written by artwork metadata verification.\nexport const deniedArtwork='+JSON.stringify(denied)+';\n');
async function worker(){while(queue.length){
  const x=queue.shift();
  if(x.file&&denied.includes(x.id)){failures++;console.warn(x.id+': file metadata did not confirm public-domain status; skipped');continue;}
  if(fs.existsSync(x.path)&&fs.statSync(x.path).size>1000){existing++;continue;}
  if(consecutiveFailures>=12){failures++;continue;}
  try {
    const r=await fetch(x.url,{headers:{'User-Agent':userAgent},signal:AbortSignal.timeout(14000)});
    if(!r.ok)throw Error('HTTP '+r.status);
    const b=Buffer.from(await r.arrayBuffer());
    if(b.length<1000||b[0]!==255||b[1]!==216)throw Error('Not a JPEG');
    fs.mkdirSync(path.dirname(x.path),{recursive:true});
    fs.writeFileSync(x.path,b);saved++;consecutiveFailures=0;
    console.log('Saved '+x.path);
  } catch(e){failures++;consecutiveFailures++;console.warn((x.id||x.path)+': '+e.message);}
}}
await Promise.all(Array.from({length:4},worker));
console.log('Artwork download: '+saved+' downloaded; '+existing+' already present; '+failures+' unavailable locally (browser source fallbacks configured). Historical source metadata checked: '+validated.size+'/'+historical.length+'.');
