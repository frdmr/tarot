// Jean Dodal Tarot de Marseille, c. 1701–1715.
// Original reflective interpretations; not assertions about the original maker's intentions.
const marseilleDeck='marseille';
const marseilleSource='Jean Dodal, Lyon, c. 1701–1715; Bibliothèque nationale de France, catalogue CB40918567T. The original deck predates the documented eighteenth-century occult revival. Interpretations here are contemporary editorial reflections on the images, not historical divinatory claims.';
const marseilleMajors=[
// semantic identity, printed number, French title, English title, themes, visual, action, shadow, upright, reversed, relationship, vocation, conflict, spiritual
['m0',0,'Le Fol','The Fool','mobility|freedom|uncertainty','An unnumbered traveler carries a staff and bundle while an animal catches at the clothing.','choose a deliberate departure with room to learn','notice the difference between independence and evasion','The unnumbered traveler stands apart from the ordered trumps. This freedom can interrupt a pattern that depends on everyone remaining in their assigned place. The bundle suggests modest resources, while the animal introduces an awkward or persistent demand from the world behind. The image asks whether a change of direction would create genuinely useful possibilities or merely postpone responsibilities. An experimental beginning can be worth more than exhaustive speculation about the destination.','A departure can lose its liberating quality when it becomes an automatic response to demands. The animal may represent a neglected complication rather than an enemy to defeat. Conversely, familiar obligations may have become so dominant that no movement feels permissible. Examine which burdens can actually be released and which deserve a responsible conclusion.','Explain the need for independence without converting it into unexplained absence.','Investigate a new role through a modest practical trial.','Distinguish an avoidable dispute from a commitment worth defending.','Explore uncertainty without making ignorance into a virtue.'],
['m1',1,'Le Bateleur','The Juggler','dexterity|experiment|initiative','A performer stands at a table holding a wand and surrounded by small implements.','put available tools to work and evaluate the result','distinguish skill from an impressive display','The Bateleur occupies a worktable rather than a celestial stage. The ordinary implements suggest a person whose first task is discovering what can be done with resources within reach. Skill develops by handling objects and responding to their limitations. In a reading this trump can mark the beginning of a craft, negotiation, or enterprise that benefits from cleverness without requiring certainty. Its trickster quality asks whether the performer is using attention to illuminate a possibility or to conceal what is actually happening.','The performer may be substituting novelty and presentation for reliable workmanship. Alternatively, fear of appearing inexperienced can keep useful tools untouched. Examine the ordinary prerequisites of the undertaking instead of assuming that a striking gesture will establish competence. A demonstration that can be examined offers stronger evidence than a promise of spectacular results.','Make a specific offer instead of trying to elicit admiration.','Demonstrate an elementary skill and ask for practical feedback.','Check whether persuasive presentation is disguising the central issue.','Treat practice as an experiment rather than a proof of personal power.'],
['m2',2,'La Papesse','The Popess','study|reserve|discernment','A seated ecclesiastical figure wears a tiara and holds an open book.','allow knowledge to mature through careful study','avoid secrecy that prevents necessary examination','The Popess directs attention toward a book whose content the viewer cannot read. Her dignified stillness suggests that knowledge can acquire significance through sustained attention rather than declaration. The image also unsettles conventional expectations about who may embody religious or intellectual authority. In an inquiry it may recommend reviewing sources, preserving confidentiality, or allowing an impression to develop before making it public. Reserve can be a deliberate intellectual position rather than an inability to respond.','A private inquiry may become inaccessible to criticism or difficult to distinguish from a desire to be regarded as mysterious. Alternatively, pressure to speak before a subject is sufficiently understood can interrupt valuable study. Establish which questions deserve further reading, which information genuinely needs protection, and what must be explained to people affected by a decision.','Respect privacy while asking directly about matters affecting shared commitments.','Review documentation and investigate the uncertainties before issuing a conclusion.','Do not presume that silence establishes either agreement or deception.','Read deeply and test inherited claims against their actual sources.'],
['m3',3,'L’Impératrice','The Empress','expression|creation|sovereignty','A crowned woman holds a scepter and a shield bearing an eagle.','give a developing idea a coherent recognizable form','distinguish creative agency from the need to control every detail','Unlike scenes centered on gardens or motherhood in later decks, the Marseille Empress prominently carries signs of office. The eagle and scepter suggest that creative intelligence can have public consequences. The card may describe the power to articulate an idea, establish its legitimacy, and make it available to others. A creative act becomes meaningful when it acquires a form in which other people can encounter or develop it. This does not require universal approval.','The impulse to establish a distinctive expression can become entangled with a wish to monopolize it. Conversely, someone may hesitate to articulate their own account because another person already occupies a recognized position of authority. Consider which choices properly belong to the author of an undertaking and which can be entrusted to the people who participate in it.','Make room for each person to articulate a distinct vision.','Develop a proposal whose form allows others to evaluate or implement it.','Distinguish a disagreement about expression from a contest for recognition.','Let an insight become embodied in work that can be shared responsibly.'],
['m4',4,'L’Empereur','The Emperor','structure|authority|responsibility','A crowned male ruler sits with a scepter and an eagle-bearing shield nearby.','establish clear responsibilities and stable working conditions','review authority that has become disconnected from practical purpose','The Emperor presents government as a settled arrangement rather than an emergency intervention. His position asks what gives a decision continuity after the person who announced it is absent. Rules become valuable when they make responsibilities intelligible and provide resources for competent action. In divination this trump may concern a household structure, administrative role, or effort to establish durable boundaries. Its dignity depends on accepting the consequences of decisions rather than demanding deference as a personal entitlement.','An established procedure may continue long after the conditions that justified it have disappeared. Power can also become ineffective when nobody wishes to assume responsibility for an unpopular choice. Examine whether authority and accountability actually reside in the same place. A revision of rules can preserve stability when maintaining their original form would undermine the purpose they were established to serve.','State reciprocal expectations instead of assuming one partner sets the rules.','Define responsibilities, decision-making rights, and review procedures.','Identify which rules govern the issue and whether they are applied consistently.','Use disciplined structure to support freedom rather than replace judgment.'],
['m5',5,'Le Pape','The Pope','transmission|instruction|sanction','A religious teacher raises a hand in blessing before two attendant figures.','examine the tradition and what its practices actually transmit','avoid dependence on approval from an institutional representative','The Pope is an image of instruction occurring through a recognizable institution. His gesture is addressed to people rather than directed toward a private object of study. The card may indicate apprenticeship, teaching, public acknowledgment, or the entry of an inherited practice into a new generation. An institution can preserve knowledge that an individual would otherwise need to reconstruct. It also creates obligations for those who speak on its behalf: teaching should make understanding possible rather than reserve every interpretation permanently for the teacher.','An inherited instruction may be defended through the prestige of its representative rather than its content. A student may also reject useful knowledge because they dislike the institution through which it was transmitted. Distinguish the value of a practice from the demand that its representative be beyond question. Consider whether membership and agreement have remained voluntary in fact as well as in name.','Discuss inherited expectations instead of assuming they are equally binding.','Seek competent instruction while verifying what the qualification establishes.','Separate the substance of a policy from the personal influence of its advocate.','Examine the roots and effects of inherited ritual before choosing how to participate.'],
['m6',6,'L’Amoureux','The Lover','choice|attraction|commitment','A central figure stands between two others beneath a winged archer.','make a choice that respects the agency of everyone affected','name a commitment whose ambiguity has become costly','The Marseille Lover portrays attraction amid several competing human claims. The archer above introduces a force whose arrival is not simply a product of deliberate choice. In a reading, desire may clarify what matters while also making judgment more complicated. The figures invite inquiry into competing loyalties, family expectations, and the relationships that become possible through a decision. The card is not a reliable forecast of romance or proof that another person shares your feelings. Its practical concern is the kind of commitment that can honestly be made once the competing claims are visible.','Maintaining ambiguity may allow someone to enjoy the apparent benefits of mutually incompatible commitments. Another possibility is that genuine attraction has been discounted because it conflicts with an inherited expectation. Identify what would actually change as the result of a choice, and communicate that information to those affected. Affection need not disappear merely because two possible arrangements cannot reasonably coexist.','Discuss compatibility, consent and expectations directly.','Compare opportunities by values rather than prestige alone.','Name the conflicting commitments without attributing hidden motives.','Consider desire as information that requires examination rather than obedience.'],
['m7',7,'Le Chariot','The Chariot','movement|direction|coordination','A crowned figure stands under a canopy in a vehicle drawn by two differently oriented horses.','coordinate competing forces around a clear destination','review motion whose direction has become secondary to momentum','The vehicle creates a common direction from animals whose postures do not fully agree. The figure above them appears distinguished by signs of office, yet movement requires more than holding authority. The card may mark a journey, ambitious undertaking, or period in which independent activities need coordination. Ask whether the destination remains clear enough to guide choices when the demands of the journey change. Effective movement includes knowing which resistance must be addressed and which can be accommodated without sacrificing the purpose of departure.','The chariot may be moving too rapidly for its constituent forces to remain coordinated. An urgent problem can consume attention needed elsewhere, while a desire to appear decisive prevents acknowledgment of uncertainty. Revisit the destination and establish what would count as meaningful progress. The correction may involve changing priorities rather than amplifying the command.','Negotiate a common direction without absorbing individual goals.','Set dependencies and milestones before increasing effort.','Do not confuse a decisive gesture with resolution of a dispute.','Gather fragmented attention into one sustainable practice.'],
['m11',8,'La Justice','Justice','equity|evidence|accountability','A crowned seated figure bears an upright sword and scales.','weigh competing claims against a transparent standard','notice unequal standards or conclusions formed before their evidence','Justice places the act of dividing alongside the act of weighing. The sword distinguishes and establishes boundaries; the balance suggests that relevant circumstances deserve consideration before a judgment is exercised. In a reading, this card may concern fairness, formal decisions, a dispute over responsibility, or the need to explain why one choice is being preferred over another. The card cannot determine legal rights or predict an official ruling. Its symbolic strength lies in asking what makes an assessment defensible to people whose interests differ.','A judgment may have become inflexible because its author has tied personal authority to its preservation. Alternatively, a desire to appear impartial may prevent recognition that a standard has been applied unequally. Review the criteria, allow previously excluded evidence to be heard, and distinguish compassion from exemption from accountability.','Agree on standards that apply reciprocally.','Document the grounds for a decision and provide a way to review it.','Separate the wish for vindication from the need for a fair remedy.','Cultivate honest self-assessment without excessive condemnation.'],
['m9',9,'L’Hermite','The Hermit','investigation|solitude|prudence','A cloaked traveler holds a lantern and a walking staff.','make time for independent inquiry and bring its result back into life','distinguish useful solitude from insulation against criticism','The lantern offers modest light suited to the distance immediately ahead rather than a guarantee of complete illumination. The staff suggests a patient traveler whose insight has developed through movement as well as contemplation. The card can recommend research, a period of reduced demands, or conversation with someone possessing relevant experience. Its central question is what might become visible when the pressure to react to every current opinion is reduced. Solitude is particularly useful when discoveries can later inform ordinary conduct.','The Hermit may protect a private interpretation so thoroughly that disagreement can no longer reach it. Conversely, obligations may leave too little opportunity for the sustained attention required by a difficult question. Establish a form of retreat that has a purpose, and distinguish the privacy needed for study from a willingness to disappear whenever accountability becomes uncomfortable.','Communicate the need for time alone and how contact can resume.','Investigate a complex issue without delaying action indefinitely.','Pause before responding to a claim that deserves examination.','Keep a reflective record and return periodically to its original questions.'],
['m10',10,'La Roue de Fortune','Wheel of Fortune','change|cycles|contingency','Figures occupy differing positions on a wheel supported on a stand.','prepare for variable conditions without assuming control over all of them','notice a repeated response that has outlasted its usefulness','The wheel places changing figures inside a recognizable mechanism. Success and difficulty can arise through conditions outside any participant’s intention, and a favorable position does not promise continued residence there. The image invites attention to regularity and variation: a recurring sequence may become intelligible even when its timing remains uncertain. In practical matters, preparations that survive several possible outcomes are often more useful than confidence in a single forecast. The card also asks where your own recurring choices contribute to a pattern that appears inevitable.','The reversal may concern attachment to an arrangement because it worked under previous conditions. Someone may explain every setback through misfortune while repeating an ineffective response. Even a favorable change can create new demands that were not anticipated. Identify preparations that remain useful despite uncertainty and revise the assumption that a particular position on the wheel will persist.','Reconsider routines when surrounding conditions change.','Develop contingencies rather than extrapolating a favorable period indefinitely.','Identify the repeating sequence instead of treating each quarrel as unrelated.','Reflect on how agency operates within conditions not wholly chosen.'],
['m8',11,'La Force','Strength','courage|instinct|restraint','A woman handles the jaws of a lion with her hands.','engage powerful impulses with deliberate attention and boundaries','distinguish self-control from suppression or coercive force','The woman and lion bring physical strength and conscious direction into an intimate encounter. The figure is not depicted at a safe distance using a weapon; the vulnerable proximity is central to the image. A reading may concern anger, courage, embodied appetite, or the capacity to remain steady when another person reacts intensely. Power can be exercised without habitual intimidation. Gentleness need not imply agreement to whatever is demanded, and anger can contain information even when its immediate expression would be destructive.','The apparent calm may conceal exhaustion, fear of confrontation, or pressure to absorb a difficult situation without complaint. A more forceful posture may similarly compensate for insecurity. Examine which expression of power would preserve both the legitimate boundary and the possibility of future participation. Seeking help does not invalidate the courage needed to acknowledge a difficulty.','Assert a boundary without punishing vulnerability.','Apply consistent standards rather than making authority a spectacle.','Recognize the force behind the disagreement without escalating it unnecessarily.','Practice attending to instinct without compulsively acting on it.'],
['m12',12,'Le Pendu','The Hanged Man','suspension|reorientation|patience','A figure hangs by one foot between two supports; the free leg crosses the suspended one.','use an unavoidable or deliberate pause to reconsider the problem','identify suspension that has lost its purpose','The inverted figure occupies an unusual orientation within a structured frame. Familiar responses may become unavailable, creating an interval in which aspects of the situation can be considered from another standpoint. In divination this card may recommend a temporary suspension of judgment, acceptance that an action must wait, or a deliberate experiment in restraint. It is not an instruction to submit to harmful arrangements. A pause becomes productive when there is attention to what changes during it and some understanding of how or when participation can responsibly resume.','An interval of patience can become an indefinite arrangement maintained through guilt or fear of appearing inconsistent. Conversely, pressure to restore immediate movement may interrupt an insight before it becomes useful. Define the actual conditions requiring suspension, which obligations remain active, and what development would justify a different response. Sacrifice is not inherently more valuable than effective action.','Discuss pauses and compromises without allowing one person to disappear into obligation.','Review an ineffective process rather than merely increasing effort.','Consider the opposing premises before restarting the same argument.','Explore a deliberate change of perspective without relinquishing conscience.'],
['m13',13,'Arcane XIII','The Nameless Trump','ending|transformation|clearing','A skeletal figure works with a scythe amid scattered bodily fragments. In Marseille the trump ordinarily bears no written title.','recognize an exhausted form and make room for another','distinguish necessary change from gratuitous erasure','The absence of a title invites attention to the striking act depicted rather than a conventional verbal explanation. The skeletal worker treats accumulated forms as material subject to alteration, and the fragments suggest that change does not arrive without consequences. In a reading, this trump can concern ending a role, revising an established identity, or removing conditions that prevent another undertaking from developing. It is not a method of predicting physical death. A meaningful transition includes recognizing what can be preserved, what cannot continue unchanged, and who remains affected by the process.','Resistance may arise because a former arrangement still provides belonging or security even though its purpose has changed. An eagerness for dramatic destruction can also conceal the difficulty of making ordinary adjustments. Establish what has actually ceased to be viable and what deserves repair or responsible transfer. A gradual transition can honor loss without insisting that everything associated with the past must disappear.','Acknowledge changed commitments and negotiate their practical consequences.','Retire an obsolete process while preserving valuable knowledge.','End a recurring harmful pattern instead of attempting to win it again.','Reflect on change without interpreting embodied life as an obstacle to liberation.'],
['m14',14,'Tempérance','Temperance','circulation|proportion|adjustment','A winged figure pours liquid between two vessels.','test a sustainable mixture of different needs or methods','notice a compromise that conceals incompatibility or excessive demands','The exchange between two vessels suggests activity that remains controlled without becoming static. The angel’s work is to preserve circulation while adapting the relationship between containers. This card may concern reconciliation, gradual revision of an established method, or the integration of practices that serve different aspects of a life. An effective combination requires understanding the qualities of the things being combined. Not every difference can or should be eliminated. Sustainable adjustment is often more valuable than a spectacular but unrepeatable result.','An attempted combination may repeatedly fail because its constituents need different conditions. Someone may accept an unequal arrangement to preserve an appearance of peace, or become impatient with a process whose results are necessarily gradual. Examine what each component contributes, make one measured adjustment, and evaluate its effects before introducing another.','Negotiate a workable rhythm without requiring identical priorities.','Run incremental trials and document what actually improves.','Seek an arrangement that addresses both needs rather than averaging incompatible demands.','Integrate contemplative insight with ordinary activity through attentive repetition.'],
['m15',15,'Le Diable','The Devil','attachment|appetite|power','A horned winged figure stands above two smaller attached figures. Dodal’s Devil also retains a face-like belly motif.','identify the conditions that bind choice and the needs they serve','notice coercion or denial hidden beneath an appearance of freedom','The conspicuous hierarchy in this image invites inquiry into the circulation of power. Attachments can develop because they provide pleasure, security, recognition, or relief, even while narrowing subsequent options. The grotesque features also resist an interpretation that requires every experience of desire to be morally respectable before being acknowledged. A reading may concern dependence or arrangements maintained by incentives that their participants rarely examine. Not all constraint can be removed through personal determination. Meaningful agency begins with accurate recognition of both the conditions maintaining a situation and the practical means available to change them.','A pattern may become visible after long acceptance, creating an impulse toward abrupt renunciation. Durable freedom often depends on finding alternative ways to meet the needs formerly supplied by the attachment. Shame can be another means of preserving dependence when it prevents honest disclosure or assistance. Avoid assuming that another person’s limited choices establish agreement to the existing arrangement.','Distinguish desire and affection from control over another person’s choices.','Review incentives that make an unsuitable practice persist.','Examine leverage and conditions of participation before assigning blame.','Attend to appetite without treating either indulgence or denial as automatic liberation.'],
['m16',16,'La Maison Dieu','The House of God','disruption|exposure|release','A tower has an opened or displaced upper section; two figures and colored shapes are visible around it. The Marseille image need not be read as a literal lightning disaster.','examine a structure whose limits have become visible','identify the difference between necessary revision and destructive reaction','The Marseille House of God presents an opening of architecture that can be read as rupture, revelation, or release. Its colored shapes and displaced figures need not establish a single narrative of calamity. A structure may have protected valuable activity while also limiting what could become visible from within it. This card can describe a disrupted assumption or an institution whose form no longer supports its declared purpose. The question is what remains possible once a formerly unquestioned boundary has been opened. Change deserves assessment in terms of actual consequences rather than the drama of its appearance.','A developing weakness may remain unaddressed because recognizing it would expose earlier assurances as mistaken. Alternatively, a dismantling may already have occurred and its quieter consequences require attention. Distinguish observable risks from fear generated by symbolic imagery. Review what remains sound before undertaking reconstruction, and avoid making disruption itself the measure of success.','Discuss a destabilized expectation without assuming that every bond has failed.','Inspect structural problems and repair them before assigning personal blame.','Separate disclosure of a real defect from unnecessary escalation.','Reconsider a framework that no longer adequately describes your experience.'],
['m17',17,'L’Étoile','The Star','renewal|orientation|generosity','A naked kneeling figure pours two vessels under stars; vegetation and a bird appear nearby.','restore attention to a realistic source of renewal','avoid treating hope as either a guarantee or a compulsory mood','Water is distributed to different places beneath a celestial pattern, linking the immediate act of nourishment with a wider orientation. The figure’s lack of elaborate armor or formal signs of office suggests that restoration need not depend on triumph over other people. In a reading, the Star may concern a developing confidence, generous participation, or an opportunity to recover after a difficult interval. Hopes become useful when they make real conditions more accessible to attention. They do not require conviction that every desired outcome will occur.','After disappointment, a person may find it difficult to approach another possibility without expecting the same result. Conversely, an attractive vision may conceal inadequate practical support. Examine what sources of replenishment can actually be obtained, and allow discouragement to coexist with small constructive experiences. Do not impose optimism as a condition of belonging.','Build trust through reliable actions and allow recovery to proceed without coercion.','Translate a long-term vision into attainable milestones.','Identify a repair that remains possible without denying the injury.','Contemplate the capacity to receive and distribute nourishment without demanding proof of a cosmic promise.'],
['m18',18,'La Lune','The Moon','ambiguity|imagination|instinct','A celestial face shines over two animals, two towers, and a crustacean in water.','separate observation from interpretation while uncertainty remains','notice fear or fantasy that continues after its basis is questioned','The Moon provides light but not the full visibility of daylight. The animals and emerging creature introduce dimensions of response whose importance cannot be determined from a single surface appearance. In a divinatory reading, this trump may describe dreams, indirect communication, contradictory impressions, or an interval in which ordinary categories do not adequately organize experience. Imagination is capable of revealing meaningful questions without establishing whether its explanations are factual. The card invites patient observation and a willingness to proceed cautiously when some elements of the picture remain unresolved.','An unfamiliar impression can acquire force because it offers relief from uncertainty or confirms an existing fear. New information may also disturb an interpretation previously held with confidence. Record what is actually observed, distinguish it from the story supplied to make it intelligible, and allow unresolved matters to remain open. Seek appropriate support when distress cannot be managed through reflection alone.','Ask about visible behavior instead of claiming insight into undisclosed intentions.','Verify indirect reports before using them to justify consequential action.','Separate the event from explanations that may have been supplied through fear.','Study dreams and symbolic experience without giving them authority over independent judgment.'],
['m19',19,'Le Soleil','The Sun','visibility|connection|vitality','A large radiant sun appears above two human figures near a low wall.','make a sense of clarity or shared pleasure accessible in ordinary life','notice the pressure to display happiness or unquestioned agreement','The radiant face illuminates two figures standing together. Unlike an isolated symbol of individual achievement, the Marseille Sun invites reflection on communication made possible through increased visibility. The wall provides a setting within which openness can coexist with protection. A reading may concern pleasure, shared understanding, recognition of useful work, or the relief of encountering someone without continually defending an interpretation of yourself. Clarity can reveal disagreements as readily as harmony. Its constructive quality is the opportunity to address whatever becomes visible without unnecessary concealment.','Pressure to demonstrate joy may make difficult experience less speakable. A person might also mistake visibility for a requirement to disclose every private concern. Notice which forms of openness support connection and which serve chiefly to maintain an approved appearance. A modest pleasure deserves acknowledgment without being required to establish that every surrounding problem has been solved.','Find forms of appreciation that do not require constant emotional performance.','Clarify standards and recognize contributions genuinely made.','Bring the actual disagreement into view without humiliating its participants.','Allow delight and embodied experience to remain legitimate dimensions of practice.'],
['m20',20,'Le Jugement','Judgment','response|renewal|accountability','An angel sounds a trumpet above figures responding near a grave-like opening.','reassess a former commitment and choose a sustainable response','distinguish accountability from permanent self-condemnation','The trumpet establishes a visible relationship between a summons and those responding to it. The Christian resurrection imagery can support reflection without requiring acceptance of its original theological frame. In a reading, the card may mark the renewal of a commitment, the recognition of a changed vocation, or an occasion requiring acknowledgment of past conduct. Responsibility becomes useful when it informs subsequent action rather than simply confirming guilt. Ask what an honest response would entail under present conditions and whether the person now making the decision has acquired relevant knowledge unavailable when the former choice was made.','Hesitation may arise because responding honestly would alter a familiar position within a relationship or community. A person may also replay a past injury or mistake without undertaking a practicable form of repair. Distinguish what can be acknowledged, what can still be changed, and which consequences cannot be undone. A perceived summons does not automatically establish an obligation to obey.','Discuss change and repair without making forgiveness an automatic requirement.','Review a role against demonstrated values and developed abilities.','Recognize consequences and define what a fair remedy can actually accomplish.','Examine the difference between a freely renewed calling and an imposed expectation.'],
['m21',21,'Le Monde','The World','completion|integration|participation','A figure stands within a wreath or mandorla surrounded by four corner creatures.','complete an undertaking while preserving the freedom to begin something else','identify perfectionism or a premature claim of completion','The enclosing form offers a coherent setting for the figure without extinguishing its capacity for movement. The four corner figures establish a relationship between the center and its limits. In divination the World may concern the culmination of a course of study, the integration of hard-won experience, or fulfillment of a purpose that no longer requires its original supporting arrangement. Completion does not mean every problem has disappeared. It means there is enough coherence to acknowledge the result and allow attention to become available for subsequent experiences.','An undertaking may be kept indefinitely open because another correction seems necessary before its creator feels entitled to recognize it. Alternatively, important obligations may remain unfinished beneath a declaration of success. Establish what genuinely deserves completion and what continuing responsibilities need to be transferred. A final act can honor the work without making its preservation the sole purpose of future effort.','Acknowledge a shared milestone while allowing commitments to develop beyond it.','Review outcomes, document transferable knowledge, and close remaining responsibilities.','Settle the practical consequences rather than prolonging an argument to establish perfect agreement.','Integrate insights into ordinary participation rather than indefinitely postponing a sense of completion.']
];

