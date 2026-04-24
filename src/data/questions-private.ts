import type { Question } from '@/types/assessment'

export const privateQuestions: Question[] = [
  // FINANCIAL — testing private sector knowledge of public sector finance
  {
    id: 'prv_fin_1',
    category: 'financial',
    text: "Your public sector partner says they can't use their revenue budget to fund site preparation works. Why is this?",
    options: [
      { value: 1, text: "They haven't allocated enough money in their annual budget" },
      { value: 2, text: "Revenue and capital budgets are managed separately, and physical works must come from capital funding" },
      { value: 3, text: "Local authorities are legally required to separate revenue funding (day-to-day costs) from capital funding (physical assets); using revenue for capital works is unlawful" },
      { value: 4, text: "The revenue/capital distinction is a statutory accounting requirement; misclassification creates legal liability for the Section 151 officer; capital receipts, HRA balances, and grants each have specific permitted uses — understanding this prevents your partner being unable to deliver agreed obligations" },
    ],
  },
  {
    id: 'prv_fin_2',
    category: 'financial',
    text: "The council's Section 151 officer has raised a formal objection to the proposed land deal. How serious is this?",
    options: [
      { value: 1, text: "It is one officer's opinion — the council can still proceed" },
      { value: 2, text: "It is significant but can be overridden by Cabinet" },
      { value: 3, text: "A Section 151 officer objection is a formal statutory act — it creates a governance trigger that cannot simply be ignored and may require a full council resolution to proceed" },
      { value: 4, text: "The Section 151 officer is the statutory Chief Finance Officer with a personal legal duty to ensure financial probity; a formal objection suspends normal decision-making and requires the full council to explicitly vote to proceed, with all risks on record — treat it as a hard stop, not an opinion" },
    ],
  },
  {
    id: 'prv_fin_3',
    category: 'financial',
    text: "Your public sector partner mentions they are relying on a 'capital receipt' to fund their contribution to the JV. What does this mean and what risk does it carry?",
    options: [
      { value: 1, text: "Money they will receive from central government" },
      { value: 2, text: "Proceeds from the disposal of a public asset, which they plan to use for the JV" },
      { value: 3, text: "A capital receipt is proceeds from asset disposal; the risk is that timing depends on a separate transaction completing, creating programme dependency" },
      { value: 4, text: "Capital receipts from asset disposals are subject to best consideration duty, planning requirements, and procurement constraints; the timing is inherently uncertain; if the disposal slips, your partner's funding contribution may not be available when your programme requires it — programme the receipt realistically and agree contingency arrangements" },
    ],
  },
  {
    id: 'prv_fin_4',
    category: 'financial',
    text: "Homes England is offering grant funding for your joint project. What does it mean for the programme and governance?",
    options: [
      { value: 1, text: "Free money — it reduces the funding gap and makes the scheme more viable" },
      { value: 2, text: "Grant funding that will need to be spent by a deadline and may come with reporting obligations" },
      { value: 3, text: "Homes England grant comes with output obligations, programme milestones, and clawback provisions if conditions are not met — it is not free money" },
      { value: 4, text: "Homes England grant funding creates a contractual relationship with HM Government; outputs and timelines are legally binding; clawback provisions can be triggered by programme slippage or changes to tenure mix; due diligence on grant conditions before accepting them is as important as due diligence on any other contract" },
    ],
  },
  {
    id: 'prv_fin_5',
    category: 'financial',
    text: "The council wants to use 'prudential borrowing' to co-invest in the scheme. What does this mean?",
    options: [
      { value: 1, text: "They are borrowing money from the government at low interest rates" },
      { value: 2, text: "They are allowed to borrow for capital investment if they can demonstrate the borrowing is affordable and prudent" },
      { value: 3, text: "Under the Prudential Code, councils can borrow for capital investment without government approval provided the Section 151 officer certifies affordability — but the debt sits on the council's balance sheet" },
      { value: 4, text: "Prudential borrowing gives councils significant investment flexibility, but the PWLB rate, interest cover, and long-term balance sheet impact require careful assessment; if the JV underperforms, the council still carries the debt — understand how the investment return profiles against the borrowing cost and what happens if the project delays" },
    ],
  },
  {
    id: 'prv_fin_6',
    category: 'financial',
    text: "The council's finance team refers to their 'Medium Term Financial Strategy'. Why does this matter to your programme?",
    options: [
      { value: 1, text: "It is an internal planning document that shouldn't affect the JV" },
      { value: 2, text: "It shows how much money the council has available and when" },
      { value: 3, text: "The MTFS is the council's 3-5 year financial plan; commitments to the JV must fit within it, and any change to the MTFS can reduce resources available to the partnership" },
      { value: 4, text: "The MTFS governs all medium-term spending commitments; local government financial pressures mean MTFS projections shift significantly between years; if your programme runs across multiple MTFS cycles, there is real risk that the council's financial position changes materially — build contingencies and understand the dependency" },
    ],
  },
  // GOVERNANCE — testing private sector knowledge of public sector governance
  {
    id: 'prv_gov_1',
    category: 'governance',
    text: "The council's Cabinet has approved the joint venture in principle, but the decision has been 'called in' by the scrutiny committee. What happens next?",
    options: [
      { value: 1, text: "The decision is cancelled and the council must start again" },
      { value: 2, text: "The scrutiny committee will review the decision and can delay or block it" },
      { value: 3, text: "Scrutiny call-in suspends the Cabinet decision pending a scrutiny review; the committee can recommend the decision be reconsidered, but cannot veto it" },
      { value: 4, text: "Call-in is a constitutional right of elected backbench councillors; scrutiny can review and refer back to Cabinet, delay the decision, or (in extremis) refer to Full Council; the practical effect is a programme delay of weeks to months; build call-in risk into your programme and ensure the decision is legally sound before it goes to Cabinet" },
    ],
  },
  {
    id: 'prv_gov_2',
    category: 'governance',
    text: "Your legal team flags that the council's proposed land disposal may not satisfy the 'best consideration' duty. What is this and why does it matter?",
    options: [
      { value: 1, text: "A requirement to get the best possible price for the land" },
      { value: 2, text: "The statutory duty under s.123 LGA 1972 to obtain the best consideration reasonably obtainable when disposing of land" },
      { value: 3, text: "Best consideration duty requires councils to demonstrate the disposal delivers maximum value — which can include non-financial community benefits, but must be capable of being evidenced" },
      { value: 4, text: "A below-market land disposal is not automatically unlawful, but must be justified against the best consideration test; failure to obtain proper valuations, consider alternatives, or document the decision creates judicial review risk; a successful challenge could void the land transaction and collapse the project" },
    ],
  },
  {
    id: 'prv_gov_3',
    category: 'governance',
    text: "The procurement of your firm as development partner must comply with the Procurement Act 2023. What does this mean for your engagement with the council before formal appointment?",
    options: [
      { value: 1, text: "You must not have any discussions with the council before the tender is issued" },
      { value: 2, text: "Pre-market engagement is permitted, but care is needed to ensure it does not distort the competition" },
      { value: 3, text: "The Procurement Act permits market engagement, but any conversations with the contracting authority before formal process must be disclosed; undisclosed engagement can disqualify a bidder" },
      { value: 4, text: "Preliminary market engagement is encouraged under the Act, but must be structured carefully; information provided to one bidder should be available to all; where a market participant has helped shape the requirement, managing conflicts requires either exclusion or full disclosure; legal advice before any substantive pre-tender discussion is essential" },
    ],
  },
  {
    id: 'prv_gov_4',
    category: 'governance',
    text: "Your council partner tells you they need to take a decision to Full Council rather than Cabinet. What does this tell you about the nature of the decision?",
    options: [
      { value: 1, text: "The Cabinet disagreed internally and has passed it upwards" },
      { value: 2, text: "The decision is significant enough to require democratic approval by all elected councillors" },
      { value: 3, text: "Full Council decisions are required for certain reserved matters — typically major asset disposals, significant borrowing, or constitutional changes — and carry more political weight than Cabinet" },
      { value: 4, text: "Full Council decisions signal that the matter is constitutionally significant or politically contested; they require notice, agenda publication, and open debate; programme implications are significant (typically weeks of additional lead time); any subsequent change to the decision requires another Full Council resolution" },
    ],
  },
  {
    id: 'prv_gov_5',
    category: 'governance',
    text: "The council's legal officer says the proposed deal structure may be 'ultra vires'. What does this mean?",
    options: [
      { value: 1, text: "The council thinks the deal is too expensive" },
      { value: 2, text: "The deal falls outside the council's legal powers and cannot proceed as structured" },
      { value: 3, text: "Ultra vires means the council lacks the legal authority to enter into the arrangement; any decision made ultra vires is void" },
      { value: 4, text: "Public bodies can only act within their legal powers; ultra vires actions are void from the outset — not merely voidable; this is not a negotiating position but a legal constraint; restructuring the deal to fall within the council's general power of competence (Localism Act 2011) or a specific statutory power is essential before proceeding" },
    ],
  },
  {
    id: 'prv_gov_6',
    category: 'governance',
    text: "A third party is threatening judicial review of the planning permission for your joint project. What is the realistic risk?",
    options: [
      { value: 1, text: "It is unlikely to succeed — judicial review is very difficult" },
      { value: 2, text: "It could delay the programme, even if the underlying decision is sound" },
      { value: 3, text: "A judicial review claim can suspend the planning permission pending determination; even unsuccessful claims typically add 6-18 months to the programme" },
      { value: 4, text: "Judicial review of planning decisions can be brought on procedural as well as substantive grounds; a claimant does not need to win — the prospect of a claim is often enough to cause lenders to pause drawdown, insurers to exclude cover, and forward funders to invoke conditions; factor JR risk into your programme, finance documents, and insurance structure from the outset" },
    ],
  },
  // RISK — testing private sector knowledge of public sector risk landscape
  {
    id: 'prv_risk_1',
    category: 'risk',
    text: "The council has a local election six months before your anticipated planning submission. How should this affect your risk register?",
    options: [
      { value: 1, text: "Elections don't affect planning decisions — planning officers are impartial" },
      { value: 2, text: "There is some risk the new administration may have different priorities" },
      { value: 3, text: "An election creates real risk of political change; a new administration may not honour commitments made by the previous one, particularly if the scheme is politically contentious" },
      { value: 4, text: "Political risk in public sector partnerships is structural, not incidental; a change of administration can reset strategic priorities, trigger policy reviews, and create pressure on officers to delay decisions; embedding commitments in formal resolutions, LDAs, and planning obligations — rather than political statements — is the only effective mitigation" },
    ],
  },
  {
    id: 'prv_risk_2',
    category: 'risk',
    text: "Your public sector partner is concerned about 'reputational risk' from the proposed scheme. How should you interpret this?",
    options: [
      { value: 1, text: "They are worried about bad press — manage the media and it will be fine" },
      { value: 2, text: "Reputational concerns are soft risk, less important than legal or financial risk" },
      { value: 3, text: "For a publicly accountable body, reputational risk directly affects political support, officer morale, and future procurement relationships — it is a genuine business risk" },
      { value: 4, text: "Public sector reputational risk has structural consequences: elected members face constituency pressure; officers face scrutiny and media exposure; future procurements and partnerships become harder; a reputationally damaged council is a weakened partner; addressing the underlying substantive concern — not just the communications — is the only effective response" },
    ],
  },
  {
    id: 'prv_risk_3',
    category: 'risk',
    text: "Your lawyer flags a potential 'subsidy control' issue with the proposed land value. What does this mean?",
    options: [
      { value: 1, text: "The council is offering too much money and needs to reduce the contribution" },
      { value: 2, text: "Post-Brexit rules restrict public bodies from giving financial assistance to private enterprises in ways that distort competition" },
      { value: 3, text: "The Subsidy Control Act 2022 requires public bodies to assess whether financial assistance to private enterprises (including below-market land deals) constitutes a prohibited subsidy" },
      { value: 4, text: "A below-market land contribution, grant, or favourable loan from a public body may constitute a subsidy under the 2022 Act; a prohibited subsidy can be challenged by competitors and unwound; the council must conduct a subsidy assessment before granting any financial advantage, and the structure may need to be redesigned to comply — legal review before heads of terms is essential" },
    ],
  },
  {
    id: 'prv_risk_4',
    category: 'risk',
    text: "Your council partner's project is subject to a mandatory Gateway Review. What does a 'Red' rating mean for your programme?",
    options: [
      { value: 1, text: "A recommendation to improve project management — the project can continue" },
      { value: 2, text: "A serious concern that must be addressed before the project proceeds" },
      { value: 3, text: "A Gateway Red rating means the project is in serious doubt; HM Treasury and central government will require remedial action before approving further funding or endorsing continued delivery" },
      { value: 4, text: "A Gateway Red is a formal signal that the project should not proceed in its current form; for public sector capital projects, a Red rating can trigger a Treasury spending review, freeze funding, and require a formal remediation plan before proceeding; your timeline and funding certainty should be treated as materially at risk until the rating improves" },
    ],
  },
  {
    id: 'prv_risk_5',
    category: 'risk',
    text: "The council discovers a historic contamination issue on the site mid-programme. Who bears the risk and how should this be managed?",
    options: [
      { value: 1, text: "The council owns the land, so contamination is their problem" },
      { value: 2, text: "Risk allocation depends on what the JV agreement says" },
      { value: 3, text: "Contamination risk allocation requires clear drafting in the JV agreement; councils have statutory remediation obligations under Part IIA EPA 1990 which cannot be contracted out" },
      { value: 4, text: "Historic contamination on council land creates overlapping legal obligations: the council as owner/polluter has statutory responsibilities; the JV may have relied on environmental surveys that were inadequate; insurance may not cover latent contamination; a clear risk allocation in heads of terms, backed by environmental insurance and remediation bonds, is essential before heads of terms are agreed" },
    ],
  },
  // DELIVERY — testing private sector knowledge of public sector delivery requirements
  {
    id: 'prv_del_1',
    category: 'delivery',
    text: "Your public sector partner says their project requires a mandatory 'Gateway Review' before construction can start. What is this?",
    options: [
      { value: 1, text: "An internal project management review by the council" },
      { value: 2, text: "An independent review of project readiness before a major decision point" },
      { value: 3, text: "An independent assurance review of public sector project readiness at defined stages; mandatory above HM Treasury thresholds; a Red rating requires formal remediation before proceeding" },
      { value: 4, text: "The OGC/IPA Gateway Review process is a structured assurance regime for public sector projects; reviews at each gateway assess deliverability, governance, and value for money; a project cannot proceed through a gateway without a satisfactory rating; failing to programme review time creates programme risk that is entirely avoidable" },
    ],
  },
  {
    id: 'prv_del_2',
    category: 'delivery',
    text: "The council must run a competitive procurement process to appoint its own design team, separate from your appointment. Why does this create a programme risk?",
    options: [
      { value: 1, text: "It doesn't — the council's design team appointment is their problem" },
      { value: 2, text: "Procurement timelines are unpredictable and could delay design coordination" },
      { value: 3, text: "Public procurement of professional services takes 3-9 months; if the council's design team is not appointed in time to coordinate with yours, it creates design programme risk that affects the whole scheme" },
      { value: 4, text: "Public sector procurement obligations mean the council cannot simply appoint who they want; competitive procurement for professional services typically takes 3-9 months and carries risk of challenge if not done correctly; align your programme expectations to their procurement timeline, not yours — and advise early on what they need their team to do so they can specify correctly" },
    ],
  },
  {
    id: 'prv_del_3',
    category: 'delivery',
    text: "The Section 278 agreement with the highway authority is taking much longer than expected. What is a realistic timeline and what does this mean for programme?",
    options: [
      { value: 1, text: "S278 agreements are technical documents — a few weeks to finalise" },
      { value: 2, text: "Several months — they involve multiple teams within the highway authority" },
      { value: 3, text: "S278 agreements routinely take 6-18 months to negotiate and execute; they are on the highway authority's programme, not yours — they cannot be accelerated by commercial pressure" },
      { value: 4, text: "Section 278 agreements require the highway authority to instruct their own design team, undertake safety audits, obtain approval from their legal team, and ensure the works are adoptable; each of these steps has its own queue; starting the process at RIBA Stage 3 rather than Stage 4 is the minimum lead time you should allow; delays to S278 are one of the most common causes of practical completion overrun on UK regeneration schemes" },
    ],
  },
  {
    id: 'prv_del_4',
    category: 'delivery',
    text: "The council's client-side project manager is requesting a weekly written report in a specific format. Is this reasonable?",
    options: [
      { value: 1, text: "No — this is excessive bureaucracy that slows delivery" },
      { value: 2, text: "It is their right as a client, even if it adds cost" },
      { value: 3, text: "Public sector clients have accountability obligations that require regular documented reporting; the format and frequency reflects their governance requirements, not excessive caution" },
      { value: 4, text: "Public sector clients are accountable to elected members, scrutiny committees, and the public; a regular written report is the documentation trail they need for governance purposes; resisting reasonable reporting obligations creates relationship friction and governance risk for your partner — work with the format and use it to flag issues proactively rather than reactively" },
    ],
  },
  {
    id: 'prv_del_5',
    category: 'delivery',
    text: "At practical completion, the council has obligations to occupy and operate the affordable housing units. What delivery risks does this create for your programme?",
    options: [
      { value: 1, text: "None — occupation and operation are post-completion and not your concern" },
      { value: 2, text: "If they cannot occupy, you may face retention or S106 compliance issues" },
      { value: 3, text: "Council occupation obligations depend on nominations agreements, management arrangements, and sometimes regulatory approval from the Regulator of Social Housing — delays in any of these can hold up handover" },
      { value: 4, text: "Local authority occupation of social housing requires management arrangements, nominations processes, asset management systems, and sometimes RSH registration; none of these are instant — if you programme practical completion before the council is ready to receive the units, you face a handover dispute; build the council's occupation readiness into your programme milestone planning and confirm it formally at each RIBA stage gate" },
    ],
  },
  // COMMUNITY — testing private sector knowledge of public sector community obligations
  {
    id: 'prv_com_1',
    category: 'community',
    text: "The council wants to include 'social value' requirements in the tender for the main contractor. What does compliance look like in practice?",
    options: [
      { value: 1, text: "A commitment to employ local people and buy local materials" },
      { value: 2, text: "A scored evaluation criterion requiring quantified commitments across employment, skills, and supply chain" },
      { value: 3, text: "Social value under the Public Services (Social Value) Act 2012 requires the contracting authority to consider economic, social, and environmental wellbeing; bidders must provide measurable, reportable commitments" },
      { value: 4, text: "Social value evaluation typically uses TOMS or a bespoke framework; commitments are scored (often 10-20% of evaluation) and legally binding on appointment; your contractor must understand what they are committing to, how it will be monitored, and what happens if they underdeliver — embed social value obligations in your contract with the contractor, not just in the tender" },
    ],
  },
  {
    id: 'prv_com_2',
    category: 'community',
    text: "The local planning authority has referred the scheme to a Design Review Panel. What should you expect?",
    options: [
      { value: 1, text: "A formality — the panel rarely blocks schemes" },
      { value: 2, text: "An independent panel that will assess the design quality and provide recommendations" },
      { value: 3, text: "Design Review Panels provide independent expert critique; their recommendations are material considerations in the planning decision and can require significant redesign" },
      { value: 4, text: "Design Review Panel engagement is increasingly standard on major schemes; panels are independent and can be critical; their recommendations carry significant weight with planning officers and members; engaging with the panel early in the design process (at RIBA Stage 2) and incorporating their feedback proactively is less costly and less politically damaging than receiving critical feedback at planning committee" },
    ],
  },
  {
    id: 'prv_com_3',
    category: 'community',
    text: "What is the difference between a Section 106 obligation and a CIL payment?",
    options: [
      { value: 1, text: "Section 106 is negotiated; CIL is standard — they both fund infrastructure" },
      { value: 2, text: "S106 obligations are site-specific and negotiated; CIL is a non-negotiable per-square-metre charge on new development" },
      { value: 3, text: "S106 agreements secure site-specific obligations — affordable housing, public realm, highways works; CIL is a fixed tariff applied across the borough and cannot be used for the same purposes as S106" },
      { value: 4, text: "Since the 2019 CIL Regulations, pooling of S106 contributions is restricted to five obligations per infrastructure item; this means you cannot rely on S106 for strategic infrastructure — CIL must fund it; CIL rates vary significantly by zone and use class; both must be modelled in the viability appraisal from the earliest stage" },
    ],
  },
  {
    id: 'prv_com_4',
    category: 'community',
    text: "The council's planning brief requires 'design code compliance' for all residential units. What does this require in practice?",
    options: [
      { value: 1, text: "Following national building regulations standards" },
      { value: 2, text: "Meeting the council's own published design requirements for the area" },
      { value: 3, text: "Design codes are detailed prescriptive documents setting requirements for massing, materiality, public realm, and unit layouts; non-compliance can trigger planning refusal or conditions" },
      { value: 4, text: "Design codes adopted under the National Planning Policy Framework are statutory material considerations; they can prescribe everything from window proportions to bin store locations; compliance must be evidenced in the Design and Access Statement; where your design conflicts with the code, you need to either justify a departure or redesign — assuming officer discretion will paper over non-compliance is high-risk" },
    ],
  },
  {
    id: 'prv_com_5',
    category: 'community',
    text: "The council is proposing a Community Land Trust to hold a portion of the affordable housing in perpetuity. What does this mean for your development structure?",
    options: [
      { value: 1, text: "The CLT will own some units permanently — a straightforward land transfer" },
      { value: 2, text: "A CLT holding units in perpetuity removes them from the market permanently and requires a separate legal structure" },
      { value: 3, text: "A CLT permanently removes land from the market; the development must be structured to account for a portion of units that will never be sold at market value and will be managed by a separate entity with its own governance" },
      { value: 4, text: "CLT structures require a separate legal entity with charitable or community benefit objectives, its own board, a community share offer or alternative funding, and a long-term management model; the land must be transferred at nil or nominal value, impacting viability; lenders may require specific security arrangements; the CLT must be legally and operationally established before practical completion — do not underestimate the lead time" },
    ],
  },
  // MINDSET — reused content with prv_ prefix IDs
  {
    id: 'prv_mind_1',
    category: 'mindset',
    text: 'You receive information that would strengthen your negotiating position in a dispute with your partner. Sharing it would resolve the dispute faster and more fairly. What do you do?',
    options: [
      { value: 1, text: 'Use the information — that is what negotiation is for' },
      { value: 2, text: 'Decide based on whether you think your partner would do the same' },
      { value: 3, text: 'Share it, but make clear you are doing so in good faith and expect reciprocity' },
      { value: 4, text: 'Share it without condition — long-term relationship value and project outcomes outweigh short-term negotiating advantage' },
    ],
  },
  {
    id: 'prv_mind_2',
    category: 'mindset',
    text: "Your organisation's priorities have shifted and the project is no longer a top internal priority. What do you do?",
    options: [
      { value: 1, text: 'Continue as normal and hope priorities shift back before it becomes visible' },
      { value: 2, text: 'Wait until your partner raises the issue before discussing it' },
      { value: 3, text: 'Raise it proactively with your partner and be honest about the internal pressure' },
      { value: 4, text: 'Convene a formal partnership review; document the changed circumstances; agree a revised programme and resource commitment; protect the relationship by being transparent before the impact becomes a problem' },
    ],
  },
  {
    id: 'prv_mind_3',
    category: 'mindset',
    text: 'Your partner makes a decision you believe is wrong. What is your approach?',
    options: [
      { value: 1, text: 'Escalate immediately — the decision needs to be reversed' },
      { value: 2, text: 'Accept it and note your objection for the record' },
      { value: 3, text: 'Request a meeting to understand their reasoning before forming a view' },
      { value: 4, text: 'Seek first to understand why they made the decision and what constraints led to it — you may be missing context; disagree constructively with evidence, not assertion; accept their decision if it falls within their legitimate area of expertise' },
    ],
  },
  {
    id: 'prv_mind_4',
    category: 'mindset',
    text: 'Midway through the project, you discover your organisation has been withholding information that would benefit the partnership. What do you do?',
    options: [
      { value: 1, text: 'Continue — it is not your responsibility to manage what your organisation shares' },
      { value: 2, text: 'Raise it internally but do not act unilaterally' },
      { value: 3, text: 'Share the relevant information with your partner and flag the gap that existed' },
      { value: 4, text: 'Share the information immediately; address the internal culture that created the gap; acknowledge the withholding to your partner and commit to a more open information-sharing practice' },
    ],
  },
  {
    id: 'prv_mind_5',
    category: 'mindset',
    text: 'The partnership is under significant pressure and your counterpart is becoming difficult to work with. What is your primary instinct?',
    options: [
      { value: 1, text: "Document everything and protect your organisation's position" },
      { value: 2, text: 'Escalate to senior leadership on both sides' },
      { value: 3, text: 'Request a one-to-one conversation to understand what is driving the difficulty' },
      { value: 4, text: 'Recognise that difficult behaviour is often a symptom of pressure; seek the underlying cause; protect the relationship while addressing the issue; consider whether the partnership governance structure is failing both parties' },
    ],
  },
  // EMPATHY — reused content with prv_ prefix IDs
  {
    id: 'prv_emp_1',
    category: 'empathy',
    text: 'Your partner takes three weeks to respond to a proposal you consider straightforward. What is your instinctive interpretation?',
    options: [
      { value: 1, text: 'They are not taking this partnership seriously' },
      { value: 2, text: 'They are probably busy with other priorities' },
      { value: 3, text: 'Their internal approval process or governance requirements may make a three-week turnaround entirely normal for them' },
      { value: 4, text: 'Before judging the pace, I would seek to understand their decision-making process — what approvals are needed, who must be consulted, what constraints they operate under — so I can plan around it rather than react to it' },
    ],
  },
  {
    id: 'prv_emp_2',
    category: 'empathy',
    text: 'Your partner raises a concern you think is unnecessary. What is your instinctive response?',
    options: [
      { value: 1, text: 'Explain clearly why the concern is unfounded' },
      { value: 2, text: 'Note the concern and move on' },
      { value: 3, text: 'Ask them to explain the basis for the concern before responding' },
      { value: 4, text: 'Assume the concern is legitimate from their perspective until proven otherwise; ask genuine questions to understand what context or obligation is driving it' },
    ],
  },
  {
    id: 'prv_emp_3',
    category: 'empathy',
    text: 'You realise your partner fundamentally misunderstood something about your sector that you assumed was common knowledge. What do you feel?',
    options: [
      { value: 1, text: 'Frustration — this should have been established at the start' },
      { value: 2, text: 'Mild surprise, but it is not a major issue' },
      { value: 3, text: 'Curiosity — I wonder what else they might not understand that I have taken for granted' },
      { value: 4, text: "A prompt to reflect on what I may have assumed and not explained, and to build a shared reference so the same gap does not cause problems later — misunderstandings like this are mutual and normal across sectors" },
    ],
  },
  {
    id: 'prv_emp_4',
    category: 'empathy',
    text: "Your partner describes their sector's constraints as genuinely limiting what they can agree to. Do you believe them?",
    options: [
      { value: 1, text: 'Not entirely — constraints are often used as negotiating positions' },
      { value: 2, text: 'Possibly — some constraints will be real, others may be overstated' },
      { value: 3, text: 'Probably yes — both sectors operate under real constraints that the other often underestimates' },
      { value: 4, text: 'Yes, as the default assumption: governance obligations, fiduciary duties, lender covenants, and procurement rules are real and enforceable; treating them as negotiating positions rather than genuine constraints will damage the relationship and the project' },
    ],
  },
  {
    id: 'prv_emp_5',
    category: 'empathy',
    text: 'How would you describe your emotional response when the partnership hits a genuinely difficult moment?',
    options: [
      { value: 1, text: "I focus on protecting my organisation's interests and documenting the situation" },
      { value: 2, text: 'I feel frustrated but try to stay professional' },
      { value: 3, text: 'I try to stay curious about what is driving the difficulty on both sides' },
      { value: 4, text: 'I recognise that difficult moments are where partnerships are either strengthened or broken; I try to stay curious, assume good faith, and treat the difficulty as a shared problem to solve rather than a conflict to win' },
    ],
  },
  {
    id: 'prv_emp_6',
    category: 'empathy',
    text: "If you had to explain your counterpart's job to a colleague, how confident are you that you could do it accurately?",
    options: [
      { value: 1, text: 'Not very — I know the basics but not the detail' },
      { value: 2, text: 'Reasonably confident on the main points, less so on the specifics' },
      { value: 3, text: 'Confident on the main pressures and obligations, but I would check the details with them' },
      { value: 4, text: 'I would ask them to review my explanation before I shared it — I am aware that I carry assumptions about their world that may be wrong, and accuracy matters more than confidence' },
    ],
  },
]
