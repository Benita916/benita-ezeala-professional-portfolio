export interface HRKnowledgeEntry {
  id: string;
  topic: string;
  policyRef: string;
  keywords: string[];
  sampleQuestion: string;
  answer: string;
  followUps: string[];
}

export const BEN_HR_SAMPLE_PROMPTS = [
  'How do I request annual leave and how much notice is required?',
  'What is the hybrid and remote working policy?',
  'How should I report sick leave or medical absence?',
  'What support is available for professional training and development?',
  'How does the grievance and confidential escalation process work?',
  'What are the data protection rules for employee records?',
];

export const BEN_HR_KNOWLEDGE_BASE: HRKnowledgeEntry[] = [
  {
    id: 'annual-leave',
    topic: 'Annual Leave & Holiday Entitlement',
    policyRef: 'Sample HR Handbook · Section 3.1 (Leave Management)',
    keywords: ['leave', 'holiday', 'vacation', 'pto', 'days off', 'time off', 'annual', 'book'],
    sampleQuestion: 'How do I request annual leave and how much notice is required?',
    answer:
      'Under this demonstration policy framework, full-time employees accrue 25 days of paid annual leave per calendar year (pro-rated for part-time colleagues), excluding statutory public holidays. Requests of up to 3 consecutive days should be submitted at least 5 working days in advance through the HR portal, while requests exceeding 5 consecutive days require 2 weeks advance notice and line-manager approval.',
    followUps: [
      'Can unused annual leave be carried over into the next year?',
      'How should I report sick leave or medical absence?',
    ],
  },
  {
    id: 'carry-over',
    topic: 'Leave Carry-Over Policy',
    policyRef: 'Sample HR Handbook · Section 3.2 (Carry-Over Rules)',
    keywords: ['carry', 'unused', 'rollover', 'remaining', 'next year', 'expire'],
    sampleQuestion: 'Can unused annual leave be carried over into the next year?',
    answer:
      'In the sample policy model, up to 5 days of unused annual leave may be carried over into Q1 of the following calendar year with written approval from your department head. Employees are encouraged to schedule regular rest throughout the year to support wellbeing and operational planning.',
    followUps: [
      'What is the hybrid and remote working policy?',
      'What parental or family leave options exist?',
    ],
  },
  {
    id: 'hybrid-remote',
    topic: 'Hybrid & Flexible Working',
    policyRef: 'Sample HR Handbook · Section 5.4 (Flexible Work Arrangements)',
    keywords: ['hybrid', 'remote', 'home', 'wfh', 'flexible', 'office', 'working hours', 'schedule'],
    sampleQuestion: 'What is the hybrid and remote working policy?',
    answer:
      'In this demonstration organisation, eligible roles operate on a structured hybrid model of 3 core days in the office and 2 remote days per week, aligned with team collaboration windows (10:00–16:00). Formal flexible-working requests—including compressed hours or temporary remote arrangements—can be submitted via the HR self-service form and are reviewed within 14 working days.',
    followUps: [
      'What are the data protection rules for employee records?',
      'How does the onboarding process work for new starters?',
    ],
  },
  {
    id: 'sick-leave',
    topic: 'Sickness & Medical Absence',
    policyRef: 'Sample HR Handbook · Section 3.5 (Health & Absence)',
    keywords: ['sick', 'ill', 'medical', 'doctor', 'absence', 'fit note', 'unwell', 'health'],
    sampleQuestion: 'How should I report sick leave or medical absence?',
    answer:
      'If you are unable to work due to illness, notify your direct line manager before 09:30 on your first day of absence and log the absence in the HR portal. Self-certification covers up to 7 consecutive calendar days; absences beyond 7 calendar days require a medical fitness certificate. A brief return-to-work check-in ensures any necessary workplace adjustments are supported.',
    followUps: [
      'How do I request annual leave and how much notice is required?',
      'What parental or family leave options exist?',
    ],
  },
  {
    id: 'training-development',
    topic: 'Learning, Training & Professional Certifications',
    policyRef: 'Sample HR Handbook · Section 7.2 (Capability Development)',
    keywords: ['training', 'learning', 'course', 'certification', 'development', 'study', 'budget', 'career', 'upskill'],
    sampleQuestion: 'What support is available for professional training and development?',
    answer:
      'In this sample policy setup, employees have access to an annual learning allowance and up to 4 paid study days per year for role-relevant certifications, analytics programmes, or compliance credentials. Submit a brief business-alignment form with your manager prior to enrolment so HR can coordinate approval and reimbursement.',
    followUps: [
      'How do performance reviews and goal-setting work?',
      'How does the onboarding process work for new starters?',
    ],
  },
  {
    id: 'grievance-escalation',
    topic: 'Grievance, Workplace Conduct & Whistleblowing',
    policyRef: 'Sample HR Handbook · Section 9.1 (Workplace Governance)',
    keywords: ['grievance', 'complaint', 'harassment', 'whistleblowing', 'ethics', 'escalate', 'dispute', 'confidential', 'conduct'],
    sampleQuestion: 'How does the grievance and confidential escalation process work?',
    answer:
      'Employees are encouraged to raise workplace concerns early—either informally with their line manager or formally in writing to HR People Governance. Where a concern involves ethical, regulatory, or compliance matters, colleagues may use the confidential Speak-Up channel without fear of retaliation. Formal grievances receive acknowledgement within 3 working days and an impartial hearing.',
    followUps: [
      'What are the data protection rules for employee records?',
      'How do performance reviews and goal-setting work?',
    ],
  },
  {
    id: 'data-protection',
    topic: 'Employee Data Protection & GDPR Privacy',
    policyRef: 'Sample HR Handbook · Section 10.3 (Data Privacy & Security)',
    keywords: ['gdpr', 'privacy', 'data', 'protection', 'personal', 'records', 'security', 'access', 'subject'],
    sampleQuestion: 'What are the data protection rules for employee records?',
    answer:
      'Employee records are processed strictly under lawful basis principles, role-based access controls, and defined retention schedules. Employees may request access to, or correction of, their personal HR data through the Data Protection Officer (DPO). Remote and hybrid colleagues must lock devices, use approved encrypted storage, and report any suspected data incident immediately.',
    followUps: [
      'What is the hybrid and remote working policy?',
      'How does the grievance and confidential escalation process work?',
    ],
  },
  {
    id: 'onboarding',
    topic: 'New Starter Onboarding & Probation',
    policyRef: 'Sample HR Handbook · Section 2.1 (Onboarding Journey)',
    keywords: ['onboarding', 'new starter', 'probation', 'induction', 'first day', 'equipment', 'laptop', 'welcome'],
    sampleQuestion: 'How does the onboarding process work for new starters?',
    answer:
      'The demonstration 30-60-90 day onboarding workflow covers IT provisioning before day one, mandatory compliance and data protection induction in week one, role-clarity sessions with your manager by day 14, and structured check-ins at days 30, 60, and 90 prior to probation confirmation.',
    followUps: [
      'What support is available for professional training and development?',
      'How do performance reviews and goal-setting work?',
    ],
  },
  {
    id: 'performance',
    topic: 'Performance Reviews & Career Progression',
    policyRef: 'Sample HR Handbook · Section 6.1 (Performance Framework)',
    keywords: ['performance', 'review', 'appraisal', 'promotion', 'salary', 'feedback', 'objectives', 'kpi', 'goal'],
    sampleQuestion: 'How do performance reviews and goal-setting work?',
    answer:
      'Performance cycles in this sample model combine quarterly goal check-ins with a formal mid-year calibration and an annual review. Discussions focus on measurable objectives, core competencies, cross-functional collaboration, and individual development milestones.',
    followUps: [
      'What support is available for professional training and development?',
      'What parental or family leave options exist?',
    ],
  },
  {
    id: 'parental-leave',
    topic: 'Parental, Maternity & Family Leave',
    policyRef: 'Sample HR Handbook · Section 3.7 (Family Policies)',
    keywords: ['parental', 'maternity', 'paternity', 'family', 'adoption', 'baby', 'child', 'compassionate'],
    sampleQuestion: 'What parental or family leave options exist?',
    answer:
      'This demonstration policy framework includes structured maternity, paternity, shared parental, adoption, and compassionate leave entitlements designed to exceed statutory minimums where applicable. Employees should notify HR at least 15 weeks before the expected start date so transition plans and pay schedules can be confirmed.',
    followUps: [
      'What is the hybrid and remote working policy?',
      'How do I request annual leave and how much notice is required?',
    ],
  },
];

