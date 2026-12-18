import { Play, ExternalLink } from 'lucide-react';
import {
  COMPLIANCE_AREAS,
  CORPORATE_FINANCE_AREAS,
  PROFILE_LINKS,
} from '../data/portfolioConfig';
import { VideoProject } from '../data/videos';
import VideoThumbnail from './VideoThumbnail';

interface ComplianceAndFinanceSectionProps {
  educationalVideos: VideoProject[];
  onSelectVideo: (video: VideoProject) => void;
}

export default function ComplianceAndFinanceSection({
  educationalVideos,
  onSelectVideo,
}: ComplianceAndFinanceSectionProps) {
  const youtubeChannelLink = PROFILE_LINKS.find((l) => l.id === 'youtube');

  return (
    <>
      {/* Section 10: Regulatory Compliance and Financial Crime Education */}
      <section
        id="compliance"
        className="bg-[#0B162C] text-[#FAFAF8] py-20 lg:py-24 border-b border-[#1D3560]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-[#1D3560] pb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#DFC48D] tracking-wide">
                Regulatory Compliance &amp; Financial Crime Education
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAFAF8] mt-2 leading-tight">
                Practitioner authority paired with clear, public financial crime education.
              </h2>
              <p className="text-[15px] text-[#D6DCE6] leading-relaxed mt-4">
                Backed by Certified Anti-Money Laundering Specialist (CAMS), Associate of the Chartered Institute of Bankers (ACIB), and Data Protection &amp; GDPR certification, I bridge institutional compliance standards with accessible YouTube education on regulatory obligations, corporate transparency, and fraud prevention.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:items-end justify-end gap-3">
              <p className="text-xs text-[#CBD5E1] sm:text-right">
                CAMS · ACIB · Data Protection &amp; GDPR · Financial Crime Educator
              </p>
              {youtubeChannelLink?.url ? (
                <a
                  href={youtubeChannelLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Subscribe on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href={educationalVideos[0]?.youtubeUrl || '#video-portfolio'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Watch Educational Series on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* 11 Compliance & Financial Crime Knowledge Domains */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
            {COMPLIANCE_AREAS.map((area) => (
              <div
                key={area.title}
                className="border-t border-[#1D3560] pt-4"
              >
                <h3 className="text-base font-semibold text-[#FAFAF8]">
                  {area.title}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mt-1.5">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Dedicated YouTube Educational Channel Showcase */}
          <div className="mt-16 pt-12 border-t border-[#1D3560]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#DFC48D]">
                  YouTube Educational Platform
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAF8] mt-1.5">
                  Published Compliance, AML &amp; Financial Awareness Videos
                </h3>
              </div>
              <p className="text-xs text-[#94A3B8]">
                Click any episode to watch in the embedded player
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {educationalVideos.map((video) => (
                <article
                  key={video.id}
                  className="group bg-[#112240] border border-[#1E3A66] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#C9A96E] transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectVideo(video)}
                      className="w-full text-left block focus-visible:outline-none"
                      aria-label={`Play ${video.title}`}
                    >
                      <VideoThumbnail
                        videoId={video.videoId}
                        title={video.title}
                        subCategory={video.subCategory}
                        compact
                      />
                    </button>
                    <div className="p-4">
                      <p className="text-[11px] text-[#DFC48D] font-medium">
                        {video.subCategory}
                      </p>
                      <h4 className="font-display text-base font-semibold text-[#FAFAF8] mt-1.5 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectVideo(video)}
                          className="text-left hover:text-[#DFC48D] transition-colors"
                        >
                          {video.title}
                        </button>
                      </h4>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed mt-2">
                        {video.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-3 border-t border-[#1E3A66] flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectVideo(video)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#DFC48D] hover:text-[#FAFAF8] transition-colors"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Watch Video</span>
                    </button>
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#94A3B8] hover:text-[#FAFAF8] transition-colors"
                    >
                      YouTube
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Corporate Finance and Financial Intelligence */}
      <section
        id="corporate-finance"
        className="bg-[#FAFAF8] py-20 lg:py-24 border-b border-[#E4DFD4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
                Corporate Finance &amp; Financial Intelligence
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
                Doctoral financial rigour strengthened by modern AI and analytics.
              </h2>
              <p className="text-[15px] text-[#333C4B] leading-relaxed mt-4">
                Grounded in a <strong className="font-semibold text-[#0B162C]">PhD in Corporate Finance</strong> alongside MSc, MBA, and BSc degrees in Banking and Finance, my approach pairs classical corporate finance discipline with contemporary business intelligence and AI-assisted analytical tools.
              </p>
              <p className="text-[15px] text-[#333C4B] leading-relaxed mt-3">
                By uniting structured financial modelling, valuation principles, and investment appraisal with automated reporting and visual dashboards, organisations gain clearer visibility into performance drivers, capital efficiency, and strategic trade-offs.
              </p>

              <div className="mt-8 bg-[#F4F2EC] border border-[#E4DFD4] rounded-xl p-6">
                <p className="font-display text-lg font-semibold text-[#0B162C]">
                  Traditional Finance Meets Modern Intelligence
                </p>
                <p className="text-sm text-[#4A5568] leading-relaxed mt-2">
                  Financial models only create value when decision-makers can interrogate assumptions rapidly. Combining corporate finance methodology with Power BI and AI workflows accelerates sensitivity analysis, narrative reporting, and executive alignment.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CORPORATE_FINANCE_AREAS.map((area, idx) => (
                <div
                  key={area.title}
                  className="bg-white border border-[#E4DFD4] rounded-xl p-6"
                >
                  <span className="font-data text-xs text-[#8B6C32]">
                    0{idx + 1}.
                  </span>
                  <h3 className="text-base font-semibold text-[#0B162C] mt-1.5">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed mt-2">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
