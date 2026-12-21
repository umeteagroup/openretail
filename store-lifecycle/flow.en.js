// Restaurant store lifecycle decision flow (from expansion demand to opening and review, then on to the next store)
// Node: [id, type, title, owner, toPrepare[], keyPoints[], next[[targetId, edgeLabel]], ext]
// type: s step, d decision (yes/no), e end, x jump to another phase (id written as x_phaseId)
// ext (optional): {t:[reference task template keys], ai:'how a system or AI agent helps', out:[outputs/documents], ok:'approval type a person must give'}
// ok: lease sign the lease, spend spend money, outbound send something outside, open_date change the opening date

// Roles and responsibilities. Roles without a dedicated person still get their tasks; the store opening lead covers them.
window.OWNERS = [
 ['Leadership','Approves the opening plan, site go-ahead, LOI, lease, budget and opening date'],
 ['Store opening lead','Owns the whole project after signing and covers any role nobody holds'],
 ['Site selection','Finds and evaluates sites, negotiates the LOI and lease, hands over after signing'],
 ['Permitting','All permits and government inspections'],
 ['Construction management','Bidding, mobilization, site walks, change orders, closeout'],
 ['Accounts & registration','Entity, tax IDs, employer, insurance, utilities, POS, delivery platforms and other accounts'],
 ['Design','Survey, floor plan and equipment layout, permit drawing set, landlord review'],
 ['Equipment & logistics','Equipment selection, ordering, delivery and install; first stock of ingredients and supplies'],
 ['Hiring & training','Staffing plan, hiring, training and sign-off for the new store'],
 ['Marketing','Delivery platform and online map listings, opening campaign and pre-launch'],
 ['Finance','Opening budget, unit model and P&L, payments, tenant improvement (TI) allowance and deposits']
];

// Reference task template: the 27 tasks after lease signing
// [key, title, role, duration in days, predecessors[], approval required]
window.TPL = [
 ['site.handoff','Hand over the lease package (lease abstract, delivery condition, floor plan)','Site selection',3,[]],
 ['lead.accept','Accept the lease package','Store opening lead',2,['site.handoff']],
 ['design.survey','Site survey','Design',7,['lead.accept']],
 ['design.layout','Floor plan and equipment layout','Design',14,['design.survey']],
 ['design.drawings','Permit drawing set','Design',21,['design.layout']],
 ['finance.budget','Set the build-out budget','Finance',7,['design.layout'],'spend'],
 ['permit.building','Building permit issued','Permitting',45,['design.drawings']],
 ['permit.healthPlan','Health department plan check approved','Permitting',30,['design.drawings']],
 ['construction.bid','Contractor bids and award','Construction management',14,['design.drawings'],'spend'],
 ['construction.build','Construction','Construction management',60,['permit.building','permit.healthPlan','construction.bid']],
 ['equipment.order','Order equipment','Equipment & logistics',10,['design.layout','finance.budget'],'spend'],
 ['equipment.deliver','Equipment delivered and checked','Equipment & logistics',45,['equipment.order']],
 ['equipment.install','Equipment installed and tested','Equipment & logistics',7,['construction.build','equipment.deliver']],
 ['permit.finalInspect','Building final inspection passed','Permitting',10,['construction.build']],
 ['permit.health','Health department final inspection, permit issued','Permitting',10,['equipment.install','permit.finalInspect']],
 ['it.accounts','Internet, phone, POS location and other accounts','Accounts & registration',10,['construction.build']],
 ['it.pos','POS and devices online','Accounts & registration',5,['equipment.install','it.accounts']],
 ['hiring.plan','Hiring plan and job postings','Hiring & training',7,['permit.building']],
 ['hiring.hire','Interviews and start dates','Hiring & training',30,['hiring.plan']],
 ['training.run','Training and sign-off','Hiring & training',14,['hiring.hire','equipment.install']],
 ['logistics.first','First ingredients and supplies arrive','Equipment & logistics',7,['permit.finalInspect']],
 ['marketing.listing','Delivery platforms and online maps live','Marketing',10,['it.accounts']],
 ['marketing.opening','Opening campaign plan','Marketing',14,['permit.finalInspect'],'outbound'],
 ['lead.openDate','Propose the opening date','Store opening lead',2,['permit.health']],
 ['exec.approveOpen','Approve the opening date','Leadership',2,['lead.openDate'],'open_date'],
 ['lead.softOpen','Soft opening','Store opening lead',3,['exec.approveOpen','training.run','logistics.first','it.pos','marketing.listing','marketing.opening']],
 ['lead.open','Grand opening, hand over to operations','Store opening lead',1,['lead.softOpen']]
];

const EX='Leadership', PM='Store opening lead', SL='Site selection', PR='Permitting', CM='Construction management', DS='Design', EQ='Equipment & logistics', HR='Hiring & training', MK='Marketing', AD='Accounts & registration', FN='Finance';

