export interface GlossaryTerm {
  term: string
  definition: string
  categories: string[]
}

export const GLOSSARY: GlossaryTerm[] = [
  { term: 'GDV', definition: 'Gross Development Value — the total market value of a completed development; the top line of any development appraisal.', categories: ['financial'] },
  { term: 'IRR', definition: 'Internal Rate of Return — a measure of investment return accounting for the time value of money; the annualised rate at which an investment breaks even on a discounted cash flow basis.', categories: ['financial'] },
  { term: 'Viability', definition: 'Whether a development scheme generates sufficient return to justify the cost and risk of delivery. A scheme is viable when GDV minus all costs leaves a residual land value the site owner will accept.', categories: ['financial'] },
  { term: 'Lender covenant', definition: 'A condition imposed by a lender that the borrower must meet throughout the loan period. Breach can trigger step-in rights or loan acceleration.', categories: ['financial'] },
  { term: 'Drawdown', definition: 'The staged release of loan funds against independently certified construction progress milestones.', categories: ['financial'] },
  { term: 'Senior debt', definition: 'The primary loan in a development finance structure. Repaid first, carries lowest risk, and typically the cheapest form of development finance.', categories: ['financial'] },
  { term: 'Mezzanine finance', definition: 'A secondary loan sitting between senior debt and equity. Higher risk than senior debt, higher return.', categories: ['financial'] },
  { term: 'Equity', definition: 'The ownership stake in a development. Last in line for repayment, absorbs losses first, receives the residual profit.', categories: ['financial'] },
  { term: 'SPV', definition: 'Special Purpose Vehicle — a separate legal entity created to ring-fence the assets and liabilities of a specific development project.', categories: ['governance'] },
  { term: 'Section 151 officer', definition: "The council's statutory Chief Finance Officer, responsible for ensuring financial probity. Their objection to a proposal is a formal governance trigger, not an opinion.", categories: ['governance'] },
  { term: 'Cabinet', definition: 'The executive decision-making body of a council. Major decisions above delegated officer authority must go to Cabinet.', categories: ['governance'] },
  { term: 'Scrutiny', definition: 'The process by which elected backbench councillors hold the Cabinet to account. Scrutiny committees can call in Cabinet decisions before they take effect.', categories: ['governance'] },
  { term: 'Procurement Act 2023', definition: 'UK legislation governing how public bodies must competitively procure contracts above financial thresholds. Non-compliant procurement can be legally challenged.', categories: ['governance'] },
  { term: 'Judicial review', definition: "A High Court challenge to the lawfulness of a public body's decision. Can suspend or void planning permissions, CPO decisions, or procurement processes.", categories: ['governance'] },
  { term: 'Best consideration', definition: "The statutory duty for councils to obtain the best consideration reasonably obtainable when disposing of land.", categories: ['governance'] },
  { term: 'Vires', definition: "The legal powers of a public body. Acting 'ultra vires' (beyond its powers) makes a decision void.", categories: ['governance'] },
  { term: 'Overage / Clawback', definition: "A contractual provision entitling one party to a share of profit above an agreed return hurdle.", categories: ['risk'] },
  { term: 'Planning risk', definition: "The financial exposure of costs invested before planning permission is secured.", categories: ['risk'] },
  { term: 'Subsidy control', definition: "Post-Brexit rules restricting public bodies from giving financial assistance to enterprises that distorts competition.", categories: ['risk', 'governance'] },
  { term: 'Step-in rights', definition: "A lender's contractual right to take over management of a development if the borrower breaches loan conditions.", categories: ['risk'] },
  { term: 'RIBA stages', definition: "The Royal Institute of British Architects' plan of work. Stage 4 (Technical Design) is when construction information is finalised.", categories: ['delivery'] },
  { term: 'NEC contract', definition: "New Engineering Contract — a family of construction contracts widely used in UK public sector projects, characterised by collaborative risk management.", categories: ['delivery'] },
  { term: 'Practical completion', definition: "The formal contractual milestone when works are complete, triggering handover, retention release, and the start of the defects liability period.", categories: ['delivery'] },
  { term: 'Critical path', definition: "The sequence of project tasks where there is zero float — any delay to a critical path activity directly extends the overall programme.", categories: ['delivery'] },
  { term: 'Gateway review', definition: "An independent assurance review of public sector project readiness. Mandatory above HM Treasury thresholds. A Red rating requires remedial action.", categories: ['delivery', 'governance'] },
  { term: 'Section 106', definition: "A legal agreement between a developer and local authority securing planning obligations — affordable housing, infrastructure contributions, public realm.", categories: ['community'] },
  { term: 'CIL', definition: "Community Infrastructure Levy — a non-negotiable charge per square metre applied to new development to fund strategic infrastructure.", categories: ['community'] },
  { term: 'Affordable housing', definition: "Housing provided at below-market cost. Types include social rent, affordable rent (up to 80% market), shared ownership, and First Homes.", categories: ['community'] },
  { term: 'Biodiversity Net Gain', definition: "A mandatory requirement for new developments to deliver a 10% net gain in biodiversity units compared to the pre-development baseline.", categories: ['community'] },
  { term: 'Homes England', definition: "The UK government's housing and regeneration agency. Deploys grant, loan, and equity investment to unlock housing delivery on complex sites.", categories: ['community', 'financial'] },
  { term: 'Social Value Act', definition: "The Public Services (Social Value) Act 2012, requiring public authorities to consider how procurement can improve economic, social, and environmental wellbeing.", categories: ['community'] },
  { term: 'Revenue funding', definition: "Money for day-to-day running costs (staff, services). Cannot legally be used for capital projects.", categories: ['financial', 'governance'] },
  { term: 'Capital funding', definition: "Money for physical assets and infrastructure. Cannot legally be used for revenue costs.", categories: ['financial', 'governance'] },
  { term: 'Section 278 agreement', definition: "A legal agreement requiring a developer to fund and deliver works to the public highway. Negotiation can take 6–18 months.", categories: ['delivery'] },
  { term: 'CPO', definition: "Compulsory Purchase Order — a legal mechanism allowing public bodies to acquire land without owner consent, subject to statutory process and compensation.", categories: ['governance', 'risk'] },
]
