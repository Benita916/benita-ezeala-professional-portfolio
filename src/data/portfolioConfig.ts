export interface ProfileLink {
  id: string;
  label: string;
  placeholderLabel: string;
  url: string | null;
  handleDisplay: string;
  note: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'AI & Digital Media' | 'Business & HR Analytics' | 'Regulatory & Governance';
  description: string;
}

export interface AcademicCredential {
  degree: string;
  field: string;
  level: string;
  summary: string;
}

export interface ProfessionalCredential {
  title: string;
  abbreviation?: string;
  domain: string;
  certificateUrl: string | null;
}

export interface TimelineStage {
  stage: string;
  title: string;
  focus: string;
  description: string;
}

export const PORTFOLIO_CONFIG = {
  fullName: 'Benedicta Nmachi Ezeala',
  portraitUrl:
    '/assets/aistudio/my_picture_with_an_Elegant_Plum_Blazer_Corporate_Portrait_89ebfa62.png',
  brandStatement: 'Transforming Business Ideas into Intelligent Solutions.',
  supportingBrandStatement:
    'Combining financial intelligence, business analytics, artificial intelligence and creative technology to solve problems and create opportunities.',
  heroHeadline:
    'Where Artificial Intelligence Meets Business Intelligence, Finance and Creativity.',
  heroIntro:
    'I combine business intelligence, artificial intelligence, financial expertise and creative technology to develop practical solutions, transform information into insights and help businesses communicate their value.',
  positioningAreas: [
    'AI Solutions',
    'Business Analytics',
    'Power BI',
    'Digital Creativity',
    'Financial Intelligence',
    'Regulatory Compliance',
  ],
  positioningLine:
    'AI Solutions Specialist | Business Analyst | Power BI Specialist | Digital Content Creator | Financial and Regulatory Compliance Professional',
  // Set cvUrl to a real file path (e.g. '/assets/Benedicta_Nmachi_Ezeala_CV.pdf') once uploaded to /public/assets/
  cvUrl: null as string | null,
  cvFileName: 'Benedicta_Nmachi_Ezeala_Executive_CV.pdf',
  // Set VITE_CONTACT_ENDPOINT in environment variables (e.g., Formspree or webhook endpoint) to enable direct form delivery
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || null,
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'benitaezeala@gmail.com',
  forgeDashboardUrl: 'https://forge-hr-three.vercel.app/',
  transpetroWebsiteUrl: 'https://www.transpetroenergy.org',
  fiverrUrl: 'https://www.fiverr.com/benitaezeala',
  linkedinUrl: 'https://www.linkedin.com/in/benita-ezeala',
};

export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: 'email',
    label: 'Professional Email',
    placeholderLabel: 'benitaezeala@gmail.com',
    url: 'mailto:benitaezeala@gmail.com',
    handleDisplay: 'benitaezeala@gmail.com',
    note: 'Direct executive, consulting, and project enquiries.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    placeholderLabel: 'linkedin.com/in/benita-ezeala',
    url: 'https://www.linkedin.com/in/benita-ezeala',
    handleDisplay: 'linkedin.com/in/benita-ezeala',
    note: 'Professional network, academic profile, and career updates.',
  },
  {
    id: 'youtube',
    label: 'YouTube Channel',
    placeholderLabel: 'YouTube Channel Handle Ready to Connect',
    url: null,
    handleDisplay: 'Six published videos integrated directly in Video Portfolio',
    note: 'Educational channel on regulatory compliance, financial crime prevention, and financial awareness.',
  },
  {
    id: 'fiverr',
    label: 'Fiverr Profile',
    placeholderLabel: 'fiverr.com/benitaezeala',
    url: 'https://www.fiverr.com/benitaezeala',
    handleDisplay: 'fiverr.com/benitaezeala',
    note: 'Commissioned AI video editing, website development, analytics, and digital solutions.',
  },
];

