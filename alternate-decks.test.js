import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {cards} from './cards.js';
import {decks, deckCards, findCard, getDeck, interpretCard, migrateReading} from './decks.js';
import {prepare, place, visible} from './engine.js';
import {readingSynthesis, positionReading} from './reading-synthesis.js';
import {alternateArtwork} from './alternate-artwork.js';

const sizes = {rws:78,marseille:78,wirth:22,'sola-busca':78,thoth:78};
const ids = Object.keys(sizes);
function reading(deckId='rws', seeded='qa-seed'){
  return {deckId,deck:prepare(seeded,.5,deckId),spread:'past',placed:{},seed:seeded,rate:.5,question:'',subject:'General',title:'',notes:'',immediate:false};
}
const spread={id:'past',name:'Three cards',p:[['Past influences','past',2,1],['Present circumstances','present',4,1],['Potential future','future',6,1]]};

test('registry has distinct decks, expected counts, unique stable IDs and usable card data',()=>{
  const seen=new Set();
  for(const deckId of ids){
    const deck=getDeck(deckId), catalog=deckCards(deckId);
    assert.ok(deck,deckId);
    assert.equal(catalog.length,sizes[deckId],deckId);
    for(const c of catalog){
      assert.equal(typeof c.id,'string');
      assert.ok(c.id.length && !seen.has(c.id),'duplicate id: '+c.id);
      seen.add(c.id);
      assert.equal(findCard(c.id)?.name,c.name);
      assert.ok(c.name && c.arcana && c.themes && c.action && c.shadow,c.id);
      if(deckId!=='rws') assert.ok(c.id.startsWith(deckId+'-'),c.id);
      for(const rev of [false,true]){
        const t=interpretCard(c,rev,'present','General');
        assert.ok(t.meaning && t.meaning.length>25,c.id);
        assert.ok(t.visual,c.id);
        assert.ok(!t.meaning.includes('undefined'),c.id);
      }
    }
  }
  assert.equal(seen.size,334);
  assert.equal(deckCards('rws').length,cards.length);
  assert.equal(findCard('not-a-card'),undefined);
  assert.equal(getDeck('not-a-deck'),getDeck('rws'));
});

test('historical trump identities and Thoth court structure do not silently inherit RWS names',()=>{
  function byNumber(id,n){return deckCards(id).find(c=>c.arcana==='Major' && Number(c.number)===n);}
  assert.match(byNumber('marseille',8).name,/justice/i);
  assert.match(byNumber('marseille',11).name,/force|strength/i);
  assert.match(byNumber('thoth',8).name,/adjustment/i);
  assert.match(byNumber('thoth',11).name,/lust/i);
  assert.match(byNumber('thoth',14).name,/art/i);
  assert.match(byNumber('thoth',20).name,/aeon|æon/i);
  const rankSet=new Set(deckCards('thoth').filter(c=>c.rank).map(c=>c.rank.toLowerCase()));
  assert.deepEqual([...rankSet].sort(),['knight','prince','princess','queen']);
  assert.ok(deckCards('thoth').some(c=>c.suit==='Disks'));
  assert.ok(deckCards('wirth').every(c=>c.arcana==='Major'));
  assert.ok(deckCards('sola-busca').some(c=>c.arcana==='Major'&&!deckCards('rws').some(r=>r.name===c.name)));
});

test('each deck shuffles deterministically and draws without cross-deck contamination',()=>{
  for(const deckId of ids){
    const state=reading(deckId), valid=new Set(deckCards(deckId).map(c=>c.id));
    assert.equal(state.deck.length,sizes[deckId]);
    assert.deepEqual(state.deck,prepare('qa-seed',.5,deckId));
    assert.equal(new Set(state.deck.map(c=>c.id)).size,sizes[deckId]);
    assert.ok(state.deck.every(c=>valid.has(c.id)));
    const first=state.deck[0].id, second=state.deck[1].id;
    assert.equal(place(state,0),true);
    assert.equal(state.placed[0].id,first);
    assert.equal(place(state,0),false);
    assert.equal(place(state,0,0,null,true),true);
    assert.equal(state.placed[0].clarifiers[0].id,second);
    assert.equal(state.deck.length,sizes[deckId]-2);
    assert.equal(visible(state).length,0);
    assert.equal(readingSynthesis(state,spread).count,0);
    state.placed[0].revealed=true;
    const one=readingSynthesis(state,spread,true);
    assert.equal(one.count,1);
    assert.equal(one.pairs.length,0);
    const shown=findCard(first);
    assert.ok(positionReading(shown,false,'past').length>20);
    assert.ok(!JSON.stringify(one).includes(second));
    state.placed[0].clarifiers[0].revealed=true;
    const two=readingSynthesis(state,spread,true);
    assert.equal(two.count,2);
    assert.equal(two.pairs.length,1);
    assert.equal(two.pairs[0].kind,'clarifier');
  }
});