window.PHASES = [
{id:'need',n:'Expansion demand',en:'开店需求',stage:'Pre-lease',sum:'The company decides whether to open, how many stores, in which cities and trade areas, which format and at what cost, ending in an approved opening plan and a site brief.',
nodes:[
['a1','s','Spot a need for a new store',SL,['Annual business goals and expansion plan','Sales, profit, queues and delivery volume for each existing store','Leasing invitations from landlords, malls and partners'],['Sources: annual expansion, long queues or delivery gaps at existing stores, a mall reaching out, a partner offer, a lease expiring and the store relocating','Log the source and date of every need; the review later measures how long it took from need to opening'],[['a2','']],{ai:'Each month, list areas with many delivery orders but no nearby store as leads for new stores'}],
['a2','d','Is this a relocation or replacement of an existing store?',EX,[],[],[['a3','Yes'],['a4','No']]],
['a3','s','Write the relocation case and closing timeline for the old store',PM,['Old lease expiry and early termination terms','Old store staff list and where they want to go','How loyalty members and delivery accounts move over'],['Keep the old store open until the new one opens to avoid a gap','Staff transfers follow the transfer steps in the employee lifecycle flow'],[['a4','']]],
['a4','s','Set the store format and unit model',EX+' / '+FN,['Formats: standard store, small store, mall counter, kiosk','For each format: size, investment, expected sales, labor, payback period'],['Set the hard thresholds site selection will use: maximum rent as a share of expected sales, maximum payback, minimum size and frontage'],[['a5','']],{out:['Unit model sheet'],ai:'Build the unit model from actual data of existing stores (sales, labor, rent); a person reviews it'}],
['a5','s','Rank target cities and trade areas',EX+' / '+SL,['Population and income, student and office population','Competitors in the same category','Existing stores and delivery hot spots'],['Fill gaps around existing stores first: logistics and support cost less'],[['a6','']],{ai:'An AI agent produces a trade area comparison'}],
['a6','s','Build the opening budget and timeline',FN+' / '+PM,['Per-store investment: tenant share of build-out, equipment, design and permit fees, deposits, opening marketing, pre-opening labor','Funding sources'],['Per the reference task template, about 180 days (about 6 months) from signing to opening; add 2–6 months if a conditional use permit (CUP) is needed','Hold a 10%–15% contingency'],[['a7','']],{out:['Opening budget and timeline']}],
['a7','d','Leadership approves the opening plan?',EX,[],['This approves how many stores, where, and the maximum spend per store; specific sites are approved in phase 3'],[['a9','Yes'],['a8','No']],{ok:'spend'}],
['a8','s','Adjust cities, formats or numbers per feedback',EX,[],[],[['a5','']]],
['a9','s','Issue the site brief',EX+' → '+SL,['Site brief: cities and trade areas, format, size range, rent cap, must-haves (restaurant use, power, water and drains, parking), target opening quarter'],['The brief is the acceptance standard for site selection','Every site is filed under a brief so they can be compared side by side'],[['x_scout','']],{out:['Site brief']}],
['x_scout','x']
]},

{id:'scout',n:'Site sourcing',en:'找铺位',stage:'Pre-lease',sum:'Find site leads against the brief, screen them on hard criteria, visit the good ones, and record each site and its next step on the site list.',
nodes:[
['b1','s','Collect site leads',SL,['Commercial real estate brokers','Commercial listing websites','Landlord or mall leasing teams','Walking the area, takeovers from other operators'],['Every lead goes on the site list (stage: lead) with its source and the landlord or broker contact','When a site shows up a second time, first check why it was dropped last time'],[['b2','']],{ai:'An AI agent spots sites sent by brokers in the site lead\'s inbox and suggests new leads; the person confirms'}],
['b2','d','Does it pass the hard criteria?',SL,[],['Size within range','Zoning allows restaurant use','Rent within cap','Does not cannibalize an existing store\'s trade area'],[['b4','Pass'],['b3','Fail']]],
['b3','e','Drop it and record why',SL,[],['The reason stays on the site list; the site can be revived as a lead at any time'],[]],
['b4','s','Desk research',SL,['Nearby population, income, schools and offices','Competitor locations, ratings, prices','Transit, parking, visibility','What the previous tenant did and why they left'],[],[['b5','']],{ai:'An AI agent produces a one-page site brief (map, competitors, demographics); a person adds to it'}],
['b5','s','Book a site visit; set the next step and deadline',SL,[],['Every active site needs a next step and a deadline, with a reminder when it lapses'],[['b6','']]],
['b6','s','Site visit and first engineering look',SL+' / '+CM+' (optional)',['Checklist: frontage, sign position, ceiling height, electrical capacity (amps), gas, water and drain locations, grease interceptor, exhaust, ADA restroom, parking, patio','Delivery condition: cold shell, vanilla shell, second-generation restaurant'],['Visit at lunch peak, evening and weekend; count foot traffic','Save photos and video to the site record'],[['b7','']],{out:['Site visit notes']}],
['b7','d','Worth a full evaluation?',SL,[],[],[['x_assess','Yes'],['b8','Maybe, keep as backup'],['b3','No']]],
['b8','s','Keep as backup; set a follow-up date',SL,[],['Backup sites need a next step too, or they get forgotten'],[['b1','When there is news']]],
['x_assess','x']
]},

{id:'assess',n:'Site evaluation',en:'铺位评估与立项',stage:'Pre-lease',sum:'For sites worth pursuing: measure traffic, forecast sales, model the return, do engineering and regulatory due diligence, compare side by side, and let leadership decide whether to send an LOI.',
nodes:[
['c1','s','Measure traffic and competitors',SL,['Foot traffic counts by daypart','Competitor queues, prices, delivery platform ratings and volume'],[],[['c2','']],{ai:'An AI agent compiles the counts and finds the existing stores with the most similar trade areas as comparables'}],
['c2','s','Sales forecast and store P&L',FN+' / '+SL,['Unit model (phase 1)','Actual sales of similar stores','Rent, CAM / NNN, property tax, insurance estimates'],['Check rent share, labor share and payback against the phase 1 thresholds','Write down the assumptions; compare them with actuals 90 days after opening'],[['c3','']],{out:['Store P&L','Investment estimate'],ai:'A first forecast from existing store data; finance reviews it'}],
['c3','s','Engineering and regulatory due diligence',SL+' / '+PR,['City zoning: is restaurant use allowed, is a conditional use permit (CUP) or change of use needed','Previous permits and certificate of occupancy (CO)','Electrical and gas capacity, grease interceptor rules, exhaust','Parking requirements, current ADA status, energy code (Title 24 in California)'],['A CUP or change of use adds 2–6 months to permitting; make permits an LOI contingency','Call or visit the city planning counter; note what they said and the date'],[['c4','']],{out:['Due diligence notes'],ai:'An AI agent lists what to check and which counters to ask for each city; a person confirms'}],
['c4','d','Any deal-breakers?',SL,[],['For example: restaurant use not allowed, build-out far over budget, permits take too long'],[['c6','None'],['c6','Yes, but it can be an LOI condition'],['c5','Yes, cannot be solved']]],
['c5','e','Drop the site and record why',SL,[],[],[]],
['c6','s','Grade and compare sites',SL,['Comparison of candidate sites in the trade area: rent, size, traffic, build-out cost, expected sales, payback'],['Record grade A / B / C on the site list'],[['c7','']],{out:['Go/no-go memo (1–2 pages)']}],
['c7','d','Leadership approves sending an LOI?',EX,[],[],[['x_lease','Approve'],['c1','Need more data'],['c5','No']]],
['x_lease','x']
]},

{id:'lease',n:'LOI & lease',en:'LOI 与租约',stage:'Pre-lease',sum:'Send a letter of intent on the key terms, have a lawyer review the lease, and sign after leadership approves. Signing a lease always needs a person\'s approval; an AI agent can only propose.',
nodes:[
['d1','s','Draft the LOI',SL,['LOI template','Key terms: term and renewal options, base rent and annual increases, CAM / NNN estimate, free rent, tenant improvement allowance (TI), delivery condition, use clause, exclusive, signage, operating hours, deposit, personal guarantee, assignment and subletting, permit contingency'],['Write free rent as starting at the earlier of N days after delivery or opening','Exclusive: no other tenant in the same category in the center or nearby','Permit contingency: the tenant can exit if building and health permits are not issued','State that the LOI is non-binding'],[['d2','']],{ai:'An AI agent compares the draft with the company\'s standard terms and flags every difference',out:['LOI']}],
['d2','s','Send the LOI and negotiate with the landlord or broker',SL,[],['Save a version for each round','The sender confirms before anything goes out'],[['d3','']],{ok:'outbound',ai:'An AI agent files landlord and broker replies under this site'}],
['d3','d','LOI signed by both sides?',SL,[],[],[['d4','Yes'],['d3b','No']]],
['d3b','d','Keep negotiating or walk away?',SL+' / '+EX,[],[],[['d2','Keep negotiating'],['x_scout','Walk away, find another site']]],
['d4','s','Receive the lease draft; lawyer reviews',SL+' / Lawyer',['Lease','Work Letter (what the landlord builds and how TI is paid)','Exhibits: floor plan, delivery condition, sign criteria','Guaranty'],['Focus on: how the rent start date is set, TI payment conditions (which invoices and lien releases, when to apply), who repairs rooftop HVAC, default and exit, landlord approval of drawings before construction'],[['d5','']],{ai:'An AI agent writes a lease abstract and risk list; the lawyer confirms',out:['Lease abstract','Lawyer\'s opinion']}],
['d5','s','Settle construction preconditions at the same time',SL+' / '+PM,['Landlord rules on design, contractors and work hours','Mobilization requirements: certificate of insurance (COI), construction deposit'],['Malls often restrict to night work, which stretches the schedule; plan for it'],[['d6','']]],
['d6','s','Prepare the signing entity and funds',SL+' / '+FN,['Signing entity: a new LLC for the store or an existing company','Deposit and first month\'s rent','Certificate of insurance, guarantor details'],['If a new company is needed, start the registration and EIN in phase 10 now'],[['d7','']]],
['d7','d','Leadership approves signing the lease?',EX,[],[],[['d8','Approve'],['d2','Renegotiate terms']],{ok:'lease'}],
['d8','s','Sign and mark the site as signed',SL,[],['Signing creates the opening project and lays out the full task chain from the reference template; the site record is locked'],[['x_kickoff','']],{ok:'lease',out:['Signed lease (encrypted archive)','Opening project'],ai:'The system creates the project and schedules tasks from the signing date'}],
['x_scout','x'],['x_kickoff','x']
]},

{id:'kickoff',n:'Handover & kickoff',en:'签约交接与启动',stage:'Lease handover',sum:'Site selection hands the signed deal to the store opening lead, who checks it, confirms every role is staffed, fixes the key dates, runs the kickoff and takes possession.',
nodes:[
['e1','s','Hand over the lease package',SL,['Lease abstract: delivery date, rent start, free rent, TI amount and conditions, exclusive, sign rules','Delivery condition, floor plan, site photos','Landlord, property manager and broker contacts','Due diligence notes'],['Within 3 days'],[['e2','']],{t:['site.handoff'],ai:'An AI agent pulls the key dates out of the lease and sets reminders'}],
['e2','s','Accept the package',PM,[],[],[['e3','']],{t:['lead.accept']}],
['e3','d','Is everything there?',PM,[],[],[['e5','Yes'],['e4','No']]],
['e4','s','Send back to complete',SL,[],[],[['e1','']]],
['e5','s','Confirm every role is staffed',PM,['Role and owner list'],['Roles with no one assigned fall to the store opening lead for now','Outsourced work (architect, contractor) still needs an internal contact'],[['e6','']]],
['e6','s','Post the key dates',PM,['Delivery date, rent start, TI application deadline, landlord\'s latest opening date'],['Rent start is a hard limit: each day of late opening is a day of rent with no sales'],[['e7','']],{ai:'An AI agent compares the projected opening date with rent start every day'}],
['e7','d','Projected opening after rent start?',PM,[],[],[['e8','Yes'],['e9','No']]],
['e8','s','Compress the schedule or ask the landlord to defer rent start',PM+' / '+SL,[],['Options: run design and bidding in parallel, order long-lead equipment early, add crews','Get any landlord agreement in writing'],[['e9','']],{ok:'outbound'}],
['e9','s','Hold the project kickoff',PM,['Attendees: site selection, design, permitting, construction management, accounts, finance','Agenda: key dates, budget, risks, each person\'s first task'],[],[['e10','']],{out:['Minutes and action items'],ai:'An AI agent writes the minutes and turns action items into suggested tasks'}],
['e10','s','Take possession and inspect before work starts',PM,['Delivery checklist: HVAC, power, water, gas, roof leaks, equipment left behind'],['Photograph everything; report delivery defects to the landlord in writing','Give the landlord the certificate of insurance (COI) before work starts'],[['x_design','Design'],['x_accounts','Start entity and accounts in parallel']]],
['x_design','x'],['x_accounts','x']
]},

{id:'design',n:'Design',en:'设计',stage:'Design',sum:'Survey the site, lay out the floor and equipment, produce the permit drawing set and set the build-out budget; many leases require landlord approval of drawings before permitting.',
nodes:[
['f1','s','Site survey',DS,['Measurements and photos','Existing plumbing, electrical and HVAC, columns, ceiling height'],[],[['f2','']],{t:['design.survey']}],
['f2','s','Floor plan and equipment layout',DS,['Standard format plan','Equipment list: main production equipment, ice machine, refrigeration, water filtration, three-compartment sink, hand sinks, mop sink, floor drains','Flow: order → production → delivery pickup','Seat count'],['Health department rules: hand sink placement, floor and wall finishes, three-compartment sink, mop sink','ADA: counter height, aisle width, restroom','Storefront and interior follow the brand guide'],[['f3','']],{t:['design.layout']}],
['f3','d','Layout approved internally?',PM+' / '+EX,[],[],[['f4','Yes'],['f2','No']]],
['f4','s','Produce the permit drawing set',DS+' / Architect and MEP engineer',['Architectural, mechanical, electrical and plumbing (MEP), structural if needed','Energy compliance (Title 24 in California)','Equipment layout and cut sheets for the health department','Finish schedule, sign drawings'],['Most states require a licensed architect or engineer to stamp the set'],[['f5','']],{t:['design.drawings'],out:['Permit drawing set']}],
['f5','s','Set the build-out budget',FN,['Design estimate, equipment quotes, permit fees, pre-opening labor and marketing','10%–15% contingency'],[],[['f6','']],{t:['finance.budget'],ok:'spend',out:['Build-out budget']}],
['f6','d','Budget within the approved range?',FN+' / '+PM,[],[],[['f8','Yes'],['f7','No']]],
['f7','s','Value-engineer the design, or ask leadership for more',PM,[],[],[['f5','']],{ok:'spend'}],
['f8','s','Send drawings to the landlord for approval',PM+' / '+SL,[],['Count the landlord review time in the schedule'],[['f9','']],{ai:'An AI agent tracks the landlord\'s replies and files them under this store'}],
['f9','d','Landlord approved?',PM,[],[],[['f10','Yes'],['f4','Revise per comments']]],
['f10','s','Send drawings to the city and contractors at the same time',PM,[],['Run permitting and bidding in parallel; do not wait for permits to bid'],[['x_permit','Permits'],['x_bid','Bidding and equipment orders']]],
['x_permit','x'],['x_bid','x']
]},

{id:'permit',n:'Permits',en:'政府审批',stage:'Permitting',sum:'Building permit, health department plan check, signs, fire, planning and every other permit; inspections during construction and the final are in phase 9, and the health department final is in phase 10.',
nodes:[
['g1','s','List every permit this store needs',PR,['City Building & Safety','County Environmental Health plan check','Fire','Sign permit','Planning (if a CUP or design review is needed)','Sanitation (grease interceptor)','The mall\'s own approval'],[],[['g2','']],{out:['Permit list: agency, documents, fee and expected days for each'],ai:'An AI agent generates the permit and document list for the city; a person checks it'}],
['g2','d','CUP or planning review needed?',PR,[],[],[['g3','Yes'],['g4','No']]],
['g3','s','File the planning application and follow it to the hearing',PR,[],['Adds 2–6 months and may need public notice and a hearing','No large equipment orders until it is granted'],[['g4','']]],
['g4','s','Submit for the building permit',PR,['Permit drawing set','Application and owner authorization signed by the landlord','Contractor license details (some cities require the contractor to pull the permit)','Fees'],['Record the plan check number and the plan checker\'s contact'],[['g5','']],{t:['permit.building']}],
['g5','s','Submit health department plan check',PR,['Equipment layout and cut sheets (NSF certified)','Menu','Finish schedule','Fees'],[],[['g6','']],{t:['permit.healthPlan']}],
['g6','d','Plan check corrections?',PR,[],[],[['g7','Yes'],['g8','No']]],
['g7','s','Respond, revise and resubmit',DS+' / '+PR,[],['Keep every round of comments','Fix all comments in a round at once'],[['g6','']],{ai:'An AI agent spots plan check comments in email and creates a task for design'}],
['g8','s','Sign permit',PR,['Sign drawings (per landlord criteria and brand guide)'],[],[['g9','']]],
['g9','d','Building permit and health plan check both issued?',PR,[],[],[['g10','Yes'],['g11','Still waiting']]],
['g11','s','Chase progress weekly',PR,[],['Tasks 2 days overdue escalate to the store opening lead'],[['g9','']],{ai:'An AI agent checks the city\'s online status weekly and updates it when it changes'}],
['g10','s','Permits issued; hand over to construction',PR,[],['Post the building permit on site'],[['x_build','']],{out:['Building permit','Approved drawings'],ai:'Once both are done, construction tasks start automatically'}],
['x_build','x']
]},

{id:'bid',n:'Bidding & procurement',en:'招标与采购',stage:'Permitting',sum:'In parallel with permitting: pick a contractor, order equipment and opening supplies. Long-lead items are ordered first, counting back from the opening date, and every spend needs a person\'s approval.',
nodes:[
['h0','s','Start both tracks at once',PM,[],[],[['h1','Construction'],['h5','Equipment']]],
['h1','s','Send bids to contractors',CM+' / '+PM,['Drawing set','Scope (minus the landlord\'s work in the Work Letter)','Schedule requirements','License and insurance requirements'],['At least 3 bidders','Check the contractor license (CSLB in California), liability and workers\' comp insurance'],[['h2','']],{t:['construction.bid']}],
['h2','s','Level bids and clarify',CM+' / '+PM,['Bid comparison: total, inclusions and exclusions, schedule, payment milestones'],[],[['h3','']],{ai:'An AI agent levels the bids into one table and flags missing scope'}],
['h3','d','Leadership approves the award?',EX,[],[],[['h4','Approve'],['h1','Rebid']],{ok:'spend'}],
['h4','s','Sign the construction contract',PM,[],['Spell out payment milestones and retention, schedule and delays, change order process','Collect lien releases with each payment (conditional / unconditional waivers in California)','Contractor gives the landlord a certificate of insurance'],[['x_build','']],{out:['Construction contract']}],
['h5','s','Confirm the equipment list and vendors',EQ,['Equipment layout','Brand equipment standards','Vendor quotes and lead times'],[],[['h6','']],{t:['equipment.order']}],
['h6','d','Any long-lead equipment? (over 6 weeks)',EQ,[],['For example: custom counters, ice machines, refrigeration, signs'],[['h7','Yes'],['h8','No']]],
['h7','s','Order long-lead items first',EQ,[],['Can be ordered once the layout is approved, without waiting for permits'],[['h8','']],{ok:'spend'}],
['h8','s','Place orders, pay deposits, log lead times',EQ,[],[],[['h9','']],{t:['equipment.order'],ok:'spend',ai:'An AI agent tracks shipments and flags late deliveries'}],
['h9','s','Order smallwares and opening supplies',EQ,['Smallwares and serviceware','Branded packaging','Uniforms, cleaning supplies'],['Branded packaging has long lead times; count back from the opening date'],[['x_build','']]],
['x_build','x']
]},

{id:'build',n:'Construction & equipment',en:'施工与设备',stage:'Construction & equipment',sum:'Mobilize, pass the rough inspections, receive and install equipment, through to the building final and the certificate of occupancy.',
nodes:[
['i1','s','Mobilize on site',CM+' / Contractor',['Permit posted on site','Landlord\'s mobilization rules','Construction schedule'],[],[['i2','']],{t:['construction.build']}],
['i2','s','Weekly site walk and report',CM+' / '+PM,['Site photos','Progress against schedule','Issue list'],[],[['i3','']],{ai:'An AI agent reads photos and the contractor\'s weekly report, compares them with the schedule and flags slippage'}],
['i3','d','Design changes or site issues?',PM,[],[],[['i4','Yes'],['i6','No']]],
['i4','s','Process a change order',CM+' / '+DS,[],['Changes in writing','Any added cost needs a person\'s approval'],[['i5','']],{ok:'spend'}],
['i5','d','Does the city need to review it?',DS+' / '+PR,[],[],[['x_permit','Yes'],['i6','No']]],
['i6','s','Rough inspections',PR+' / Contractor',['Book: underground plumbing, electrical, mechanical, pre-drywall, grease interceptor'],['Walls cannot close until inspections pass','Record each result'],[['i7','']]],
['i7','d','All rough inspections passed?',PR,[],[],[['i8','Yes'],['i6','Fix and reinspect']]],
['i8','s','Receive and check equipment',EQ,['Packing list','Model check'],['Photograph damage on the spot; refuse or note it'],[['i9','']],{t:['equipment.deliver']}],
['i9','s','Install and test equipment',EQ+' / Contractor',[],['Connect ice machines and filtration to water treatment','Run refrigeration for 24 hours and check temperatures'],[['i10','']],{t:['equipment.install']}],
['i10','s','Building final inspection',PR,['Fire, electrical, plumbing, ADA finals'],[],[['i11','']],{t:['permit.finalInspect']}],
['i11','d','Final passed?',PR,[],[],[['i12','Yes'],['i10','Fix and reinspect']]],
['i12','s','Get the certificate of occupancy; make the punch list',CM+' / '+PM,['Punch list'],['Pay the last construction payment only after the punch list is done and an unconditional lien release is in hand'],[['x_accounts','Health permit and accounts'],['x_supply','Supplies arrive']],{out:['Certificate of occupancy (CO / final sign-off)']}],
['x_permit','x'],['x_accounts','x'],['x_supply','x']
]},

{id:'accounts',n:'Licenses & accounts',en:'证照与账号',stage:'Pre-opening',sum:'Every account and registration the new store needs as a company, a taxpayer, an employer and a POS location, plus the health department final. The first 4 steps can start right after signing, without waiting for construction.',
nodes:[
['j1','s','Entity, tax ID and bank',AD+' / '+FN,['Company registration (Secretary of State)','EIN','Bank account'],['Skip if opening under an existing company'],[['j2','']]],
['j2','s','Business license and sales tax permit',AD,['City business license / business tax registration','State seller\'s permit (CDTFA in California, one per location)'],[],[['j3','']]],
['j3','s','Employer registration and insurance',AD+' / '+FN,['State employer account (EDD in California)','Add the store to payroll and HR systems','Workers\' compensation insurance','General liability and property insurance (landlord named as additional insured)'],['No one works without workers\' comp in place'],[['j4','']]],
['j4','s','Power, gas, water, internet and phone',AD,['Electric, gas, water and trash (sometimes provided by the landlord)','Internet and phone, cameras, access control'],['Internet installs often take 2–4 weeks; book during construction'],[['j5','']],{t:['it.accounts']}],
['j5','s','Set up the POS location and company systems',AD,['New POS location, menu and prices, tax rates, tip settings','Store record (store ID) in internal systems, scheduling and timekeeping, email, group chats'],['Link the opening project to the store ID so data connects after opening'],[['j6','']],{t:['it.accounts']}],
['j6','s','Delivery platforms and online maps',MK+' / '+AD,['Merchant accounts and menus on each delivery platform','Google Business Profile, Yelp, Apple Maps'],['Platform review takes 1–3 weeks','Some platforms need the business license and health permit before going live'],[['j7','']],{t:['marketing.listing']}],
['j7','s','POS and devices online',AD,['POS, kitchen display (KDS), label printers, self-order kiosks, cash drawers','Network test'],[],[['j8','']],{t:['it.pos']}],
['j8','s','Health department final inspection',PR,['All equipment installed and powered, refrigeration at temperature, hot water','Hand sink supplies','Pest control contract','At least one certified Food Protection Manager','Health permit fee'],[],[['j9','']],{t:['permit.health']}],
['j9','d','Passed the health inspection?',PR,[],[],[['j11','Yes'],['j10','No']]],
['j10','s','Fix and book a reinspection',PR,[],[],[['j8','']]],
['j11','s','Required postings and compliance checklist',PR+' / '+AD,['Health permit, business license','Labor law posters (federal, state, city minimum wage)','California Prop 65 notice, no smoking, allergen notice','Employee food handler cards'],[],[['x_soft','']],{out:['Health permit (permit to operate)']}],
['x_soft','x']
]},

{id:'people',n:'Hiring & training',en:'招聘与培训',stage:'Pre-opening',sum:'Hire the store manager and crew and train them, counting back from the opening date. The detailed steps for hiring, onboarding and training follow the employee lifecycle flow.',
nodes:[
['k1','s','Set staffing and the hiring plan',HR+' / '+PM,['Format staffing: store manager, assistant manager, shift leads, crew count','Extra staff for opening weeks','Pay ranges (the higher of state and city minimum wage)'],['Store manager starts 6–8 weeks before opening, crew 2–3 weeks before'],[['k2','']],{t:['hiring.plan']}],
['k2','d','Transfer a store manager from an existing store?',PM+' / '+EX,[],[],[['k3','Yes'],['k4','No']]],
['k3','s','Transfer the manager and form an opening support team',PM,[],['Borrow staff from existing stores for 2–4 weeks; record the home store and hours'],[['k4','']]],
['k4','s','Post jobs and recruit',HR,[],['Follow the employee lifecycle: job prep and posting, screening and interviews, offers'],[['k5','']],{t:['hiring.plan'],ai:'An AI agent screens resumes and books interviews'}],
['k5','s','Interview, hire and onboard',HR+' / Store manager',['I-9, W-4 and state withholding form (DE 4 in California)','Wage notice (California Wage Theft Prevention Act)','Food handler card (within 30 days of hire)'],['No one starts work until workers\' comp from phase 10 is in place'],[['k6','']],{t:['hiring.hire']}],
['k6','d','Enough staff to open?',HR+' / '+PM,[],[],[['k8','Yes'],['k7','No']]],
['k7','s','Boost recruiting and borrowed support',HR+' / '+PM,[],[],[['k5','']]],
['k8','s','Training and sign-off',HR,['Training plan','Product standards (recipes, portions, ticket times)','POS, food safety, opening and closing, delivery pickup'],['Train at an existing store first, then practice in the new store once equipment is in','Sign off each station'],[['k9','']],{t:['training.run']}],
['k9','d','Passed sign-off?',HR,[],[],[['x_soft','Yes'],['k8','No, retrain']]],
['x_soft','x']
]},

{id:'supply',n:'Supplies & marketing',en:'物料与开业营销',stage:'Pre-opening',sum:'Open supplier accounts and receive the first ingredients and supplies; plan the opening campaign and pre-launch. Anything public and any spend needs a person\'s approval, and the exact date stays private until the opening date is approved.',
nodes:[
['l1','s','Open supplier accounts and delivery routes',EQ,['Ingredient suppliers, delivery days, minimum orders'],[],[['l2','']]],
['l2','s','First order',EQ,['First order (based on a 2-week forecast, extra for soft opening)'],['Short shelf-life items arrive last'],[['l3','']],{t:['logistics.first'],ok:'spend'}],
['l3','s','Receive and put away',EQ+' / Store manager',[],['Cold chain temperatures, lot numbers'],[['l4','']],{t:['logistics.first']}],
['l4','s','Opening campaign plan',MK,['Opening dates and offers (buy-one-get-one, loyalty)','Social media, local creators, mall partnerships','Budget'],['Follow the brand guide'],[['l5','']],{t:['marketing.opening'],ok:'spend'}],
['l5','d','Plan approved?',PM+' / '+EX,[],[],[['l6','Yes'],['l4','No']],{ok:'outbound'}],
['l6','s','Pre-launch',MK,['"Coming soon" storefront sign','Social media countdown'],['Do not publish the exact date until the opening date is approved'],[['x_soft','']],{ok:'outbound'}],
['x_soft','x']
]},

{id:'soft',n:'Opening date & soft opening',en:'开业日与试营业',stage:'Opening',sum:'Once the health permit is in hand, propose the opening date for leadership to approve; then soft-open to prove out product, speed, systems and flow.',
nodes:[
['m1','s','Propose the opening date',PM,['Health permit','Staffing and sign-off status','Supplies, POS and delivery platform status'],['Only leadership approves the opening date; the store opening lead can only propose it'],[['m2','']],{t:['lead.openDate']}],
['m2','d','Leadership approves the opening date?',EX,[],[],[['m3','Approve'],['m1','No']],{t:['exec.approveOpen'],ok:'open_date'}],
['m3','s','Pre-opening checklist',PM+' / '+PR,['Required postings','Test-make every product','POS test orders, delivery test orders','Cash and change','Schedule'],[],[['m4','']],{ai:'An AI agent walks owners through the checklist and flags anything unchecked'}],
['m4','s','Soft opening (friends and family, limited hours and volume)',PM+' / Store manager',[],['Track ticket times, errors and equipment issues','Debrief at close every day'],[['m5','']],{t:['lead.softOpen']}],
['m5','d','Product, speed and systems all ready?',PM,[],[],[['x_open','Yes'],['m6','No']]],
['m6','d','Change the opening date?',PM,[],[],[['m4','No, extend soft opening'],['m1','Yes, propose again']],{ok:'open_date'}],
['x_open','x']
]},

{id:'open',n:'Grand opening & handover',en:'正式开业与交接',stage:'Opening',sum:'Open, support the first week, hand over to operations; at the same time collect the TI allowance, settle final construction payments and deposits, and file the closeout documents.',
nodes:[
['n1','s','Grand opening',PM,[],[],[['n2','']],{t:['lead.open']}],
['n2','s','Extra support in the first week',PM+' / Opening support team',[],['Watch sales, ticket times and bad reviews every day'],[['n3','']]],
['n3','s','Hand over to operations',PM+' → District manager / Store manager',['Handover checklist: permits, contracts, equipment warranties, suppliers, keys and passwords, open items'],['Mark the opening project as opened; the store moves into day-to-day operations'],[['n4','']],{t:['lead.open'],out:['Handover checklist']}],
['n4','s','Claim the TI allowance; settle final payments and deposits',FN+' / '+SL,['TI claim: invoices, unconditional lien releases, certificate of occupancy, as-built drawings','Final construction payment, deposits'],['TI claims have a deadline; miss it and you may lose the money'],[['n5','']],{ai:'An AI agent reminds ahead of the deadline in the lease'}],
['n5','s','File closeout documents',PM,['As-built drawings','Equipment manuals and warranties','Original permits','All contracts'],[],[['x_review','']],{ai:'Keep them in the project files for future repairs, remodels and lease renewals'}],
['x_review','x']
]},

{id:'review',n:'Post-opening review',en:'开业后复盘',stage:'After opening',sum:'Review schedule and spend at 30 days and business results at 90 days; feed the gaps back into the task template, investment model and site model, then start the next store\'s expansion demand.',
nodes:[
['o1','s','30-day project review',PM,['Actual schedule against the template','Actual spend against budget','Why each task ran late or got stuck'],[],[['o2','']],{ai:'An AI agent drafts it from the task log'}],
['o2','s','90-day business review',EX+' / '+FN,['Sales against the go/no-go forecast','Rent share, labor share'],[],[['o3','']]],
['o3','d','Where is the biggest gap?',EX,[],[],[['o4','Schedule'],['o5','Spend'],['o6','Sales'],['o7','All on track']]],
['o4','s','Update task durations and dependencies in the template',PM,[],['Projects already created do not change; only the next store does'],[['o7','']]],
['o5','s','Update the store investment model',FN,[],[],[['o7','']]],
['o6','s','Update site scoring and the sales forecast',SL,[],[],[['o7','']]],
['o7','s','Add lessons to the knowledge base; open the next store',EX,[],[],[['x_need','']]],
['x_need','x']
]}
];
