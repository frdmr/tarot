import fs from 'node:fs';import {createHash} from 'node:crypto';import {cards} from './cards.js';
const major=['Fool','Magician','High Priestess','Empress','Emperor','Hierophant','Lovers','Chariot','Strength','Hermit','Wheel of Fortune','Justice','Hanged Man','Death','Temperance','Devil','Tower','Star','Moon','Sun','Judgement','World'];
const filenames=cards.map(c=>{const filename=c.arcana==='Major'?'RWS Tarot '+String(c.number).padStart(2,'0')+' '+major[c.number]+'.jpg':(c.suit==='Pentacles'?'Pents':c.suit)+String(c.number).padStart(2,'0')+'.jpg';const key=filename.replaceAll(' ','_'),hash=createHash('md5').update(key).digest('hex');return {id:c.id,path:c.image,filename,source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(key),url:'https://upload.wikimedia.org/wikipedia/commons/'+hash[0]+'/'+hash.slice(0,2)+'/'+encodeURIComponent(key)}});
fs.writeFileSync('image-manifest.json',JSON.stringify(filenames,null,2));
fs.writeFileSync('artwork.js','export const artwork = '+JSON.stringify(Object.fromEntries(filenames.map(x=>[x.id,x.url])),null,2)+';\n');
console.log('Mapped '+filenames.length+' original Pam-A scans.');
