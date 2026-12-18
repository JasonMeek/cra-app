// Role-specific content and navigation. Every section, checklist and note is scoped to the roles
// that it applies to, so a role never sees content meant for another one.
// Source: Regulation (EU) 2024/2847 (Cyber Resilience Act). Article references in each item.

export const SECTIONS = {
  home:        { label: 'Overview' },
  obligations: { label: 'Obligations' },
  scope:       { label: 'Scope & class' },
  requirements:{ label: 'Annex I requirements' },
  engineering: { label: 'Technical provisions' },
  reporting:   { label: 'Reporting' },
  conformity:  { label: 'Conformity' },
  documents:   { label: 'Documents' },
  modcheck:    { label: 'Modification check' },
  verify:      { label: 'Pre-sale checks' },
  escalate:    { label: 'When things go wrong' },
  mandate:     { label: 'Your mandate' },
  policy:      { label: 'Security policy' },
  osscheck:    { label: 'Am I in scope?' },
  buyer:       { label: 'Buying guide' },
  procure:     { label: 'Procurement' },
  speakup:     { label: 'Report & complain' },
  assess:      { label: 'Assessment procedures' },
  enforce:     { label: 'Enforcement' },
  csirt:       { label: 'Notification handling' },
  penalties:   { label: 'Penalties' },
  timeline:    { label: 'Key dates' },
  glossary:    { label: 'Glossary' },
}

// Which sections each role sees, in order.
export const ROLE_SECTIONS = {
  manufacturer:   ['home','obligations','scope','requirements','engineering','reporting','conformity','documents','penalties','timeline','glossary'],
  component:      ['home','obligations','scope','requirements','engineering','reporting','conformity','documents','penalties','timeline','glossary'],
  modifier:       ['home','modcheck','obligations','requirements','engineering','reporting','conformity','documents','penalties','timeline','glossary'],
  importer:       ['home','obligations','verify','escalate','penalties','timeline','glossary'],
  distributor:    ['home','obligations','verify','escalate','penalties','timeline','glossary'],
  representative: ['home','obligations','mandate','documents','penalties','timeline','glossary'],
  steward:        ['home','obligations','policy','reporting','timeline','glossary'],
  oss:            ['home','osscheck','obligations','timeline','glossary'],
  user:           ['home','buyer','procure','speakup','glossary'],
  nb:             ['home','obligations','assess','requirements','documents','penalties','timeline','glossary'],
  authority:      ['home','obligations','enforce','csirt','penalties','timeline','glossary'],
}

export const ROLE_META = {
  manufacturer:   { short: 'Manufacturer', blurb: 'You make or have made a product with digital elements and sell it under your name or trademark.', group: 'Make' },
  component:      { short: 'Component maker', blurb: 'You sell libraries, SDKs, modules or chips that others integrate.', group: 'Make' },
  modifier:       { short: 'Modifier', blurb: 'You substantially modify someone else\'s product and make it available.', group: 'Make' },
  importer:       { short: 'Importer', blurb: 'You are in the EU and place non-EU brands on the EU market.', group: 'Sell' },
  distributor:    { short: 'Distributor', blurb: 'You resell or retail products without changing them.', group: 'Sell' },
  representative: { short: 'Authorised representative', blurb: 'You act in the EU for a manufacturer under a written mandate.', group: 'Sell' },
  steward:        { short: 'Open-source steward', blurb: 'Your organisation sustains open source intended for commercial use.', group: 'Open source' },
  oss:            { short: 'Open-source developer', blurb: 'You write or contribute to free and open-source software.', group: 'Open source' },
  user:           { short: 'Buyer or user', blurb: 'You buy, procure or use connected products and software.', group: 'Use' },
  nb:             { short: 'Notified body', blurb: 'You carry out third-party conformity assessments.', group: 'Oversee' },
  authority:      { short: 'Authority or CSIRT', blurb: 'You enforce the CRA or handle vulnerability notifications.', group: 'Oversee' },
}

