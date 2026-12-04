import test from 'node:test';
import assert from 'node:assert/strict';
import {oracleDecks,oracleSpreads,oracleSynthesis,oracleReport} from './oracle-engine.js';
import {oracleSynthesisView} from './oracle-ui.js';
const deck=oracleDecks[0];
function state(ids,spreadId='threshold',hidden=[]){return {title:'Test',question:'',notes:'',spreadId,placed:Object.fromEntries(ids.map((id,i)=>[i,{id,revealed:!hidden.includes(i)}]))}}
test('all 861 distinct pairs have meaningful typed relationships and their own names',()=>{
 const cards=deck.cards,seen=new Set();
 for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){
 const r=oracleSynthesis(state([cards[i].id,cards[j].id]),deck);
 const c=r.connections[0];assert.ok(c.text.length>80);assert.ok(['Tension','Complement','Reinforcement'].includes(c.type));assert.ok(c.text.includes(cards[i].name)||c.text.includes(cards[j].name));assert.ok(!c.text.includes('undefined'));assert.equal(r.complete,false);seen.add(c.text);
 }
 assert.equal(seen.size,861);
});
test('knowledge, forgetting and testimony form authentic authored links with structural conclusion',()=>{
 const r=oracleSynthesis(state(['odin','meng-po','thoth']),deck);
 assert.equal(r.complete,true);assert.equal(r.connections.length,3);assert.ok(r.connections.some(x=>x.kind==='structural'&&x.type==='Reinforcement'));
 assert.ok(r.connections.some(x=>x.type==='Tension'&&x.text.includes('loosening memory')));
 assert.ok(r.patterns.some(p=>p.id==='knowledge'));assert.ok(r.patterns.some(p=>p.id==='memory'));
 assert.ok(r.conclusion.includes('Odin')&&r.conclusion.includes('Thoth'));
 assert.ok(r.exercise);assert.ok(r.prompts.length>=2);assert.match(oracleSynthesisView(r),/Integrated reflection/);assert.match(oracleReport(state(['odin','meng-po','thoth']),deck),/Contemplative exercise/);
});
test('hidden cards do not affect any synthesis field or rendered report, including structural links',()=>{
 const a=state(['anubis','odin','charon'],'threshold',[1]),b=state(['anubis','maat','charon'],'threshold',[1]);
 assert.deepEqual(oracleSynthesis(a,deck),oracleSynthesis(b,deck));
 assert.equal(oracleReport(a,deck),oracleReport(b,deck));
 const r=oracleSynthesis(a,deck);assert.ok(r.connections[0].gap);assert.equal(r.complete,false);
 assert.match(oracleSynthesisView(r),/intervening positions remain open/);
});
test('every spread produces a usable reflection from zero, one and all revealed cards',()=>{
 for(const sp of oracleSpreads){const ids=deck.cards.slice(0,sp.positions.length).map(c=>c.id);const none=oracleSynthesis(state(ids,sp.id,ids.map((_,i)=>i)),deck);assert.equal(none.conclusion,'');assert.equal(none.connections.length,0);assert.equal(none.prompts.length,0);
 const one=oracleSynthesis(state(ids,sp.id,ids.map((_,i)=>i).slice(1)),deck);assert.equal(one.narrative.length,1);assert.ok(one.exercise);assert.equal(one.connections.length,0);
 const full=oracleSynthesis(state(ids,sp.id),deck);assert.equal(full.complete,true);assert.equal(full.narrative.length,ids.length);assert.ok(full.conclusion);assert.ok(full.familyPatterns.length);assert.ok(full.connections.every(c=>c.from<c.to));assert.equal(new Set(full.connections.map(c=>c.from+':'+c.to)).size,full.connections.length);}
});
