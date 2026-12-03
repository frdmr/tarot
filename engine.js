import {cards} from './cards.js';
export function rng(seed){if(!seed)return()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;let n=2166136261;for(const x of seed)n=Math.imul(n^x.charCodeAt(0),16777619);return()=>{n+=0x6D2B79F5;let t=n;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
export function prepare(seed='',rate=.5){const r=rng(seed),deck=cards.map(c=>({id:c.id,rev:r()<rate}));for(let i=deck.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}return deck}
export function place(s,pos,index=0,rev=null,clarifier=false){if(!s.deck.length||(!clarifier&&s.placed[pos])||index<0||index>=s.deck.length)return false;if(clarifier&&!s.placed[pos])return false;const c=s.deck.splice(index,1)[0];if(rev!==null)c.rev=rev;c.revealed=false;if(clarifier)(s.placed[pos].clarifiers??=[]).push(c);else s.placed[pos]=c;return true}
export function cut(deck,n){n=Math.max(0,Math.min(deck.length,Math.floor(n)||0));deck.push(...deck.splice(0,n))}
export function visible(s){return Object.entries(s.placed).flatMap(([pos,c])=>[c,...(c.clarifiers||[])].filter(x=>x.revealed).map(x=>({...x,pos})))}
export function synthesis(s){const all=visible(s),counts={};for(const x of all){const c=cards.find(c=>c.id===x.id);counts[c.suit]=(counts[c.suit]||0)+1}return {count:all.length,counts,reversed:all.filter(c=>c.rev).length}}
