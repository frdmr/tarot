import {cards} from './cards.js';import fs from 'node:fs';
const titles=['Fool','Magician','High Priestess','Empress','Emperor','Hierophant','Lovers','Chariot','Strength','Hermit','Wheel of Fortune','Justice','Hanged Man','Death','Temperance','Devil','Tower','Star','Moon','Sun','Judgement','World'];
fs.mkdirSync('assets',{recursive:true});
const manifest=cards.map(c=>({id:c.id,path:c.image,query:c.arcana==='Major'?'RWS1909 - '+String(c.number).padStart(2,'0')+' '+titles[c.number]+'.jpeg':'RWS1909 '+c.name,source:'https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck_(Roses_%26_Lilies)'}));
fs.writeFileSync('image-manifest.json',JSON.stringify(manifest,null,2));
console.log('Manifest generated. Verify each Commons file title and public-domain license before downloading; do not use unverified images.');