export const MULTIDISCIPLINARY_PILLARS = [
  {
    number: '01',
    title: 'Artificial Intelligence & Automation',
    summary:
      'Designing practical AI workflows, HR policy chatbots, automated content pipelines, and AI-assisted analytical tools tailored to organisational bottlenecks.',
    sectionId: 'ai-solutions',
  },
  {
    number: '02',
    title: 'Business Analytics & Power BI',
    summary:
      'Translating business requirements and user stories into executive Power BI dashboards, KPI architectures, and interactive workforce intelligence.',
    sectionId: 'analytics',
  },
  {
    number: '03',
    title: 'Digital Creativity & AI Video Production',
    summary:
      'Producing corporate promotional advertisements, brand storytelling, and educational video content using AI-assisted editing and visual production.',
    sectionId: 'video-portfolio',
  },
  {
    number: '04',
    title: 'Regulatory Compliance & Financial Crime',
    summary:
      'Applying ACIB, CAMS, and GDPR expertise across AML, KYC, CFT, sanctions, fraud awareness, and accessible compliance education.',
    sectionId: 'compliance',
  },
  {
    number: '05',
    title: 'Corporate Finance & Financial Intelligence',
    summary:
      'Uniting doctoral-level corporate finance, valuation, and financial modelling with modern analytics to strengthen capital and strategic decisions.',
    sectionId: 'corporate-finance',
  },
  {
    number: '06',
    title: 'Web Development & Business Delivery',
    summary:
      'Designing and building professional websites for organisations—including Transpetro Energy Limited—alongside practical analytical and AI applications.',
    sectionId: 'web-development',
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    stage: 'Foundation',
    title: 'Banking & Financial Services Grounding',
    focus: 'BSc · MBA · MSc in Banking and Finance · ACIB',
    description:
      'Built deep operational and theoretical fluency across banking operations, financial services, institutional risk, and professional banking practice as an Associate of the Chartered Institute of Bankers.',
  },
  {
    stage: 'Doctoral Depth',
    title: 'Advanced Corporate Finance & Valuation',
    focus: 'PhD in Corporate Finance',
    description:
      'Completed doctoral research in corporate finance, strengthening analytical rigour in financial management, investment analysis, capital allocation, and executive financial decision-making.',
  },
  {
    stage: 'Governance',
    title: 'Regulatory Compliance, AML & Data Protection',
    focus: 'CAMS · GDPR & Data Protection Certification',
    description:
      'Specialised in financial crime prevention, Anti-Money Laundering (AML), Know Your Customer (KYC), Counter-Terrorist Financing (CFT), sanctions awareness, and data protection frameworks, while launching YouTube compliance education.',
  },
  {
    stage: 'Intelligence',
    title: 'Business Analytics, Power BI & HR Intelligence',
    focus: 'Business Analytics · Financial Analytics · AI in Data Analytics & HR',
    description:
      'Expanded into business requirements analysis, stakeholder engagement, KPI architecture, Power BI reporting, and deployed interactive workforce analytics including the Forge Oil & Gas HR Attrition Dashboard.',
  },
  {
    stage: 'Innovation',
    title: 'Applied AI Solutions, Web Development & Creative Media',
    focus: 'AI Automation · AI Chatbots · Organisational Websites · AI Video Production',
    description:
      'Integrated artificial intelligence and web engineering into practical business solutions—from the BEN HR policy assistant and corporate websites such as Transpetro Energy Limited to corporate promotional advertising and educational AI video production.',
  },
];

export const AI_CAPABILITIES = [
  {
    title: 'AI Automation',
    description:
      'Streamlining repetitive operational tasks, document processing, and reporting workflows to elevate team productivity without unnecessary complexity.',
  },
  {
    title: 'AI-Powered Business Solutions',
    description:
      'Scoping and building targeted AI utilities grounded in real business requirements, governance standards, and clear user workflows.',
  },
  {
    title: 'AI Chatbot Development',
    description:
      'Designing conversational self-service assistants—such as BEN HR—that give employees and clients immediate, consistent access to structured knowledge.',
  },
  {
    title: 'AI-Assisted Business Processes',
    description:
      'Integrating intelligent drafting, summarisation, and decision-support stages directly into finance, HR, and compliance operating procedures.',
  },
  {
    title: 'AI-Powered Video Creation',
    description:
      'Combining generative media tools with narrative discipline to produce commercial advertisements and structured educational video content.',
  },
  {
    title: 'AI Content Generation',
    description:
      'Developing executive communications, training scripts, and multi-channel marketing assets that maintain brand clarity and factual accuracy.',
  },
  {
    title: 'AI-Assisted Data Analytics',
    description:
      'Accelerating exploratory analysis, pattern detection, and scenario interpretation across financial, operational, and workforce datasets.',
  },
  {
    title: 'AI Applications in Human Resources',
    description:
      'Supporting HR teams with policy self-service assistants, turnover pattern diagnostics, and interactive retention scenario modelling.',
  },
];