export function matchBenHrResponse(query: string): {
  topic: string;
  policyRef: string;
  answer: string;
  followUps: string[];
  matched: boolean;
} {
  const normalized = query.toLowerCase().trim();
  let bestEntry: HRKnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of BEN_HR_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 3 : 2;
      }
    }
    if (normalized.includes(entry.topic.toLowerCase())) {
      score += 5;
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return {
      topic: bestEntry.topic,
      policyRef: bestEntry.policyRef,
      answer: bestEntry.answer,
      followUps: bestEntry.followUps,
      matched: true,
    };
  }

  return {
    topic: 'General HR Policy Guidance (Demonstration Mode)',
    policyRef: 'BEN HR Sample Knowledge Base · Guided Scope',
    answer:
      'Thank you for testing BEN HR. Because this portfolio preview runs on a curated demonstration policy set (and is not connected to a live organisational HR database), I can best answer sample questions about annual leave, hybrid working, sick leave, onboarding, training & development, performance reviews, parental leave, grievances, or GDPR employee data protection. Select a prompt below or rephrase your question around one of those topics.',
    followUps: [
      'How do I request annual leave and how much notice is required?',
      'What is the hybrid and remote working policy?',
      'What are the data protection rules for employee records?',
    ],
    matched: false,
  };
}
