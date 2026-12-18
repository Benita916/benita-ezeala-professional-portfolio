import { useState } from 'react';
import { ArrowRight, ExternalLink, Play } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  MULTIDISCIPLINARY_PILLARS,
} from '../data/portfolioConfig';
import { VideoProject } from '../data/videos';
import VideoThumbnail from './VideoThumbnail';

interface HeroSectionProps {
  featuredVideos: VideoProject[];
  onSelectVideo: (video: VideoProject) => void;
}

export default function HeroSection({
  featuredVideos,
  onSelectVideo,
}: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const marqueeItems = [
    ...PORTFOLIO_CONFIG.positioningAreas,
    ...PORTFOLIO_CONFIG.positioningAreas,
  ];

  return (
    <section id="home" className="bg-[#FAFAF8]">
      {/* Split-Screen Editorial Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Executive Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#8B6C32] tracking-wide">
                {PORTFOLIO_CONFIG.brandStatement}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-semibold text-[#0B162C] leading-[1.1] tracking-tight mt-4">
                {PORTFOLIO_CONFIG.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[#333C4B] leading-relaxed mt-6 max-w-2xl">
                {PORTFOLIO_CONFIG.heroIntro}
              </p>

              {/* Two Prominent Calls to Action */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#featured-projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B162C] bg-transparent border border-[#0B162C]/30 hover:border-[#0B162C] hover:bg-[#F4F2EC] rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Let&apos;s Work Together</span>
                </a>
              </div>
            </div>

            {/* Clean Unboxed Professional Credentials Line */}
            <div className="mt-10 pt-6 border-t border-[#E4DFD4]">
              <p className="text-xs font-medium text-[#5A6475]">
                Academic &amp; Professional Foundation
              </p>
              <p className="text-sm text-[#181E29] font-medium mt-1.5 leading-relaxed">
                PhD Corporate Finance · MSc, MBA &amp; BSc Banking and Finance · ACIB · CAMS · GDPR Certified
              </p>
            </div>
          </div>

          {/* Right Column: Conspicuous Executive Corporate Portrait */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[430px] sm:min-h-[500px] lg:min-h-[560px] rounded-2xl overflow-hidden bg-[#0B162C] border border-[#C9A96E]/45 shadow-xl flex flex-col justify-end">
              {!portraitFailed ? (
                <img
                  src={PORTFOLIO_CONFIG.portraitUrl}
                  alt="Corporate portrait of Benedicta Nmachi Ezeala"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B162C] via-[#132445] to-[#070F1F]" />
              )}

              {/* Measured bottom contrast scrim for crisp executive caption legibility */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#070F1F]/92 via-[#070F1F]/28 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10 p-6 sm:p-7 text-[#FAFAF8]">
                <p className="text-xs font-semibold text-[#DFC48D] tracking-wide">
                  PhD Corporate Finance · ACIB · CAMS
                </p>
                <p className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#FAFAF8] mt-1 leading-tight">
                  {PORTFOLIO_CONFIG.fullName}
                </p>
                <p className="text-xs sm:text-sm text-[#D6DCE6] mt-2 leading-relaxed">
                  {PORTFOLIO_CONFIG.supportingBrandStatement}
                </p>
                <div className="mt-4 pt-3.5 border-t border-[#FAFAF8]/15 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <a
                    href={PORTFOLIO_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#DFC48D] hover:text-[#FAFAF8] font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#credentials"
                    className="text-[#CBD5E1] hover:text-[#FAFAF8] font-medium transition-colors whitespace-nowrap"
                  >
                    View Credentials
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Animated Professional Areas Ribbon */}
      <div
        aria-label="Professional disciplines"
        className="border-y border-[#E4DFD4] bg-[#F4F2EC] py-3.5 overflow-hidden"
      >
        <div className="animate-marquee flex items-center gap-8 text-sm font-medium text-[#0B162C]">
          {marqueeItems.map((area, idx) => (
            <span key={`${area}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{area}</span>
              <span aria-hidden="true" className="text-[#A98646]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Multidisciplinary Capabilities Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
            Core Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
            Bridging business understanding, financial rigour, AI technology and creative execution.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t border-[#E4DFD4] pt-10">
          {MULTIDISCIPLINARY_PILLARS.map((pillar) => (
            <div key={pillar.number} className="flex flex-col justify-between">
              <div>
                <span className="font-data text-xs text-[#8B6C32] font-medium">
                  {pillar.number}.
                </span>
                <h3 className="font-display text-xl font-semibold text-[#0B162C] mt-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed mt-2.5">
                  {pillar.summary}
                </p>
              </div>
              <a
                href={`#${pillar.sectionId}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B162C] hover:text-[#8B6C32] mt-4 transition-colors"
              >
                <span>Explore discipline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Prominent Featured Projects Spotlight (Homepage) */}
      <div id="featured-projects" className="bg-[#0B162C] text-[#F4F2EC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3560] pb-6">
            <div>
              <p className="text-xs font-semibold text-[#DFC48D] tracking-wide">
                Selected Technical &amp; Analytical Solutions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAFAF8] mt-2">
                Featured Projects
              </h2>
            </div>
            <p className="text-sm text-[#CBD5E1] max-w-md">
              Deployed applications, interactive analytics demonstrations, and applied AI solutions built to solve practical organisational challenges.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Forge Oil & Gas Live Deployed Dashboard */}
            <article className="bg-[#112240] border border-[#1E3A66] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#DFC48D] font-medium">
                  Live Deployed Web Application · HR Analytics
                </p>
                <h3 className="font-display text-xl font-semibold text-[#FAFAF8] mt-2.5 leading-snug">
                  Forge Oil &amp; Gas – Interactive HR Attrition Analytics Dashboard
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mt-3">
                  Interactive workforce intelligence dashboard examining employee attrition rates, departmental turnover patterns, and underlying departure drivers, deployed live on Vercel.
                </p>
                <p className="text-xs text-[#94A3B8] mt-4">
                  Business Analytics · HR Analytics · Data Visualisation · Vercel Deployment
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#1E3A66] flex flex-wrap items-center gap-3">
                <a
                  href={PORTFOLIO_CONFIG.forgeDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Explore Live Dashboard</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#forge-dashboard"
                  className="text-xs font-medium text-[#CBD5E1] hover:text-[#FAFAF8] underline underline-offset-4 whitespace-nowrap"
                >
                  Project Details
                </a>
              </div>
            </article>

            {/* 2. Transpetro Energy Limited — Organisational Website */}
            <article className="bg-[#112240] border border-[#1E3A66] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#DFC48D] font-medium">
                  Live Organisational Website · Web Design &amp; Development
                </p>
                <h3 className="font-display text-xl font-semibold text-[#FAFAF8] mt-2.5 leading-snug">
                  Transpetro Energy Limited – Corporate Website
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mt-3">
                  Designed and built a professional corporate website for Transpetro Energy Limited, presenting the organisation&apos;s petroleum products, operations, services, and corporate presence online.
                </p>
                <p className="text-xs text-[#94A3B8] mt-4">
                  Website Design &amp; Development · Corporate Digital Presence · Responsive Web
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#1E3A66] flex flex-wrap items-center gap-3">
                <a
                  href={PORTFOLIO_CONFIG.transpetroWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#web-development"
                  className="text-xs font-medium text-[#CBD5E1] hover:text-[#FAFAF8] underline underline-offset-4 whitespace-nowrap"
                >
                  Web Portfolio Details
                </a>
              </div>
            </article>

            {/* 3. BEN HR AI Chatbot */}
            <article className="bg-[#112240] border border-[#1E3A66] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#DFC48D] font-medium">
                  Applied AI · Interactive Demonstration
                </p>
                <h3 className="font-display text-xl font-semibold text-[#FAFAF8] mt-2.5 leading-snug">
                  BEN HR – AI-Powered HR Policy Chatbot
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mt-3">
                  Conversational employee self-service assistant engineered to answer questions on HR policies, procedures, leave, and workplace governance with clarity.
                </p>
                <p className="text-xs text-[#94A3B8] mt-4">
                  AI Chatbot Development · Employee Self-Service · HR Knowledge Access
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#1E3A66] flex items-center justify-between">
                <a
                  href="#ben-hr"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FAFAF8] bg-[#1D3560] hover:bg-[#27467C] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Test Interactive Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>

            {/* 4. HR Attrition What-If Simulator */}
            <article className="bg-[#112240] border border-[#1E3A66] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#DFC48D] font-medium">
                  Scenario Planning · Demonstration Dataset
                </p>
                <h3 className="font-display text-xl font-semibold text-[#FAFAF8] mt-2.5 leading-snug">
                  HR Attrition Analytics &amp; What-If Simulator
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed mt-3">
                  Interactive scenario planning tool exploring optimistic, pessimistic, and custom retention levers to illustrate how assumptions alter projected workforce attrition.
                </p>
                <p className="text-xs text-[#94A3B8] mt-4">
                  Scenario Modelling · Recharts Visualisation · Retention Strategy
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#1E3A66] flex items-center justify-between">
                <a
                  href="#attrition-simulator"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FAFAF8] bg-[#1D3560] hover:bg-[#27467C] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Launch Simulator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Featured Video Projects Preview (Positioned after main featured projects and before services) */}
      <div className="bg-[#F4F2EC] border-b border-[#E4DFD4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
                Digital Creativity &amp; Thought Leadership
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B162C] mt-1.5">
                Featured Video Projects
              </h2>
            </div>
            <a
              href="#video-portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>Explore My Video Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredVideos.slice(0, 3).map((video) => (
              <article
                key={video.id}
                className="group bg-white border border-[#E4DFD4] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#C9A96E] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  className="text-left focus-visible:outline-none w-full"
                  aria-label={`Watch ${video.title}`}
                >
                  <VideoThumbnail
                    videoId={video.videoId}
                    title={video.title}
                    subCategory={video.subCategory}
                    compact
                  />
                  <div className="p-5">
                    <p className="text-xs text-[#8B6C32] font-medium">
                      {video.subCategory}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#0B162C] mt-1.5 leading-snug group-hover:text-[#1D3560]">
                      {video.title}
                    </h3>
                    <p className="text-sm text-[#4A5568] mt-2 line-clamp-2 leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </button>
                <div className="px-5 pb-4 pt-2 border-t border-[#F1EDE4] flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => onSelectVideo(video)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0B162C] hover:text-[#8B6C32] transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch Video</span>
                  </button>
                  <span className="text-[#5A6475]">
                    {video.isEducational ? 'Educational' : 'Corporate Ad'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
