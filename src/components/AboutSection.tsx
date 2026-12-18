import { TIMELINE_STAGES } from '../data/portfolioConfig';

const MULTIDISCIPLINARY_DOMAINS = [
  'Business',
  'Finance',
  'Technology',
  'Artificial Intelligence',
  'Data',
  'People & Organisational Processes',
  'Regulatory Governance',
  'Digital Communication',
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#FAFAF8] py-20 lg:py-24 border-b border-[#E4DFD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Biography Narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
              About Benedicta Nmachi Ezeala
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
              Academic depth, banking discipline, and modern technological execution.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] text-[#333C4B] leading-relaxed">
              <p>
                My professional journey began in banking and financial services—an environment where precision, institutional governance, and sound commercial judgment are non-negotiable. Building on a comprehensive academic progression spanning a BSc, MBA, and MSc in Banking and Finance through to a <strong className="font-semibold text-[#0B162C]">PhD in Corporate Finance</strong>, I developed a deep appreciation for how capital, risk, and strategy shape organisational resilience.
              </p>
              <p>
                Alongside formal banking qualifications (<strong className="font-semibold text-[#0B162C]">ACIB</strong>), I expanded into regulatory compliance, financial crime prevention (<strong className="font-semibold text-[#0B162C]">CAMS</strong>), and Data Protection and GDPR governance. Recognising that complex compliance and financial principles often remain inaccessible to the people who need them most, I began translating these subjects into structured educational content on YouTube.
              </p>
              <p>
                Today, my work sits at the intersection of business intelligence, applied artificial intelligence, finance, web development, and digital creativity. Whether gathering business requirements, engineering interactive HR and Power BI dashboards, building conversational policy assistants like BEN HR, designing and developing professional websites for organisations such as Transpetro Energy Limited, or producing AI-assisted corporate advertising videos, I focus on one objective: understanding the underlying business problem first, then delivering a practical, intelligent solution.
              </p>
            </div>

            {/* Multidisciplinary Positioning Strip */}
            <div className="mt-8 pt-6 border-t border-[#E4DFD4]">
              <p className="text-xs font-semibold text-[#5A6475]">
                A Multidisciplinary Lens Across Eight Interconnected Areas
              </p>
              <p className="mt-2.5 text-sm text-[#0B162C] font-medium leading-loose">
                {MULTIDISCIPLINARY_DOMAINS.join('  ·  ')}
              </p>
            </div>
          </div>

          {/* Right: Structured Academic & Professional Progression Timeline */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#E4DFD4] rounded-xl p-6 sm:p-8">
              <div className="flex items-baseline justify-between border-b border-[#ECE8DF] pb-4">
                <h3 className="font-display text-xl font-semibold text-[#0B162C]">
                  Academic &amp; Professional Progression
                </h3>
                <span className="font-data text-xs text-[#8B6C32]">5 Stages</span>
              </div>

              <ol className="mt-6 space-y-6">
                {TIMELINE_STAGES.map((item, idx) => (
                  <li
                    key={item.title}
                    className={`relative pl-8 ${
                      idx < TIMELINE_STAGES.length - 1 ? 'pb-6 border-b border-[#F1EDE4]' : ''
                    }`}
                  >
                    <span
                      className="font-data text-xs font-medium text-[#8B6C32] absolute left-0 top-0.5"
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-[#0B162C]">
                        {item.title}
                      </h4>
                      <span className="text-xs text-[#5A6475] font-medium">
                        {item.stage}
                      </span>
                    </div>
                    <p className="text-xs text-[#8B6C32] font-medium mt-1">
                      {item.focus}
                    </p>
                    <p className="text-sm text-[#4A5568] leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