const marseilleRoman={1:'I',2:'II',3:'III',4:'IIII',5:'V',6:'VI',7:'VII',8:'VIII',9:'VIIII',10:'X',11:'XI',12:'XII',13:'XIII',14:'XIIII',15:'XV',16:'XVI',17:'XVII',18:'XVIII',19:'XVIIII',20:'XX',21:'XXI'};
function marseilleBuildMajor(row){
 const [id,number,french,english,themes,visual,action,shadow,upright,reversed,relationships,vocation,conflict,spiritual]=row;
 const name=french+' ('+english+')';
 return {id:marseilleDeck+'-'+id,deck:marseilleDeck,name,frenchName:french,englishName:english,number,printedNumber:number===0?'Unnumbered':marseilleRoman[number],arcana:'Major',suit:'Major',themes,symbol:visual,action,shadow,association:'Marseille trump '+(number===0?'without number':marseilleRoman[number]),element:null,image:'assets/marseille/marseille-'+id+'.jpg',profile:{
 upright,reversed,visual,historical:marseilleSource+(number===0?' The Dodal Fool is labeled Le Fol, rather than Le Mat.':number===13?' The image is not captioned with a title; Arcane XIII is a modern identification.':number===8||number===11?' Marseille retains Justice VIII and Strength XI, unlike RWS.':' The title shown here uses modern French spelling.'),
 esoteric:{system:'Tarot de Marseille – Jean Dodal pattern',number:number===0?'Unnumbered':marseilleRoman[number],correspondences:'No fixed occult, Hebrew, elemental or astrological assignment is asserted for the historical deck.'},
 context:{relationships,vocation,conflict,personal:action,spiritual},shadow,questions:[action+'. What concrete step would make this useful?',shadow+'. What evidence could clarify this concern?',spiritual+'.']
 }};
}

