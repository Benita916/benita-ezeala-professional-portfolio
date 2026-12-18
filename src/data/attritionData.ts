export interface DepartmentBaseline {
  id: string;
  name: string;
  shortName: string;
  headcount: number;
  baselineAttritionRate: number; // %
  avgJobSatisfaction: number; // 1-5 scale
  avgTenureYears: number;
  highPerformerShare: number; // %
  overtimeExposure: number; // 0-1 sensitivity
  compSensitivity: number; // 0-1 sensitivity
  flexSensitivity: number; // 0-1 sensitivity
  growthSensitivity: number; // 0-1 sensitivity
}

export interface AttritionDriver {
  reason: string;
  share: number; // %
  lever: 'compensation' | 'flexibility' | 'development' | 'workload' | 'management';
}

export interface SimulatorAssumptions {
  compensationDelta: number; // -10 to +20 (%)
  hybridAdoption: number; // 0 to 100 (%)
  trainingInvestment: number; // 0 to 100 (index)
  overtimeReduction: number; // 0 to 40 (%)
  managerCoaching: number; // 0 to 100 (index)
}

export type ScenarioPreset = 'baseline' | 'optimistic' | 'pessimistic' | 'custom';

/**
 * SYNTHETIC DEMONSTRATION DATASET
 * Clearly labelled demonstration figures designed solely to illustrate HR attrition analytics
 * and interactive What-If scenario modelling. Not actual organisational performance figures.
 */
export const SYNTHETIC_DEPARTMENTS: DepartmentBaseline[] = [
  {
    id: 'operations',
    name: 'Field & Operations',
    shortName: 'Operations',
    headcount: 340,
    baselineAttritionRate: 18.2,
    avgJobSatisfaction: 3.1,
    avgTenureYears: 3.6,
    highPerformerShare: 28,
    overtimeExposure: 0.9,
    compSensitivity: 0.85,
    flexSensitivity: 0.35,
    growthSensitivity: 0.55,
  },
  {
    id: 'engineering',
    name: 'Technical & Engineering',
    shortName: 'Engineering',
    headcount: 260,
    baselineAttritionRate: 15.8,
    avgJobSatisfaction: 3.4,
    avgTenureYears: 4.1,
    highPerformerShare: 36,
    overtimeExposure: 0.7,
    compSensitivity: 0.8,
    flexSensitivity: 0.85,
    growthSensitivity: 0.9,
  },
  {
    id: 'commercial',
    name: 'Sales & Commercial',
    shortName: 'Commercial',
    headcount: 195,
    baselineAttritionRate: 21.5,
    avgJobSatisfaction: 3.0,
    avgTenureYears: 2.8,
    highPerformerShare: 31,
    overtimeExposure: 0.75,
    compSensitivity: 0.95,
    flexSensitivity: 0.75,
    growthSensitivity: 0.7,
  },
  {
    id: 'finance',
    name: 'Finance, Risk & Compliance',
    shortName: 'Finance & Risk',
    headcount: 145,
    baselineAttritionRate: 11.4,
    avgJobSatisfaction: 3.7,
    avgTenureYears: 5.2,
    highPerformerShare: 34,
    overtimeExposure: 0.55,
    compSensitivity: 0.7,
    flexSensitivity: 0.8,
    growthSensitivity: 0.75,
  },
  {
    id: 'corporate',
    name: 'HR & Corporate Services',
    shortName: 'Corporate',
    headcount: 120,
    baselineAttritionRate: 12.5,
    avgJobSatisfaction: 3.6,
    avgTenureYears: 4.5,
    highPerformerShare: 29,
    overtimeExposure: 0.45,
    compSensitivity: 0.65,
    flexSensitivity: 0.85,
    growthSensitivity: 0.8,
  },
];

export const SYNTHETIC_DEPARTURE_REASONS: AttritionDriver[] = [
  { reason: 'Compensation & Benefits Gap', share: 28, lever: 'compensation' },
  { reason: 'Limited Career Progression', share: 24, lever: 'development' },
  { reason: 'Workload & Overtime Burnout', share: 19, lever: 'workload' },
  { reason: 'Limited Work Flexibility', share: 16, lever: 'flexibility' },
  { reason: 'Management & Team Alignment', share: 13, lever: 'management' },
];

export const SYNTHETIC_TENURE_BANDS = [
  { band: '< 1 Year', baselineRate: 24.0, satisfaction: 3.3 },
  { band: '1–3 Years', baselineRate: 19.5, satisfaction: 3.1 },
  { band: '3–5 Years', baselineRate: 14.2, satisfaction: 3.4 },
  { band: '5–8 Years', baselineRate: 10.1, satisfaction: 3.7 },
  { band: '8+ Years', baselineRate: 6.4, satisfaction: 4.0 },
];