// Roles that the regulation can fine, and at which tier (Art 64). null = not fineable.
export const ROLE_TIER = { manufacturer: 0, component: 0, modifier: 0, importer: 1, distributor: 1, representative: 1, nb: 1, steward: null, oss: null, user: null, authority: 'enforcer' }

// Key dates per role (keys into MS / MORE in content.js by date).
export const ROLE_DATES = {
  manufacturer:   ['2026-09-11','2027-12-11','2025-12-11','2028-06-11'],
  component:      ['2026-09-11','2027-12-11','2025-12-11'],
  modifier:       ['2026-09-11','2027-12-11'],
  importer:       ['2027-12-11'],
  distributor:    ['2027-12-11'],
  representative: ['2026-09-11','2027-12-11'],
  steward:        ['2026-09-11','2027-12-11'],
  oss:            ['2026-09-11','2027-12-11'],
  user:           ['2027-12-11'],
  nb:             ['2026-06-11','2026-12-11','2027-12-11','2028-06-11'],
  authority:      ['2026-06-11','2026-09-11','2027-12-11','2028-09-11','2030-12-11'],
}

// Role finder questions. Each answer leads to another question id or to a role.
export const FINDER = {
  start: { q: 'Do you place a product with digital elements on the market under your own name or trademark?', h: 'Paid, monetised or free of charge (Art 3(13)).', yes: 'comp', no: 'mod' },
  comp:  { q: 'Is it mainly a component that other manufacturers integrate, such as a library, SDK, module or chip?', yes: '=component', no: '=manufacturer' },
  mod:   { q: 'Do you make substantial modifications to products already on the market and then make them available?', h: 'A change that affects Annex I compliance or the intended purpose (Art 3(30)).', yes: '=modifier', no: 'supply' },
  supply:{ q: 'Do you supply other companies\' products on the EU market in the course of business?', yes: 'import', no: 'rep' },
  import:{ q: 'Are you established in the EU and the first to place on the EU market a product bearing the brand of a company established outside the EU?', yes: '=importer', no: '=distributor' },
  rep:   { q: 'Do you hold a written mandate to act in the EU on behalf of a manufacturer?', yes: '=representative', no: 'foss' },
  foss:  { q: 'Do you develop or contribute to free and open-source software?', yes: 'steward', no: 'nb' },
  steward:{ q: 'Is your organisation a legal person that systematically supports specific open-source projects intended for commercial use and ensures their viability?', h: 'For example certain foundations, or companies publishing open source in a business context (recital 19).', yes: '=steward', no: '=oss' },
  nb:    { q: 'Are you a conformity assessment body that is, or wants to be, notified under the CRA?', yes: '=nb', no: 'auth' },
  auth:  { q: 'Are you a market surveillance authority, CSIRT or other public body applying the CRA?', yes: '=authority', no: '=user' },
}

// Pre-sale verification (Art 19(2), 20(2)). r = roles it applies to.
export const VERIFY = [
  { t: 'CE marking is present', d: 'Visible, legible and indelible on the product, or on packaging and the declaration where not possible. For software: on the declaration or a directly accessible page of the product website.', ref: '19(2)(c), 20(2)(a), 30', r: ['importer','distributor'] },
  { t: 'The manufacturer carried out the right conformity assessment', d: 'Self-assessment is enough only for default products and, with full use of harmonised standards, Class I products. Class II and critical products need a notified body or EU certificate. Ask for the declaration and, where relevant, the notified body certificate.', ref: '19(2)(a), 32', r: ['importer'] },
  { t: 'Technical documentation exists and can reach authorities', d: 'You do not need a copy, but you must be able to make it available on request for 10 years or the support period.', ref: '19(2)(b), 19(6)', r: ['importer'] },
  { t: 'The EU declaration of conformity accompanies the product', d: 'Full declaration (Annex V) or simplified declaration (Annex VI) with the exact internet address of the full one.', ref: '19(2)(c), 13(20), 20(2)(b)', r: ['importer','distributor'] },
  { t: 'User information and instructions are included', d: 'Annex II content in a language users and authorities in your market easily understand, on paper or electronically.', ref: '19(2)(c), 13(18), 20(2)(b)', r: ['importer','distributor'] },
  { t: 'The product is identifiable', d: 'Type, batch or serial number on the product, or on its packaging or accompanying document.', ref: '13(15)', r: ['importer','distributor'] },
  { t: 'Manufacturer contact details are shown', d: 'Name or trademark, postal address and email or other digital contact, and website where applicable.', ref: '13(16)', r: ['importer','distributor'] },
  { t: 'The end of the support period is clear at purchase', d: 'At least month and year, easily accessible at the time of purchase, and on the product or packaging where applicable.', ref: '13(19)', r: ['importer','distributor'] },
  { t: 'Importer contact details are on the product', d: 'Importers add their own name, address and contact on the product, packaging or accompanying document. Distributors check they are there.', ref: '19(4), 20(2)(b)', r: ['importer','distributor'] },
  { t: 'You can prove these checks', d: 'Keep the documents that show the requirements were fulfilled.', ref: '19(2)', r: ['importer'] },
  { t: 'You received all necessary documents', d: 'From the manufacturer and the importer.', ref: '20(2)(b)', r: ['distributor'] },
]

