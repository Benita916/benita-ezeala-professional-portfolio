import { useState } from 'react';
import { ArrowRight, Download, FileText, ExternalLink } from 'lucide-react';
import {
  SERVICES,
  ServiceItem,
  ACADEMIC_CREDENTIALS,
  PROFESSIONAL_CREDENTIALS,
  PORTFOLIO_CONFIG,
} from '../data/portfolioConfig';

interface ServicesAndCredentialsSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

type ServiceFilter = 'All' | ServiceItem['category'];

const SERVICE_FILTERS: ServiceFilter[] = [
  'All',
  'AI & Digital Media',
  'Business & HR Analytics',
  'Regulatory & Governance',
];

export default function ServicesAndCredentialsSection({
  onEnquireService,
}: ServicesAndCredentialsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('All');

  const visibleServices =
    activeFilter === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeFilter);

  return (
    <>
      {/* Section 12: Professional Services */}
      <section
        id="services"
        className="bg-[#F4F2EC] py-20 lg:py-24 border-b border-[#E4DFD4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
                Professional Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
                Multidisciplinary consulting, analytics, AI development and digital production.
              </h2>
              <p className="text-[15px] text-[#333C4B] leading-relaxed mt-3">
                Select any service below to pre-fill a direct project enquiry tailored to your organisation&apos;s goals.
              </p>
            </div>

            {/* Category Filter Controls */}
            <div
              role="group"
              aria-label="Filter professional services"
              className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-lg border border-[#E4DFD4] self-start lg:self-auto"
            >
              {SERVICE_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    activeFilter === filter
                      ? 'bg-[#0B162C] text-[#FAFAF8]'
                      : 'text-[#4A5568] hover:text-[#0B162C]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* 13 Service Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#E4DFD4] rounded-xl p-6 flex flex-col justify-between hover:border-[#C9A96E] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-data text-[#8B6C32] font-medium">
                      {service.number}.
                    </span>
                    <span className="text-[#5A6475]">{service.category}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0B162C] mt-2.5 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed mt-2.5">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1EDE4] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B162C] hover:text-[#8B6C32] transition-colors"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {service.id === 'website-design' && (
                    <a
                      href={PORTFOLIO_CONFIG.transpetroWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#8B6C32] hover:text-[#0B162C] whitespace-nowrap"
                    >
                      <span>View Live Work</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Explicit Professional Scope Clarification (No Legal Representation Claim) */}
          <div className="mt-8 pt-6 border-t border-[#DED8CA] text-xs text-[#5A6475] leading-relaxed">
            <strong className="font-semibold text-[#0B162C]">Professional Advisory Note:</strong>{' '}
            Regulatory compliance consulting, AML/KYC research, and Data Protection/GDPR support are provided for educational, operational, and governance advisory purposes. They do not constitute formal legal representation and do not guarantee specific regulatory determinations or outcomes.
          </div>
        </div>
      </section>

      {/* Section 13: Education and Professional Credentials */}
      <section
        id="credentials"
        className="bg-[#FAFAF8] py-20 lg:py-24 border-b border-[#E4DFD4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
                Education &amp; Professional Credentials
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
                Distinguished academic scholarship and specialist certifications.
              </h2>
            </div>

            {/* Downloadable CV Action (Honest Handling When CV File Is Not Yet Supplied) */}
            <div className="flex flex-wrap items-center gap-3">
              {PORTFOLIO_CONFIG.cvUrl ? (
                <a
                  href={PORTFOLIO_CONFIG.cvUrl}
                  download={PORTFOLIO_CONFIG.cvFileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Executive CV (PDF)</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onEnquireService('Executive CV / Credential Request')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request Full CV via Enquiry</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Academic Qualifications */}
            <div className="lg:col-span-5 bg-[#0B162C] text-[#FAFAF8] rounded-xl p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#DFC48D]">
                  Academic Qualifications
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#FAFAF8] mt-1.5">
                  Corporate Finance &amp; Banking Scholarship
                </h3>

                <ul className="mt-6 divide-y divide-[#1D3560]">
                  {ACADEMIC_CREDENTIALS.map((cred) => (
                    <li key={`${cred.degree}-${cred.field}`} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-display text-lg font-semibold text-[#FAFAF8]">
                          {cred.degree} in {cred.field}
                        </h4>
                        <span className="text-xs text-[#DFC48D] whitespace-nowrap">
                          {cred.level}
                        </span>
                      </div>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed mt-1.5">
                        {cred.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#1D3560] text-xs text-[#94A3B8]">
                {PORTFOLIO_CONFIG.cvUrl
                  ? 'Verified executive CV available for direct PDF download above.'
                  : 'Direct CV download activates automatically once the PDF file is added to public/assets/ and linked in src/data/portfolioConfig.ts.'}
              </div>
            </div>

            {/* Professional Qualifications & Specialist Certifications */}
            <div className="lg:col-span-7 bg-white border border-[#E4DFD4] rounded-xl p-7 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#ECE8DF] pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#8B6C32]">
                    Professional Designations &amp; Specialist Areas
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#0B162C] mt-1">
                    Chartered, Compliance &amp; AI Credentials
                  </h3>
                </div>
                <span className="text-xs text-[#5A6475]">
                  Certificate slots ready for verification links
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROFESSIONAL_CREDENTIALS.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-4 bg-[#FAFAF8] border border-[#ECE8DF] rounded-lg flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs text-[#8B6C32] font-medium">
                          {cert.domain}
                        </p>
                        {cert.abbreviation && (
                          <span className="font-data text-xs font-semibold text-[#0B162C]">
                            {cert.abbreviation}
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-[#0B162C] mt-1.5 leading-snug">
                        {cert.title}
                      </h4>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#ECE8DF] flex items-center justify-between text-[11px]">
                      {cert.certificateUrl ? (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0B162C] hover:text-[#8B6C32]"
                        >
                          <span>View Supporting Certificate</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[#718096]">
                          Supporting document available on request
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
