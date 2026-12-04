import {oracleIconographyCorrections} from './oracle-iconography-corrections.js';
import {oracleResearchCards} from './oracle-research-data.js';
import {oracleInterpretationsA} from './oracle-interpretations-a.js';
import {oracleInterpretationsB} from './oracle-interpretations-b.js';
import {oracleInterpretationsC} from './oracle-interpretations-c.js';
import {oracleExpansionsC1} from './oracle-expansions-c1.js';
import {oracleExpansionsC2} from './oracle-expansions-c2.js';
const profiles={...oracleInterpretationsA,...oracleInterpretationsB,...oracleInterpretationsC};
const expansions={...oracleExpansionsC1,...oracleExpansionsC2};
export const oracleCards=oracleResearchCards.map(r=>{
 const p=profiles[r.id];if(!p)throw Error('Missing oracle interpretation: '+r.id);
 const x=expansions[r.id]||{}, a=oracleIconographyCorrections[r.id]||{};const join=(a,b)=>[a,b].filter(Boolean).join('\n\n');
 return {...r,implements:r.attributes,artwork:{path:r.artwork.path,alt:'Original grayscale illustration of '+r.name},keywords:p.keywords,core:join(p.core,x.core),iconography:a.iconography||join(p.iconography,x.iconography),caution:a.caution||r.caution,history:join(r.history,join(p.historyExpansion,x.historyExpansion)),meanings:Object.fromEntries(Object.entries(p.meanings).map(([key,value])=>[key,join(value,x.meanings?.[key])])),questions:p.questions};
});