// Decision guide for importers and distributors (Art 19, 20, 21, 23).
export const ESCALATE = [
  { s: 'Before sale, you think the product or the manufacturer\'s processes do not conform', a: ['Do not place it on the market (importer) or make it available (distributor) until it conforms.','If it presents a significant cybersecurity risk, inform the manufacturer and the market surveillance authorities.'], ref: '19(3), 20(3)', r: ['importer','distributor'] },
  { s: 'You suspect a significant risk from non-technical factors', a: ['Inform the market surveillance authorities, which then consider the risk with the NIS2 authorities.'], ref: '19(3), 54(2)', r: ['importer'] },
  { s: 'After sale, you learn the product does not conform', a: ['Make sure corrective measures are taken: bring into conformity, withdraw or recall.'], ref: '19(5), 20(4)', r: ['importer','distributor'] },
  { s: 'You learn of a vulnerability in the product', a: ['Inform the manufacturer without undue delay.','If it presents a significant cybersecurity risk, immediately inform the market surveillance authorities of every Member State where you made it available, with details of the non-compliance and corrective measures.'], ref: '19(5), 20(4)', r: ['importer','distributor'] },
  { s: 'The manufacturer has ceased operations and cannot comply', a: ['Inform the market surveillance authorities.','Inform users of the products, by any means available and as far as possible.'], ref: '19(8), 20(6)', r: ['importer','distributor'] },
  { s: 'A market surveillance authority sends a reasoned request', a: ['Provide all information and documentation needed to show conformity, in a language it understands.','Cooperate on measures to eliminate the risks.','Name who supplied you and whom you supplied; keep these records for 10 years.'], ref: '19(7), 20(5), 23', r: ['importer','distributor'] },
  { s: 'You sell it under your own brand or substantially modify it', a: ['You become the manufacturer and take on all of Articles 13 and 14, including Annex I and vulnerability reporting. Switch to the Manufacturer view.'], ref: '21', r: ['importer','distributor'] },
]

// Authorised representative mandate (Art 18, Annex VIII).
export const MANDATE = {
  must: [
    ['Keep the declaration of conformity and technical documentation available to authorities', 'For 10 years after placing on the market, or the support period if longer.', '18(3)(a)'],
    ['Provide information on reasoned request', 'All information and documentation needed to demonstrate conformity.', '18(3)(b)'],
    ['Cooperate with market surveillance authorities', 'On any action to eliminate risks posed by products covered by the mandate.', '18(3)(c)'],
    ['Show the mandate', 'Give a copy to market surveillance authorities on request.', '18(3)'],
  ],
  may: [
    ['Issue the declaration of conformity and affix the CE marking', 'Under module A, C or H, on the manufacturer\'s behalf and responsibility, if the mandate says so.', 'Annex VIII'],
    ['Lodge an EU-type examination application', 'And keep the certificate and documentation, if the mandate says so.', 'Annex VIII Part II 11'],
    ['Handle quality system applications and changes', 'Under module H, if the mandate says so.', 'Annex VIII Part IV 8'],
  ],
  cannot: [
    'Designing, developing and producing to Annex I Part I (Art 13(1))',
    'The cybersecurity risk assessment (Art 13(2)–(4))',
    'Due diligence on components and upstream vulnerability reporting (Art 13(5)–(6))',
    'Documenting cybersecurity aspects (Art 13(7))',
    'Setting the support period and handling vulnerabilities (Art 13(8))',
    'Keeping security updates available and version policy (Art 13(9)–(11))',
    'Drawing up the technical documentation (Art 13(12), first subparagraph)',
    'Keeping series production in conformity (Art 13(14))',
  ],
}

