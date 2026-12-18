import { useState } from 'react';
import { Play, ExternalLink, Plus, Check, Copy, X, Globe } from 'lucide-react';
import {
  VideoProject,
  VideoCategoryKey,
  VIDEO_CATEGORIES,
  AI_VIDEO_PRODUCTION_CAPABILITIES,
  extractYouTubeId,
} from '../data/videos';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import VideoThumbnail from './VideoThumbnail';

interface VideoPortfolioSectionProps {
  videos: VideoProject[];
  onSelectVideo: (video: VideoProject) => void;
  onAddVideo: (video: VideoProject) => void;
}

const DIGITAL_CREATIVITY_CAPABILITIES = [
  'AI video editing',
  'AI video generation',
  'Promotional advertisements',
  'Corporate advertising',
  'Product marketing videos',
  'Brand storytelling',
  'Social media video content',
  'YouTube educational videos',
  'Marketing content creation',
];

export default function VideoPortfolioSection({
  videos,
  onSelectVideo,
  onAddVideo,
}: VideoPortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<VideoCategoryKey>('all');
  const [managerOpen, setManagerOpen] = useState(false);

  // Add-video utility state (supports easy video management without rebuilding)
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<VideoCategoryKey, 'all'>>('ai-video-creation');
  const [newSubCategory, setNewSubCategory] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [managerError, setManagerError] = useState<string | null>(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [lastAddedSnippet, setLastAddedSnippet] = useState<string | null>(null);

  const transpetroVideo = videos.find((v) => v.id === 'transpetro-energy-ad') || videos[0];
  const greyfieldVideo = videos.find((v) => v.id === 'greyfield-hotel-ad');

  const filteredVideos =
    activeCategory === 'all'
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  const handleAddVideoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setManagerError(null);
    const extractedId = extractYouTubeId(newUrl);
    if (!extractedId) {
      setManagerError('Please enter a valid YouTube URL (e.g. https://youtu.be/... or https://www.youtube.com/watch?v=...).');
      return;
    }
    if (newTitle.trim().length < 3) {
      setManagerError('Please enter a descriptive project title.');
      return;
    }
    if (newDescription.trim().length < 10) {
      setManagerError('Please enter a short description of the video.');
      return;
    }

    const catMeta = VIDEO_CATEGORIES.find((c) => c.key === newCategory)!;
    const entry: VideoProject = {
      id: `custom-${extractedId}-${Date.now()}`,
      title: newTitle.trim(),
      youtubeUrl: `https://youtu.be/${extractedId}`,
      videoId: extractedId,
      category: newCategory,
      categoryLabel: catMeta.label,
      subCategory: newSubCategory.trim() || catMeta.shortLabel,
      description: newDescription.trim(),
      thumbnail: `https://i.ytimg.com/vi/${extractedId}/hqdefault.jpg`,
      featured: false,
      isEducational: newCategory === 'educational-tutorials',
    };

    onAddVideo(entry);
    setActiveCategory(newCategory);
    setLastAddedSnippet(JSON.stringify(entry, null, 2));
    setNewUrl('');
    setNewTitle('');
    setNewSubCategory('');
    setNewDescription('');
  };

  const handleCopySnippet = async () => {
    if (!lastAddedSnippet) return;
    try {
      await navigator.clipboard.writeText(lastAddedSnippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2500);
    } catch {
      setCopiedSnippet(false);
    }
  };

  return (
    <section id="digital-creativity" className="bg-[#FAFAF8] py-20 lg:py-24 border-b border-[#E4DFD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Digital Creativity & AI Video Production Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
              Digital Creativity &amp; AI Video Production
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
              Visual storytelling for corporate brands and complex professional education.
            </h2>
            <p className="text-[15px] text-[#333C4B] leading-relaxed mt-4">
              Combining strategic business understanding with AI-assisted video editing and production, I create clear, high-impact visual communications across two distinct pillars: commercial brand advertising and original educational thought leadership.
            </p>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-[#E4DFD4] lg:pl-8">
            <p className="text-xs font-semibold text-[#5A6475]">Creative &amp; Production Scope</p>
            <p className="mt-2 text-sm text-[#0B162C] leading-relaxed">
              {DIGITAL_CREATIVITY_CAPABILITIES.join(' · ')}
            </p>
          </div>
        </div>

        {/* Featured Commercial & Hospitality Highlights */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Project 1: Transpetro Energy Limited — Primary Corporate Advertising Showcase */}
          <article className="lg:col-span-7 bg-[#0B162C] text-[#FAFAF8] rounded-xl overflow-hidden border border-[#1D3560] flex flex-col justify-between">
            <div>
              <button
                type="button"
                onClick={() => onSelectVideo(transpetroVideo)}
                className="group w-full text-left block focus-visible:outline-none"
                aria-label={`Play ${transpetroVideo.title}`}
              >
                <VideoThumbnail
                  videoId={transpetroVideo.videoId}
                  title={transpetroVideo.title}
                  subCategory={transpetroVideo.subCategory}
                />
              </button>
              <div className="p-6 sm:p-8">
                <p className="text-xs text-[#DFC48D] font-medium">
                  Featured Corporate Advertising Project · Energy &amp; Petroleum Sector
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#FAFAF8] mt-2">
                  {transpetroVideo.title}
                </h3>
                <p className="text-sm text-[#D6DCE6] leading-relaxed mt-3">
                  {transpetroVideo.description} Created to showcase petroleum products, business operations, services, and investment opportunities with executive visual clarity.
                </p>

                {transpetroVideo.highlights && (
                  <ul className="mt-5 pt-5 border-t border-[#1D3560] grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#CBD5E1]">
                    {transpetroVideo.highlights.map((h) => (
                      <li key={h} className="flex items-baseline gap-2">
                        <span className="text-[#DFC48D]" aria-hidden="true">·</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectVideo(transpetroVideo)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Video</span>
              </button>
              <a
                href={transpetroVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] hover:text-[#FAFAF8] underline underline-offset-4 whitespace-nowrap"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          {/* Project 2: Greyfield Hotel, Benin City — Live Promotional Advertisement */}
          <article className="lg:col-span-5 bg-white border border-[#E4DFD4] rounded-xl overflow-hidden flex flex-col justify-between">
            <div>
              {greyfieldVideo ? (
                <button
                  type="button"
                  onClick={() => onSelectVideo(greyfieldVideo)}
                  className="group w-full text-left block focus-visible:outline-none"
                  aria-label={`Play ${greyfieldVideo.title}`}
                >
                  <VideoThumbnail
                    videoId={greyfieldVideo.videoId}
                    title={greyfieldVideo.title}
                    subCategory={greyfieldVideo.subCategory}
                  />
                </button>
              ) : null}

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#8B6C32]">
                  Project 02 · Hospitality Promotional Advertising
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#0B162C] mt-1.5">
                  {greyfieldVideo ? greyfieldVideo.title : 'Greyfield Hotel, Benin City'}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed mt-3">
                  {greyfieldVideo
                    ? greyfieldVideo.description
                    : 'Promotional advertising and brand storytelling showcase for Greyfield Hotel in Benin City.'}
                </p>

                {greyfieldVideo?.highlights && (
                  <ul className="mt-5 pt-5 border-t border-[#ECE8DF] space-y-2 text-xs text-[#4A5568]">
                    {greyfieldVideo.highlights.map((h) => (
                      <li key={h} className="flex items-baseline gap-2">
                        <span className="text-[#A98646]" aria-hidden="true">·</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {greyfieldVideo && (
              <div className="px-6 sm:px-8 pb-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectVideo(greyfieldVideo)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Video</span>
                </button>
                <a
                  href={greyfieldVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6475] hover:text-[#0B162C] underline underline-offset-4 whitespace-nowrap"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </article>
        </div>

        {/* Organisational Website Design & Development Showcase */}
        <div
          id="web-development"
          className="mt-12 bg-white border border-[#E4DFD4] rounded-xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
                Web Design &amp; Development for Organisations
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B162C] mt-2 leading-tight">
                Building Credible Digital Platforms for Organisations
              </h3>
              <p className="text-sm sm:text-[15px] text-[#333C4B] leading-relaxed mt-3">
                Beyond analytics and video production, I design and build complete corporate websites for organisations—combining clear business positioning, responsive layout architecture, and polished brand communication so companies can present their services and value effectively online.
              </p>
              <p className="text-xs text-[#5A6475] mt-4">
                Featured Corporate Website · Transpetro Energy Limited · www.transpetroenergy.org
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={PORTFOLIO_CONFIG.transpetroWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Visit Transpetro Energy Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#contact"
                  className="text-xs font-semibold text-[#0B162C] hover:text-[#8B6C32] underline underline-offset-4 whitespace-nowrap"
                >
                  Commission a Corporate Website
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B162C] text-[#FAFAF8] rounded-xl p-6 border border-[#1D3560]">
              <div className="flex items-center justify-between gap-3 border-b border-[#1D3560] pb-3.5">
                <span className="font-display text-lg font-semibold text-[#FAFAF8]">
                  Transpetro Energy Limited
                </span>
                <span className="font-data text-xs text-[#DFC48D]">Live Site</span>
              </div>
              <p className="font-data text-xs text-[#CBD5E1] mt-3 break-all">
                https://www.transpetroenergy.org
              </p>
              <p className="text-xs text-[#CBD5E1] leading-relaxed mt-3">
                Corporate website developed to communicate Transpetro Energy Limited&apos;s petroleum products, services, business operations, and corporate identity alongside its promotional video campaign.
              </p>
              <div className="mt-5 pt-4 border-t border-[#1D3560] flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">Delivered Web Project</span>
                <a
                  href={PORTFOLIO_CONFIG.transpetroWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#DFC48D] hover:underline whitespace-nowrap"
                >
                  <span>Open Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Complete Filterable Video Portfolio */}
        <div id="video-portfolio" className="mt-20 pt-16 border-t border-[#E4DFD4]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
                Complete Video Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2">
                Corporate Advertising &amp; Educational Video Gallery
              </h2>
              <p className="text-sm text-[#4A5568] mt-2 max-w-2xl">
                Browse published commercial advertising and original educational videos. Educational videos reflect independent thought leadership and public awareness—not external commercial commissions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setManagerOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B162C] bg-white hover:bg-[#F4F2EC] border border-[#D8D2C5] rounded-md transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              {managerOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{managerOpen ? 'Close Video Manager' : 'Add YouTube Video'}</span>
            </button>
          </div>

          {/* Easy Video Management Utility Panel */}
          {managerOpen && (
            <div className="mt-6 bg-white border border-[#D8D2C5] rounded-xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#ECE8DF] pb-3.5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0B162C]">
                    Add New YouTube Video to Gallery
                  </h3>
                  <p className="text-xs text-[#5A6475] mt-0.5">
                    Paste any YouTube URL to preview it live in the gallery immediately and generate a ready-to-save entry for <code className="font-data text-[#0B162C]">src/data/videos.ts</code>.
                  </p>
                </div>
              </div>

              <form onSubmit={handleAddVideoSubmit} className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vid-url" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    YouTube URL *
                  </label>
                  <input
                    id="vid-url"
                    type="url"
                    required
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="https://youtu.be/..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D8D2C5] rounded-md focus:border-[#0B162C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="vid-title" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Video Title *
                  </label>
                  <input
                    id="vid-title"
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Project or Tutorial Title"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D8D2C5] rounded-md focus:border-[#0B162C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="vid-cat" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Category *
                  </label>
                  <select
                    id="vid-cat"
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as Exclude<VideoCategoryKey, 'all'>)
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D8D2C5] rounded-md focus:border-[#0B162C] focus:outline-none"
                  >
                    <option value="corporate-advertising">Corporate Advertising and Promotional Videos</option>
                    <option value="ai-video-creation">AI Video Editing and Content Creation</option>
                    <option value="educational-tutorials">Educational Videos and Professional Tutorials</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="vid-subcat" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Topic / Sub-Category
                  </label>
                  <input
                    id="vid-subcat"
                    type="text"
                    value={newSubCategory}
                    onChange={(e) => setNewSubCategory(e.target.value)}
                    placeholder="e.g. Brand Storytelling or AML Awareness"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D8D2C5] rounded-md focus:border-[#0B162C] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="vid-desc" className="block text-xs font-semibold text-[#0B162C] mb-1.5">
                    Short Professional Description *
                  </label>
                  <textarea
                    id="vid-desc"
                    rows={2}
                    required
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Concise summary of the video's purpose and subject..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D8D2C5] rounded-md focus:border-[#0B162C] focus:outline-none"
                  />
                </div>

                {managerError && (
                  <p className="md:col-span-2 text-xs text-[#9B2C2C] font-medium">
                    {managerError}
                  </p>
                )}

                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#5A6475]">
                    Added videos appear immediately in this browser session and can be copied into the central data file for permanent publishing.
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors whitespace-nowrap"
                  >
                    Add Video to Gallery
                  </button>
                </div>
              </form>

              {lastAddedSnippet && (
                <div className="mt-5 pt-4 border-t border-[#ECE8DF]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#0B162C]">
                      Ready-to-Save Entry for src/data/videos.ts
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B6C32] hover:text-[#0B162C]"
                    >
                      {copiedSnippet ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSnippet ? 'Copied JSON' : 'Copy JSON'}</span>
                    </button>
                  </div>
                  <pre className="p-3 bg-[#0B162C] text-[#D6DCE6] rounded-lg text-xs font-data overflow-x-auto">
                    {lastAddedSnippet}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter videos by category"
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E4DFD4] pb-4"
          >
            {VIDEO_CATEGORIES.map((cat) => {
              const count =
                cat.key === 'all'
                  ? videos.length
                  : videos.filter((v) => v.category === cat.key).length;
              const isSelected = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0B162C] text-[#FAFAF8]'
                      : 'bg-[#F4F2EC] text-[#333C4B] hover:bg-[#E8E4DA] hover:text-[#0B162C]'
                  }`}
                >
                  {cat.shortLabel}{' '}
                  <span className={`font-data text-xs ml-1 ${isSelected ? 'text-[#DFC48D]' : 'text-[#5A6475]'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dedicated Category B Scope Notice when AI Video Editing & Content Creation is active */}
          {activeCategory === 'ai-video-creation' && (
            <div className="mt-6 bg-white border border-[#E4DFD4] rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#8B6C32]">
                Category B · AI Video Editing and Content Creation
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0B162C] mt-1.5">
                AI-Assisted Creative Production Hub
              </h3>
              <p className="text-sm text-[#4A5568] leading-relaxed mt-2.5 max-w-3xl">
                This dedicated category accommodates upcoming AI-assisted creative productions without inventing unreleased projects. Core production capabilities include:
              </p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm text-[#0B162C]">
                {AI_VIDEO_PRODUCTION_CAPABILITIES.map((cap) => (
                  <li key={cap} className="flex items-baseline gap-2">
                    <span className="text-[#A98646]" aria-hidden="true">·</span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
              {filteredVideos.length === 0 && (
                <div className="mt-6 pt-5 border-t border-[#ECE8DF] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#5A6475]">
                    No standalone Category B video URLs have been added yet—use &ldquo;Add YouTube Video&rdquo; above to publish new AI creative showcases anytime, or view Transpetro Energy Limited under Corporate Advertising.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveCategory('all')}
                    className="text-xs font-semibold text-[#0B162C] underline underline-offset-4 hover:text-[#8B6C32] whitespace-nowrap"
                  >
                    View All {videos.length} Published Videos
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Responsive Video Card Grid */}
          {filteredVideos.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredVideos.map((video) => (
                <article
                  key={video.id}
                  className="group bg-white border border-[#E4DFD4] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#C9A96E] transition-colors"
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
                      />
                    </button>

                    <div className="p-5 sm:p-6">
                      <p className="text-xs text-[#8B6C32] font-medium">
                        {video.subCategory}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#0B162C] mt-1.5 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectVideo(video)}
                          className="text-left hover:text-[#1D3560] transition-colors"
                        >
                          {video.title}
                        </button>
                      </h3>
                      <p className="text-sm text-[#4A5568] leading-relaxed mt-2.5">
                        {video.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[#F1EDE4] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectVideo(video)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B162C] hover:text-[#8B6C32] transition-colors whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch Video</span>
                    </button>
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#5A6475] hover:text-[#0B162C] transition-colors whitespace-nowrap"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
