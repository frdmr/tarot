import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {webcrypto} from 'node:crypto';
test('built Oracle tab opens independently and displays playable roster',()=>{const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',querySelectorAll:()=>[],querySelector:node});return nodes.get(id)};const tabs=['reading','library','oracle','journal','builder'].map(tab=>Object.assign(node('@'+tab),{dataset:{tab}}));const errors=[];const data=new Map();vm.runInNewContext(fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1],{document:{querySelector:node,getElementById:id=>node('#'+id),querySelectorAll:()=>tabs},localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},crypto:webcrypto,console:{error:e=>errors.push(e),warn:()=>{}},structuredClone});assert.match(node('#app').innerHTML,/78 remaining/);tabs[2].onclick();assert.match(node('#app').innerHTML,/Oracle of the Threshold/);assert.doesNotMatch(node('#app').innerHTML,/Deck in development/);assert.match(node('#app').innerHTML,/42 remaining/);assert.equal(errors.length,0);tabs[0].onclick();assert.match(node('#app').innerHTML,/78 remaining/);});

test('built browser bundle renders complete and provisional oracle synthesis from saved readings',()=>{
 const ids=['odin','meng-po','thoth'];const roster=JSON.parse(fs.readFileSync('oracle-research.json','utf8')).cards.map(c=>c.id);
 for(const complete of [false,true]){
  const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',querySelectorAll:()=>[],querySelector:node});return nodes.get(id)};
  const tabs=['reading','library','oracle','journal','builder'].map(tab=>Object.assign(node('@'+tab),{dataset:{tab}}));const errors=[];
  const placed=Object.fromEntries(ids.map((id,i)=>[i,{id,revealed:complete||i===0}]));
  const data=new Map([['tw-oracle-active',JSON.stringify({version:1,system:'oracle',deckId:'threshold',spreadId:'threshold',remaining:roster.filter(id=>!ids.includes(id)),placed,title:'Test',question:'',notes:'',immediate:false})]]);
  vm.runInNewContext(fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1],{document:{querySelector:node,getElementById:id=>node('#'+id),querySelectorAll:()=>tabs},localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},crypto:webcrypto,console:{error:e=>errors.push(e),warn:()=>{}},structuredClone});
  tabs[2].onclick();const html=node('#app').innerHTML;assert.match(html,/Integrated reflection/);assert.match(html,/Contemplative exercise/);assert.match(html,/Odin/);
  if(complete){assert.match(html,/Card relationships/);assert.match(html,/Odin and Meng Po:/);assert.match(html,/Make two columns:/);assert.match(html,/Complete spread/);}
  else {assert.match(html,/Provisional reflection/);assert.doesNotMatch(html,/Card relationships/);assert.doesNotMatch(html,/Make two columns:/);}
  assert.equal(errors.length,0);
 }
});