// Open-source steward policy builder (Art 24, recital 19).
export const POLICY = [
  ['Secure development', 'Practices that foster the development of a secure product by the project\'s developers.', '24(1)'],
  ['Vulnerability intake', 'How vulnerabilities are reported to the project and acknowledged.', '24(1)'],
  ['Documenting vulnerabilities', 'How reported vulnerabilities are recorded and tracked.', '24(1)'],
  ['Addressing and remediating', 'How fixes are developed, reviewed and released.', '24(1)'],
  ['Sharing information in the community', 'How information about discovered vulnerabilities is shared with the open-source community.', '24(1)'],
  ['Encouraging voluntary reporting', 'How developers are encouraged to notify vulnerabilities, threats, incidents and near misses to a CSIRT or ENISA.', '24(1), 15'],
  ['Reporting actively exploited vulnerabilities', 'Who notifies, and how, when the steward is involved in development (24-hour early warning, 72-hour notification, final report).', '24(3), 14(1)'],
  ['Protecting development infrastructure', 'How severe incidents affecting repositories, build systems or hosting you provide are detected, notified and communicated to users.', '24(3), 14(3), 14(8)'],
  ['Working with authorities', 'Who cooperates with market surveillance authorities and supplies the policy on reasoned request.', '24(2)'],
  ['Verifiable documentation', 'Keep the policy written down in a way that can be verified.', '24(1)'],
]

// Commercial activity test for open-source developers (recitals 15–20).
export const OSSTEST = {
  commercial: [
    'You charge a price for the software',
    'You charge for technical support beyond recovering actual costs',
    'You intend to monetise it, for example through a platform on which you monetise other services',
    'You require personal data processing as a condition of use, for reasons other than security, compatibility or interoperability',
    'You accept donations that exceed the costs of designing, developing and providing the software',
  ],
  not: [
    'You publish it without monetising it',
    'You make regular releases',
    'Companies contribute code or give financial support to the project',
    'You accept donations without intending to make a profit',
    'You are a not-for-profit organisation that uses all earnings after costs for not-for-profit objectives',
    'You contribute code to a project that is not under your responsibility',
    'You only host it on a repository, package manager or collaboration platform',
  ],
}

