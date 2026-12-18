import { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import {
  SYNTHETIC_DEPARTMENTS,
  SYNTHETIC_DEPARTURE_REASONS,
  SYNTHETIC_TENURE_BANDS,
  SCENARIO_PRESETS,
  SimulatorAssumptions,
  ScenarioPreset,
  computeProjectedDepartmentRate,
} from '../data/attritionData';

export default function HrAttritionSimulator() {
  const [preset, setPreset] = useState<ScenarioPreset>('baseline');
  const [viewMode, setViewMode] = useState<'single' | 'comparison'>('single');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('all');
  const [assumptions, setAssumptions] = useState<SimulatorAssumptions>(SCENARIO_PRESETS.baseline);

  const applyPreset = (nextPreset: Exclude<ScenarioPreset, 'custom'>) => {
    setPreset(nextPreset);
    setAssumptions(SCENARIO_PRESETS[nextPreset]);
    setViewMode('single');
  };

  const updateAssumption = <K extends keyof SimulatorAssumptions>(
    key: K,
    value: SimulatorAssumptions[K]
  ) => {
    setPreset('custom');
    setAssumptions((prev) => ({ ...prev, [key]: value }));
  };

  const filteredDepartments = useMemo(() => {
    if (selectedDeptId === 'all') return SYNTHETIC_DEPARTMENTS;
    return SYNTHETIC_DEPARTMENTS.filter((d) => d.id === selectedDeptId);
  }, [selectedDeptId]);

  const metrics = useMemo(() => {
    const totalHeadcount = filteredDepartments.reduce((sum, d) => sum + d.headcount, 0);
    const baselineLeavers = filteredDepartments.reduce(
      (sum, d) => sum + (d.headcount * d.baselineAttritionRate) / 100,
      0
    );
    const projectedLeavers = filteredDepartments.reduce(
      (sum, d) => sum + (d.headcount * computeProjectedDepartmentRate(d, assumptions)) / 100,
      0
    );
    const optimisticLeavers = filteredDepartments.reduce(
      (sum, d) => sum + (d.headcount * computeProjectedDepartmentRate(d, SCENARIO_PRESETS.optimistic)) / 100,
      0
    );
    const pessimisticLeavers = filteredDepartments.reduce(
      (sum, d) => sum + (d.headcount * computeProjectedDepartmentRate(d, SCENARIO_PRESETS.pessimistic)) / 100,
      0
    );

    const baselineRate = (baselineLeavers / totalHeadcount) * 100;
    const projectedRate = (projectedLeavers / totalHeadcount) * 100;
    const deltaPts = projectedRate - baselineRate;
    const staffRetainedDelta = Math.round(baselineLeavers - projectedLeavers);
    const avgSatisfaction =
      filteredDepartments.reduce((sum, d) => sum + d.avgJobSatisfaction * d.headcount, 0) /
      totalHeadcount;
    const satisfactionLift =
      (assumptions.compensationDelta * 0.015) +
      ((assumptions.hybridAdoption - 40) * 0.004) +
      ((assumptions.trainingInvestment - 45) * 0.005) +
      (assumptions.overtimeReduction * 0.01) +
      ((assumptions.managerCoaching - 50) * 0.005);
    const projectedSatisfaction = Math.max(1.5, Math.min(5.0, avgSatisfaction + satisfactionLift));

    return {
      totalHeadcount,
      baselineRate: Number(baselineRate.toFixed(1)),
      projectedRate: Number(projectedRate.toFixed(1)),
      optimisticRate: Number(((optimisticLeavers / totalHeadcount) * 100).toFixed(1)),
      pessimisticRate: Number(((pessimisticLeavers / totalHeadcount) * 100).toFixed(1)),
      deltaPts: Number(deltaPts.toFixed(1)),
      projectedLeavers: Math.round(projectedLeavers),
      staffRetainedDelta,
      projectedSatisfaction: Number(projectedSatisfaction.toFixed(2)),
    };
  }, [filteredDepartments, assumptions]);

  const deptComparisonData = useMemo(() => {
    return filteredDepartments.map((dept) => ({
      department: dept.shortName,
      Baseline: dept.baselineAttritionRate,
      Projected: computeProjectedDepartmentRate(dept, assumptions),
      Optimistic: computeProjectedDepartmentRate(dept, SCENARIO_PRESETS.optimistic),
      Pessimistic: computeProjectedDepartmentRate(dept, SCENARIO_PRESETS.pessimistic),
    }));
  }, [filteredDepartments, assumptions]);

  const adjustedDepartureDrivers = useMemo(() => {
    const scaleMap = {
      compensation: Math.max(0.45, 1 - assumptions.compensationDelta * 0.025),
      flexibility: Math.max(0.45, 1 - (assumptions.hybridAdoption - 40) * 0.006),
      development: Math.max(0.45, 1 - (assumptions.trainingInvestment - 45) * 0.006),
      workload: Math.max(0.45, 1 - assumptions.overtimeReduction * 0.012),
      management: Math.max(0.45, 1 - (assumptions.managerCoaching - 50) * 0.006),
    };

    return SYNTHETIC_DEPARTURE_REASONS.map((d) => ({
      reason: d.reason,
      Baseline: d.share,
      Projected: Number((d.share * scaleMap[d.lever]).toFixed(1)),
    }));
  }, [assumptions]);

  const tenureProjectionData = useMemo(() => {
    const ratio = metrics.baselineRate > 0 ? metrics.projectedRate / metrics.baselineRate : 1;
    return SYNTHETIC_TENURE_BANDS.map((t) => ({
      band: t.band,
      Baseline: t.baselineRate,
      Projected: Number(Math.max(2.5, Math.min(35, t.baselineRate * ratio)).toFixed(1)),
    }));
  }, [metrics.baselineRate, metrics.projectedRate]);

  const interpretationText = useMemo(() => {
    if (metrics.deltaPts <= -3.0) {
      return `Under this retention mix, projected attrition falls by ${Math.abs(metrics.deltaPts)} percentage points (from ${metrics.baselineRate}% to ${metrics.projectedRate}%), retaining roughly ${metrics.staffRetainedDelta} additional employees annually across the selected demonstration workforce.`;
    }
    if (metrics.deltaPts < -0.3) {
      return `Moderate retention gains reduce projected turnover by ${Math.abs(metrics.deltaPts)} percentage points to ${metrics.projectedRate}%, with the strongest reductions appearing in departments sensitive to career progression and workload relief.`;
    }
    if (metrics.deltaPts >= 2.0) {
      return `Under these adverse assumptions, projected attrition climbs by +${metrics.deltaPts} percentage points to ${metrics.projectedRate}% (${Math.abs(metrics.staffRetainedDelta)} additional annual departures), illustrating high vulnerability in frontline and commercial teams.`;
    }
    if (metrics.deltaPts > 0.3) {
      return `Attrition edges upward by +${metrics.deltaPts} percentage points relative to baseline (${metrics.projectedRate}%), signalling emerging pressure on employee satisfaction (${metrics.projectedSatisfaction}/5.0).`;
    }
    return `Current settings mirror the synthetic baseline (${metrics.baselineRate}% annual turnover across ${metrics.totalHeadcount} employees). Adjust any slider on the left or select Optimistic, Pessimistic, or Scenario Comparison to test retention strategies.`;
  }, [metrics]);

  return (
    <section
      id="attrition-simulator"
      className="bg-[#F4F2EC] py-20 lg:py-24 border-b border-[#E4DFD4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
              Interactive Scenario Planning · Demonstration Dataset
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
              HR Attrition Analytics &amp; What-If Simulator
            </h2>
            <p className="text-[15px] text-[#333C4B] leading-relaxed mt-3">
              Explore how departmental turnover, tenure patterns, job satisfaction, and departure drivers respond to targeted retention interventions. Adjust assumptions below to compare optimistic, pessimistic, and custom workforce scenarios in real time.
            </p>
          </div>

          <div className="text-xs text-[#5A6475] bg-white border border-[#E2DDD1] rounded-lg px-4 py-3 max-w-sm">
            <strong className="font-semibold text-[#0B162C]">Synthetic Demonstration Data:</strong>{' '}
            Figures below use an illustrative workforce dataset built specifically to demonstrate scenario modelling—not actual client figures.
          </div>
        </div>

        {/* Top Control Bar: Scenario Presets + Department Filter */}
        <div className="mt-8 bg-white border border-[#E4DFD4] rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#5A6475] mr-1">
              Scenario Mode:
            </span>
            {(
              [
                { id: 'baseline', label: 'Baseline' },
                { id: 'optimistic', label: 'Optimistic Scenario' },
                { id: 'pessimistic', label: 'Pessimistic Scenario' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyPreset(btn.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'single' && preset === btn.id
                    ? 'bg-[#0B162C] text-[#FAFAF8]'
                    : 'bg-[#F4F2EC] text-[#333C4B] hover:bg-[#E8E4DA]'
                }`}
              >
                {btn.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setViewMode('comparison')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                viewMode === 'comparison'
                  ? 'bg-[#8B6C32] text-[#FAFAF8]'
                  : 'bg-[#F4F2EC] text-[#333C4B] hover:bg-[#E8E4DA]'
              }`}
            >
              Scenario Comparison
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="sim-dept-select" className="text-xs font-semibold text-[#5A6475]">
              Department:
            </label>
            <select
              id="sim-dept-select"
              value={selectedDeptId}
              onChange={(e) => setSelectedDeptId(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-[#FAFAF8] border border-[#D8D2C5] rounded-md text-[#0B162C] focus:border-[#0B162C] focus:outline-none"
            >
              <option value="all">All Departments (1,060 Staff)</option>
              {SYNTHETIC_DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.headcount} Staff)
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => applyPreset('baseline')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A5568] hover:text-[#0B162C] hover:bg-[#F4F2EC] rounded-md transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* KPI Cards Row (Tabular Numerals) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E4DFD4] rounded-xl p-5">
            <p className="text-xs text-[#5A6475] font-medium">Projected Attrition Rate</p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-data text-3xl font-medium text-[#0B162C] tabular-nums">
                {metrics.projectedRate}%
              </span>
              <span
                className={`font-data text-xs font-medium tabular-nums ${
                  metrics.deltaPts < 0
                    ? 'text-[#1E6B52]'
                    : metrics.deltaPts > 0
                    ? 'text-[#9B2C2C]'
                    : 'text-[#5A6475]'
                }`}
              >
                {metrics.deltaPts > 0 ? `+${metrics.deltaPts}` : metrics.deltaPts} pts vs baseline
              </span>
            </div>
            <p className="text-xs text-[#5A6475] mt-1">
              Baseline: {metrics.baselineRate}%
            </p>
          </div>

          <div className="bg-white border border-[#E4DFD4] rounded-xl p-5">
            <p className="text-xs text-[#5A6475] font-medium">Projected Annual Departures</p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-data text-3xl font-medium text-[#0B162C] tabular-nums">
                {metrics.projectedLeavers}
              </span>
              <span className="text-xs text-[#5A6475]">
                of {metrics.totalHeadcount} staff
              </span>
            </div>
            <p className="text-xs text-[#8B6C32] font-medium mt-1">
              {metrics.staffRetainedDelta > 0
                ? `${metrics.staffRetainedDelta} additional staff retained`
                : metrics.staffRetainedDelta < 0
                ? `${Math.abs(metrics.staffRetainedDelta)} additional departures projected`
                : 'No variance from baseline'}
            </p>
          </div>

          <div className="bg-white border border-[#E4DFD4] rounded-xl p-5">
            <p className="text-xs text-[#5A6475] font-medium">Projected Job Satisfaction</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-data text-3xl font-medium text-[#0B162C] tabular-nums">
                {metrics.projectedSatisfaction}
              </span>
              <span className="text-xs text-[#5A6475]">/ 5.0 index</span>
            </div>
            <p className="text-xs text-[#5A6475] mt-1">
              Synthetic engagement indicator
            </p>
          </div>

          <div className="bg-white border border-[#E4DFD4] rounded-xl p-5">
            <p className="text-xs text-[#5A6475] font-medium">Scenario Range Spread</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-data text-2xl font-medium text-[#1E6B52] tabular-nums">
                {metrics.optimisticRate}%
              </span>
              <span className="text-xs text-[#5A6475]">to</span>
              <span className="font-data text-2xl font-medium text-[#9B2C2C] tabular-nums">
                {metrics.pessimisticRate}%
              </span>
            </div>
            <p className="text-xs text-[#5A6475] mt-1">
              Optimistic vs Pessimistic bounds
            </p>
          </div>
        </div>

        {/* Main Simulator Workspace: Left Controls + Right Interactive Charts */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Retention Lever Sliders */}
          <div className="lg:col-span-4 bg-white border border-[#E4DFD4] rounded-xl p-6 space-y-5">
            <div className="border-b border-[#ECE8DF] pb-3.5">
              <h3 className="font-display text-lg font-semibold text-[#0B162C]">
                What-If Assumptions
              </h3>
              <p className="text-xs text-[#5A6475] mt-0.5">
                Active preset: <span className="font-semibold text-[#0B162C] capitalize">{preset}</span>
              </p>
            </div>

            {/* Slider 1: Compensation */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="slider-comp" className="text-[#181E29]">
                  Compensation &amp; Benefits Adjustment
                </label>
                <span className="font-data text-[#0B162C] tabular-nums">
                  {assumptions.compensationDelta > 0 ? `+${assumptions.compensationDelta}%` : `${assumptions.compensationDelta}%`}
                </span>
              </div>
              <input
                id="slider-comp"
                type="range"
                min={-10}
                max={20}
                step={1}
                value={assumptions.compensationDelta}
                onChange={(e) => updateAssumption('compensationDelta', Number(e.target.value))}
                className="w-full mt-2 accent-[#0B162C] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#718096]">
                <span>-10% (Freeze/Cut)</span>
                <span>+20%</span>
              </div>
            </div>

            {/* Slider 2: Hybrid / Flexible Work */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="slider-hybrid" className="text-[#181E29]">
                  Flexible &amp; Hybrid Work Adoption
                </label>
                <span className="font-data text-[#0B162C] tabular-nums">
                  {assumptions.hybridAdoption}%
                </span>
              </div>
              <input
                id="slider-hybrid"
                type="range"
                min={0}
                max={100}
                step={5}
                value={assumptions.hybridAdoption}
                onChange={(e) => updateAssumption('hybridAdoption', Number(e.target.value))}
                className="w-full mt-2 accent-[#0B162C] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#718096]">
                <span>0% On-site only</span>
                <span>100% Flexible</span>
              </div>
            </div>

            {/* Slider 3: Career Development */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="slider-training" className="text-[#181E29]">
                  Career Development &amp; Training Index
                </label>
                <span className="font-data text-[#0B162C] tabular-nums">
                  {assumptions.trainingInvestment} / 100
                </span>
              </div>
              <input
                id="slider-training"
                type="range"
                min={10}
                max={100}
                step={5}
                value={assumptions.trainingInvestment}
                onChange={(e) => updateAssumption('trainingInvestment', Number(e.target.value))}
                className="w-full mt-2 accent-[#0B162C] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#718096]">
                <span>Minimal</span>
                <span>High Investment</span>
              </div>
            </div>

            {/* Slider 4: Overtime Reduction */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="slider-overtime" className="text-[#181E29]">
                  Overtime &amp; Workload Reduction
                </label>
                <span className="font-data text-[#0B162C] tabular-nums">
                  -{assumptions.overtimeReduction}%
                </span>
              </div>
              <input
                id="slider-overtime"
                type="range"
                min={0}
                max={40}
                step={5}
                value={assumptions.overtimeReduction}
                onChange={(e) => updateAssumption('overtimeReduction', Number(e.target.value))}
                className="w-full mt-2 accent-[#0B162C] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#718096]">
                <span>0% Change</span>
                <span>-40% Overtime</span>
              </div>
            </div>

            {/* Slider 5: Manager Coaching */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="slider-coaching" className="text-[#181E29]">
                  Manager Coaching &amp; Leadership Support
                </label>
                <span className="font-data text-[#0B162C] tabular-nums">
                  {assumptions.managerCoaching} / 100
                </span>
              </div>
              <input
                id="slider-coaching"
                type="range"
                min={10}
                max={100}
                step={5}
                value={assumptions.managerCoaching}
                onChange={(e) => updateAssumption('managerCoaching', Number(e.target.value))}
                className="w-full mt-2 accent-[#0B162C] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#718096]">
                <span>Low Support</span>
                <span>Comprehensive</span>
              </div>
            </div>

            {/* Analytical Interpretation */}
            <div className="pt-4 border-t border-[#ECE8DF]">
              <p className="text-xs font-semibold text-[#8B6C32]">
                Analytical Interpretation
              </p>
              <p className="text-xs text-[#333C4B] leading-relaxed mt-1.5">
                {interpretationText}
              </p>
            </div>
          </div>

          {/* Right Charts Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Primary Chart: Departmental Comparison / Scenario Comparison */}
            <div className="bg-white border border-[#E4DFD4] rounded-xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0B162C]">
                    {viewMode === 'comparison'
                      ? 'Multi-Scenario Departmental Attrition Comparison (%)'
                      : 'Departmental Attrition Rate: Baseline vs Projected (%)'}
                  </h3>
                  <p className="text-xs text-[#5A6475]">
                    {viewMode === 'comparison'
                      ? 'Side-by-side comparison across Optimistic, Baseline, Current Custom, and Pessimistic assumptions.'
                      : 'Comparing synthetic baseline turnover against your active What-If retention parameters.'}
                  </p>
                </div>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={deptComparisonData}
                    margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" />
                    <XAxis dataKey="department" tick={{ fontSize: 12, fill: '#333C4B' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#4A5568' }} unit="%" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0B162C',
                        borderColor: '#1D3560',
                        borderRadius: '8px',
                        color: '#FAFAF8',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    {viewMode === 'comparison' ? (
                      <>
                        <Bar dataKey="Optimistic" fill="#1E6B52" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Baseline" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Projected" name="Your Custom Model" fill="#0B162C" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Pessimistic" fill="#9B2C2C" radius={[4, 4, 0, 0]} />
                      </>
                    ) : (
                      <>
                        <Bar dataKey="Baseline" name="Baseline (%)" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Projected" name="Projected (%)" fill="#0B162C" radius={[4, 4, 0, 0]} />
                      </>
                    )}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Secondary Row: Reasons Employees Leave + Tenure Retention Curve */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Departure Drivers */}
              <div className="bg-white border border-[#E4DFD4] rounded-xl p-6">
                <h3 className="font-display text-base font-semibold text-[#0B162C]">
                  Key Departure Drivers (Relative Weight)
                </h3>
                <p className="text-xs text-[#5A6475] mt-0.5 mb-4">
                  Impact of active levers on primary reasons employees leave
                </p>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={adjustedDepartureDrivers}
                      layout="vertical"
                      margin={{ top: 0, right: 12, left: 4, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" />
                      <XAxis type="number" tick={{ fontSize: 11, fill: '#4A5568' }} />
                      <YAxis
                        type="category"
                        dataKey="reason"
                        width={132}
                        tick={{ fontSize: 11, fill: '#333C4B' }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0B162C',
                          borderColor: '#1D3560',
                          borderRadius: '8px',
                          color: '#FAFAF8',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="Baseline" fill="#D8D2C5" radius={[0, 3, 3, 0]} barSize={10} />
                      <Bar dataKey="Projected" fill="#A98646" radius={[0, 3, 3, 0]} barSize={10} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Tenure Band Attrition Profile */}
              <div className="bg-white border border-[#E4DFD4] rounded-xl p-6">
                <h3 className="font-display text-base font-semibold text-[#0B162C]">
                  Attrition Risk by Years of Service (%)
                </h3>
                <p className="text-xs text-[#5A6475] mt-0.5 mb-4">
                  Early-tenure vulnerability vs long-service retention patterns
                </p>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={tenureProjectionData}
                      margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" />
                      <XAxis dataKey="band" tick={{ fontSize: 11, fill: '#333C4B' }} />
                      <YAxis tick={{ fontSize: 11, fill: '#4A5568' }} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0B162C',
                          borderColor: '#1D3560',
                          borderRadius: '8px',
                          color: '#FAFAF8',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Line
                        type="monotone"
                        dataKey="Baseline"
                        stroke="#94A3B8"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        dot={{ r: 3 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="Projected"
                        stroke="#0B162C"
                        strokeWidth={2.5}
                        dot={{ r: 4, fill: '#A98646' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