export const SCENARIO_PRESETS: Record<Exclude<ScenarioPreset, 'custom'>, SimulatorAssumptions> = {
  baseline: {
    compensationDelta: 0,
    hybridAdoption: 40,
    trainingInvestment: 45,
    overtimeReduction: 0,
    managerCoaching: 50,
  },
  optimistic: {
    compensationDelta: 8,
    hybridAdoption: 80,
    trainingInvestment: 85,
    overtimeReduction: 25,
    managerCoaching: 85,
  },
  pessimistic: {
    compensationDelta: -4,
    hybridAdoption: 15,
    trainingInvestment: 20,
    overtimeReduction: 0,
    managerCoaching: 25,
  },
};

export function computeProjectedDepartmentRate(
  dept: DepartmentBaseline,
  assumptions: SimulatorAssumptions
): number {
  const base = SCENARIO_PRESETS.baseline;

  // Deltas relative to baseline
  const compEffect = -(assumptions.compensationDelta - base.compensationDelta) * 0.28 * dept.compSensitivity;
  const flexEffect = -((assumptions.hybridAdoption - base.hybridAdoption) / 10) * 0.34 * dept.flexSensitivity;
  const growthEffect = -((assumptions.trainingInvestment - base.trainingInvestment) / 10) * 0.38 * dept.growthSensitivity;
  const workloadEffect = -((assumptions.overtimeReduction - base.overtimeReduction) / 10) * 0.65 * dept.overtimeExposure;
  const mgmtEffect = -((assumptions.managerCoaching - base.managerCoaching) / 10) * 0.32;

  const projected = dept.baselineAttritionRate + compEffect + flexEffect + growthEffect + workloadEffect + mgmtEffect;
  return Number(Math.max(3.5, Math.min(34.0, projected)).toFixed(1));
}

// Synthetic Executive Business Intelligence sample data for Section F
export interface SampleBiQuarter {
  quarter: string;
  revenueIndex: number;
  operatingMargin: number;
  processEfficiency: number;
  budgetTarget: number;
}

export const SAMPLE_BI_SEGMENTS: Record<
  'enterprise' | 'financial' | 'operations',
  { label: string; quarters: SampleBiQuarter[]; kpiSummary: { kpi: string; value: string; delta: string }[] }
> = {
  enterprise: {
    label: 'All Divisions (Sample)',
    quarters: [
      { quarter: 'Q1', revenueIndex: 100, operatingMargin: 21.4, processEfficiency: 76, budgetTarget: 98 },
      { quarter: 'Q2', revenueIndex: 108, operatingMargin: 22.8, processEfficiency: 80, budgetTarget: 104 },
      { quarter: 'Q3', revenueIndex: 114, operatingMargin: 24.1, processEfficiency: 84, budgetTarget: 110 },
      { quarter: 'Q4', revenueIndex: 123, operatingMargin: 25.6, processEfficiency: 88, budgetTarget: 118 },
    ],
    kpiSummary: [
      { kpi: 'Revenue Index (Base 100)', value: '123.0', delta: '+4.2% vs Target' },
      { kpi: 'Operating Margin', value: '25.6%', delta: '+4.2 pts YoY' },
      { kpi: 'Workflow Efficiency', value: '88.0%', delta: '+12.0 pts YoY' },
    ],
  },
  financial: {
    label: 'Financial Services Unit (Sample)',
    quarters: [
      { quarter: 'Q1', revenueIndex: 100, operatingMargin: 24.2, processEfficiency: 81, budgetTarget: 99 },
      { quarter: 'Q2', revenueIndex: 106, operatingMargin: 25.0, processEfficiency: 84, budgetTarget: 105 },
      { quarter: 'Q3', revenueIndex: 112, operatingMargin: 26.3, processEfficiency: 87, budgetTarget: 109 },
      { quarter: 'Q4', revenueIndex: 119, operatingMargin: 27.4, processEfficiency: 91, budgetTarget: 115 },
    ],
    kpiSummary: [
      { kpi: 'Revenue Index (Base 100)', value: '119.0', delta: '+3.5% vs Target' },
      { kpi: 'Operating Margin', value: '27.4%', delta: '+3.2 pts YoY' },
      { kpi: 'Workflow Efficiency', value: '91.0%', delta: '+10.0 pts YoY' },
    ],
  },
  operations: {
    label: 'Operations & Delivery (Sample)',
    quarters: [
      { quarter: 'Q1', revenueIndex: 100, operatingMargin: 18.6, processEfficiency: 71, budgetTarget: 97 },
      { quarter: 'Q2', revenueIndex: 110, operatingMargin: 20.4, processEfficiency: 76, budgetTarget: 103 },
      { quarter: 'Q3', revenueIndex: 116, operatingMargin: 21.8, processEfficiency: 81, budgetTarget: 111 },
      { quarter: 'Q4', revenueIndex: 126, operatingMargin: 23.7, processEfficiency: 85, budgetTarget: 120 },
    ],
    kpiSummary: [
      { kpi: 'Revenue Index (Base 100)', value: '126.0', delta: '+5.0% vs Target' },
      { kpi: 'Operating Margin', value: '23.7%', delta: '+5.1 pts YoY' },
      { kpi: 'Workflow Efficiency', value: '85.0%', delta: '+14.0 pts YoY' },
    ],
  },
};