// Buyers and users (Art 5, 6, 13, Annex I, Annex II, 52(11), 15, 65).
export const BUYER = {
  check: [
    ['CE marking', 'On the product, packaging or, for software, the declaration or product website.', '30'],
    ['Support end date', 'At least month and year must be clear at the time of purchase. Choose a date that covers how long you plan to use it.', '13(19)'],
    ['Security contact', 'A single point of contact for reporting vulnerabilities, reachable by a means you choose, not only a chatbot.', '13(17)'],
    ['Instructions for secure use', 'Secure setup, how updates install, how to turn off automatic updates, how to delete your data at the end.', 'Annex II 8'],
    ['Declaration of conformity', 'Supplied with the product, or as a simplified declaration with a link to the full text.', '13(20)'],
  ],
  rights: [
    ['Secure defaults', 'The product ships in a secure configuration and can be reset to it.', 'Annex I 2(b)'],
    ['Free security updates', 'Without delay and free of charge, with advice on what to do. Tailor-made business products may agree otherwise.', 'Annex I Part II 8'],
    ['Automatic updates you control', 'On by default where applicable, with a clear opt-out and the option to postpone.', 'Annex I 2(c)'],
    ['Security updates without forced feature updates', 'Delivered separately where technically feasible.', 'Annex I Part II 2'],
    ['Your data, deleted for good', 'Securely and easily remove all data and settings.', 'Annex I 2(m)'],
    ['Warnings about exploited vulnerabilities and incidents', 'The manufacturer informs affected users and what they can do; the CSIRT may inform you if the manufacturer does not.', '14(8)'],
    ['End-of-support notice', 'Where technically feasible, the product tells you when support ends.', '13(19)'],
    ['Updates kept available', 'Each security update stays available for at least 10 years or the support period.', '13(9)'],
  ],
  yours: [
    ['Install security updates', 'Conformity assumes the product is properly installed, maintained, used as intended and updated.', '6(a)'],
    ['Do not rely on unsupported versions', 'Archived old versions carry risks the manufacturer must explain.', '13(11)'],
  ],
  procure: [
    ['Make CRA compliance a selection criterion', 'Public buyers must take Annex I compliance, including the ability to handle vulnerabilities, into account.', '5(2)'],
    ['Match the support period to your planned use', 'Ask for the support end date and the reasons behind it; it should reflect expected time in use, at least five years in most cases.', '13(8), 13(19)'],
    ['Ask about vulnerability handling', 'Coordinated disclosure policy, single point of contact, advisory publication and update cadence.', 'Annex I Part II'],
    ['Ask whether an SBOM is available', 'Manufacturers must keep one but need not publish it; Annex II says where to find it if they choose to share it.', 'Annex II 9, recital 77'],
    ['Check the conformity route for critical kit', 'Class II and critical products must have third-party assessment or EU certification.', '32(3)–(4)'],
    ['Add stricter requirements where you need them', 'Any buyer may demand more than the CRA for its own procurement or use; NIS2 entities may face national rules requiring this.', '5(1), recital 13'],
    ['Agree terms for tailor-made products in writing', 'Secure-default and free-update requirements can only be varied by explicit agreement for tailor-made business products.', 'Annex I 2(b), Part II 8, recital 64'],
  ],
  speak: [
    ['Complain to the market surveillance authority', 'Authorities must tell consumers where to submit complaints about possible non-compliance.', '52(11)'],
    ['Report a vulnerability, threat, incident or near miss', 'Anyone may notify a CSIRT designated as coordinator or ENISA voluntarily. It adds no obligations for you, and your information is kept confidential.', '15, 17(4)'],
    ['Report to the manufacturer', 'Use the single point of contact or the vulnerability reporting address in the instructions.', '13(17), Annex II 2'],
    ['Collective action', 'Consumer organisations can bring representative actions for infringements harming consumers\' collective interests, from 11 December 2027.', '65, recital 124'],
    ['Researchers', 'Member States are encouraged to protect good-faith security researchers from criminal and civil liability.', 'recital 75'],
  ],
}

// Modification check (Art 3(30), 21, 22, recitals 38–42).
export const MODCHECK = [
  { id: 'sec', q: 'Is the change only a security update that lowers risk without changing the intended purpose?', h: 'Including minor source changes, or changing functions or performance solely to reduce risk (recital 39).', yes: 'not', no: 'minor' },
  { id: 'minor', q: 'Is it a minor functionality update, such as visual changes, new pictograms or languages?', yes: 'not', no: 'repair' },
  { id: 'repair', q: 'Is it repair, maintenance or refurbishment that keeps the intended purpose and functions and does not change the risk level?', yes: 'not', no: 'purpose' },
  { id: 'purpose', q: 'Does the change modify the intended purpose the product was assessed for?', yes: 'sub', no: 'risk' },
  { id: 'risk', q: 'Could it affect compliance with Annex I Part I, for example by adding features, inputs or interfaces that increase risk, in a way the original risk assessment did not foresee?', h: 'Adding a new input element that needs input validation is the regulation\'s own example (recital 39).', yes: 'sub', no: 'not' },
]

