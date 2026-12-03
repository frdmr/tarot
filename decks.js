import {cards,interpret} from './cards.js';
import {marseilleCards} from './marseille.js';
import {wirthCards} from './wirth.js';
import {solaBuscaCards} from './sola-busca.js';
import {thothCards} from './thoth.js';
import {alternateArtwork} from './alternate-artwork.js';
import {deniedArtwork} from './artwork-denied.js';

export const decks=[
{id:'rws',name:'Rider–Waite–Smith',description:'1909 · Full 78-card divinatory deck',credits:'Pamela Colman Smith / Arthur Edward Waite, 1909. Historic public-domain artwork.',historicalLabel:'Historical associations — Waite',esotericLabel:'Golden Dawn correspondences',cards},
{id:'marseille',name:'Tarot de Marseille',description:'Jean Dodal, early 18th century · 78 cards; historical pip tradition',credits:'Jean Dodal, circa 1701–1715; historical original images. Interpretations are editorial and tradition-specific.',historicalLabel:'Historical and traditional associations',esotericLabel:'Marseille symbolism and correspondences',cards:marseilleCards},
{id:'wirth',name:'Oswald Wirth Tarot',description:'1889 · 22 trumps only; independent occult interpretation',credits:'Oswald Wirth, 1889 historic trumps. Major Arcana only; no substitute minor cards.',historicalLabel:'Historical and occult associations',esotericLabel:'Wirth symbolism and correspondences',cards:wirthCards},
{id:'sola-busca',name:'Sola Busca Tarot',description:'Circa 1491 · 78 cards; historical interpretation and reflection',credits:'Historic Sola Busca engravings, circa 1491. Modern editorial reflections are not claims of an original divinatory system.',historicalLabel:'Historical and iconographic notes',esotericLabel:'Historical symbolism',cards:solaBuscaCards},
{id:'thoth',name:'Thoth Interpretation Mode',description:'78 cards · Crowley’s system; text-only symbolic faces, no Harris artwork; reversals optional and off by default',defaultReversalRate:0,credits:'Interpretive reference to the Thoth tarot tradition. No reproduction of Lady Frieda Harris’s copyrighted artwork.',historicalLabel:'Historical and Thoth associations',esotericLabel:'Thoth correspondences',cards:thothCards}
];
const deckMap=new Map(decks.map(d=>[d.id,d]));
const deckCardMap=new Map(decks.flatMap(d=>d.cards.map(c=>[c.id,{...c,deck:d.id}])));
export function getDeck(id='rws'){return deckMap.get(id)||deckMap.get('rws')}
export function deckCards(id='rws'){return getDeck(id).cards.map(c=>deckCardMap.get(c.id))}
export function findCard(id){return deckCardMap.get(id)}
export function cardArt(c){if(c.deck==='rws'||!c.deck)return {path:c.image,url:null};return deniedArtwork.includes(c.id)?null:alternateArtwork[c.deck]?.[c.id]||null;}
export function interpretCard(c,rev=false,role='present',subject='General'){
  if(c.deck==='rws'||(!c.deck&&!c.profile))return interpret(c,rev,role,subject);
  const p={context:{},esoteric:{},questions:[],...(c.profile||{})}, theme=(c.themes||'').split('|').join(', '), focus=rev?c.shadow:c.action;
  const subjectContext={Relationships:'relationships',Career:'vocation','Personal development':'personal','Spiritual exploration':'spiritual',Creativity:'creativity',Conflict:'conflict',Transitions:'personal','Decision-making':'personal'}[subject];
  const context=p.context?.[subjectContext]||p.context?.personal||'Reflect on how the card’s symbolic themes relate to the circumstances actually known.';
  return {profile:p,summary:theme,meaning:rev?p.reversed:p.upright,visual:p.visual||c.symbol,position:focus,context,question:p.questions?.[0]||'What do these symbols invite you to examine in the present situation?'};
}
export function migrateReading(input){
 if(!input||typeof input!=='object'||!Array.isArray(input.deck)||!input.placed||typeof input.placed!=='object'||Array.isArray(input.placed))return null;
 const deckId=input.deckId||'rws';
 if(!deckMap.has(deckId))return null;
 const ids=new Set(deckCards(deckId).map(c=>c.id));
 const records=[...input.deck];
 for(const [pos,x] of Object.entries(input.placed)){if(!/^\d+$/.test(pos)||!x||typeof x!=='object'||(x.clarifiers!=null&&!Array.isArray(x.clarifiers)))return null;records.push(x,...(x.clarifiers||[]));}
 if(records.some(x=>!x||!ids.has(x.id))||new Set(records.map(x=>x.id)).size!==records.length)return null;
 return {...input,deckId};
}