// Pip reflections use the visible suit and pattern, not a supposed original Dodal oracle.
const marseillePipRows = {
  "wands": [
    [
      "impulse|initiative|potential",
      "A large single baton is held by a hand emerging from a cloud-like form.",
      "Turn an initial attraction into a small act.",
      "Avoid translating excitement into excessive commitments.",
      "The oversized living branch presents the suit as a concentrated possibility. Start with an experiment whose consequences can inform further action."
    ],
    [
      "planning|duality|direction",
      "Two crossed batons create an axis surrounded by vegetal ornament.",
      "Choose a direction for competing energies.",
      "Do not remain attached to an entirely hypothetical plan.",
      "The crossing makes two impulses visible as a structure rather than a narrative. Clarify the points where your plans cooperate or interfere."
    ],
    [
      "development|experiment|movement",
      "Three batons combine a crossing pair and central staff.",
      "Put the new idea into operation.",
      "Examine whether growth is outrunning available means.",
      "The central member modifies the crossing; a new direction can emerge from a previously stable relation. Observe the consequences of your first commitments."
    ],
    [
      "structure|stability|execution",
      "Four crossing batons form a symmetrical lattice.",
      "Establish a framework for continuing work.",
      "Avoid making the structure more important than its purpose.",
      "The symmetrical arrangement suggests a workable framework. Set reasonable boundaries and allocate time so a creative effort can be sustained."
    ],
    [
      "challenge|change|competition",
      "Five batons add a central member to a crossed lattice.",
      "Direct conflicting efforts toward a shared objective.",
      "Distinguish worthwhile challenge from rivalry.",
      "A new central line interrupts symmetry and changes a balanced arrangement. Treat the disruption as an opportunity to examine which activities deserve coordination."
    ],
    [
      "coordination|cooperation|achievement",
      "Six batons produce an interwoven symmetrical pattern.",
      "Coordinate efforts and recognize contributions.",
      "Do not let successful cooperation become compulsory consensus.",
      "The regular crossing offers several lines of activity within a shared field. A group can move effectively without making every contribution identical."
    ],
    [
      "assertion|resistance|independence",
      "Seven batons combine repeated crossing pairs and a central element.",
      "Protect a considered direction while allowing criticism.",
      "Avoid treating every question as an attack.",
      "A distinctive central member remains amid the surrounding lattice. A defended purpose may be valuable, but test whether its continuation actually preserves freedom of action."
    ],
    [
      "activity|momentum|complexity",
      "Eight batons form a dense woven arrangement.",
      "Sequence active commitments intelligently.",
      "Pause if speed begins obscuring dependencies.",
      "The denser arrangement offers activity with greater coordination demands. Consider which actions are urgent and which can wait without frustrating other efforts."
    ],
    [
      "persistence|intensity|preparation",
      "Nine batons include a central staff in a tight crossing pattern.",
      "Reserve energy for what remains necessary.",
      "Avoid permanent mobilization.",
      "The crowded field suggests that developing effort can consume attention. Determine which commitments can be completed, simplified or transferred."
    ],
    [
      "culmination|responsibility|load",
      "Ten batons form the most densely crossed pip arrangement of the suit.",
      "Review the accumulated work and obligations.",
      "Distinguish completion from perpetual extension.",
      "The tightly woven pattern brings the suit’s activity to saturation. An undertaking may need consolidation rather than another expansion."
    ],
    [
      "learning|initiative|curiosity",
      "A young court figure attends to a baton.",
      "Practice an unfamiliar skill.",
      "Do not confuse announcing an intention with learning.",
      "The Valet stands in relation to the instrument of the suit rather than visibly exercising command. Approach activity as an apprentice, willing to be corrected."
    ],
    [
      "movement|enterprise|adventure",
      "A mounted court figure carries the baton.",
      "Choose a destination for your energy.",
      "Avoid departure solely to evade maintenance.",
      "The mounted figure suggests activity directed toward travel or execution. Test that the proposed journey serves more than the desire for movement."
    ],
    [
      "creative authority|confidence|support",
      "A crowned seated court figure carries a baton.",
      "Encourage effective participation without requiring imitation.",
      "Watch for competition disguised as encouragement.",
      "The seated figure can signify an established relationship to creative capacity. Offer resources and room for others to develop their own methods."
    ],
    [
      "leadership|direction|responsibility",
      "A crowned ruler holds the baton of the suit.",
      "Make a shared aim intelligible and achievable.",
      "Do not turn direction into personal dominance.",
      "The ruler's possession of the instrument marks responsibility for how initiative becomes organized. Leadership can distribute capacity rather than concentrate every decision."
    ]
  ],
  "cups": [
    [
      "receptivity|feeling|potential",
      "An ornate single cup occupies the center.",
      "Make room for an emerging feeling or invitation.",
      "Distinguish openness from unrestricted availability.",
      "The vessel presents a capacity before a particular human relationship is pictured. Nourish a new interest without requiring it to prove its future significance."
    ],
    [
      "mutuality|exchange|connection",
      "Two cups frame an ornamental central growth.",
      "Establish a freely chosen exchange.",
      "Check whether the exchange is understood by both parties.",
      "The paired vessels can be considered in relation to one another and to the shared ornament. Clarify what can be given and received without losing individual agency."
    ],
    [
      "growth|fellowship|expression",
      "Three cups form an arrangement with one above the paired lower vessels.",
      "Let shared enjoyment acquire a workable form.",
      "Make room for people who participate differently.",
      "The third vessel alters the balance between the pair, suggesting development beyond a single exchange. Invite additional perspectives without forcing uniform participation."
    ],
    [
      "continuity|containment|security",
      "Four cups form a balanced enclosure around ornament.",
      "Build an emotionally sustainable arrangement.",
      "Avoid treating familiar forms as the only means of belonging.",
      "The stable spatial pattern may suggest a reliable container for relationship and creativity. Examine whether its boundaries still permit people to express differing needs."
    ],
    [
      "disturbance|emotion|change",
      "Five cups include a central vessel within a larger balanced arrangement.",
      "Give a changed emotional condition attention.",
      "Do not neglect what remains available.",
      "The central cup changes an established balance. Rather than importing a narrative of spilled cups, ask how a new emotion or responsibility alters existing relationships."
    ],
    [
      "harmony|circulation|support",
      "Six cups form regularly balanced groups around vegetal decoration.",
      "Support reciprocal continuity.",
      "Avoid expecting harmony to eliminate differences.",
      "The repeated vessels establish a pattern of containment and exchange. Consider which regular acts of care allow relationships to develop without excessive dependence."
    ],
    [
      "possibility|imagination|discrimination",
      "Seven cups combine paired groups with a central vessel.",
      "Investigate the feelings made prominent by a new possibility.",
      "Do not mistake compelling imagination for evidence.",
      "The extra vessel gives the regular field an individual focus. Identify which wishes genuinely matter and what practical conditions they require."
    ],
    [
      "emotional order|depth|reflection",
      "Eight cups occupy a repeated symmetrical arrangement.",
      "Give several relationships or interests an appropriate place.",
      "Check whether the arrangement still nourishes you.",
      "The regular field of containers can suggest sustained emotional work. Rather than assuming abandonment, examine what supports continuing attention to the commitments already undertaken."
    ],
    [
      "plenitude|experience|satisfaction",
      "Nine vessels form a dense arrangement with a distinctive central grouping.",
      "Recognize the emotional resources already present.",
      "Do not require pleasure to resolve every difficulty.",
      "The repeated cups bring accumulated experience into view. Notice the forms of enjoyment that remain worthwhile without needing comparison or public recognition."
    ],
    [
      "fullness|community|completion",
      "Ten cups fill the field in a regular arrangement.",
      "Attend to the conditions sustaining a shared emotional world.",
      "Avoid enforcing an ideal of collective harmony.",
      "The fullest arrangement of vessels can be explored as accumulated relationships and experiences. Consider how the structure accommodates new needs without losing valuable continuity."
    ],
    [
      "sensitivity|learning|message",
      "A youthful court figure holds a cup.",
      "Explore an unfamiliar response with curiosity.",
      "Avoid assigning excessive certainty to a tentative impression.",
      "The bearer engages the vessel at the beginning of a court sequence. Treat imagination as a means of discovery rather than a binding statement of fact."
    ],
    [
      "invitation|movement|ideal",
      "A mounted figure carries the cup.",
      "Translate an affectionate intention into a sincere action.",
      "Distinguish a beautiful promise from a reliable commitment.",
      "The mounted figure carries a container for feeling into a wider setting. An invitation deserves a concrete form and the recipient's freedom to decline."
    ],
    [
      "care|reflection|receptivity",
      "A crowned seated figure carries a cup.",
      "Offer attentive support without taking over.",
      "Maintain boundaries that allow care to continue.",
      "The seated bearer may suggest developed capacity to contain experience. Listening can recognize another person's feeling without establishing responsibility for every consequence."
    ],
    [
      "emotional authority|judgment|steadiness",
      "A crowned ruler holds the cup of the suit.",
      "Respond thoughtfully to difficult emotions.",
      "Avoid using composure to silence others.",
      "The holder of a royal office gives the vessel a public dimension. Make room for feelings in decisions without assuming that intensity establishes the correct outcome."
    ]
  ],
  "swords": [
    [
      "discernment|clarity|decision",
      "A hand raises a single sword through a crown.",
      "Separate an issue into distinctions that can be examined.",
      "Check whether certainty is justified.",
      "The blade offers a means of distinguishing alternatives. Establish a question that can receive an answer and revise your conclusion when evidence warrants it."
    ],
    [
      "deliberation|contrast|equilibrium",
      "Two curved swords frame a central floral ornament.",
      "Give two competing claims fair attention.",
      "Avoid postponing an acknowledged decision indefinitely.",
      "The space enclosed by the two blades can hold opposing views without resolving them immediately. Identify what information would change the balance between them."
    ],
    [
      "articulation|critique|development",
      "A straight central sword stands inside paired curved blades.",
      "Bring a newly sharpened distinction into an existing debate.",
      "Do not treat contradiction as proof of personal injury.",
      "The straight blade introduces a different visual direction into a paired form. An additional argument can reveal assumptions that a seemingly balanced opposition concealed."
    ],
    [
      "definition|order|reflection",
      "Four curved swords enclose a central ornament.",
      "Establish boundaries for productive inquiry.",
      "Avoid confusing well-defined categories with complete understanding.",
      "The balanced curved frame makes the shape of an intellectual field visible. A clear procedure can reduce confusion provided it remains responsive to relevant information."
    ],
    [
      "contention|interruption|criticism",
      "A straight sword enters an enclosing arrangement of four curved blades.",
      "Challenge a settled assumption with specific evidence.",
      "Do not pursue disagreement merely to demonstrate superiority.",
      "The new axial sword interrupts established balance. Distinguish a criticism that improves understanding from one whose principal result is further antagonism."
    ],
    [
      "clarity|cooperation|method",
      "Six curved swords create a regular enclosing design.",
      "Bring several perspectives into a usable method.",
      "Avoid making consensus a condition for legitimate inquiry.",
      "The orderly repeated arcs offer a visual relationship between separate lines. Agree on procedures through which differing judgments can be tested fairly."
    ],
    [
      "analysis|independent thought|strategy",
      "Seven swords feature a distinctive straight center within curved pairs.",
      "Apply careful discrimination to a complicated issue.",
      "Do not make secrecy or cleverness an automatic virtue.",
      "The center becomes increasingly distinguished from the surrounding field. Refine the question until competing accounts can be compared without assuming that all conclusions are equally credible."
    ],
    [
      "complexity|discipline|limits",
      "Eight curved swords form a dense enclosed field.",
      "Organize information before adding more arguments.",
      "Avoid turning a useful conceptual framework into a restriction.",
      "The extended interlacing narrows the visual center. Recognize the point at which accumulating information consumes more attention than the decision it was meant to support."
    ],
    [
      "concentration|critique|intensity",
      "Nine swords place a central straight blade amid deeply layered arcs.",
      "Address the most consequential unresolved concern.",
      "Distinguish persistent thought from useful investigation.",
      "The strong central line against an elaborate surround can suggest concentration under demanding conditions. Identify the specific issue that repeated analysis has not yet resolved."
    ],
    [
      "closure|synthesis|decision",
      "Ten swords produce a dense arrangement with two emphasized central blades.",
      "Draw together the conclusions that have actually been established.",
      "Do not declare certainty beyond the available findings.",
      "The most complex arrangement marks a field approaching saturation. Decide which conclusions can be applied and which questions should remain open for later investigation."
    ],
    [
      "inquiry|observation|learning",
      "A young court figure holds a sword.",
      "Ask a precise question and look for evidence.",
      "Avoid confusing suspicion with understanding.",
      "The youthful bearer stands at the beginning of the court's progression. Practice making distinctions without adopting an adversarial stance toward everyone who offers different information."
    ],
    [
      "advocacy|urgency|movement",
      "A mounted figure carries a sword.",
      "Give a clear argument a useful objective.",
      "Do not let momentum outrun examination.",
      "The mounted bearer brings an instrument of distinction into motion. Before acting quickly, consider whether the action advances the underlying purpose or merely demonstrates resolve."
    ],
    [
      "discernment|independence|boundaries",
      "A crowned seated figure holds a sword.",
      "Communicate the boundary and remain willing to listen.",
      "Avoid attaching unnecessary contempt to a legitimate refusal.",
      "The relationship of office to blade can evoke judgment constrained by responsibility. Express a necessary distinction without requiring others to accept a lasting judgment about their character."
    ],
    [
      "judgment|authority|reason",
      "A crowned ruler displays a sword.",
      "Make standards intelligible to those affected.",
      "Avoid using reasoning to rationalize a predetermined outcome.",
      "The royal bearer gives intellectual discrimination institutional consequences. Authority should remain open to relevant evidence and review rather than depending on the confidence of its holder."
    ]
  ],
  "pentacles": [
    [
      "resource|potential|material beginning",
      "A large ornamental coin occupies the center.",
      "Investigate an available practical opportunity.",
      "Look beyond apparent value to continuing requirements.",
      "The single coin isolates a material possibility before any transaction has been established. Examine what it actually permits you to do and what must be supplied to cultivate it."
    ],
    [
      "exchange|balance|adaptation",
      "Two coins are linked by an ornamental ribbon.",
      "Clarify the relationship between two obligations.",
      "Do not hide overload behind apparent flexibility.",
      "The connection between the two coins suggests interdependence. Organize practical arrangements so that change in one activity does not make the other unexpectedly difficult."
    ],
    [
      "craft|development|production",
      "Three coins are arranged around ornamental growth.",
      "Develop a resource through attentive work.",
      "Do not expect recognition to replace skill.",
      "The third coin expands the relation established by the pair. A modest undertaking can become more substantial when its requirements are learned through practice."
    ],
    [
      "security|framework|stewardship",
      "Four coins occupy four balanced positions around ornament.",
      "Protect resources necessary for continuing activity.",
      "Distinguish preservation from possession for its own sake.",
      "The symmetrical arrangement makes stability visible as a practical achievement. Establish protections that keep resources useful rather than preventing all reasonable access."
    ],
    [
      "adjustment|material strain|evaluation",
      "Five coins include a central one within four outer coins.",
      "Review how a new demand affects the existing budget of resources.",
      "Seek practical assistance where needed.",
      "A central addition alters a regular arrangement. The change may require different priorities or redistribution instead of a moral judgment about the person's circumstances."
    ],
    [
      "distribution|cooperation|continuity",
      "Six coins form repeated groups separated by vegetal ornament.",
      "Arrange a sustainable distribution of material resources.",
      "Avoid letting control of resources dictate every relationship.",
      "The repeated pattern suggests organization of several resources within a common field. Make access and responsibility clear enough that participants can assess the arrangement."
    ],
    [
      "evaluation|investment|development",
      "Seven coins form a distinctive central relation to the surrounding group.",
      "Assess the practical results of earlier work.",
      "Do not invest further merely because effort has already been spent.",
      "The additional focus provides a visual invitation to review the established arrangement. Determine whether growth serves the original purpose and what evidence supports further investment."
    ],
    [
      "organization|practice|craft",
      "Eight coins fill a regularly repeated arrangement.",
      "Improve a recurring task through specific feedback.",
      "Avoid mechanical repetition without attention.",
      "The repetition of the signs suggests a form of work that can be compared over time. Use consistent criteria to recognize improvements that might otherwise remain invisible."
    ],
    [
      "prosperity|self-sufficiency|enjoyment",
      "Nine coins include a central focus within a substantial repeated field.",
      "Recognize the usable benefits of accumulated effort.",
      "Do not make material display a test of personal worth.",
      "The populated field represents considerable practical capacity. Evaluate prosperity through the choices and activities that become possible rather than through accumulation alone."
    ],
    [
      "continuity|legacy|culmination",
      "Ten coins form the fullest repeated coin arrangement.",
      "Make an established resource useful beyond its immediate holder.",
      "Avoid preserving an inherited arrangement regardless of changed needs.",
      "The completed pattern invites consideration of durability. Document skills, responsibilities and resources so valuable work can continue under future conditions."
    ],
    [
      "learning|practical inquiry|opportunity",
      "A young court figure carries the coin of the suit.",
      "Learn through a concrete trial.",
      "Do not let collecting materials postpone practice.",
      "The young bearer relates to the object as a developing practical capacity. Establish a modest achievable task that reveals what more needs to be learned."
    ],
    [
      "reliability|work|movement",
      "A mounted court figure carries a coin.",
      "Direct practical resources toward a clear undertaking.",
      "Do not maintain activity that has ceased serving its purpose.",
      "The mounted figure connects a valuable object to motion. Plan the delivery, maintenance and consequences of a promise before making it."
    ],
    [
      "nurture|resourcefulness|care",
      "A crowned seated court figure holds the coin.",
      "Create arrangements that sustain ordinary needs.",
      "Avoid providing care at the expense of your own capacities.",
      "The seated bearer may suggest stewardship developed through experience. Practical assistance works best when its recipients retain judgment about what they need."
    ],
    [
      "material authority|management|legacy",
      "A crowned ruler holds the coin of the suit.",
      "Evaluate resources through their continuing utility.",
      "Do not treat ownership as entitlement to every decision.",
      "The court culminates in visible material responsibility. Direct the resources under your care toward purposes that affected people can understand and assess."
    ]
  ]
};
const marseilleSuits={wands:['Batons','Bâtons','Wands'],cups:['Cups','Coupes','Cups'],swords:['Swords','Épées','Swords'],pentacles:['Coins','Deniers','Pentacles']};
const marseilleRanks=['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'];
const marseilleFrenchRanks=['As','Deux','Trois','Quatre','Cinq','Six','Sept','Huit','Neuf','Dix','Valet','Cavalier','Reine','Roi'];
function marseilleBuildPip(suitKey,row,i){
 const [themes,visual,action,shadow,upright]=row; const [suit,frenchSuit,group]=marseilleSuits[suitKey],r=marseilleRanks[i],rank=i>=10?r:null,id=marseilleDeck+'-'+suitKey+i;
 const english=r+' of '+suit,french=marseilleFrenchRanks[i]+' de '+frenchSuit;
 return {id,deck:marseilleDeck,name:english,frenchName:french,englishName:english,number:i+1,printedNumber:i<10?String(i+1):null,rank,arcana:'Minor',suit:group,themes,symbol:visual,action,shadow,association:frenchSuit+' / '+marseilleFrenchRanks[i],element:null,image:'assets/marseille/'+id+'.jpg',profile:{upright,reversed:shadow+' '+(i<10?'When the visible arrangement suggests a difficult relationship between the qualities of this suit, read the image as an invitation to examine practical conditions rather than as an inevitable contrary outcome.':'Treat the court as a possible style of participation, not a prediction about another person’s intentions.'),visual,historical:marseilleSource+' The original minor cards show suit emblems and court figures, not RWS narrative scenes.',esoteric:{system:'Tarot de Marseille – Jean Dodal pattern',suit:frenchSuit,number:i<10?String(i+1):r,correspondences:'No fixed occult, elemental, or astrological assignment is claimed for the historical deck.'},context:{personal:action,conflict:shadow,relationships:'Reflect on how '+themes.split('|')[0]+' appears in observable interactions.',vocation:action,spiritual:'Consider the visible pattern as a focus of attention: '+visual},shadow,questions:[action,shadow,'What can the visible image tell you without assuming an established story?']}};
}
export const marseilleCards=[...marseilleMajors.map(marseilleBuildMajor),...Object.entries(marseillePipRows).flatMap(([key,rows])=>rows.map((row,i)=>marseilleBuildPip(key,row,i)))];

