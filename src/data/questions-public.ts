import type { Question } from '@/types/assessment'

export const publicQuestions: Question[] = [
  // FINANCIAL
  {
    id: 'pub_fin_1',
    category: 'financial',
    text: 'A developer tells you the scheme is no longer viable at the agreed affordable housing level. What does this most likely mean?',
    options: [
      { value: 1, text: 'They are trying to reduce the affordable housing requirement to increase profit' },
      { value: 2, text: 'Construction costs have risen and they need to reduce obligations to manage costs' },
      { value: 3, text: 'The projected sales revenue minus costs no longer generates enough return to justify the risk' },
      { value: 4, text: 'The residual land value — GDV minus all costs and the required investor return — no longer meets the minimum threshold required by lenders and equity partners' },
    ],
  },
  {
    id: 'pub_fin_2',
    category: 'financial',
    text: 'Your development partner is seeking a 20% IRR on this project. What does this mean in practice?',
    options: [
      { value: 1, text: 'They want to keep 20% of the profits' },
      { value: 2, text: 'They want a 20% annual return on their investment' },
      { value: 3, text: 'Their investment must grow at a rate equivalent to 20% annually over the project period' },
      { value: 4, text: 'The discounted cash flows of the project must justify the capital deployment, including the risk premium required by their investors, with the return measured as an annualised rate accounting for the time value of money' },
    ],
  },
  {
    id: 'pub_fin_3',
    category: 'financial',
    text: "The developer's lender has issued a drawdown request. What is happening?",
    options: [
      { value: 1, text: 'The lender is asking to be repaid' },
      { value: 2, text: 'The developer is requesting more time to complete the project' },
      { value: 3, text: 'The developer is requesting the release of the next tranche of loan funds against certified construction progress' },
      { value: 4, text: "The lender is releasing staged funding against independent certification that specific construction milestones have been reached, as per the loan agreement's conditions" },
    ],
  },
  {
    id: 'pub_fin_4',
    category: 'financial',
    text: "What does GDV mean, and why does it matter to your developer partner?",
    options: [
      { value: 1, text: 'General Development Value — the estimated cost of building the scheme' },
      { value: 2, text: 'Gross Development Value — the total revenue expected from selling or letting the completed scheme' },
      { value: 3, text: 'Gross Development Value — the benchmark against which all costs and returns are measured; it drives the viability appraisal' },
      { value: 4, text: 'Gross Development Value is the total market value of the completed scheme; it is the top line from which all costs, finance charges, fees, and required profit are deducted to determine the residual land value' },
    ],
  },
  {
    id: 'pub_fin_5',
    category: 'financial',
    text: "The developer's equity investor is asking for a 'preferred return'. What does this mean?",
    options: [
      { value: 1, text: 'The investor wants to choose which part of the project their money goes into' },
      { value: 2, text: 'The investor wants to be repaid before the developer takes any profit' },
      { value: 3, text: 'The investor receives a minimum agreed return before profits are shared with other parties' },
      { value: 4, text: "The preferred return ('pref') is a priority return paid to equity investors before any profit share is distributed; it compensates for higher risk and is typically set between 6–12% per annum" },
    ],
  },
  {
    id: 'pub_fin_6',
    category: 'financial',
    text: "Your developer partner says they need to 'stress test' the appraisal. What are they doing?",
    options: [
      { value: 1, text: 'Checking whether the construction programme is realistic' },
      { value: 2, text: 'Verifying that their cost estimates are accurate' },
      { value: 3, text: 'Running alternative scenarios to see how the viability holds up if sales values fall or costs rise' },
      { value: 4, text: 'Running sensitivity analyses across key variables — sales values, build costs, interest rates, programme — to determine the range within which the scheme remains viable' },
    ],
  },
  // GOVERNANCE
  {
    id: 'pub_gov_1',
    category: 'governance',
    text: 'Your developer partner seems unable to agree anything without going back to their board. Why is this most likely?',
    options: [
      { value: 1, text: 'They are deliberately slowing the process down' },
      { value: 2, text: 'Their internal sign-off process requires senior approval for major decisions' },
      { value: 3, text: 'Their lender has imposed governance conditions requiring board-level approval for material changes' },
      { value: 4, text: "The development is held in an SPV with a board comprising equity investors and lender representatives, each with approval thresholds written into the shareholders' agreement" },
    ],
  },
  {
    id: 'pub_gov_2',
    category: 'governance',
    text: 'What is a Special Purpose Vehicle (SPV) and why would a developer use one?',
    options: [
      { value: 1, text: 'A company set up to manage the construction phase of a project' },
      { value: 2, text: 'A separate legal entity created to ring-fence the assets and liabilities of a specific development' },
      { value: 3, text: "A separate company that isolates the project's financial risk from the developer's wider business and allows different investors to hold stakes in a single scheme" },
      { value: 4, text: 'An SPV ring-fences the development from the parent balance sheet, enables bespoke capital structures with multiple investor classes, simplifies legal ownership, and provides a clean exit mechanism at disposal' },
    ],
  },
  {
    id: 'pub_gov_3',
    category: 'governance',
    text: "The developer's fund manager has imposed a 'loan to cost' covenant of 65%. What constraint does this create?",
    options: [
      { value: 1, text: 'The developer can only spend 65% of the project budget' },
      { value: 2, text: 'The lender will only fund 65% of the total project cost; the developer must fund the remainder from equity' },
      { value: 3, text: "The lender's exposure is capped at 65% of total project costs; the developer must source 35% from equity or mezzanine finance" },
      { value: 4, text: "The LTC covenant means the senior lender's total loan cannot exceed 65% of independently certified project costs; breach triggers step-in rights; the developer must monitor costs rigorously" },
    ],
  },
  {
    id: 'pub_gov_4',
    category: 'governance',
    text: "A developer mentions their 'shareholder agreement' as a reason they cannot agree to a change. Is this a legitimate constraint?",
    options: [
      { value: 1, text: 'No — they are using it as a negotiating tactic' },
      { value: 2, text: 'Possibly — shareholder agreements can restrict certain decisions' },
      { value: 3, text: 'Yes — shareholder agreements legally govern how an SPV makes decisions; certain changes may require investor consent' },
      { value: 4, text: 'Yes, and it is significant: shareholder agreements define reserved matters requiring investor consent, anti-dilution provisions, and transfer restrictions — changes to scope, cost or programme may trigger investor approval requirements' },
    ],
  },
  {
    id: 'pub_gov_5',
    category: 'governance',
    text: "What is the difference between a developer's 'funder' and their 'equity partner'?",
    options: [
      { value: 1, text: 'They are the same thing — both provide the money' },
      { value: 2, text: 'The funder provides debt (a loan to be repaid); the equity partner invests in exchange for a share of profits' },
      { value: 3, text: 'The funder provides senior debt at a fixed interest rate with security over the asset; the equity partner invests risk capital in exchange for residual profit after all costs and debt are repaid' },
      { value: 4, text: 'Senior debt is secured against the asset, ranks first for repayment, carries lower risk and lower return; equity ranks last, absorbs losses first, and receives residual profit — equity investors require higher returns to compensate for higher risk' },
    ],
  },
  {
    id: 'pub_gov_6',
    category: 'governance',
    text: "The developer's investment committee has rejected the project. What does this mean and can the decision be reversed?",
    options: [
      { value: 1, text: 'The developer has decided not to proceed — the project is over' },
      { value: 2, text: "The developer's senior management has decided not to proceed, but may reconsider if terms change" },
      { value: 3, text: "The developer's formal investment governance body has declined to approve the project; the decision can potentially be reversed if concerns are addressed" },
      { value: 4, text: 'The investment committee is the formal approval gate for capital deployment; rejection reflects concerns about risk, return, or timing; reversal requires resubmission through the full governance process with an improved investment case' },
    ],
  },
  // RISK
  {
    id: 'pub_risk_1',
    category: 'risk',
    text: 'The developer is insisting on a clawback provision in the JV agreement. What is this?',
    options: [
      { value: 1, text: "A penalty clause if the project doesn't deliver on its social objectives" },
      { value: 2, text: 'A mechanism to recover costs if the project is cancelled' },
      { value: 3, text: 'A provision allowing the public sector to recover a share of profit if the scheme performs better than the agreed viability appraisal' },
      { value: 4, text: 'An overage clause entitling the public sector to a proportion of profit above the agreed return hurdle, triggered when sales values or other metrics exceed the viability appraisal at a defined review stage' },
    ],
  },
  {
    id: 'pub_risk_2',
    category: 'risk',
    text: "The developer says they are carrying 'planning risk' on this project. What does this mean?",
    options: [
      { value: 1, text: 'They are responsible for managing the planning application' },
      { value: 2, text: 'They have invested money before planning permission is secured, and may lose that investment if permission is refused' },
      { value: 3, text: 'They are bearing the cost and uncertainty of the planning process, including the risk of refusal, conditions, legal challenge, or delay — all of which could make the project unviable' },
      { value: 4, text: "Planning risk encompasses pre-planning costs (design, surveys, fees), opportunity cost of capital tied up during the application period, the risk of refused permission or onerous conditions, and the risk of third-party legal challenge post-consent — developers price this risk into their required return" },
    ],
  },
  {
    id: 'pub_risk_3',
    category: 'risk',
    text: "Your developer partner is talking about 'contractor insolvency risk'. Should this concern the public sector party?",
    options: [
      { value: 1, text: "No — this is a private sector problem; they chose the contractor" },
      { value: 2, text: "Possibly — if the contractor fails, it might delay the project" },
      { value: 3, text: "Yes — contractor insolvency can halt construction, void warranties, trigger lender step-in rights, and significantly delay programme and cost" },
      { value: 4, text: "Yes, seriously: contractor insolvency creates cascading risks including construction stoppage, cost-to-complete overruns, warranty voidance, subcontractor claims, and lender step-in; the JV agreement should address insolvency scenarios with appropriate bonds and warranties" },
    ],
  },
  {
    id: 'pub_risk_4',
    category: 'risk',
    text: "What is a 'viability review' and when might it be triggered?",
    options: [
      { value: 1, text: 'A review of whether the project should continue, triggered by major delays' },
      { value: 2, text: 'A reassessment of the development appraisal at a defined point in the project' },
      { value: 3, text: 'A formal reassessment of project economics, typically triggered by significant changes in costs or values, to determine whether the project remains viable' },
      { value: 4, text: 'A viability review uses an updated development appraisal at a trigger point (e.g. planning consent, start on site) to test whether the scheme still generates the required return; if not, it may justify renegotiating affordable housing, land value, or other obligations' },
    ],
  },
  {
    id: 'pub_risk_5',
    category: 'risk',
    text: "The developer wants to include a 'force majeure' clause in the JV agreement. What should you understand about this?",
    options: [
      { value: 1, text: 'A clause that protects the developer if they change their mind about the project' },
      { value: 2, text: 'A clause excusing a party from obligations if extraordinary events beyond their control occur' },
      { value: 3, text: 'A clause that suspends or excuses contractual obligations in defined extraordinary circumstances — the scope of what qualifies matters enormously' },
      { value: 4, text: 'Force majeure clauses excuse performance in extraordinary events; the definition of qualifying events, notice requirements, duration limits, and termination rights are all heavily negotiated; poorly drafted clauses have been weaponised — ensure legal advice on scope, carve-outs, and mitigation obligations' },
    ],
  },
  // DELIVERY
  {
    id: 'pub_del_1',
    category: 'delivery',
    text: "The developer's QS has issued an Early Warning Notice under the NEC contract. What should you understand?",
    options: [
      { value: 1, text: 'The contractor is warning that something has gone wrong and looking to blame someone' },
      { value: 2, text: 'The contractor has identified a risk that may affect cost or programme' },
      { value: 3, text: 'Under NEC, an Early Warning Notice is a formal obligation triggered when any matter arises that could affect cost, programme, or quality — triggering a collaborative risk reduction meeting' },
      { value: 4, text: "The NEC Early Warning mechanism is designed to surface problems early and share them collaboratively; failure to issue an EWN when required affects a contractor's entitlement to additional time or money, making timely notification in both parties' interests" },
    ],
  },
  {
    id: 'pub_del_2',
    category: 'delivery',
    text: "The developer refers to 'RIBA Stage 4'. What does this mean in the context of project progress?",
    options: [
      { value: 1, text: 'The fourth phase of planning approval' },
      { value: 2, text: 'The technical design stage, where detailed drawings are produced for construction' },
      { value: 3, text: 'RIBA Stage 4 is Technical Design — all design information sufficient for construction is produced; it follows Developed Design and precedes Construction' },
      { value: 4, text: "RIBA Stage 4 Technical Design is when all design disciplines produce construction-ready information; it is typically when construction cost is fixed and any value engineering has its last practical opportunity — changes after this stage carry significant cost and programme implications" },
    ],
  },
  {
    id: 'pub_del_3',
    category: 'delivery',
    text: "The developer's programme shows a 'critical path'. What is this and why does it matter?",
    options: [
      { value: 1, text: 'The most important tasks on the project, ranked by the developer' },
      { value: 2, text: 'The sequence of tasks that determines the minimum project duration' },
      { value: 3, text: 'The longest sequence of dependent tasks from start to finish — any delay to a critical path activity directly delays project completion' },
      { value: 4, text: 'The critical path is the sequence of tasks where there is zero float — any slippage directly extends the overall programme; understanding it allows both parties to prioritise resources and decisions on activities that actually control the delivery date' },
    ],
  },
  {
    id: 'pub_del_4',
    category: 'delivery',
    text: "What does 'practical completion' mean and why does it matter for the public sector?",
    options: [
      { value: 1, text: 'When the building is finished and looks complete' },
      { value: 2, text: 'When the contractor hands over the building to the developer' },
      { value: 3, text: 'The formal contractual milestone when the works are complete (minor defects excepted), triggering handover, retention release, and the start of the defects liability period' },
      { value: 4, text: "Practical Completion triggers a cascade of contractual events: handover, defects liability period, retention release, insurance shift — and for PPPs, S106 obligations and lease commencement dates may be triggered; it requires formal certification and should be clearly defined in the JV agreement" },
    ],
  },
  {
    id: 'pub_del_5',
    category: 'delivery',
    text: "The developer says the project is on a 'design and build' contract. What does this mean for risk allocation?",
    options: [
      { value: 1, text: 'The developer is doing the design and the contractor is doing the building' },
      { value: 2, text: 'The contractor is responsible for both design and construction under a single contract' },
      { value: 3, text: "Under D&B, the contractor takes on design responsibility, transferring design risk from the developer to the contractor — simplifying the contract structure but potentially reducing design quality control" },
      { value: 4, text: "Design and Build transfers design liability to the contractor, giving cost and programme certainty to the employer; however, the employer loses direct control of design development, making the employer's requirements document critical; it is favoured for speed and cost certainty but requires careful briefing" },
    ],
  },
  // COMMUNITY
  {
    id: 'pub_com_1',
    category: 'community',
    text: 'The developer is proposing to reduce community space to improve viability. How should you interpret this?',
    options: [
      { value: 1, text: "They don't care about the community and are prioritising profit" },
      { value: 2, text: "The community space is costing money they don't have" },
      { value: 3, text: 'Community space generates no rental income and carries maintenance liability — removing it improves viability by reducing cost without reducing revenue' },
      { value: 4, text: "This is a legitimate viability trade-off; the developer's fiduciary duty requires optimising return; the right response is to explore whether the space can be transferred to a third-party operator, funded through S106, or delivered as a separately funded public sector element" },
    ],
  },
  {
    id: 'pub_com_2',
    category: 'community',
    text: 'What is Biodiversity Net Gain (BNG) and what obligation does it create for your developer partner?',
    options: [
      { value: 1, text: 'A requirement to plant trees on the development site' },
      { value: 2, text: 'A planning requirement to improve biodiversity on or near the site' },
      { value: 3, text: 'A mandatory requirement for new developments to deliver a 10% measurable net gain in biodiversity units compared to the pre-development baseline' },
      { value: 4, text: "Mandatory BNG under the Environment Act 2021 requires a 10% net gain in biodiversity units measured using the statutory metric; gains can be delivered on-site, off-site via habitat banks, or through statutory credits; costs must be included in the viability appraisal and can be material on constrained sites" },
    ],
  },
  {
    id: 'pub_com_3',
    category: 'community',
    text: "Your developer partner talks about 'social value' in the context of their contractor tender. What does this mean?",
    options: [
      { value: 1, text: 'Whether the contractor will employ local people' },
      { value: 2, text: 'The non-financial benefits the contractor will deliver to the local community' },
      { value: 3, text: 'A set of measurable commitments — local employment, apprenticeships, supply chain spend — that the contractor proposes to deliver, scored under the Social Value Act' },
      { value: 4, text: 'Social value procurement requires evaluation of broader community benefits beyond price and quality; private developers increasingly apply TOMS and HACT frameworks to demonstrate impact to public sector partners and as part of planning obligations' },
    ],
  },
  {
    id: 'pub_com_4',
    category: 'community',
    text: "The developer wants to include a 'place activation' programme before the development is complete. Is this a standard practice?",
    options: [
      { value: 1, text: "No — developers focus on construction, not community engagement" },
      { value: 2, text: "It is unusual and suggests they are trying to manage community opposition" },
      { value: 3, text: "Yes — meanwhile uses and early activation programmes are increasingly standard in large regeneration schemes to build community momentum" },
      { value: 4, text: "Early activation and meanwhile uses are recognised good practice: they generate income, demonstrate community commitment, test programming, create positive PR, and can inform the permanent scheme design — they are often valued by planning authorities" },
    ],
  },
  {
    id: 'pub_com_5',
    category: 'community',
    text: "What is a Community Land Trust (CLT) and when might your developer partner propose one?",
    options: [
      { value: 1, text: 'A legal mechanism to transfer land to the local council' },
      { value: 2, text: 'A community organisation that owns land for community benefit in perpetuity' },
      { value: 3, text: 'A not-for-profit organisation that owns land permanently for community benefit, often delivering genuinely affordable housing outside the market' },
      { value: 4, text: "A CLT holds land in trust for the community permanently, removing it from the market; developers may propose CLTs to satisfy affordable housing obligations innovatively, particularly where RSL demand is limited, or as part of a larger scheme where the CLT model delivers community buy-in and planning support" },
    ],
  },
  // MINDSET
  {
    id: 'pub_mind_1',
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
    id: 'pub_mind_2',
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
    id: 'pub_mind_3',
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
    id: 'pub_mind_4',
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
    id: 'pub_mind_5',
    category: 'mindset',
    text: 'The partnership is under significant pressure and your counterpart is becoming difficult to work with. What is your primary instinct?',
    options: [
      { value: 1, text: "Document everything and protect your organisation's position" },
      { value: 2, text: 'Escalate to senior leadership on both sides' },
      { value: 3, text: 'Request a one-to-one conversation to understand what is driving the difficulty' },
      { value: 4, text: 'Recognise that difficult behaviour is often a symptom of pressure; seek the underlying cause; protect the relationship while addressing the issue; consider whether the partnership governance structure is failing both parties' },
    ],
  },
  // EMPATHY
  {
    id: 'pub_emp_1',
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
    id: 'pub_emp_2',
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
    id: 'pub_emp_3',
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
    id: 'pub_emp_4',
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
    id: 'pub_emp_5',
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
    id: 'pub_emp_6',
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
