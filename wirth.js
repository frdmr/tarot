// Original editorial interpretations of the historic Wirth 1889 trumps. No Waite inheritance.
const wirthLetters=['Shin','Aleph','Beth','Gimel','Daleth','He','Vav','Zayin','Kaph','Teth','Yod','Cheth','Lamed','Mem','Nun','Samekh','Ayin','Pe','Tsade','Qoph','Resh','Tav'];
const wirthGlyphs=['ש','א','ב','ג','ד','ה','ו','ז','כ','ט','י','ח','ל','מ','נ','ס','ע','פ','צ','ק','ר','ת'];
const wirthRows=[
  [
    "Le Fou",
    "The Fool",
    0,
    "wandering|independence|potential",
    "The traveling figure and animal retain the French Fool motif, not Smith’s precipice.",
    "The outsider tests whether an apparently comprehensive system really includes what matters. A departure might offer perspective, but its value depends on the freedom and responsibilities it actually creates. In this French occult sequence the Fool bears Shin and appears just before Tav, unlike the modern Golden Dawn placement at the beginning. Recognize the difference between an experiment whose consequences can be accepted and a search for a departure that avoids every demand. Spiritual study can benefit from an unfamiliar perspective without requiring contempt for established practice. The traveler can choose a direction without first writing the entire itinerary.",
    "Fear of appearing foolish can suppress an original experiment. Conversely, independence can become an excuse to disregard obligations. Examine whether a departure enlarges meaningful choices or merely makes a difficult subject less immediate.",
    "choose a limited experiment away from the constraints of familiar assumptions"
  ],
  [
    "Le Bateleur",
    "The Juggler",
    1,
    "skill|initiative|invention",
    "A practitioner stands over a table with instruments, an emblem of practical agency.",
    "Aleph begins the numbered French sequence. The juggler works with familiar materials: exceptional capacity becomes apparent in their arrangement, selection and use. A project may benefit from a demonstrable first result before its possibilities attract a complicated explanation. In personal development, consider what resources are already available and which skill needs learning. In work, an impressive demonstration becomes worthwhile when the presenter can distinguish the method from its appearance. Spiritual practice can likewise begin with a modest repeatable exercise whose observed effects can influence future steps.",
    "Performance may conceal inadequate preparation; embarrassment can also keep a qualified beginner from attempting useful work. Examine the fit between the actual instruments and the result promised. Distinguish acquiring tools from developing the judgment required to use them.",
    "put a tool or skill already available to a specific and observable use"
  ],
  [
    "La Papesse",
    "The Popess",
    2,
    "study|inner knowledge|receptivity",
    "A seated woman in ecclesiastical headdress holds a book, preserving the French Popess.",
    "Beth follows the first visible operation of the juggler with the reception and cultivation of understanding. The book suggests study, continuity and knowledge acquired through attention rather than force of personality. A reading can concern an apprenticeship or a question whose setting deserves further investigation. Spiritual insight does not require every impression to become a factual claim. In relationships, reserved conduct can be an appropriate boundary rather than evidence of a secret intention. Ask which sources remain unexplored and which assumptions have acquired authority without adequate examination.",
    "Knowledge may be used to establish status through unnecessary secrecy. Conversely, pressure to reveal a tentative experience may interfere with study. Distinguish confidentiality from a refusal to make consequential claims available for review.",
    "give a question sufficient time and context to become intelligible"
  ],
  [
    "L'Imperatrice",
    "The Empress",
    3,
    "formation|expression|generativity",
    "A crowned sovereign bears traditional emblems of elevated power.",
    "Gimel introduces the question of giving form to a possibility previously recognized through inquiry. Formation can involve an intellectual project, a relationship, a sustainable environment or a creative work. It is not confined to biological motherhood. Ask which conditions allow the undertaking to acquire a recognizable form of its own. Time, resources and feedback are important instruments of creativity. In an institution, cultivation means building arrangements that allow other participants to develop rather than continuously requiring the creator’s intervention. A contribution becomes more durable when its creator acknowledges what the material itself requires.",
    "An attractive result may conceal inadequate supporting conditions. Care can also become unsustainable when all responsibility is concentrated in one person. Protect the independence of the work and the people involved, rather than confusing creation with permanent ownership.",
    "create the conditions in which a promising undertaking can develop"
  ],
  [
    "L'Empereur",
    "The Emperor",
    4,
    "authority|organization|responsibility",
    "A ruler and heraldic symbols express established material and political order.",
    "Daleth invites attention to the structure necessary for something to endure. Authority is a relationship between responsibilities, participants and the resources required to fulfill them. In a practical reading, clarifying role boundaries may do more good than intensifying the exercise of authority. A sustainable arrangement does not depend on every ordinary decision receiving one person’s direct approval. In spiritual organizations, an explicit rule can protect individual freedom when its purpose and limits remain intelligible. Examine which arrangements still serve their original purpose and which have persisted chiefly because nobody had authority to revise them.",
    "Rigid control may continue after its justification has disappeared. Uncertain leadership may also avoid decisions while expecting obedience. Determine whose discretion is needed and how consequential decisions can be examined.",
    "make responsibility and limits of legitimate authority explicit"
  ],
  [
    "Le Pape",
    "The Pope",
    5,
    "instruction|tradition|mediation",
    "A pontifical figure and attendants preserve the religious office of historical French tarot.",
    "He follows structure with the transmission of knowledge. The figure can represent a teacher, a practice, ritual language or the communal standards that make instruction intelligible to newcomers. The image need not imply that hierarchy itself is wise. Its useful question concerns the relationship between understanding and the intermediaries who make it available. A spiritual tradition may preserve valuable distinctions without acquiring permanent authority over every later experience. In ordinary learning, consider how a teacher invites questions and how the student can recognize progress without depending exclusively upon affection or personal recognition.",
    "Established expectations can become substitutes for judgment, while reflexive rejection of tradition can obscure useful resources. Consider whether the intermediary facilitates understanding or makes it unnecessarily dependent on personal loyalty.",
    "seek instruction while preserving independent examination"
  ],
  [
    "L'Amoureux",
    "The Lover",
    6,
    "choice|attraction|interrelation",
    "The traditional lover is situated among several figures, an image of social choice rather than Smith’s Eden.",
    "Vav brings attention to competing attractions and the consequences of selection. A possibility may be genuinely desirable without being the only suitable direction. Relationships involve not only affection but the practical requirements and independent choices of their participants. A vocation can present several appealing commitments whose ongoing demands cannot all coexist. Describe each direction in concrete terms before interpreting the intensity of a desire as a settled decision. A freely chosen commitment may become stronger when its practical requirements and limitations are understood rather than concealed behind promises that remain indefinite.",
    "The wish to receive permission from every direction may postpone a choice. Conversely, premature certainty may neglect the interests of another participant. Attraction does not establish entitlement or predict anyone’s private intentions.",
    "clarify the practical demands of a freely chosen commitment"
  ],
  [
    "Le Chariot",
    "The Chariot",
    7,
    "direction|coordination|movement",
    "A commanding figure occupies a vehicle drawn by paired creatures.",
    "Zayin asks how distinct capacities can be coordinated toward an objective without supposing that sheer force determines their movement. The vehicle makes movement possible through the arrangement of several components. A demanding undertaking can expose whether resources, timing and responsibilities fit together as initially imagined. Progress deserves attention to the terrain as well as to the objective. In a cooperative project, participants need to know which decisions belong to them and how difficulties can be communicated. A method capable of incorporating unexpected information may be more valuable than an appearance of uninterrupted momentum.",
    "An insistence on speed may override evidence about direction. Alternatively, conflicting demands can leave an apparently busy undertaking effectively stationary. Establish what is directing the movement before assigning additional effort.",
    "coordinate means, participants and direction before demanding speed"
  ],
  [
    "La Force",
    "Strength",
    11,
    "fortitude|gentle power|self-command",
    "An encounter between a woman and lion relates intensity to skilled rather than necessarily violent action.",
    "Wirth preserves XI for Force and assigns Kaph, differing from the RWS VIII and Golden Dawn sequence. Power need not be understood only as a contest in which one side dominates another. The image invites a relationship between attention, intensity and practiced capacity. In a difficult undertaking, a person may become capable of acting firmly without treating every encounter as a threat. Gentle conduct can require substantial self-command, particularly when pressure invites familiar impulsive responses. Consider which conditions allow a useful capacity to remain available rather than being exhausted through continual demonstration. Firmness can preserve another participant’s freedom.",
    "Apparent calm may conceal exhaustion. A display of power can become a method of preventing challenge. Review whether the current arrangement supports steadiness or demands suppression of every response incompatible with an established role.",
    "engage difficulty with firmness and without needless domination"
  ],
  [
    "L'Ermite",
    "The Hermit",
    9,
    "inquiry|withdrawal|guidance",
    "A solitary traveler carries a lantern and staff, making illumination portable rather than comprehensive.",
    "Teth marks a stage of inquiry that does not require an immediate audience. The light of a lantern reveals limited ground; its usefulness lies partly in recognizing those limits. Patient study can make one question clearer without producing a system that explains everything. In work, direct examination of sources may be preferable to collecting the greatest number of opinions. In personal reflection, solitude can provide space to recognize an experience before deciding how it should be communicated. What develops through such an interval remains capable of encountering a different perspective afterward.",
    "Withdrawal may preserve an assumption by preventing it from encountering contrary information. The demand for constant availability can also make worthwhile solitude difficult. Establish a boundary that supports inquiry and permits eventual participation.",
    "investigate a question patiently while preserving the possibility of revision"
  ],
  [
    "La Roue de Fortune",
    "The Wheel of Fortune",
    10,
    "vicissitude|pattern|change",
    "A turning wheel relates ascending and descending figures within the same arrangement.",
    "Yod attends to changing conditions rather than a modern planetary correspondence. Advantage and difficulty may alter without an individual having chosen the circumstances. A reading can invite reflection on how arrangements respond when their initial conditions change. Notice a repeated pattern without treating repetition as proof of an unalterable future. In practical affairs, design a response that can incorporate information arriving after action begins. The capacity to respond deserves consideration alongside any wish to direct the course of events. An undertaking remains stronger when its participants can acknowledge that part of its development depends on circumstances beyond their decision.",
    "Attachment to former success may block adjustment. Excessive concern with the next turning point may also divert effort from present decisions. Consider what can be adapted without requiring advance certainty.",
    "identify which arrangements can respond to altered conditions"
  ],
  [
    "La Justice",
    "Justice",
    8,
    "discrimination|accountability|equity",
    "A seated adjudicator combines scales and a sword, joining evaluation with practical consequences.",
    "Wirth places Justice at VIII and Cheth, the traditional French numbering rather than RWS XI. The scales invite comparison, while the sword makes the consequences of a decision visible. A reading may concern the criteria used to allocate resources, an unresolved question of responsibility, or an opportunity to distinguish evidence from a preferred explanation. Fairness is not necessarily identical treatment regardless of different circumstances. Standards become more defensible when people affected by them can understand how they are applied. A careful judgment preserves the possibility of revision when relevant information becomes available. No card establishes a legal finding.",
    "A rule can become oppressive if it is maintained regardless of relevant changes, while reluctance to distinguish incompatible claims can preserve an unjust arrangement. Review the evidence and how differences are recognized.",
    "make the grounds of a consequential decision open to examination"
  ],
  [
    "Le Pendu",
    "The Hanged Man",
    12,
    "suspension|perspective|obligation",
    "The suspended figure is physically inverted, a recognizable older French motif.",
    "Lamed brings attention to an altered relationship between intention and available action. A pause may be deliberately chosen, imposed from outside or necessary because commitments cannot immediately be changed. The image makes another perspective visible without establishing that involuntary suffering produces wisdom. In spiritual reflection, setting aside one explanatory method can permit attention to features it previously obscured. In ordinary affairs, consider which inquiries remain possible during an interruption. An issue may become clearer when continuing a particular action stops functioning as the only acceptable proof of loyalty or resolve.",
    "Sacrifice may become an assumed virtue even where it sustains an unhealthy arrangement. Impatience may interrupt an interval useful for investigation. Distinguish chosen restrictions from conditions that require external assistance or renegotiation.",
    "identify what an interval can reveal without making suffering obligatory"
  ],
  [
    "La Mort",
    "Death",
    13,
    "ending|transmutation|renewal",
    "The skeleton and scythe evoke mortality and the cutting away of established forms.",
    "Mem directs attention toward a point at which the continuation of an arrangement can no longer be assumed. The ending of a role, practice or familiar setting may deserve acknowledgment even when something valuable survives from it. Change need not invalidate every aspect of the preceding experience. In practical affairs, distinguish responsibilities requiring continuation from forms that no longer support their purpose. Spiritual contemplation of impermanence can include uncertainty and grief without demanding that every loss be interpreted as beneficial. This card does not predict literal death; its value lies in inquiry into actual changes and the conditions that allow life afterward.",
    "Repeated attempts to reconstruct an unavailable past can prevent attention to present circumstances. Pressure to abandon a valued connection prematurely may likewise obstruct mourning. Allow a transition to take a realistic form.",
    "acknowledge what has ended and preserve what can genuinely continue"
  ],
  [
    "La Temperance",
    "Temperance",
    14,
    "adjustment|circulation|combination",
    "An angel transfers liquid between vessels; exchange is more prominent than conquest.",
    "Nun accompanies a process of measured movement in which the relation between components matters as much as their individual qualities. The vessels suggest an experiment whose proportions can be adjusted rather than a formula whose result is fixed in advance. Consider how competing responsibilities can coexist without requiring that each receive identical attention at every moment. In relationships, a sustainable arrangement may need continual observation and occasional revision. Spiritual practice can likewise integrate learning, contemplation and action while recognizing that their proportions change with circumstance. Notice what becomes possible when available resources are distributed in a considered way.",
    "Apparent moderation may conceal a distribution whose demands fall disproportionately on one person. A desire for rapid integration can combine activities that do not actually support each other. Inspect the conditions that make exchange possible.",
    "adjust proportions through observation rather than demanding a fixed formula"
  ],
  [
    "Le Diable",
    "The Devil",
    15,
    "attachment|material power|constraint",
    "A demonic composite above smaller figures evokes binding powers.",
    "Samekh invites examination of an arrangement capable of acquiring authority over choices. Desire, ambition, vulnerability and dependence are not identical, though their consequences can intersect. The composite being raises questions about dimensions of embodied life neglected by a philosophy that imagines spirit as separate from material conditions. Instead of presuming that desire itself is evil, investigate when participation becomes difficult to decline and how its terms are maintained. In work and relationships, identify where freedom exists in practice and who pays for an arrangement whose apparent advantages are unequal. Acknowledging attraction can clarify the operation of a binding pattern.",
    "Shame can conceal the information needed to recognize an unhealthy dependence. Fascination with forbidden experience can also obscure harm. Distinguish consent, vulnerability and the ability to alter an arrangement.",
    "examine binding conditions without condemning desire in itself"
  ],
  [
    "Le Feu du Ciel",
    "Fire from Heaven",
    16,
    "rupture|exposure|unstable authority",
    "The tower struck by a heavenly force is titled Fire from Heaven in the 1889 set.",
    "Ayin calls attention to a structure exposed to a force it cannot contain. A reading may concern the fragility of an arrangement whose limitations became difficult to examine while it appeared stable. An interruption may reveal the significance of supporting conditions previously taken for granted. In a practical setting, distinguish resources that remain usable after a disruption from the arrangements whose failure makes change necessary. Spiritual inquiry may require reconsidering a particular explanatory framework without abandoning every experience previously understood through it. The image invites recognition of what survives the failure of a specific form.",
    "Fear of instability may encourage defense of unsupported assumptions; fascination with dramatic revelation may encourage unnecessary destruction. Investigate actual risks and use appropriate practical assistance rather than interpreting the card as a catastrophe forecast.",
    "examine fragile assumptions and preserve resources that remain useful"
  ],
  [
    "Les Etoiles",
    "The Stars",
    17,
    "orientation|restoration|sustenance",
    "The figure pouring water beneath stars relates terrestrial action to the sky.",
    "Pe is assigned here in the French order. Stars offer orientation without prescribing every detail of movement, while the earthly activity suggests nourishment and renewal. A reading may concern the possibility of restoring participation following circumstances that interrupted an earlier direction. A modest aspiration can provide useful orientation before an exact route becomes clear. Personal reflection can identify experiences that renew attention and confidence without requiring assurances about what must happen next. Spiritual wonder remains compatible with investigation and revision. Hope is most useful when it makes thoughtful action possible rather than making contradictory evidence unwelcome.",
    "An idealized destination may obscure available sources of support. Discouragement can equally make ordinary possibilities difficult to recognize. Look for a concrete form of renewal without requiring that all uncertainty disappears.",
    "identify a modest source of renewal and orient attention toward it"
  ],
  [
    "La Lune",
    "The Moon",
    18,
    "ambiguity|imagination|discernment",
    "The moonlit landscape, animals and water emphasize partially illuminated experience.",
    "Tsade belongs to XVIII in this French sequence. Moonlight makes some aspects of a setting visible while leaving others uncertain. Imagination produces possibilities whose consequences deserve examination instead of automatic acceptance. A reading can involve an impression whose significance has not become clear, or information whose limits remain important. Different perceptions can coexist without being equally well supported. In relationships, consider what has actually been communicated before interpreting a striking experience as an account of another person. Spiritual inquiry can allow a symbol to retain potential while direct observation and further study refine its meaning.",
    "A compelling explanation can provide relief from uncertainty even when its grounds are inadequate. Repeated suspicion may similarly create an appearance of knowledge. Do not use the card as evidence of hidden enemies or private intentions.",
    "distinguish direct observations from interpretations and unresolved questions"
  ],
  [
    "Le Soleil",
    "The Sun",
    19,
    "illumination|recognition|ordinary joy",
    "Figures beneath the sun preserve the traditional French paired-figure scene.",
    "Qoph introduces a setting of shared visibility. An issue understood together may become easier to engage because its components can be examined openly. Joy may arise through participation in ordinary activity rather than through an exceptional experience requiring proof. In cooperation, recognizing a contribution allows participants to understand what enabled a result. A reading can invite attention to the practical freedoms created by an improved understanding. Illumination does not entail the disappearance of every uncertainty; some matters become clearer while others remain open. Distinguish access to understanding from the demand that everyone report an identical experience.",
    "The expectation of displaying certainty or happiness can make contrary experience difficult to express. Excessive visibility can interfere with privacy. Recognize modest achievements without expecting a performance of perfection.",
    "make a useful understanding accessible without demanding uniform experience"
  ],
  [
    "Le Jugement",
    "Judgement",
    20,
    "awakening|response|reconsideration",
    "An angel and rising figures retain the European religious image of a summons.",
    "Resh concerns the response to a development whose significance exceeds an immediate reaction. The resurrection motif can be explored without assuming a commitment to its literal theology. A reading may invite review of a responsibility, a social identity or the account through which previous conduct is understood. The possibility of renewal becomes valuable when the consequences of a new commitment receive thoughtful consideration. Accountability should not be abandoned in favor of an attractive declaration of change. Recognize which expectations have altered, what requires repair and which responsibilities remain yours to answer. A calling acquires significance through its practicable expression.",
    "Pressure to respond can come from expectations that do not reflect your actual commitments. An older description of yourself may also make a legitimate change difficult to recognize. Examine evidence of growth rather than expecting immediate absolution.",
    "review an established commitment and choose a sustainable response"
  ],
  [
    "Le Monde",
    "The World",
    21,
    "totality|integration|continuity",
    "A central figure within a surrounding wreath is flanked by four traditional creatures.",
    "Tav concludes the French correspondence after the Fool’s Shin. The surrounding forms invite reflection on the relation between distinctive parts and an intelligible totality. Completion does not require every aspect of an undertaking to become identical; integration can mean recognizing how different experiences participate in a workable arrangement. Consider when an intended purpose has been sufficiently fulfilled and which responsibilities continue beyond its formal conclusion. A completed project may create opportunities without obliging a person to choose a destination immediately. The image supports acknowledgment of what has been learned and an appreciation of what remains open to inquiry.",
    "An apparently comprehensive system can conceal its limits. A project may also be declared complete because further attention has become demanding. Review which conditions still deserve care before closing an undertaking.",
    "recognize completion while retaining room for further inquiry"
  ]
];
export const wirthCards=wirthRows.map((r,i)=>{
const [nativeName,translation,number,themes,symbol,upright,shadow,action]=r;
const historical='Wirth’s 1889 kabbalistic Tarot; French occult sequence, '+(number===0?'Fool, shown here as 0':number)+', '+wirthLetters[i]+' ('+wirthGlyphs[i]+'). Compare Wirth’s astronomical Tarot essay in Papus, The Tarot of the Bohemians. The readings here are original modern reflections, not quotations from Wirth’s later 1927 book.';
return {id:'wirth-m'+i,deck:'wirth',name:nativeName+' · '+translation,nativeName,number,arcana:'Major',suit:'Major',themes,symbol,action,shadow,association:wirthLetters[i],element:null,image:'assets/wirth/wirth-m'+i+'.jpg',profile:{upright,reversed:shadow+' The reversal is offered as a contemporary reflective option, not a documented uniform historical Wirth method.',visual:symbol,historical,esoteric:{system:'French occult sequence (Wirth/Papus)',letter:wirthLetters[i]+' '+wirthGlyphs[i],number:String(number),tradition:'Not Golden Dawn path or planetary assignments'},context:{personal:upright,spiritual:'Consider this image within the French initiatory sequence. '+action+'.',relationships:shadow,vocation:action+'.',conflict:shadow},shadow,questions:[action+'?','How does the historic image alter your interpretation?']}};
});