export const BUSINESS_ANALYTICS_CAPABILITIES = [
  'Business requirements gathering',
  'Stakeholder engagement',
  'User story documentation',
  'Functional requirements',
  'Business process analysis',
  'Gap analysis',
  'Workflow improvement',
  'KPI development',
  'Business intelligence',
  'Power BI dashboards',
  'Data visualisation',
  'Business performance reporting',
  'AI-assisted data analysis',
];

export const COMPLIANCE_AREAS = [
  { title: 'Regulatory Compliance', detail: 'Interpreting regulatory obligations and translating them into practical institutional controls and monitoring routines.' },
  { title: 'Anti-Money Laundering (AML)', detail: 'CAMS-backed knowledge of money laundering typologies, transaction monitoring red flags, and risk-based controls.' },
  { title: 'Know Your Customer (KYC)', detail: 'Customer due diligence, enhanced due diligence, and beneficial ownership transparency frameworks.' },
  { title: 'Counter-Terrorist Financing (CFT)', detail: 'Awareness of terrorist financing vectors, screening controls, and institutional escalation obligations.' },
  { title: 'Financial Crime Prevention', detail: 'Holistic prevention strategies addressing internal vulnerabilities, external deception, and control gaps.' },
  { title: 'Fraud Awareness', detail: 'Educating teams and the public on social engineering, romance scams, and financial deception warning signs.' },
  { title: 'Sanctions Compliance', detail: 'Understanding sanctions screening requirements, watchlist governance, and escalation protocols.' },
  { title: 'Data Protection & GDPR', detail: 'Certified training in lawful processing, data minimisation, privacy governance, and data subject rights.' },
  { title: 'Risk Management', detail: 'Structured identification, assessment, and mitigation of operational, financial, and compliance risks.' },
  { title: 'Regulatory Reporting', detail: 'Preparing structured documentation, audit trails, and institutional responses to lawful enquiries.' },
  { title: 'Compliance Monitoring', detail: 'Designing clear review checkpoints and KPI indicators to sustain ongoing governance standards.' },
];

export const CORPORATE_FINANCE_AREAS = [
  {
    title: 'Corporate Finance',
    description: 'Capital structure analysis, corporate governance, financing strategy, and long-term value creation rooted in doctoral research.',
  },
  {
    title: 'Financial Analysis',
    description: 'Structured evaluation of financial statements, liquidity, profitability ratios, and operational performance drivers.',
  },
  {
    title: 'Financial Management',
    description: 'Working capital oversight, budgeting discipline, cost structure review, and resource allocation alignment.',
  },
  {
    title: 'Financial Modelling',
    description: 'Dynamic three-statement and scenario models designed for clarity, sensitivity testing, and executive interrogation.',
  },
  {
    title: 'Business Valuation',
    description: 'Methodical assessment of enterprise value using discounted cash flow principles, comparables, and risk-adjusted assumptions.',
  },
  {
    title: 'Investment Analysis',
    description: 'Capital budgeting, risk-return evaluation, payback assessment, and structured appraisal of business opportunities.',
  },
  {
    title: 'Financial Decision-Making',
    description: 'Translating quantitative outputs into crisp board-ready narratives that clarify trade-offs and strategic options.',
  },
  {
    title: 'AI-Assisted Financial Analytics',
    description: 'Pairing classical financial rigour with modern BI dashboards and AI workflows to accelerate variance and trend insights.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-video-editing',
    number: '01',
    title: 'AI Video Editing and Production',
    category: 'AI & Digital Media',
    description: 'End-to-end AI-assisted video editing, pacing, audio refinement, and visual production tailored for professional brands and educators.',
  },
  {
    id: 'promotional-video',
    number: '02',
    title: 'Promotional and Advertising Video Creation',
    category: 'AI & Digital Media',
    description: 'Commercial and corporate advertising videos crafted to communicate products, services, and brand identity with clarity.',
  },
  {
    id: 'ai-content-creation',
    number: '03',
    title: 'AI Content Creation',
    category: 'AI & Digital Media',
    description: 'Structured AI-assisted marketing, educational, and digital communication content aligned with organisational tone and goals.',
  },
  {
    id: 'website-design',
    number: '04',
    title: 'Website Design and Development',
    category: 'AI & Digital Media',
    description: 'Professional websites designed and built for organisations—such as Transpetro Energy Limited (www.transpetroenergy.org)—engineered for clarity, responsiveness, and corporate credibility.',
  },
  {
    id: 'ai-chatbot-dev',
    number: '05',
    title: 'AI Chatbot Development',
    category: 'AI & Digital Media',
    description: 'Custom conversational assistants for internal HR self-service, FAQ automation, and structured knowledge accessibility.',
  },
  {
    id: 'business-analytics',
    number: '06',
    title: 'Business Analytics',
    category: 'Business & HR Analytics',
    description: 'Transforming raw operational and commercial data into structured insights, KPI frameworks, and actionable management reporting.',
  },
  {
    id: 'power-bi-dashboards',
    number: '07',
    title: 'Power BI Dashboard Development',
    category: 'Business & HR Analytics',
    description: 'Interactive executive Power BI dashboards featuring clean data modelling, drill-down visuals, and clear business narratives.',
  },
  {
    id: 'business-requirements',
    number: '08',
    title: 'Business Requirements Analysis',
    category: 'Business & HR Analytics',
    description: 'Structured stakeholder discovery, process mapping, and gap analysis to define clear project scope before build begins.',
  },
  {
    id: 'user-stories-docs',
    number: '09',
    title: 'User Story and Functional Requirements Documentation',
    category: 'Business & HR Analytics',
    description: 'Clear user stories, acceptance criteria, and functional specifications that align business leaders with technical delivery teams.',
  },
  {
    id: 'hr-analytics',
    number: '10',
    title: 'HR Analytics',
    category: 'Business & HR Analytics',
    description: 'Workforce turnover diagnostics, attrition dashboards, retention indicators, and what-if scenario planning for people leaders.',
  },
  {
    id: 'regulatory-compliance',
    number: '11',
    title: 'Regulatory Compliance Consulting',
    category: 'Regulatory & Governance',
    description: 'Practical governance support, compliance framework documentation, process alignment, and educational training materials.',
  },
  {
    id: 'aml-kyc-advisory',
    number: '12',
    title: 'AML/KYC Research and Advisory',
    category: 'Regulatory & Governance',
    description: 'Research, procedural review, beneficial ownership awareness, and financial crime risk analysis informed by CAMS standards.',
  },
  {
    id: 'data-protection-gdpr',
    number: '13',
    title: 'Data Protection and GDPR Support',
    category: 'Regulatory & Governance',
    description: 'Operational guidance on data protection awareness, privacy workflow reviews, and GDPR-aligned documentation practices.',
  },
];

