import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {oracleCards} from './oracle-content.js';import {oracleRoles,oracleDecks,newOracleReading,oracleDraw,oracleReveal,oracleSynthesis,oracleReport} from './oracle-engine.js';import {oracleProfile} from './oracle-ui.js';
const words=x=>x.trim().split(/\s+/).length;
test('complete individualized oracle library meets overall editorial depth and source requirements',()=>{
 assert.equal(oracleCards.length,42);const cores=new Set(),lenses=new Set();
 for(const c of oracleCards){assert.ok(c.family&&c.sources.length&&c.questions.length>=3&&c.keywords.length>=3);assert.ok(fs.existsSync(c.artwork.path));assert.ok(words([c.core,c.history,c.iconography,...Object.values(c.meanings),...c.questions].join(' '))>=775,c.id);cores.add(c.core);for(const k of oracleRoles){assert.ok(words(c.meanings[k])>=35,c.id+' '+k);lenses.add(c.meanings[k])}assert.match(oracleProfile(c),/Historical context and iconography/)}
 assert.equal(cores.size,42);assert.equal(lenses.size,210);
});
test('production oracle draws and reveals actual cards across all seven positions',()=>{
 const d=oracleDecks[0],s=newOracleReading(d,'descent',()=>.4);for(let i=0;i<7;i++)assert.ok(oracleDraw(s,i));assert.equal(s.remaining.length,35);assert.equal(oracleSynthesis(s,d).revealed.length,0);const hidden=d.cards.find(c=>c.id===s.placed[0].id);assert.ok(!oracleReport(s,d).includes(hidden.name));for(let i=0;i<7;i++)oracleReveal(s,i);assert.equal(oracleSynthesis(s,d).revealed.length,7);assert.match(oracleReport(s,d),new RegExp(hidden.name));
});
