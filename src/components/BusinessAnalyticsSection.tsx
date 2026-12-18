import { useState } from 'react';
import { ExternalLink, Monitor, Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  BUSINESS_ANALYTICS_CAPABILITIES,
  PORTFOLIO_CONFIG,
} from '../data/portfolioConfig';
import { SAMPLE_BI_SEGMENTS } from '../data/attritionData';

const FORGE_KEY_AREAS = [
  'Employee attrition rate analysis',
  'Workforce turnover patterns',
  'Reasons for employee departures',
  'Employee retention analysis',
  'HR performance indicators',
  'Interactive data visualisation',
  'Business intelligence and analytical reporting',
  'Data-driven workforce management',
];

const FORGE_SKILLS = [
  'Business analytics',
  'HR analytics',
  'Data interpretation',
  'Interactive dashboard development',
  'Workforce intelligence',
  'Data visualisation',
  'Business problem-solving',
  'Web application deployment using Vercel',
];

export default function BusinessAnalyticsSection() {
  const [selectedSegment, setSelectedSegment] = useState<'enterprise' | 'financial' | 'operations'>('enterprise');
  const [showLiveEmbed, setShowLiveEmbed] = useState(true);
  const [showExpandedDetails, setShowExpandedDetails] = useState(false);

  const segmentData = SAMPLE_BI_SEGMENTS[selectedSegment];

  return (
    <section id="analytics" className="bg-[#FAFAF8] py-20 lg:py-24 border-b border-[#E4DFD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Business Analytics & Power BI Practice */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
              Business Analytics &amp; Power BI
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
              Translating business requirements into clear, executive-ready intelligence.
            </h2>
            <p className="text-[15px] text-[#333C4B] leading-relaxed mt-4">
              Effective analytics starts long before charts are drawn. I work closely with stakeholders to understand operational bottlenecks, document user stories and functional requirements, define meaningful KPIs, and deliver Power BI and web-based dashboards that support real management decisions.
            </p>

            <div className="mt-8 pt-6 border-t border-[#E4DFD4]">
              <h3 className="text-xs font-semibold text-[#5A6475] mb-3">
                Core Business Analysis &amp; BI Capabilities
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#181E29]">
                {BUSINESS_ANALYTICS_CAPABILITIES.map((item) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <span className="text-[#A98646] text-xs" aria-hidden="true">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Sample Executive BI Dashboard */}
          <div className="lg:col-span-7 bg-white border border-[#E4DFD4] rounded-xl p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ECE8DF] pb-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B162C]">
                  Sample Executive Business Intelligence View
                </h3>
                <p className="text-xs text-[#5A6475] mt-0.5">
                  Demonstration Data · Illustrative Power BI-style performance reporting
                </p>
              </div>

              {/* Interactive Segment Filter Control */}
              <div
                role="group"
                aria-label="Select business unit"
                className="inline-flex items-center p-1 bg-[#F4F2EC] rounded-lg self-start"
              >
                {(
                  [
                    { key: 'enterprise', label: 'Enterprise' },
                    { key: 'financial', label: 'Financial' },
                    { key: 'operations', label: 'Operations' },
                  ] as const
                ).map((seg) => (
                  <button
                    key={seg.key}
                    type="button"
                    onClick={() => setSelectedSegment(seg.key)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      selectedSegment === seg.key
                        ? 'bg-[#0B162C] text-[#FAFAF8]'
                        : 'text-[#4A5568] hover:text-[#0B162C]'
                    }`}
                  >
                    {seg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* KPI Summary Row */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {segmentData.kpiSummary.map((item) => (
                <div
                  key={item.kpi}
                  className="bg-[#FAFAF8] border border-[#ECE8DF] rounded-lg px-4 py-3"
                >
                  <p className="text-xs text-[#5A6475]">{item.kpi}</p>
                  <p className="font-data text-2xl font-medium text-[#0B162C] mt-1 tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#8B6C32] font-medium mt-0.5">
                    {item.delta}
                  </p>
                </div>
              ))}
            </div>

            {/* Recharts Composed Chart */}
            <div className="mt-6 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={segmentData.quarters}
                  margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" />
                  <XAxis dataKey="quarter" tick={{ fontSize: 12, fill: '#4A5568' }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 12, fill: '#4A5568' }} />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 12, fill: '#8B6C32' }}
                    unit="%"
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
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    yAxisId="left"
                    dataKey="revenueIndex"
                    name="Revenue Index (Sample)"
                    fill="#0B162C"
                    radius={[4, 4, 0, 0]}
                    barSize={26}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="budgetTarget"
                    name="Budget Target"
                    fill="#C9A96E"
                    radius={[4, 4, 0, 0]}
                    barSize={26}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="operatingMargin"
                    name="Operating Margin (%)"
                    stroke="#8B6C32"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#0B162C' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Part 2: Featured Deployed Project — Forge Oil & Gas HR Attrition Analytics Dashboard */}
        <div
          id="forge-dashboard"
          className="mt-20 pt-16 border-t border-[#E4DFD4]"
        >
          <div className="bg-[#0B162C] text-[#FAFAF8] rounded-2xl overflow-hidden border border-[#1D3560]">
            {/* Top Project Header */}
            <div className="p-7 sm:p-10 border-b border-[#1D3560] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-[#DFC48D] tracking-wide">
                  Featured Deployed Application · Business Analytics · HR Analytics · Interactive Data Visualisation · Workforce Intelligence
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAFAF8] mt-2.5 leading-tight">
                  Forge Oil &amp; Gas – Interactive HR Attrition Analytics Dashboard
                </h3>
                <p className="text-sm sm:text-[15px] text-[#D6DCE6] leading-relaxed mt-4">
                  I developed and deployed an interactive HR analytics dashboard for Forge Oil &amp; Gas, focusing on employee attrition rates, workforce turnover patterns and the underlying reasons employees leave an organisation. The project demonstrates my ability to transform workforce data into meaningful business intelligence that can support HR management, workforce planning and employee retention decisions.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={PORTFOLIO_CONFIG.forgeDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Explore Live Dashboard</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowLiveEmbed((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#FAFAF8] bg-[#162B52] hover:bg-[#1E3A6D] border border-[#2A497F] rounded-md transition-colors whitespace-nowrap"
                >
                  {showLiveEmbed ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide Embedded Preview</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Show Live Preview</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Application Embedded Preview Frame */}
            <div className="p-6 sm:p-8 bg-[#081225]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs text-[#94A3B8]">
                <div className="flex items-center gap-2 min-w-0">
                  <Monitor className="w-4 h-4 text-[#DFC48D] shrink-0" />
                  <span className="truncate font-data text-[#CBD5E1]">
                    {PORTFOLIO_CONFIG.forgeDashboardUrl}
                  </span>
                </div>
                <span>
                  Live Vercel deployment · Open in a new tab for full-screen exploration
                </span>
              </div>

              {showLiveEmbed ? (
                <div className="rounded-xl overflow-hidden border border-[#1E3A66] bg-[#0F1E3A]">
                  <iframe
                    src={PORTFOLIO_CONFIG.forgeDashboardUrl}
                    title="Forge Oil & Gas – Interactive HR Attrition Analytics Dashboard Live Preview"
                    className="w-full h-[520px] sm:h-[600px] border-0 bg-white"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                  <div className="px-4 py-2.5 bg-[#0B162C] border-t border-[#1E3A66] flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                    <span>
                      If your browser security settings restrict embedded preview frames, open the live application directly.
                    </span>
                    <a
                      href={PORTFOLIO_CONFIG.forgeDashboardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#DFC48D] hover:underline font-medium inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Launch Full Application</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#1E3A66] bg-[#10203D] p-8 text-center">
                  <p className="font-display text-xl text-[#FAFAF8]">
                    Live Embedded Preview Paused
                  </p>
                  <p className="text-sm text-[#CBD5E1] mt-2 max-w-xl mx-auto">
                    Click &ldquo;Show Live Preview&rdquo; above to view the interactive Vercel deployment inline, or open the full dashboard directly in a new browser tab.
                  </p>
                  <a
                    href={PORTFOLIO_CONFIG.forgeDashboardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors"
                  >
                    <span>Explore Live Dashboard</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Key Areas & Skills Demonstrated + Expandable Presentation */}
            <div className="p-7 sm:p-10 bg-[#0B162C] border-t border-[#1D3560]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-semibold text-[#DFC48D] tracking-wide">
                    Key Analytical Areas Showcased
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#D6DCE6]">
                    {FORGE_KEY_AREAS.map((area) => (
                      <li key={area} className="flex items-baseline gap-2">
                        <span className="text-[#C9A96E]" aria-hidden="true">·</span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#DFC48D] tracking-wide">
                    Skills &amp; Capabilities Demonstrated
                  </h4>
                  <p className="mt-3 text-sm text-[#D6DCE6] leading-loose">
                    {FORGE_SKILLS.join('  ·  ')}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#1D3560]">
                <button
                  type="button"
                  onClick={() => setShowExpandedDetails((prev) => !prev)}
                  aria-expanded={showExpandedDetails}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#DFC48D] hover:text-[#FAFAF8] transition-colors"
                >
                  <span>
                    {showExpandedDetails
                      ? 'Hide Project Positioning & Architecture Overview'
                      : 'View Expanded Project Presentation'}
                  </span>
                  {showExpandedDetails ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {showExpandedDetails && (
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#CBD5E1] leading-relaxed">
                    <div>
                      <p className="font-semibold text-[#FAFAF8] mb-1">
                        From Analysis to Deployed Solution
                      </p>
                      <p>
                        This portfolio project demonstrates the complete path from interpreting workforce datasets to developing, deploying, and presenting an interactive web analytics application on Vercel.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#FAFAF8] mb-1">
                        Decision-Support Orientation
                      </p>
                      <p>
                        Designed to connect raw HR attrition indicators with practical workforce planning—enabling leaders to inspect turnover distribution and departure drivers directly inside the live dashboard.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#FAFAF8] mb-1">
                        Transparent Representation
                      </p>
                      <p>
                        All live metrics, charts, and analytical views are accessible directly within the deployed application at forge-hr-three.vercel.app rather than summarised with invented outcomes here.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
