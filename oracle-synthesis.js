// Editorial, deterministic synthesis. Not historical equivalences or predictions.
const motifs={
 anubis:['care','boundaries','prepare tenderly before crossing'],
 hermes:['voice','passage','translate what cannot yet be said'],
 azrael:['limits','acceptance','acknowledge what cannot be controlled'],
 xolotl:['passage','renewal','adapt with what remains'],
 jizo:['care','belonging','stay beside the vulnerable'],
 brigid:['expression','renewal','give sorrow a tangible form'],
 eleleth:['knowledge','agency','recognize a power beyond imposed identity'],
 charon:['passage','limits','make the crossing on its actual terms'],
 urshanabi:['passage','knowledge','find a workable method within constraints'],
 valkyrie:['discernment','belonging','recognize whom and what deserves attention'],
 donn:['belonging','memory','honor the place of origin without being confined by it'],
 'maid-tuonela':['discernment','boundaries','ask honest questions before admitting entry'],
 xoloitzcuintli:['care','embodiment','trust the quiet presence of a companion'],
 orpheus:['memory','expression','honor longing without demanding restoration'],
 wepwawet:['passage','agency','open a practical route rather than merely imagine one'],
 hecate:['discernment','agency','choose deliberately at the crossroads'],
 cerberus:['boundaries','limits','protect a threshold with an honest refusal'],
 'baron-samedi':['expression','embodiment','make room for vitality amid mortality'],
 'papa-legba':['voice','passage','establish communication and permission'],
 babalon:['agency','acceptance','relinquish control without relinquishing consent'],
 'maman-brigitte':['care','memory','safeguard the dignity of remembrance'],
 osiris:['renewal','memory','receive a changed identity without erasing continuity'],
 maat:['accountability','discernment','bring action into proportion with truth'],
 thoth:['knowledge','memory','record what deserves to be remembered'],
 yama:['limits','accountability','consider conduct within finite time'],
 michael:['boundaries','accountability','exercise protective power with proportion'],
 enma:['accountability','knowledge','review consequences through fair process'],
 norns:['limits','agency','distinguish inherited conditions from available choices'],
 hades:['boundaries','acceptance','administer what is actually within your jurisdiction'],
 persephone:['renewal','belonging','inhabit changing seasons without denying either world'],
 hel:['care','acceptance','give ordinary vulnerability a dignified place'],
 ereshkigal:['limits','accountability','recognize the authority of unfamiliar conditions'],
 mictlantecuhtli:['embodiment','care','tend material remains and practical duties'],
 'gwyn-ap-nudd':['agency','discernment','explore unfamiliar territory without losing the right to stop'],
 odin:['knowledge','agency','question assumptions and weigh the cost of knowing'],
 thanatos:['limits','acceptance','recognize completion without forcing renewal'],
 inanna:['agency','care','set aside status and accept interdependence'],
 nephthys:['care','memory','accompany sorrow without trying to repair it'],
 'meng-po':['renewal','memory','loosen an old story while preserving what matters'],
 banshee:['expression','voice','give an unacknowledged loss its rightful name'],
 'grim-reaper':['limits','discernment','prioritize what deserves finite time'],
 'santa-muerte':['care','boundaries','offer practical protection without judgment']
};
const themes={
 care:['Compassion and attendance','What kind of support can be offered without taking control?','Ask someone what help would actually be welcome, or name one form of help you need.'],
 boundaries:['Boundaries and protection','Where would a clear limit preserve dignity?','Write one boundary and the reason it protects a legitimate need.'],
 passage:['Movement and transition','What would make the next step practicable?','Identify a small reversible action and the resources needed for it.'],
 voice:['Communication and testimony','What needs to be said, and who needs to hear it?','Write a sentence distinguishing an observation from an interpretation.'],
 limits:['Finitude and conditions','What cannot be changed, and what remains in your power?','Separate one uncontrollable condition from one achievable response.'],
 acceptance:['Acceptance and release','What expectation can soften without abandoning care?','Name one expectation you can set aside for today.'],
 renewal:['Renewal and changing identity','What can change while retaining meaningful continuity?','Choose one old contribution to honor and one new possibility to explore.'],
 expression:['Expression and lament','What feeling or experience needs a form of acknowledgment?','Choose a private or shared expression appropriate to your circumstances.'],
 knowledge:['Knowledge and discernment','What evidence or perspective would change your understanding?','Record one question and one reliable way to investigate it.'],
 agency:['Agency and choice','Which choice belongs to you, and which belongs to others?','List one consent-based decision you can make without deciding for anyone else.'],
 belonging:['Belonging and continuity','Where can you belong without surrendering your changing identity?','Identify one supportive person, community or practice.'],
 memory:['Memory and continuing bonds','How can remembrance coexist with change?','Preserve one meaningful memory in a form you choose, without requiring a specific emotion.'],
 discernment:['Discernment and proportion','Which distinction matters most before acting?','Compare two viable options against a value that matters to you.'],
 embodiment:['Embodiment and practical care','Which tangible need has been overlooked?','Choose an ordinary act of care for your body, surroundings or responsibilities.'],
 accountability:['Accountability and justice','What responsibility can be acknowledged without self-condemnation?','Name one specific obligation, its impact, and a realistic response.']
};
const familyLabels={guides:'Guides',crossings:'Crossings',gatekeepers:'Gatekeepers',witnesses:'Witnesses',sovereigns:'Sovereigns',companions:'Companions'};
const familyWork={guides:'seek direction and reliable accompaniment',crossings:'test how movement can actually occur',gatekeepers:'clarify permission, boundaries and readiness',witnesses:'examine evidence, conduct and consequences',sovereigns:'recognize the scope and limits of authority',companions:'attend to loss, memory and the human experience'};
const combinations={
 'crossings|guides':'Guidance becomes useful when translated into a practicable passage.',
 'gatekeepers|guides':'Assistance must respect permission; a guide does not automatically grant access.',
 'guides|witnesses':'Advice needs examination, and careful examination may refine the advice.',
 'guides|sovereigns':'Guidance must work within the authority and limits of the situation.',
 'companions|guides':'Direction can coexist with quiet attendance; not every difficulty requires a solution.',
 'crossings|gatekeepers':'Movement and permission are distinct: a route may exist before entry is appropriate.',
 'crossings|witnesses':'A change of circumstances calls for attention to what the crossing costs and reveals.',
 'crossings|sovereigns':'A passage changes jurisdiction; familiar privileges may not apply on the other side.',
 'companions|crossings':'Movement can coexist with remembrance; departure is not an obligation to forget.',
 'gatekeepers|witnesses':'A boundary deserves reasons that can withstand fair examination.',
 'gatekeepers|sovereigns':'Permission and jurisdiction belong together; distinguish a gatekeeper from the authority behind the gate.',
 'companions|gatekeepers':'Care becomes more sustainable when it respects the limits of those giving and receiving it.',
 'sovereigns|witnesses':'Authority must remain answerable to evidence and proportion.',
 'companions|witnesses':'Truthful recognition can support mourning without judging a person for how they mourn.',
 'companions|sovereigns':'The conditions of a realm may be fixed, but care for those living within them remains possible.'
};
const tensions={
 'acceptance|agency':'The tension is between changing what is possible and releasing what cannot be changed.',
 'acceptance|passage':'The tension is between moving forward and allowing the present condition to be acknowledged.',
 'boundaries|passage':'The tension is between access and the legitimate reasons for protecting a threshold.',
 'knowledge|memory':'Knowledge and remembrance can support each other, but neither should turn an old account into unquestioned certainty.',
 'memory|renewal':'The tension is between continuity and the freedom to inhabit a changed identity.',
 'agency|limits':'The tension is between choice and conditions that cannot be chosen.',
 'discernment|expression':'The tension is between giving an experience voice and deciding how and where to express it.',
 'accountability|care':'The tension is between compassion and answerability; neither need cancel the other.'
};
const specific={
 'anubis|charon':['Complement','Anubis attends to preparation; Charon concerns the passage itself. A finished arrangement can make the crossing practicable, but preparation should not become an endless substitute for departure.'],
 'hecate|persephone':['Complement','Hecate brings discernment at the crossroads; Persephone inhabits two realms. A choice about how to cross need not require abandoning every previous belonging.'],
 'babalon|maat':['Tension','Babalon explores sovereign surrender, while Ma’at asks for proportion and truthful conduct. Receptivity is not abandon; examine what can be relinquished freely without surrendering responsibility or consent.'],
 'meng-po|odin':['Tension','Odin seeks knowledge and weighs its price; Meng Po offers the possibility of loosening memory’s authority. Distinguish knowledge worth preserving from a story that has become restrictive.'],
 'meng-po|thoth':['Tension','Thoth records testimony; Meng Po loosens the authority of old narratives. Preserve the record where accountability matters, without treating the record as a verdict on every future choice.'],
 'odin|thoth':['Reinforcement','Odin questions assumptions and Thoth attends to records. Inquiry gains discipline when its evidence is preserved and open to review.'],
 'banshee|orpheus':['Tension','Orpheus longs for restoration, while the Banshee gives loss a voice. Acknowledgment can be an alternative to pursuing a return that cannot be guaranteed.'],
 'ereshkigal|inanna':['Tension','Inanna enters a realm whose authority Ereshkigal already holds. The encounter invites examination of status, consent, legitimate boundaries and the resources needed when familiar power is insufficient.'],
 'hades|persephone':['Complement','The two sovereigns suggest stable jurisdiction and recurring movement. A lasting boundary can coexist with seasonal return; the relationship need not be reduced to captivity or reconciliation.'],
 'anubis|maat':['Complement','The guardian’s preparation meets the standard of truthful proportion. Care supports accountability when it keeps the person’s dignity intact.'],
 'maat|thoth':['Reinforcement','Truthful proportion and accurate record reinforce one another. A fair conclusion benefits from reliable testimony rather than confident assertion.'],
 'nephthys|osiris':['Complement','Mourning and continuing identity meet here: attendance does not demand restoration, and remembrance can preserve significance without denying change.'],
 'cerberus|wepwawet':['Tension','Opening a route and protecting a limit are distinct offices. Test whether a passage is appropriate before treating every obstacle as a problem to remove.'],
 'grim-reaper|santa-muerte':['Complement','The allegory of finite time meets a living devotional image of protection. Consider how awareness of mortality might inform concrete care, without equating the two cultural traditions.'],
 'azrael|jizo':['Complement','Acknowledgment of limits meets compassionate attendance. The inability to determine an outcome need not prevent a person from offering meaningful companionship.']
};
const key=(a,b)=>[a,b].sort().join('|');
const cardMotif=c=>motifs[c.id]||[null,null,'consider '+(c.keywords?.[0]||c.role||'the individual teaching').toLowerCase()];
const roleBridge={
 'shadow|threshold':'The new condition makes the source of resistance easier to examine.',
 'shadow|guide':'Let the guidance respond to the actual burden rather than denying it.',
 'guide|offering':'Translate guidance into a concrete, freely chosen action.',
 'offering|teaching':'Reflect on what the offering changes in your understanding, not what it guarantees.',
 'guide|teaching':'Move from assistance toward an understanding you can carry independently.',
 'shadow|offering':'Distinguish the attachment that deserves examination from what can actually be released.',
 'threshold|guide':'Let the changing circumstances determine what kind of guidance is appropriate.',
 'threshold|teaching':'Compare the changing condition with the understanding that may arise from it.',
 'shadow|teaching':'Let insight emerge through examination rather than treating resistance as failure.',
 'threshold|offering':'Ask what the transition requires you to retain, release or offer.'
};
const directional=(a,b)=>roleBridge[key(a.role,b.role)]||roleBridge[a.role+'|'+b.role]||roleBridge[b.role+'|'+a.role]||(a.role===b.role?'Compare the two approaches to the same interpretive task; neither needs to exclude the other.':'Read the two positions as different tasks within the same reflection.');
const openingSentence=t=>(t||'').trim().match(/^.*?[.!?](?=\s|$)/s)?.[0]||((t||'').split('\n')[0]);
const tailoredPractices={
 'meng-po|odin':'Make two columns: knowledge to preserve and an assumption you could loosen. Choose one bounded question that would help distinguish them.',
 'meng-po|thoth':'Write down a verifiable fact worth preserving and a separate interpretation you no longer need to treat as inevitable.',
 'babalon|maat':'Describe one freely chosen act of receptivity. Identify the consent, proportion and accountability that make it sustainable.',
 'banshee|orpheus':'Choose one way to acknowledge what is missed without making restoration a condition of meaningful remembrance.',
 'cerberus|wepwawet':'Write down one legitimate reason for a boundary and one route that respects it. Do not assume permission.',
 'ereshkigal|inanna':'Inventory one familiar privilege that may not transfer to a new setting, and one form of support you can request without surrendering dignity.'
};
function connection(a,b,kind){
 const m=cardMotif(a.card),n=cardMotif(b.card),shared=m.slice(0,2).filter(x=>x&&n.slice(0,2).includes(x));
 const authored=specific[key(a.card.id,b.card.id)];
 let contrast;for(const x of m.slice(0,2))for(const y of n.slice(0,2))if(x&&y&&!contrast&&tensions[key(x,y)])contrast=tensions[key(x,y)];
 const fam=a.card.family===b.card.family&&familyWork[a.card.family]?'Both figures invite you to '+familyWork[a.card.family]+'.':combinations[key(a.card.family,b.card.family)];
 const type=authored?.[0]||(shared.length?'Reinforcement':contrast?'Tension':'Complement');
 const text=(authored?(a.card.name+' and '+b.card.name+': '+authored[1]): (a.card.name+' invites you to '+m[2]+'; '+b.card.name+' invites you to '+n[2]+'. '+(shared.length?'Their shared concern is '+themes[shared[0]][0].toLowerCase()+'. ':contrast?contrast+' ':'') ))+' '+(fam||'')+' '+directional(a,b);
 return {from:a.position,to:b.position,kind,type,title:a.label+' · '+b.label,text:text.trim(),gap:kind==='sequence'&&b.position-a.position>1};
}
const structural={threshold:[[0,2]],crossing:[[1,3],[0,4]],descent:[[0,6],[1,4],[2,5],[3,6]]};
const spreadFocus={lantern:'A single point of attention',threshold:'Movement from a changing condition toward understanding',crossing:'The practical work of crossing',descent:'Descent, return and integration'};
export function synthesizeOracle(revealed,spread){
 const connections=revealed.slice(1).map((b,i)=>connection(revealed[i],b,'sequence'));
 const byPos=new Map(revealed.map(x=>[x.position,x]));
 for(const [a,b] of structural[spread.id]||[])if(byPos.has(a)&&byPos.has(b)&&!connections.some(c=>c.from===a&&c.to===b))connections.push(connection(byPos.get(a),byPos.get(b),'structural'));
 const motifCounts={};const families={};
 for(const x of revealed){for(const id of cardMotif(x.card).slice(0,2))if(id) (motifCounts[id]??=[]).push(x.card.name);if(x.card.family)(families[x.card.family]??=[]).push(x.card.name)}
 const patterns=Object.entries(motifCounts).filter(([,names])=>names.length>1).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0])).map(([id,names])=>({id,title:themes[id][0],count:names.length,cards:names,text:names.join(' · ')+' — a shared interpretive concern. '+themes[id][1]}));
 const familyPatterns=Object.entries(families).map(([id,names])=>({id,title:familyLabels[id]||id,count:names.length,cards:names,text:'These figures invite you to '+(familyWork[id]||'consider their distinct teachings')+'.'})).sort((a,b)=>b.count-a.count);
 const complete=revealed.length===spread.positions.length;
 const narrative=revealed.map(x=>({position:x.position,label:x.label,name:x.card.name,text:x.card.name+' — '+(openingSentence(x.card.meanings?.[x.role])||('Consider how to '+cardMotif(x.card)[2]+'.'))}));
 const first=revealed[0],last=revealed.at(-1);
 const strongest=patterns[0];const linked=connections.find(c=>c.type==='Tension')||connections.find(c=>c.kind==='structural')||connections[0];
 const conclusion=!first?'':(complete?'Across this spread, ':'In the revealed portion so far, ')+(first===last?first.card.name+' focuses attention on how to '+cardMotif(first.card)[2]+'.':first.card.name+' introduces a concern with how to '+cardMotif(first.card)[2]+', while '+last.card.name+' brings attention to how to '+cardMotif(last.card)[2]+'.')+(strongest?' The recurring thread is '+strongest.title.toLowerCase()+'.':'')+(revealed.length>2?' Between those points, '+revealed.slice(1,-1).map(x=>x.card.name+' invites you to '+cardMotif(x.card)[2]).join('; ')+'.':'')+(linked?' The key '+linked.type.toLowerCase()+' is between '+byPos.get(linked.from).card.name+' and '+byPos.get(linked.to).card.name+'. '+(specific[key(byPos.get(linked.from).card.id,byPos.get(linked.to).card.id)]?.[1]||directional(byPos.get(linked.from),byPos.get(linked.to))):'')+(!complete?' Leave the unrevealed positions open; this is a provisional reflection.':' This is an invitation to reflection, not a prediction.');
 const practice=strongest?.id||cardMotif(last?.card||{})[0];const linkedPair=linked?key(byPos.get(linked.from).card.id,byPos.get(linked.to).card.id):'';const prompts=first?[themes[practice]?.[1]||'What does this position ask you to consider?',...(linked?['How do the teachings of '+byPos.get(linked.from).card.name+' and '+byPos.get(linked.to).card.name+' change each other in their respective positions?']:[]),...(last.card.questions?.slice(0,1)||[])]:[];
 return {connections,patterns,familyPatterns,narrative,conclusion,prompts,exercise:first?(tailoredPractices[linkedPair]||themes[practice]?.[2]||'Name one concrete observation and one question to carry forward.'):'',complete,heading:spreadFocus[spread.id]||'Reading progression'};
}
