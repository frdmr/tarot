import fs from 'node:fs';
const groups=[
['guides','The Guides',['anubis','hermes','azrael','xolotl','jizo','brigid','eleleth']],
['crossings','The Crossings',['charon','urshanabi','valkyrie','donn','maid-tuonela','xoloitzcuintli','orpheus']],
['gatekeepers','The Gatekeepers',['wepwawet','hecate','cerberus','baron-samedi','papa-legba','babalon','maman-brigitte']],
['witnesses','The Witnesses',['osiris','maat','thoth','yama','michael','enma','norns']],
['sovereigns','The Sovereigns',['hades','persephone','hel','ereshkigal','mictlantecuhtli','gwyn-ap-nudd','odin']],
['companions','The Companions',['thanatos','inanna','nephthys','meng-po','banshee','grim-reaper','santa-muerte']]
];
const research=['east','west','central'].flatMap(region=>JSON.parse(fs.readFileSync('oracle-research-'+region+'.json','utf8')));
const byId=new Map(research.map(x=>[x.id,x]));
if(research.length!==42||byId.size!==42)throw Error('Expected 42 unique research records');
const common='Original portrait-format 3:5 illustration in black, white and neutral grayscale only. Fine engraved crosshatching, confident linework, atmospheric tonal shading, restrained historical book-illustration aesthetic. Clear central silhouette and complete important implements inside safe margins. No text, lettering, numbering, colored elements, borders, watermarks, graphic gore, or imitation of an existing artwork. Dignified and culturally specific, not a generic horror or fantasy costume. Leave consistent negative space around the figure for the application frame.';
const cards=groups.flatMap(([family,familyName,ids])=>ids.map(id=>{const x=byId.get(id);if(!x)throw Error('Missing research '+id);return {...x,family,familyName,artwork:{path:'assets/oracle/threshold/'+id+'.webp',status:'not-generated',aspectRatio:'3:5',prompt:common+' Subject: '+x.name+' ('+x.tradition+'). '+x.artDirection+' Attributes to consider: '+x.attributes.join('; ')+'. Cautions: '+x.caution}}})).map((x,i)=>({number:i+1,...x}));
if(new Set(cards.map(x=>x.id)).size!==42||cards.some(x=>!x.history||!x.attributes?.length||!x.caution||!x.sources?.length||x.sources.some(s=>!s.url.startsWith('https://'))))throw Error('Incomplete research dossier');
fs.writeFileSync('oracle-research.json',JSON.stringify({deck:'Oracle of the Threshold',status:'research-draft-ready-for-artwork-review',groups:groups.map(([id,name])=>({id,name})),cards},null,2));
const md=['# Oracle of the Threshold — artwork research dossier','42 approved figures; six families of seven. Families are editorial classifications, not historical pantheons. This dossier is a research and production brief, not a claim of uniform religious beliefs. No artwork has been generated.','## Shared artwork direction',common];
for(const c of cards){md.push('## '+c.number+'. '+c.name+' — '+c.familyName,'**Tradition:** '+c.tradition,'**Historical role:** '+c.role,c.history,'**Attributes:** '+c.attributes.join('; '),'**Composition:** '+c.artDirection,'**Caution:** '+c.caution,'**Sources:** '+c.sources.map(s=>'['+s.title+']('+s.url+')').join(' · '),'**Output:** '+c.artwork.path);}
fs.writeFileSync('ORACLE_ARTWORK_BRIEFS.md',md.join('\n\n')+'\n');
console.log(cards.length+' dossiers; '+cards.reduce((n,c)=>n+c.sources.length,0)+' references; 6 families × 7');
