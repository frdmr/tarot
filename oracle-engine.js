import {synthesizeOracle} from './oracle-synthesis.js';
import {oracleCards} from './oracle-content.js';
export const oracleSpreads=[
{id:'lantern',name:'The Lantern',positions:[['Guide','guide']],description:'A single teaching to contemplate.'},
{id:'threshold',name:'The Threshold',positions:[['What is ending','threshold'],['What guides me','guide'],['What lies beyond','teaching']],description:'Explore a transition without treating it as a prediction.'},
{id:'crossing',name:"The Ferryman's Crossing",positions:[['Departure','threshold'],['Baggage','shadow'],['Guide','guide'],['Crossing','offering'],['Arrival','teaching']],description:'Reflect on what begins, what burdens, what supports, what may be released and what may be learned.'},
{id:'descent',name:'Descent and Return',positions:[['Calling','threshold'],['Descent','shadow'],['Guardian','guide'],['Depth','teaching'],['Offering','offering'],['Return','guide'],['Integration','teaching']],description:'A symbolic journey through change and integration.'}
];
export const oracleRoles=['guide','threshold','shadow','offering','teaching'];
// Complete roster with original position-aware interpretations.
export const oracleDecks=[{id:'threshold',name:'Oracle of the Threshold',subtitle:'Guides between worlds',status:'Playable',cards:oracleCards}];
export function validateOracleDeck(deck){if(!deck||typeof deck.id!=='string'||!Array.isArray(deck.cards))throw Error('Invalid oracle deck');const ids=new Set();for(const c of deck.cards){if(!c.id||ids.has(c.id)||!c.name||!c.tradition||!c.role||!c.history||!c.artwork||!c.artwork.alt||!c.artwork.path||!c.implements||!Array.isArray(c.implements)||!c.meanings||oracleRoles.some(k=>typeof c.meanings[k]!=='string'||!c.meanings[k].trim()))throw Error('Incomplete or duplicate oracle card: '+c.id);ids.add(c.id)}return deck}
export function oracleShuffle(items,random=()=> {const b=new Uint32Array(1);crypto.getRandomValues(b);return b[0]/4294967296}){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));if(j<0||j>i)throw Error('Invalid random source');[a[i],a[j]]=[a[j],a[i]]}return a}
export function newOracleReading(deck,spreadId='threshold',random){validateOracleDeck(deck);const spread=oracleSpreads.find(s=>s.id===spreadId);if(!spread)throw Error('Unknown oracle spread');return {version:1,system:'oracle',deckId:deck.id,spreadId,remaining:oracleShuffle(deck.cards.map(c=>c.id),random),placed:{},title:'',question:'',notes:'',immediate:false}}
export function oracleDraw(state,pos,index=0){const spread=oracleSpreads.find(s=>s.id===state.spreadId);if(!spread||!Number.isInteger(pos)||pos<0||pos>=spread.positions.length||state.placed[pos]||!Number.isInteger(index)||index<0||index>=state.remaining.length)return false;state.placed[pos]={id:state.remaining.splice(index,1)[0],revealed:!!state.immediate};return true}
export function oracleReveal(state,pos){if(!state.placed[pos])return false;state.placed[pos].revealed=true;return true}
export function oracleCut(state,n){if(!Number.isInteger(n)||n<0||n>state.remaining.length)return false;state.remaining.push(...state.remaining.splice(0,n));return true}
export function oracleInterpret(card,role){return card?.meanings?.[role]||null}
export function oracleSynthesis(state,deck){
 const sp=oracleSpreads.find(s=>s.id===state.spreadId);if(!sp)throw Error('Unknown oracle spread');
 const byId=new Map(deck.cards.map(c=>[c.id,c]));
 const revealed=Object.entries(state.placed).filter(([p,x])=>x.revealed&&sp.positions[Number(p)]&&byId.has(x.id)).sort((a,b)=>Number(a[0])-Number(b[0])).map(([p,x])=>({position:Number(p),label:sp.positions[p][0],role:sp.positions[p][1],card:byId.get(x.id)}));
 const counts={};for(const x of revealed)counts[x.card.role]=(counts[x.card.role]||0)+1;
 return {revealed,counts,...synthesizeOracle(revealed,sp)};
}
export function validateOracleReading(s,deck){if(!s||s.system!=='oracle'||s.deckId!==deck.id||!Array.isArray(s.remaining)||!s.placed||Array.isArray(s.placed))return false;const sp=oracleSpreads.find(x=>x.id===s.spreadId);if(!sp)return false;const known=new Set(deck.cards.map(c=>c.id)),ids=[...s.remaining];for(const [p,x] of Object.entries(s.placed)){if(!/^\d+$/.test(p)||Number(p)>=sp.positions.length||!x||typeof x.revealed!=='boolean')return false;ids.push(x.id)}return ids.length===known.size&&new Set(ids).size===ids.length&&ids.every(x=>known.has(x))}
export function oracleReport(s,deck){
 const r=oracleSynthesis(s,deck);
 const section=(name,lines)=>lines.length?'\n\n## '+name+'\n'+lines.join('\n\n'):'';
 return '# '+(s.title||deck.name)+'\nDeck: '+deck.name+'\n'+s.question+'\n\n'+r.revealed.map(x=>'## '+x.label+' — '+x.card.name+'\n'+oracleInterpret(x.card,x.role)).join('\n\n')
 +section(r.heading,r.narrative.map(x=>x.label+' — '+x.text))
 +section('Connections',r.connections.map(x=>'**'+x.title+' — '+x.type+'**'+(x.gap?' (unrevealed positions between)':'')+'\n'+x.text))
 +section('Recurring themes',r.patterns.map(x=>x.title+' ('+x.count+') — '+x.text))
 +section('Family emphasis',r.familyPatterns.map(x=>x.title+' ('+x.count+') — '+x.cards.join(', ')+'. '+x.text))
 +section('Integrated reflection',r.conclusion?[r.conclusion]:[])
 +section('Reflective questions',r.prompts.map(x=>'- '+x))
 +section('Contemplative exercise',r.exercise?[r.exercise]:[])
 +'\n\nNotes: '+s.notes;
}