// Notified body procedures (Annex VIII Parts II and IV, Arts 39–49).
export const ASSESS = {
  b: [
    ['Application', 'The manufacturer applies to one notified body of its choice with its details, a declaration that no other body has the application, the technical documentation with risk analysis, and supporting evidence including test results.', 'Annex VIII Part II 3'],
    ['Examine documentation and evidence', 'Assess the adequacy of the technical design and development against Part I, and of vulnerability handling processes against Part II.', 'Annex VIII Part II 4.1'],
    ['Verify specimens', 'Check specimens of critical parts were made according to the documentation; identify which elements follow standards and which do not.', 'Annex VIII Part II 4.2'],
    ['Test', 'Where standards were applied, check they were applied correctly; where not, check the manufacturer\'s own solutions meet Annex I.', 'Annex VIII Part II 4.3–4.4'],
    ['Evaluation report', 'Record activities and outcomes; release content only with the manufacturer\'s agreement.', 'Annex VIII Part II 5'],
    ['Certificate or refusal', 'Issue an EU-type examination certificate with identification data and validity conditions, or refuse with detailed reasons.', 'Annex VIII Part II 6'],
    ['Track the state of the art', 'Determine whether changes in the state of the art need further investigation; approve modifications as additions to the certificate.', 'Annex VIII Part II 7'],
    ['Periodic audits of vulnerability handling', 'Make sure Part II processes are implemented adequately.', 'Annex VIII Part II 8'],
  ],
  h: [
    ['Application', 'Manufacturer details, technical documentation for one model of each product category, quality system documentation, and a declaration of no parallel application.', 'Annex VIII Part IV 3.1'],
    ['Assess the quality system', 'Quality objectives and responsibilities; design and development specifications for Part I; procedural specifications for Part II; design control and verification; production and QA techniques; tests before, during and after production; quality records; monitoring.', 'Annex VIII Part IV 3.2–3.3'],
    ['Audit team and site visit', 'At least one member experienced in the product field and technology; visit the manufacturer\'s premises where they exist; review the technical documentation.', 'Annex VIII Part IV 3.3'],
    ['Decide and notify', 'Give the audit conclusions and a reasoned decision.', 'Annex VIII Part IV 3.3'],
    ['Evaluate changes', 'Decide whether a changed quality system still complies or needs reassessment.', 'Annex VIII Part IV 3.5'],
    ['Surveillance', 'Access to design, development, production, inspection, testing and storage sites; periodic audits with audit reports.', 'Annex VIII Part IV 4'],
  ],
  duties: [
    ['Assess proportionately', 'Take account of size, sector, structure, complexity, risk level and production volume, while keeping the required rigour.', '47(2)–(3)'],
    ['Act on non-compliance', 'Require corrective measures and do not certify; suspend or withdraw certificates when compliance lapses.', '47(4)–(6)'],
    ['Inform your notifying authority', 'Refusals, restrictions, suspensions, withdrawals, scope changes and authority requests.', '49(1)'],
    ['Inform other notified bodies', 'About negative results and, on request, positive ones.', '49(2)'],
    ['Subcontract carefully', 'Only with the manufacturer\'s agreement, to bodies meeting Art 39, staying fully responsible.', '41'],
    ['Keep fees fair for SMEs', 'Reduce fees proportionately for micro, small and medium enterprises.', '32(6), 39(12)'],
  ],
}