test('saved RWS readings migrate without mutation; mixed and duplicate identities are rejected',()=>{
  const legacy=reading();
  place(legacy,0);
  legacy.title='Legacy reading';
  legacy.date='2026-01-01T00:00:00.000Z';
  legacy.report='Existing report text';
  delete legacy.deckId;
  const before=JSON.stringify(legacy), migrated=migrateReading(legacy);
  assert.equal(JSON.stringify(legacy),before);
  assert.equal(migrated.deckId,'rws');
  assert.equal(migrated.title,legacy.title);
  assert.equal(migrated.report,legacy.report);
  assert.equal(migrated.placed[0].id,legacy.placed[0].id);
  assert.equal(migrated.deck.length,77);
  const bad=structuredClone(migrated);
  bad.deck[0]={...bad.deck[1]};
  assert.equal(migrateReading(bad),null);
  const mixed=structuredClone(migrated);
  mixed.deck[0]={id:deckCards('thoth')[0].id,rev:false};
  assert.equal(migrateReading(mixed),null);
  assert.equal(migrateReading(null),null);
});

function boot(storage={},confirmSwitch=()=>true){
  const nodes=new Map(),errors=[],alerts=[],values=new Map(Object.entries(storage).map(([k,v])=>[k,JSON.stringify(v)]));
  const rootNodes=(sel)=>{
    if(sel==='[data-load]')return [{dataset:{load:'0'}}].map((x,i)=>{
      const obj=node('@load'+i);Object.assign(obj,x);return obj;
    });
    return [];
  };
  const node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',value:'',checked:false,querySelectorAll:rootNodes});return nodes.get(id)};
  const nav=['reading','library','journal','builder'].map(tab=>Object.assign(node('@tab-'+tab),{dataset:{tab}}));
  const localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  const document={querySelector:node,getElementById:id=>node('#'+id),querySelectorAll:sel=>sel==='[data-tab]'?nav:[]};
  const html=fs.readFileSync('index.html','utf8');
  const body=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(body,'production inline script missing');
  vm.runInNewContext(body,{document,localStorage,crypto:webcrypto,console:{error:e=>errors.push(String(e)),warn:()=>{}},structuredClone,confirm:confirmSwitch,alert:x=>alerts.push(x)});
  assert.deepEqual(errors,[]);
  return {nodes,node,values,alerts,errors};
}

test('production bundle switches decks after confirmation and can restore old RWS journal data',()=>{
  const legacy=reading();place(legacy,0);legacy.title='Original RWS';delete legacy.deckId;
  const saved=structuredClone(legacy);saved.date='2026-01-01T00:00:00.000Z';saved.report='Existing report';
  let allow=false;
  const b=boot({'tw-active':legacy,'tw-journal':[saved]},()=>allow);
  assert.match(b.node('#app').innerHTML,/77 remaining/);
  assert.ok(typeof b.node('#deck').onchange==='function','reading deck selector missing');
  b.node('#deck').onchange({target:{value:'wirth'}});
  assert.match(b.node('#app').innerHTML,/77 remaining/,'cancel must preserve current RWS deck');
  allow=true;
  b.node('#deck').onchange({target:{value:'wirth'}});
  assert.match(b.node('#app').innerHTML,/22 remaining/);
  b.node('#draw').onclick();
  assert.match(b.node('#app').innerHTML,/21 remaining/);
  assert.equal(JSON.parse(b.values.get('tw-active')).deckId,'wirth');
  b.node('#deck').onchange({target:{value:'rws'}});
  assert.match(b.node('#app').innerHTML,/77 remaining/,'previous RWS session should be retained');
  b.node('@tab-journal').onclick();
  assert.match(b.node('#entries').innerHTML,/Original RWS/);
  assert.equal(typeof b.node('@load0').onclick,'function');
  b.node('@load0').onclick();
  assert.match(b.node('#app').innerHTML,/77 remaining/);
  assert.equal(JSON.parse(b.values.get('tw-active')).deckId,'rws');
  assert.deepEqual(b.errors,[]);
});

test('alternate artwork maps every historical card exactly once, with source credits and no Thoth image claims',()=>{
  const allUrls=new Set();
  for(const deckId of ['marseille','wirth','sola-busca']){
    const map=alternateArtwork[deckId];
    assert.ok(map,deckId);
    assert.equal(Object.keys(map).length,deckCards(deckId).length,deckId);
    for(const c of deckCards(deckId)){
      const a=map[c.id];
      assert.ok(a,'missing artwork: '+c.id);
      assert.ok(a.path.startsWith('assets/'+deckId+'/'),c.id);
      assert.ok(/^https:\/\/upload\.wikimedia\.org\//.test(a.url),c.id);
      assert.ok(/^https:\/\/commons\.wikimedia\.org\//.test(a.source),c.id);
      assert.ok(a.title && a.credit && a.file && a.license,c.id);
      assert.ok(!allUrls.has(a.url),'duplicate artwork URL: '+c.id);
      allUrls.add(a.url);
    }
  }
  assert.equal(alternateArtwork.thoth,undefined);
});