export const ACADEMIC_CREDENTIALS: AcademicCredential[] = [
  {
    degree: 'PhD',
    field: 'Corporate Finance',
    level: 'Doctoral Degree',
    summary: 'Doctoral specialisation in corporate finance, financial theory, governance, and analytical financial research.',
  },
  {
    degree: 'MSc',
    field: 'Banking and Finance',
    level: 'Master of Science',
    summary: 'Postgraduate analytical focus on banking systems, financial markets, and quantitative financial principles.',
  },
  {
    degree: 'MBA',
    field: 'Banking and Finance',
    level: 'Master of Business Administration',
    summary: 'Executive business administration uniting strategic management, corporate leadership, and financial services.',
  },
  {
    degree: 'BSc',
    field: 'Banking and Finance',
    level: 'Bachelor of Science',
    summary: 'Foundational academic grounding in banking operations, economics, accounting, and institutional finance.',
  },
];

export const PROFESSIONAL_CREDENTIALS: ProfessionalCredential[] = [
  {
    title: 'Associate, Chartered Institute of Bankers',
    abbreviation: 'ACIB',
    domain: 'Banking & Financial Services',
    certificateUrl: null,
  },
  {
    title: 'Certified Anti-Money Laundering Specialist',
    abbreviation: 'CAMS',
    domain: 'Financial Crime & AML Compliance',
    certificateUrl: null,
  },
  {
    title: 'Data Protection and GDPR Training & Certification',
    abbreviation: 'GDPR',
    domain: 'Privacy & Data Governance',
    certificateUrl: null,
  },
  {
    title: 'Business Analytics',
    domain: 'Business Intelligence & Requirements',
    certificateUrl: null,
  },
  {
    title: 'Financial Analytics',
    domain: 'Quantitative & Corporate Finance',
    certificateUrl: null,
  },
  {
    title: 'AI in Video Editing and Content Creation',
    domain: 'Digital Creativity & Media Production',
    certificateUrl: null,
  },
  {
    title: 'AI in Data Analytics and HR',
    domain: 'Workforce Intelligence & Applied AI',
    certificateUrl: null,
  },
  {
    title: 'AI Automation',
    domain: 'Intelligent Workflows & Process Design',
    certificateUrl: null,
  },
];