// Enforcement procedures (Chapter V).
export const ENFORCE = [
  { t: 'Evaluate products presenting a significant cybersecurity risk', d: 'With the CSIRT where appropriate, evaluate compliance with all requirements, including vulnerability handling. Require correction, withdrawal or recall within a period matching the risk, and inform the notified body.', ref: '54(1)' },
  { t: 'Consider non-technical risk factors', d: 'Including those from EU coordinated supply-chain risk assessments; inform and cooperate with NIS2 competent authorities.', ref: '54(2)' },
  { t: 'Escalate cross-border non-compliance', d: 'Inform the Commission and other Member States; if the operator does not act, take provisional measures to prohibit, restrict, withdraw or recall, and notify them with full details.', ref: '54(3)–(6)' },
  { t: 'Union safeguard procedure', d: 'A measure not objected to within three months is deemed justified. If objected to, the Commission decides within nine months; justified measures apply in all Member States.', ref: '54(8), 55' },
  { t: 'Commission intervention at Union level', d: 'In exceptional circumstances where national measures are ineffective, the Commission evaluates, with ENISA if needed, and may adopt Union-level corrective or restrictive measures.', ref: '56' },
  { t: 'Compliant products that still present risks', d: 'Require measures where a compliant product poses a significant cybersecurity risk plus a risk to health and safety, fundamental rights, essential entities\' services, or other public interests.', ref: '57' },
  { t: 'Formal non-compliance', d: 'Missing or wrongly affixed CE marking, missing or incorrect declaration, missing notified body number, unavailable or incomplete technical documentation. If it persists, restrict, prohibit, withdraw or recall.', ref: '58' },
  { t: 'Access to data and documentation', d: 'On reasoned request, access data needed to assess design, development, production and vulnerability handling, including internal documentation.', ref: '53' },
  { t: 'Joint activities and sweeps', d: 'Joint activities with other authorities; simultaneous coordinated sweeps, including purchases under a cover identity, usually coordinated by the Commission.', ref: '59, 60' },
  { t: 'Monitor support periods', d: 'Check how manufacturers apply the criteria; ADCO publishes statistics and indicative support periods and may recommend focus areas.', ref: '52(16)' },
  { t: 'Supervise open-source stewards', d: 'Require corrective action where a steward does not comply with Art 24; no fines apply to stewards.', ref: '52(3), 64(10)(b)' },
  { t: 'Cooperate', d: 'With CSIRTs and ENISA on reporting obligations, certification authorities, other market surveillance authorities, data protection authorities, and AI Act authorities for high-risk AI products.', ref: '52(4)–(7), 52(14)' },
  { t: 'Inform consumers', d: 'Where to complain, and how to report vulnerabilities, incidents and cyber threats.', ref: '52(11)' },
  { t: 'Report annually', d: 'Report market surveillance outcomes to the Commission each year, and competition-relevant findings without delay.', ref: '52(13)' },
  { t: 'Respect confidentiality', d: 'Protect trade secrets and source code; do not disclose information shared in confidence by another authority without its agreement.', ref: '63' },
]

// CSIRT notification handling (Arts 14–17).
export const CSIRT = [
  { t: 'Receive notifications through the single reporting platform', d: 'Manufacturers notify the CSIRT of their main establishment through its electronic end-point; ENISA has simultaneous access.', ref: '14(7), 16(1)' },
  { t: 'Disseminate without delay', d: 'Pass the notification to the CSIRTs of every Member State where the manufacturer says the product is available.', ref: '16(2)' },
  { t: 'Delay only on justified cybersecurity grounds', d: 'In exceptional circumstances, for example on the manufacturer\'s request or during coordinated disclosure, and only as long as strictly necessary. Inform ENISA immediately with the justification and the planned dissemination date.', ref: '16(2), 16(6)' },
  { t: 'Particularly exceptional circumstances', d: 'If the manufacturer flags exploitation in your Member State only, national security interests, or imminent high risk from dissemination, ENISA initially receives only summary information until the grounds cease.', ref: '16(2)' },
  { t: 'Inform market surveillance authorities', d: 'Provide the notified information they need for their tasks.', ref: '16(3)' },
  { t: 'Ask for intermediate reports', d: 'Request status updates on an exploited vulnerability or severe incident where necessary.', ref: '14(6)' },
  { t: 'Inform users if the manufacturer does not', d: 'When proportionate and necessary to prevent or mitigate impact.', ref: '14(8)' },
  { t: 'Inform the public', d: 'After consulting the manufacturer, inform the public about a severe incident, or require the manufacturer to, where awareness is necessary or in the public interest.', ref: '17(2)' },
  { t: 'Handle voluntary notifications', d: 'Process them under the same procedure; mandatory ones may be prioritised. Inform the manufacturer of third-party reports of exploited vulnerabilities or severe incidents. Keep notifiers\' information confidential.', ref: '15' },
  { t: 'Offer helpdesk support', d: 'Support manufacturers with their reporting obligations, especially micro, small and medium enterprises.', ref: '17(6)' },
]
