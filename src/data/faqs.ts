/**
 * Visible FAQ copy per page, word for word from the SEO implementation sheet
 * (tab "4. FAQ Content", Nov 2026). The FAQPage schema is generated from the
 * same entries, so visible text and schema can never drift apart.
 */
export type Faq = [question: string, answer: string];

export const pageFaqs: Record<string, Faq[]> = {
  "/": [
    [
      "What is business growth consulting?",
      "Business growth consulting is advisory work that helps a company decide where to grow and how to get there. At Platform Play Venture, it connects four things that usually run separately: brand and marketing strategy, marketing governance through a fractional CMO, technology and automation, and team capability. We start with clarity on where the business stands, set a direction, and then build the momentum to deliver it."
    ],
    [
      "How does an engagement with Platform Play Venture typically begin?",
      "The process usually begins with understanding the current position of the brand, the decisions being made today, and what the business is trying to achieve next. The first step focuses on identifying gaps in clarity and direction before defining the right strategic path forward."
    ],
    [
      "What happens after the strategy is defined?",
      "Our role does not end at strategy. Platform Play Venture stays involved in guiding direction, supporting leadership and marketing teams in decision-making, and ensuring that the strategy translates into consistent progress over time."
    ],
    [
      "How does Platform Play Venture work alongside internal teams?",
      "The approach is collaborative. The focus is on strengthening clarity, improving alignment, and helping internal teams operate with a clearer sense of direction rather than replacing what already exists."
    ],
    [
      "At what stage of a brand does working with PPV make the most sense?",
      "It works best when a business is growing but feels that marketing efforts are not fully aligned with business goals, or when the brand is entering a new phase and needs clearer direction before scaling further."
    ],
    [
      "What can a brand realistically expect after working with Platform Play Venture?",
      "The biggest change is usually clarity. Businesses start understanding what to prioritise, what to avoid, and how different parts of marketing, technology, and brand perception should work together. That clarity makes future decisions faster and more confident."
    ],
    [
      "What does working with a fractional CMO actually mean?",
      "A fractional CMO means working with an experienced strategic partner who supports leadership and marketing teams in planning, decision-making, and guiding marketing direction — without the need for a full-time in-house CMO. The role is senior, embedded, and accountable to outcomes, not headcount."
    ],
    [
      "What services does Platform Play Venture offer?",
      "Platform Play Venture offers strategy and consulting, marketing governance through a fractional CMO model, technology and digital platforms, business automation and custom software, and training and capability development. It also offers two live business platforms: PPV DMS for dealer management and PPV HRMS for HR and payroll."
    ],
    [
      "Does Platform Play Venture work with businesses outside Kolkata?",
      "Yes. Platform Play Venture is based in Kolkata, West Bengal, and works with businesses across India, combining in-person workshops with remote collaboration."
    ],
    [
      "What is a strategic growth company?",
      "A strategic growth company works on the thinking and structure behind growth rather than only on marketing activity. It connects positioning, consumer understanding, decision-making, technology and governance so that every investment moves the business in the same direction."
    ]
  ],
  "/about/": [
    [
      "What is Platform Play Venture?",
      "Platform Play Venture (PPV) is a strategic growth company based in Kolkata, India. It combines strategy consulting, marketing governance through a fractional CMO model, technology and digital platforms, business automation, and training into one connected approach that helps businesses grow with clarity, direction and momentum."
    ],
    [
      "Where is Platform Play Venture based?",
      "Platform Play Venture is headquartered at 5th Floor, Devi Market, 83 Shyama Prasad Mukherjee Road, Bhowanipore, Kolkata, West Bengal 700026. The team works with clients across India through a mix of in-person workshops and remote collaboration."
    ],
    [
      "What is the VECTOR method?",
      "VECTOR is PPV's six-stage engagement method: View (diagnose perception, positioning and friction), Establish (set strategic direction), Connect (align brand, marketing, technology and people), Transform (build systems and capability), Oversee (ongoing governance through a fractional CMO model) and Refine (recalibrate as the market shifts)."
    ],
    [
      "What kind of businesses does PPV work with?",
      "PPV works best with founder-led businesses, brands that are repositioning, companies whose marketing is spread across several agencies or teams, and leadership teams preparing to scale. The common thread is a business that wants clearer direction before it invests in more activity."
    ],
    [
      "How is Platform Play Venture different from a marketing agency?",
      "A marketing agency mainly executes campaigns. PPV works on the strategic layer beneath them: positioning, consumer understanding, decision-making, technology alignment and governance. PPV can work alongside your existing agencies and give them clearer direction rather than replacing them."
    ]
  ],
  "/services/strategy-consulting/": [
    [
      "What does a marketing strategy consultant do?",
      "A marketing strategy consultant helps a business decide who it serves, how it should be positioned and which marketing priorities will drive growth, then turns those decisions into a plan the team can run. At PPV this starts with understanding the business context and consumer behaviour, then turns into a clear, practical roadmap that internal teams and agencies can execute."
    ],
    [
      "What is the difference between brand strategy and marketing strategy?",
      "Brand strategy defines what the brand stands for, who it is for and how it should be perceived over the long term. Marketing strategy decides how to reach and persuade those people, through which channels, messages and budgets. Brand strategy should guide marketing strategy, not the other way round."
    ],
    [
      "When should a business hire a strategy consulting firm?",
      "It makes sense when growth has slowed or stalled, positioning feels unclear, marketing spend is producing activity but not results, several agencies are working without a shared direction, or the business is entering a new market or phase and needs a clear plan before investing more."
    ],
    [
      "Do you work with startups or only established businesses?",
      "PPV works with founder-led businesses, growing companies and established brands that are repositioning. The deciding factor is not size but readiness: a leadership team that wants clarity and structure before scaling activity."
    ],
    [
      "How is PPV's strategy consulting different from a marketing agency?",
      "Agencies mainly execute campaigns. PPV works on the thinking behind them: business context, consumer understanding, brand positioning and an integrated growth structure. PPV can then guide your agencies through its marketing governance and fractional CMO model."
    ]
  ],
  // Word for word from ignore/PPV_CMO_Landing_Page.html.
  "/cmo-on-demand/": [
    ["What is a fractional CMO?", "A senior marketing leader who provides strategic direction, governance and performance oversight through a defined consultative engagement."],
    ["Can PPV work with our existing marketing team and agencies?", "Yes. The model aligns existing teams and partners around shared objectives and strengthens their capabilities."],
    ["Does the engagement include campaign execution?", "The CMO provides strategic direction, coordination and review. Additional PPV execution resources can be scoped separately as projects or retainers."],
    ["How long is the engagement?", "The preferred tenure is six months or longer, with 20 hours of consultative engagement per month."],
    ["Can the engagement be delivered remotely?", "Yes. Sessions can be online or offline, as mutually agreed."],
    ["How are commercials determined?", "Contact PPV to discuss your business requirements and engagement scope."]
  ],
  "/services/marketing-governance/": [
    [
      "What does a fractional CMO do?",
      "A fractional CMO sets marketing direction, builds the plan, manages agencies and in-house teams, sets up marketing governance and reporting, aligns marketing technology, and keeps leadership informed on what is working. The role is accountable for business outcomes, not just marketing activity."
    ],
    [
      "Is a part-time marketing leader enough for a growing company?",
      "For most growing companies, yes. A full-time CMO is a permanent executive hire, while a part-time marketing leader works on a defined engagement, can usually start sooner and gives the business senior direction without the cost of a full-time role."
    ],
    [
      "How much does a fractional CMO cost?",
      "The cost depends on the scope, the time commitment and the length of the engagement. PPV scopes each engagement after a discovery call and shares a clear proposal, so you only pay for the level of leadership your business actually needs."
    ],
    [
      "Can you work alongside our existing marketing agency?",
      "Yes. Working with existing agencies is a core part of the role. We brief, align and review your agencies so that they work to one strategy and one set of measures, rather than replacing them."
    ],
    [
      "Do you work with businesses outside Kolkata?",
      "Yes. Platform Play Venture is based in Kolkata and provides senior marketing leadership to businesses across India, combining on-site workshops with remote, ongoing governance."
    ]
  ],
  "/services/technology/": [
    [
      "What is digital transformation consulting?",
      "Digital transformation consulting helps a business decide how technology should change the way it operates, sells and serves customers. It covers assessing current systems, defining priorities, choosing platforms and planning implementation, so that technology investment is tied to business goals rather than adopted tool by tool."
    ],
    [
      "What is a digital maturity assessment?",
      "A digital maturity assessment evaluates how well a business uses technology across areas such as platforms, data, marketing technology, customer experience, processes and team capability. It shows where the business stands today and which improvements will have the greatest impact."
    ],
    [
      "How is digital transformation different from digital marketing?",
      "Digital marketing promotes products through digital channels. Digital transformation changes how the whole business uses technology, including operations, data, customer journeys and decision-making. Marketing is often where transformation becomes visible, but it is a business-wide change."
    ],
    [
      "Does PPV also build the technology it recommends?",
      "Yes. Alongside consulting, PPV has an in-house technology team that builds websites, apps, custom business software and integrations, and offers live platforms such as PPV DMS and PPV HRMS."
    ],
    [
      "Which businesses need digital transformation consulting?",
      "It suits businesses whose systems don't talk to each other, that rely on spreadsheets and manual work, that can't see reliable performance data, or that are planning a major platform investment and want to get the decision right first."
    ]
  ],
  "/services/business-automation/": [
    [
      "What is custom software development?",
      "Custom software development is building software around one business's own processes, instead of adapting the business to an off-the-shelf tool. PPV designs, builds and integrates custom platforms, from dealer and HR systems to dashboards and workflow automation, so data and decisions sit in one place."
    ],
    [
      "What is business process automation?",
      "Business process automation uses software to run repetitive, rule-based work such as approvals, data entry, follow-ups and reporting without manual effort. The aim is fewer errors, faster turnaround and better visibility. It is not about automating everything, only the steps that create friction."
    ],
    [
      "What kind of custom software does Platform Play Venture build?",
      "PPV builds web and mobile applications, customer and partner portals, e-commerce platforms, dashboards and analytics, HR and dealer management systems, WhatsApp automation and integrations between ERP, CRM, payment and logistics systems. Each solution is scoped around a business objective rather than a feature list."
    ],
    [
      "Do you build from scratch or use existing platforms?",
      "Both. PPV can deploy one of its live platforms, such as PPV DMS or PPV HRMS, customise it to your processes, integrate it with your existing systems, or build a fully custom application when nothing existing fits."
    ],
    [
      "Can you integrate new software with our existing ERP or CRM?",
      "Yes. PPV connects ERP, CRM, e-commerce, DMS, HRMS, payment gateways, WhatsApp platforms, logistics providers and cloud services through APIs, so data moves between systems instead of being re-entered by hand."
    ],
    [
      "What technology stack does PPV use?",
      "PPV commonly works with React, Next.js and TypeScript on the front end; Node.js, Python (Django or FastAPI) and PHP (Laravel) on the back end; PostgreSQL, MySQL, MongoDB and Redis for data; AWS for cloud; and React Native for mobile apps. Tools are chosen for fit, not popularity."
    ],
    [
      "How is this different from PPV's digital transformation consulting?",
      "Digital transformation consulting decides what should change and why: maturity, priorities and roadmap. Business automation and software is where PPV builds and deploys the systems that deliver that change. Many clients start with one and move into the other."
    ]
  ],
  "/services/training/": [
    [
      "What is a marketing leadership development program?",
      "A marketing leadership development program is structured training that builds the strategic thinking, planning and decision-making skills a marketing team needs to lead its own work, instead of relying only on agencies or outside consultants. It covers the skills marketing managers and heads need to lead: connecting marketing to business goals, planning and budgeting, managing agencies, reading performance data and leading teams. It focuses on decision-making rather than channel tactics."
    ],
    [
      "Who should attend PPV's marketing training?",
      "The programmes suit marketing managers moving into leadership, in-house teams working with multiple agencies, founders who want their team to own marketing decisions, and sales and marketing teams that need a shared direction."
    ],
    [
      "Is the training customised to our business?",
      "Yes. Each programme starts with an understanding of your business, brand and current capability, so examples, exercises and priorities reflect the challenges your team actually faces."
    ],
    [
      "How is this different from a generic marketing course?",
      "Generic courses teach tactics in isolation. PPV's training is built around your strategy and your team's real decisions, and is designed so that capability stays in the business after the programme ends."
    ],
    [
      "Can training be combined with a fractional CMO engagement?",
      "Yes. Many businesses combine the two: the fractional CMO sets direction and governance while the training builds the internal team's ability to carry that direction forward independently."
    ]
  ],
  "/products/": [
    [
      "What products does Platform Play Venture offer?",
      "Platform Play Venture currently offers two live business platforms: PPV DMS, a dealer and distributor management system for multi-tier distribution networks, and PPV HRMS, a human resource management system that covers the employee lifecycle from recruitment to payroll and self-service."
    ],
    [
      "Can PPV products be customised for my business?",
      "Yes. Each platform can be deployed as-is, customised to your processes and terminology, integrated with your ERP, CRM, e-commerce or accounting systems, or extended with new modules as the business grows."
    ],
    [
      "Can I see a demo before deciding?",
      "Yes. PPV DMS has live demo environments with sample data for each user role. Demo access to PPV HRMS is shared on request. Contact the team to arrange a walkthrough."
    ],
    [
      "What if neither product fits our requirement?",
      "If an existing platform does not fit, PPV builds custom business software around your requirement, from workflow automation and dashboards to full web and mobile applications."
    ]
  ],
  "/product/dms/": [
    [
      "What is a dealer management system?",
      "A dealer management system (DMS) is software that manages how products move through a distribution network, from the supplier to distributors, dealers and end customers. It typically covers inventory, orders, pricing and schemes, sales, billing, warranty and reporting, with each partner seeing only their own data."
    ],
    [
      "What is the difference between a dealer management system and a distributor management system?",
      "A distributor management system focuses on the distributor tier, while a dealer management system focuses on retail dealers. PPV DMS covers both in one platform, with separate role-based dashboards for suppliers, distributors, dealers and direct dealers on a shared real-time data core."
    ],
    [
      "Does PPV DMS support IMEI and serial number tracking?",
      "Yes. PPV DMS tracks every unit at IMEI or serial-number level, from goods receipt through allocation, sale, warranty and returns. This makes it suited to mobile handset and other serialised-product distribution."
    ],
    [
      "Can PPV DMS integrate with our ERP or accounting software?",
      "Yes. PPV DMS can be integrated with ERP, CRM, e-commerce and accounting systems, and supports accounting exports, so finance teams do not need to re-enter sales and ledger data."
    ],
    [
      "Can I try PPV DMS before buying?",
      "Yes. PPV DMS has live demo environments with sample data. You can sign in as a supplier, distributor, dealer or direct dealer to see each role's dashboard and permissions, or request a guided demo from the PPV team."
    ],
    [
      "Does PPV DMS include point-of-sale and warranty management?",
      "Yes. PPV DMS includes a point-of-sale module with EMI integration, plus warranty and RMA workflows that route returns to the nearest authorised service point, all linked to the same unit-level record."
    ]
  ],
  "/product/hrms/": [
    [
      "What is HRMS software?",
      "HRMS (human resource management system) software is a single platform that manages employee records, attendance, leave, payroll and HR processes in one place. It covers recruitment, onboarding, performance and employee self-service too, and replaces spreadsheets and disconnected tools with a single, secure source of HR data."
    ],
    [
      "What modules does PPV HRMS include?",
      "PPV HRMS includes employee management, recruitment and hiring, attendance tracking, leave management, payroll processing, performance management, asset management, employee self-service, helpdesk and support, and reporting and analytics, organised into more than 15 functional modules."
    ],
    [
      "Does PPV HRMS handle PF, ESI, Professional Tax and TDS?",
      "Yes. PPV HRMS includes PF, ESI, Professional Tax and TDS in payroll processing for Indian businesses."
    ],
    [
      "Does PPV HRMS integrate with biometric attendance devices?",
      "Yes. PPV HRMS integrates with biometric attendance devices, payroll banking and accounting software, Microsoft 365, Google Workspace, ERP systems, Active Directory, LDAP and single sign-on."
    ],
    [
      "Can we move our existing HR data into PPV HRMS?",
      "Yes. PPV migrates data from spreadsheets, databases, paper records and custom applications, including employee records, payroll history, leave balances, attendance history, assets and documents, with validation and reconciliation at each step."
    ],
    [
      "How is PPV HRMS deployed?",
      "PPV HRMS is deployed in seven phases: discovery, data collection and validation, configuration, data migration, role setup, training and user acceptance testing, and go-live with hypercare support."
    ],
    [
      "Can employees use PPV HRMS themselves?",
      "Yes. PPV HRMS includes an employee self-service portal where employees can view payslips, apply for leave, check attendance, update personal details and raise helpdesk requests, which reduces routine queries to the HR team."
    ]
  ],
  "/contact/": [
    [
      "How quickly does Platform Play Venture respond?",
      "Platform Play Venture typically responds to enquiries within one business day. You can also call +91 79808 26489 between 9:00 and 18:00, Monday to Friday."
    ],
    [
      "Is the first conversation free?",
      "Yes. The first conversation is a no-obligation call to understand where your business is today and whether PPV is the right fit."
    ],
    [
      "Do you work with businesses outside Kolkata?",
      "Yes. PPV is based in Kolkata and works with businesses across India, combining in-person workshops with remote collaboration."
    ]
  ]
};

/** FAQPage JSON-LD for a page. */
export function faqPageSchema(path: string, faqs: Faq[]) {
  const url = `https://platformplayventure.com${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    mainEntity: faqs.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };
}
